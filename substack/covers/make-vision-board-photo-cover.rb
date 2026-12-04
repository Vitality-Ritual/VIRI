# encoding: utf-8
# Cover for the 2027 Vision Board Maker: a simple board drawn by the maker itself, title on a word card in the middle.
#   ruby -E UTF-8:UTF-8 substack/covers/make-vision-board-photo-cover.rb   (run from the project folder)
require 'fileutils'
require 'json'
require 'tmpdir'
ROOT = File.expand_path('../..', __dir__)
OUT = File.join(ROOT, 'vision-board', 'cover-options')
CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
FileUtils.mkdir_p(OUT)
TEXT = "make your\n2027\nvision board"
# photo: [x,y,w,h,viri-ig number]; card box and type size in the same units
COVERS = {
  'portrait' => { w: 800, h: 1224, card: [178, 424, 444, 376], sc: 1.7,
    photos: [[0,0,420,434,52],[404,0,396,404,46],[0,418,410,408,20],[386,388,414,432,8],[0,810,424,414,6],[408,804,392,420,38]] },
  'lead' => { w: 1280, h: 960, card: [424, 292, 432, 376], sc: 1.65,
    photos: [[0,0,336,492,52],[320,0,326,456,20],[630,0,332,486,36],[946,0,334,464,46],[0,478,330,482,6],[314,446,336,514,38],[634,472,326,488,8],[944,450,336,510,30]] },
  'wide' => { w: 1200, h: 630, card: [400, 140, 400, 350], sc: 1.52,
    photos: [[0,0,314,326,52],[298,0,312,304,20],[594,0,320,330,36],[898,0,302,310,46],[0,312,308,318,6],[292,290,320,340,38],[598,316,310,314,8],[894,296,306,334,30]] }
}
samples = COVERS.values.flat_map { |c| c[:photos].map { |p| p[4] } }.uniq
Dir.mktmpdir do |tmp|
  map = samples.to_h do |n|
    j = File.join(tmp, "#{n}.jpg")
    system('sips', '-Z', '1100', '-s', 'format', 'jpeg', '-s', 'formatOptions', '85', File.join(ROOT, format('instagram/ig-photos/viri-ig-%02d.jpg', n)), '--out', j, out: File::NULL) or abort "photo #{n}"
    [n.to_s, "data:image/jpeg;base64,#{[File.binread(j)].pack('m0')}"]
  end
  FileUtils.cp(File.join(ROOT, 'website', 'vision-board.js'), tmp)
  COVERS.each do |name, c|
    layout = { w: c[:w], h: c[:h], out: [c[:w], c[:h]], family: 'cover', name: 'Cover', photos: c[:photos],
               cards: [{ at: 'Title', style: 'proud', bg: '#f4efe6', box: c[:card], sc: c[:sc], text: TEXT }] }
    File.write(File.join(tmp, "#{name}.html"), <<~HTML, encoding: 'UTF-8')
      <!doctype html><meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=EB+Garamond:wght@400;500&display=swap">
      <style>html,body{margin:0;overflow:hidden}canvas{display:block;width:#{c[:w]}px;height:#{c[:h]}px}#host{display:none}</style>
      <canvas id="c" width="#{c[:w] * 2}" height="#{c[:h] * 2}"></canvas><div id="host"></div><script src="vision-board.js"></script>
      <script>(async()=>{VBOARD.LAYOUTS.cover=#{JSON.generate(layout)};const S=#{JSON.generate(map)};
      const inst=VBOARD.mount(document.getElementById('host'),{samples:S});
      await Promise.all(Object.values(S).map(s=>{const i=new Image();i.src=s;return i.decode();}));
      await document.fonts.load("400 40px 'EB Garamond'");await new Promise(r=>setTimeout(r,700));
      const c=document.getElementById('c');inst.paint(c.getContext('2d'),c.width,c.height,'cover');})();</script>
    HTML
    png = File.join(tmp, "#{name}.png")
    system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-device-scale-factor=2', '--virtual-time-budget=15000', "--window-size=#{c[:w]},#{c[:h]}", "--screenshot=#{png}", "file://#{tmp}/#{name}.html", out: File::NULL, err: File::NULL)
    abort "#{name} failed" unless File.exist?(png)
    max = name == 'portrait' ? 1836 : 1600
    dst = File.join(OUT, "board-#{name}.jpg")
    system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '82', '-Z', max.to_s, png, '--out', dst, out: File::NULL)
    puts "board-#{name}.jpg #{File.size(dst) / 1024} KB"
  end
end
# put them where the site and Substack look for them
A = File.join(ROOT, 'website', 'assets')
FileUtils.cp(File.join(OUT, 'board-portrait.jpg'), File.join(A, 'vision-board-cover.jpg'))
FileUtils.cp(File.join(OUT, 'board-lead.jpg'), File.join(A, 'vision-board-lead.jpg'))
FileUtils.cp(File.join(OUT, 'board-wide.jpg'), File.join(A, 'og', 'vision-board.jpg'))
system('sips', '-s', 'format', 'png', File.join(OUT, 'board-wide.jpg'), '--out', File.join(ROOT, 'substack/covers/substack-vision-board.png'), out: File::NULL)
puts 'covers in place'
