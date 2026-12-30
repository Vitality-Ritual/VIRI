# encoding: utf-8
# Real addresses for every article: website/read/<id>/index.html, plus sitemap.xml and robots.txt.
#
# Why: the app's pages live after a "#", which Pinterest, Google and link previews ignore,
# so every article looked like the home page to them. Each generated page is the normal
# site shell with the article's own title, description and image in <head>, and the
# article's text already in <main>, so Google reads it without running anything. The
# page keeps its /read/<id>/ address (app.js takes the route from the path), and the
# app redraws over the plain text when it starts.
#
# Run AFTER `ruby tools/check.rb --stamp` (the pages copy the new cache stamps from
# index.html) and deploy the files it lists:
#   ruby tools/make-article-pages.rb
require 'cgi'
require 'fileutils'
require 'json'
ROOT = File.expand_path('..', __dir__)
WEB = File.join(ROOT, 'website')
SITE = 'https://vitalityritual.org'

src = File.read(File.join(WEB, 'app.js'), encoding: 'utf-8')
list = src[src.index('const articles=[')..]
list = list[0, list.index("\n];") || list.size]
arts = list.scan(/\{id:'([^']+)'.*?title:'([^']+)'.*?date:'([^']+)',desc:'([^']+)'/m).map do |id, title, date, desc|
  { id: id, title: title, date: date, desc: desc }
end
abort 'no articles found' if arts.empty?

# Pin copy is longer and written for search, so it makes the better description.
pin_desc = {}
pin_img = {}
pins_file = File.join(ROOT, 'pinterest', 'pins-data.rb')
if File.exist?(pins_file)
  require pins_file
  PINS.each_with_index do |p, i|
    pin_desc[p[:a]] ||= p[:desc]
    pin_img[p[:a]] ||= format('pin-%02d', i + 1)
  end
end

shell = File.read(File.join(WEB, 'index.html'), encoding: 'utf-8')
abort 'index.html has no <title>' unless shell =~ /<title>.*?<\/title>/m
MAIN = '<main id="main" tabindex="-1"></main>'
abort 'index.html has no empty <main>' unless shell.include?(MAIN)

# The article text is built by JavaScript, so let headless Chrome run the site once and hand it over.
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
probe = File.join(WEB, '_extract.html')
File.write(probe, shell.sub('</body>') { <<~'HTML' + '</body>' })
  <script>addEventListener('load',()=>{const out={};allArticles().forEach(a=>out[a.id]=String(a.body||''));
  const x=document.createElement('pre');x.id='x';x.textContent=btoa(unescape(encodeURIComponent(JSON.stringify(out))));document.body.replaceChildren(x);});</script>
HTML
dom = IO.popen([CHROME, '--headless=new', '--disable-gpu', '--virtual-time-budget=8000', '--dump-dom', "file://#{probe}"], err: File::NULL, &:read)
File.delete(probe)
packed = dom[/<pre id="x">([^<]+)<\/pre>/, 1] or abort 'could not read the article text'
BODIES = JSON.parse(packed.unpack1('m').force_encoding('utf-8'))
# plain reading copy: no forms, buttons or scripts
def plain(html)
  html.gsub(/<(script|style|form|button|dialog|svg|select|textarea)\b.*?<\/\1>/m, '').gsub(/<input\b[^>]*>/, '').gsub(/\son[a-z]+="[^"]*"/, '')
end
h = ->(s) { CGI.escapeHTML(s.to_s) }
out = []

FileUtils.mkdir_p(File.join(WEB, 'assets', 'og'))
arts.each do |a|
  # share image: the article's first pin (her own design), never a Pinterest photo
  og_rel = nil
  if (pin = pin_img[a[:id]])
    png = File.join(ROOT, 'pinterest', 'out', "#{pin}.png")
    if File.exist?(png)
      og_rel = "assets/og/#{a[:id]}.jpg"
      dst = File.join(WEB, og_rel)
      unless File.exist?(dst) && File.mtime(dst) >= File.mtime(png)
        system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '80', '-Z', '1200', png, '--out', dst, out: File::NULL)
      end
      out << "website/#{og_rel}"
    end
  end
  # an article with no pin yet can bring its own share image as assets/og/<id>.jpg
  if og_rel.nil? && File.exist?(File.join(WEB, "assets/og/#{a[:id]}.jpg"))
    og_rel = "assets/og/#{a[:id]}.jpg"
    out << "website/#{og_rel}"
  end
  desc = pin_desc[a[:id]] || a[:desc]
  url = "#{SITE}/read/#{a[:id]}/"
  meta = [
    %(<base href="/">),
    %(<title>#{h.(a[:title])} — The VIRI Edit</title>),
    %(<meta name="description" content="#{h.(desc)}">),
    %(<link rel="canonical" href="#{url}">),
    %(<meta property="og:type" content="article">),
    %(<meta property="og:site_name" content="The VIRI Edit">),
    %(<meta property="og:title" content="#{h.(a[:title])}">),
    %(<meta property="og:description" content="#{h.(desc)}">),
    %(<meta property="og:url" content="#{url}">),
    og_rel ? %(<meta property="og:image" content="#{SITE}/#{og_rel}">) : nil,
    %(<meta property="article:published_time" content="#{a[:date]}">),
    %(<meta name="twitter:card" content="summary_large_image">),
  ].compact.join
  page = shell.sub(/<title>.*?<\/title>/m) { meta }
                .sub(/<meta name="description" content="[^"]*">/) { '' }
  body = plain(BODIES[a[:id]].to_s)
  unless body.strip.empty?
    page = page.sub(MAIN) { %(<main id="main" tabindex="-1"><article class="wrap" style="max-width:720px;margin:40px auto;padding:0 20px"><h1>#{h.(a[:title])}</h1><p>#{h.(a[:desc])}</p><div class="article-body">#{body}</div></article></main>) }
  end
  dir = File.join(WEB, 'read', a[:id])
  FileUtils.mkdir_p(dir)
  File.write(File.join(dir, 'index.html'), page)
  out << "website/read/#{a[:id]}/index.html"
end

urls = ["#{SITE}/", "#{SITE}/tools/", "#{SITE}/quiz/", "#{SITE}/workout-quiz/", "#{SITE}/printable/", "#{SITE}/subscribe/", "#{SITE}/draw-your-route/", "#{SITE}/night-school/browse.html"] + arts.map { |a| "#{SITE}/read/#{a[:id]}/" }
sitemap = %(<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n) +
  urls.map { |u| "  <url><loc>#{u}</loc></url>" }.join("\n") + "\n</urlset>\n"
File.write(File.join(WEB, 'sitemap.xml'), sitemap)
File.write(File.join(WEB, 'robots.txt'), "User-agent: *\nAllow: /\n\nSitemap: #{SITE}/sitemap.xml\n")
out += %w[website/sitemap.xml website/robots.txt]
puts "#{arts.size} article pages"
puts out.join(' ')
