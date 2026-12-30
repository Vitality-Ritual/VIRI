# encoding: utf-8
# Copies Night School from mockups/field-guides into website/night-school.
# Edit the pages in mockups, then run:  ruby tools/night-school.rb
require 'fileutils'
root = File.expand_path('..', __dir__)
from = "#{root}/mockups/field-guides"
to = "#{root}/website/night-school"
FileUtils.mkdir_p(to)
pages = %w[browse desk welcome fifteen weekend weekend-2 weekend-3 weekend-4 week-one week-two week-three week-four how]
db = File.read("#{root}/website/db.js", encoding: 'UTF-8')
url = db[/SUPABASE_URL = '([^']+)'/, 1] or abort 'no url'
key = db[/SUPABASE_KEY = '([^']+)'/, 1] or abort 'no key'

# what Google and shared links show
META = "<meta name=\"description\" content=\"Free, research-backed courses you can read or watch in 15 minutes, a weekend or a month. First up: The Brain and Attention.\"><meta property=\"og:type\" content=\"website\"><meta property=\"og:site_name\" content=\"VIRI\"><meta property=\"og:title\" content=\"VIRI Night School\"><meta property=\"og:description\" content=\"Free, research-backed courses you can read or watch in 15 minutes, a weekend or a month. First up: The Brain and Attention.\"><meta property=\"og:url\" content=\"https://vitalityritual.org/night-school/\"><meta property=\"og:image\" content=\"https://vitalityritual.org/assets/og/night-school.jpg\"><meta property=\"og:image:width\" content=\"1200\"><meta property=\"og:image:height\" content=\"630\"><meta name=\"twitter:card\" content=\"summary_large_image\">"

pages.each do |n|
  h = File.read("#{from}/#{n}.html", encoding: 'UTF-8')
  h = h.gsub(/ \((?:mock-up|draft)\)(?=<\/title>)/, '')
  # same site now: stay in the same tab
  h = h.gsub(/<a\b[^>]*href=(["'])https:\/\/vitalityritual\.org[^>]*>/) { |a| a.gsub(/ target=(["'])_blank\1/, '').gsub(/ rel=(["'])noopener\1/, '') }
  h = h.gsub('https://vitalityritual.org/', '../').gsub(/https:\/\/vitalityritual\.org(?=["'])/, '../')
  h = h.gsub('<u>Terms</u>', '<a href="../#/terms">Terms</a>').gsub('<u>Privacy Policy</u>', '<a href="../#/privacy">Privacy Policy</a>')
  h = h.gsub(/<a class="su-go" href="desk\.html" onclick="[^"]*">Mock-up only: I clicked the link<\/a>/, '')
  h = h.gsub(/<script id="newtab">.*?<\/script>/m, '')
  # the site has its own free tools page
  h = h.gsub('browse.html#tools', '../#/tools')
  if n == 'browse'
    h = h.sub('<body', "<body data-site=\"1\"").sub(/<body[^>]*>/) { |b| b + "<script>if(!location.hash)location.replace('#guides');if(location.hash==='#tools')location.replace('../#/tools');addEventListener('hashchange',function(){if(location.hash==='#tools')location.replace('../#/tools')})</script>" }
  end
  h = h.sub('</title>') { '</title>' + META } if n == 'browse'
  # visit counts, before anything else on the page reads the address
  h = h.sub('</title>') { '</title><script src="ns-count.js"></script>' }
  File.write("#{to}/#{n}.html", h)
end
FileUtils.cp("#{from}/ns-auth.js", "#{to}/ns-auth.js")
FileUtils.cp("#{from}/ns-footer.js", "#{to}/ns-footer.js")
FileUtils.cp("#{from}/ns-count.js", "#{to}/ns-count.js")
# the 15 minute course has a Watch option: four videos and the switch that shows them
(1..4).each { |i| %w[html m4a].each { |x| FileUtils.cp("#{from}/video-part#{i}.#{x}", to) } }
FileUtils.cp("#{from}/video-option.js", to)
# the weekend and the month: sixteen videos each
%w[weekend month].each { |c| (1..16).each { |i| %w[html m4a].each { |x| f = "#{from}/video-l#{i}-#{c}.#{x}"; abort "empty #{f}" unless File.size?(f); FileUtils.cp(f, to) } } }
File.write("#{to}/ns-config.js", "// public by design, the same values as db.js\nwindow.NS_CONFIG = window.NS_CONFIG || { url: '#{url}', key: '#{key}' };\n")
File.write("#{to}/index.html", "<!DOCTYPE html><meta charset=\"utf-8\"><title>VIRI Night School</title>" + META + "<script>try{var r=new URL(document.referrer);if(r.hostname!==location.hostname)sessionStorage.setItem('viri-ns-ref',r.origin+r.pathname)}catch(e){}location.replace('browse.html'+location.search+'#guides')</script><noscript><meta http-equiv=\"refresh\" content=\"0;url=browse.html#guides\"></noscript><a href=\"browse.html#guides\">Night School</a>\n")
puts "#{pages.size} pages copied to website/night-school"
