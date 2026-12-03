# encoding: utf-8
# Pinterest batch 16 (3 Dec 2026): photo pins from the 28 new loose pins Margaret saved on the board "ViRi" of her personal
# account (mkcole03) after the 3 Dec growth diagnosis (photo pins with keyword titles are what gets views; text pins get ~0).
# Photos live in project/Photos/pinterest-saved/ (ps-37..64-<pinid>.jpg). Left out because too small (<600 px wide): 42, 49, 61.
# Output: website/pins/pin-401..pin-425.jpg (max 1000 px wide), pinterest/photo-pins-02.csv (pool; topup.rb uses photo-*.csv first),
# pinterest/batch16-sheet.png. No text is added to the images; every title/description is original, none says "softer".
#   ruby -E UTF-8:UTF-8 pinterest/batch16-photos.rb
require 'csv'
ROOT = File.expand_path('..', __dir__)
SRC  = File.join(ROOT, 'Photos', 'pinterest-saved')
WEB  = File.join(ROOT, 'website')
START = 401
BOARD = {
  slow:     'Slow Mornings & Cozy Aesthetic',
  xmas:     'Christmas Aesthetic & December Mood Board',
  books:    'Books, Coffee & Cozy Reading',
  yoga:     'Yoga, Pilates & Wellness Aesthetic',
  thatgirl: 'That Girl Routines & Healthy Habits'
}
D = {
  print: ['printable/', 'Free winter arc habit tracker printable from the VIRI Edit.'],
  plan:  ['read/winter-arc-planner/', 'Build a free one-page winter arc plan in about a minute.'],
  quiz:  ['quiz/', 'Take the free one-minute winter arc quiz from the VIRI Edit.'],
  wq:    ['workout-quiz/', 'Find the workout that fits you with a free one-minute quiz.'],
  pick:  ['read/pick-a-card/', 'Pick a card and answer one of 24 free end-of-year reflection questions.'],
  chk:   ['read/december-checklist/', 'A gentler December, one small activity at a time. Free checklist.'],
  tools: ['tools/', 'Free planners, quizzes and printables from the VIRI Edit.'],
  sub:   ['subscribe/', 'A free Sunday newsletter for women in their 20s, from the VIRI Edit.']
}
# [photo no., board, title, tagline, dest, keywords]
PHOTOS = [
  [37, :slow,     'Candle Glow Morning | Cozy Home Aesthetic', 'Golden light and one small candle.', :plan, 'candle aesthetic, golden hour, cozy home aesthetic, morning light'],
  [38, :slow,     'Cozy Kitchen Baking Day | Slow Weekend Aesthetic', 'Flour, strawberries and nowhere to be.', :chk, 'cozy kitchen aesthetic, baking aesthetic, slow weekend, gingham kitchen'],
  [39, :books,    'Grand Old World Architecture | Dark Academia Aesthetic', 'Somewhere worth looking up.', :sub, 'old world architecture, opera house aesthetic, dark academia, european architecture'],
  [40, :xmas,     'Cream Cable Knit Sweater | Cozy Winter Outfit Aesthetic', 'Cream knit, white denim, an easy morning.', :chk, 'cream sweater outfit, cozy winter outfit, cable knit, neutral winter outfit'],
  [41, :books,    'Golden Hour Palace Interior | Old World Aesthetic', 'Light like this makes a quiet afternoon.', :sub, 'golden hour aesthetic, palace interior, old world aesthetic, classic architecture'],
  [43, :thatgirl, 'Morning Jewelry Tray | Slow Morning Routine Aesthetic', 'Small rituals before the day starts.', :plan, 'jewelry tray aesthetic, morning routine, slow morning, that girl routine'],
  [44, :books,    'Cold Day Reading | Cozy Winter Book Aesthetic', 'A chapter, a blanket, a cold afternoon.', :pick, 'cozy reading aesthetic, winter reading, book and blanket, reading at home'],
  [45, :xmas,     'Cream Cable Knit Season | Winter Outfit Aesthetic', 'The sweater you reach for first.', :chk, 'cable knit sweater, cream sweater aesthetic, winter outfit inspo, old money winter'],
  [46, :thatgirl, 'Iced Coffee and Cardigan | That Girl Outfit Aesthetic', 'Errands, but make it a moment.', :tools, 'that girl outfit, iced coffee aesthetic, white cardigan outfit, everyday outfit'],
  [47, :thatgirl, 'Vanilla Girl Vanity Tray | Self Care Sunday Aesthetic', 'A little reset at the vanity.', :print, 'vanilla girl aesthetic, vanity tray, perfume tray, self care sunday'],
  [48, :slow,     'Baking Pov | Cozy Winter Kitchen Aesthetic', 'Mix, taste, repeat.', :chk, 'baking aesthetic, cozy kitchen, winter baking, baking pov'],
  [50, :books,    'Latte and a Magazine | Coffee Shop Aesthetic', 'One slow coffee, one good magazine.', :sub, 'latte aesthetic, coffee shop aesthetic, magazine flat lay, slow morning coffee'],
  [51, :slow,     'Cozy Shelf Styling | Quiet Home Aesthetic', 'Little corners that feel like you.', :sub, 'shelf styling, cozy home aesthetic, neutral home decor, quiet home'],
  [52, :books,    'Museum Day | Old World Art Aesthetic', 'Spend an afternoon somewhere beautiful.', :pick, 'museum aesthetic, old world art, sculpture gallery, dark academia'],
  [53, :slow,     'Cookie Dough Muffins | Cozy Baking Aesthetic', 'Something warm, from scratch.', :chk, 'baking aesthetic, cookie muffins, cozy baking, winter baking'],
  [54, :thatgirl, 'Study Day in Bed | Cozy Productivity Aesthetic', 'Tea, notes and a plan for the week.', :plan, 'study aesthetic, cozy productivity, working from bed, sunday planning'],
  [55, :slow,     'Cobblestone Morning Walk | Parisian Aesthetic', 'Wander a little.', :sub, 'european city walk, parisian aesthetic, old money outfit, morning walk'],
  [56, :slow,     'Tea in a Lace Robe | Slow Morning Aesthetic', 'Sunday morning, no plans.', :sub, 'tea aesthetic, lace robe, slow morning, coquette aesthetic'],
  [57, :books,    'White Marble Arches | Classic Architecture Aesthetic', 'Details worth stopping for.', :sub, 'classic architecture, marble arches, old world aesthetic, white architecture'],
  [58, :xmas,     'Cream Tweed Jacket | Holiday Outfit Aesthetic', 'Dress for the dinner, keep it easy.', :chk, 'holiday outfit aesthetic, tweed jacket, cream outfit, christmas outfit idea'],
  [59, :books,    'Built-In Bookshelf | Dream Home Library Aesthetic', 'A wall of books, someday.', :pick, 'home library aesthetic, built in bookshelf, dream library, book lover home'],
  [60, :xmas,     'Christmas Cookie Baking | Cozy December Aesthetic', 'Gingerbread weather.', :chk, 'christmas baking aesthetic, gingerbread cookies, cozy christmas, december baking'],
  [62, :slow,     'Flour Heart | Cozy Baking Day Aesthetic', 'Make something warm.', :chk, 'baking aesthetic, cozy baking day, flour heart, slow weekend'],
  [63, :yoga,     'Stretch at Home | Yoga and Pilates Aesthetic', 'Ten minutes, mat out, phone away.', :wq, 'home stretch routine, pilates aesthetic, yoga at home, morning stretch'],
  [64, :slow,     'Evening Hair Routine | Cozy Night Aesthetic', 'The calmest ten minutes of the day.', :print, 'night routine aesthetic, evening routine, pajamas aesthetic, candle aesthetic']
]
raise 'banned word' if PHOTOS.flatten.join(' ') =~ /softer/i

# round-robin across boards so neighbours differ
queues = PHOTOS.group_by { |p| p[1] }.values
order = []
until queues.all?(&:empty?)
  queues.each { |q| order << q.shift unless q.empty? }
end

rows = []; figs = []
order.each_with_index do |(no, board, title, tag, dest, kw), idx|
  n = START + idx
  src = Dir[File.join(SRC, format('ps-%02d-*', no))].first or raise "photo #{no} missing"
  out = File.join(WEB, 'pins', "pin-#{n}.jpg")
  w = `sips -g pixelWidth "#{src}"`[/pixelWidth: (\d+)/, 1].to_i
  args = ['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '88']
  args += ['--resampleWidth', '1000'] if w > 1000
  system(*args, src, '--out', out, out: File::NULL, err: File::NULL)
  raise "convert failed for #{no}" unless File.size?(out)
  path, cta = D[dest]
  rows << [title[0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", BOARD[board], '', "#{tag} #{cta}"[0, 500],
           "https://vitalityritual.org/#{path}?from=pinterest&pin=#{n}", '2026-12-06T07:30:00', kw]
  figs << %(<figure><img src="file://#{out}"><figcaption>#{n} · #{board} · #{dest}</figcaption></figure>)
end
CSV.open(File.join(__dir__, 'photo-pins-02.csv'), 'w') do |csv|
  csv << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
  rows.each { |r| csv << r }
end
sheet = File.join(__dir__, 'batch16-sheet')
File.write("#{sheet}.html", %(<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:1500px;background:#efe9e1;font-family:Helvetica;display:grid;grid-template-columns:repeat(9,160px);gap:8px;padding:8px}figure{margin:0}img{display:block;width:160px;height:240px;object-fit:cover}figcaption{font-size:11px;color:#333;padding:2px 0 6px}</style></head><body>#{figs.join}</body></html>))
chrome = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')[/CHROME\s*=\s*['"]([^'"]+)['"]/, 1]
system(chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=6000', '--allow-file-access-from-files', '--window-size=1520,900', "--screenshot=#{sheet}.png", "file://#{sheet}.html", out: File::NULL, err: File::NULL)
puts "ok #{rows.size} pins #{START}..#{START + rows.size - 1}"
