# encoding: utf-8
# Pinterest batch 15 (30 Nov 2026): photo pins from the 36 loose pins Margaret saved on the board "ViRi" of her personal
# account (mkcole03). She chose "Re-upload as VIRI pins". Photos live in project/Photos/pinterest-saved/ (ps-NN-<pinid>.jpg|png).
# Left out because they are too small for Pinterest (<600 px wide): 21, 28, 36.
# Output: website/pins/pin-368..pin-400.jpg (max 1000 px wide), pinterest/photo-pins-01.csv (pool; topup.rb uses photo-*.csv first),
# pinterest/batch15-sheet.png. No text is added to the images; every title/description is original, none says "softer".
#   ruby -E UTF-8:UTF-8 pinterest/batch15-photos.rb
require 'csv'
ROOT = File.expand_path('..', __dir__)
SRC  = File.join(ROOT, 'Photos', 'pinterest-saved')
WEB  = File.join(ROOT, 'website')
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
  [1,  :slow,     'Cozy Evening Reset | Slow Night Aesthetic', 'Candles, pajamas, nowhere to be.', :sub, 'cozy evening aesthetic, slow night routine, pajama aesthetic, candle aesthetic'],
  [2,  :slow,     'Candle and Coffee | Cozy Morning Aesthetic', 'Start the day on purpose.', :plan, 'cozy morning aesthetic, candle and coffee, slow morning, morning ritual'],
  [3,  :books,    'Reading in Bed | Cozy Winter Book Aesthetic', 'The best way to spend a cold afternoon.', :sub, 'cozy reading aesthetic, reading in bed, winter reading, book lover'],
  [4,  :thatgirl, 'What is in My Bag | That Girl Essentials Aesthetic', 'Small things that make the day easier.', :tools, 'that girl essentials, whats in my bag, clean girl aesthetic, tote bag essentials'],
  [5,  :slow,     'Iced Coffee in Bed | Slow Morning Aesthetic', 'Coffee first, everything else second.', :sub, 'iced coffee aesthetic, slow morning, cozy bedroom aesthetic, coffee in bed'],
  [6,  :books,    'Sunday Reading Corner | Cozy Home Aesthetic', 'Reset the week with a good book.', :pick, 'reading corner, sunday reset, cozy home aesthetic, book nook'],
  [7,  :thatgirl, 'Skincare Night Routine | Self Care Sunday Aesthetic', 'Ten quiet minutes for yourself.', :print, 'skincare routine aesthetic, self care sunday, night routine, spa night'],
  [8,  :slow,     'Slow Weekend Baking | Cozy Kitchen Aesthetic', 'Nowhere to be, something warm in the oven.', :chk, 'cozy kitchen aesthetic, slow weekend, baking aesthetic, winter baking'],
  [9,  :thatgirl, 'Bubble Bath Night | Self Care Aesthetic', 'A reset that costs almost nothing.', :chk, 'bubble bath aesthetic, self care night, candle bath, relaxing routine'],
  [10, :thatgirl, 'Getting Ready Aesthetic | Slow Morning Routine', 'Take your time with it.', :plan, 'getting ready aesthetic, morning routine, vanity aesthetic, that girl morning'],
  [11, :xmas,     'Winter White Layers | Cozy Winter Outfit Aesthetic', 'Scarf weather is here.', :chk, 'winter outfit aesthetic, cozy winter layers, scarf outfit, winter white'],
  [12, :thatgirl, 'Matcha Morning | Healthy Habits Aesthetic', 'A small ritual to start the day.', :print, 'matcha aesthetic, healthy morning routine, morning ritual, that girl habits'],
  [13, :thatgirl, 'Everyday Essentials | Clean Girl Aesthetic', 'Simple, put together, ready.', :tools, 'clean girl aesthetic, everyday essentials, flat lay aesthetic, minimal accessories'],
  [14, :books,    'Old World Architecture | Dark Academia Aesthetic', 'Somewhere to get lost for an afternoon.', :sub, 'dark academia aesthetic, old world architecture, classic architecture, academia'],
  [15, :slow,     'Vintage Gallery Wall | Cozy Home Aesthetic', 'Make the space feel like yours.', :sub, 'gallery wall aesthetic, vintage art wall, cozy home decor, old money decor'],
  [16, :thatgirl, 'Vanity Tray Aesthetic | Self Care Sunday', 'Everything in its place.', :print, 'vanity tray aesthetic, perfume tray, self care sunday, bedroom vanity'],
  [17, :xmas,     'Candlelit Bath | December Self Care Aesthetic', 'A quiet evening, lit by candles.', :chk, 'candlelit bath, december self care, luxury bath aesthetic, cozy december'],
  [18, :books,    'Ornate Doors | Old World Aesthetic', 'A door worth walking through.', :sub, 'old world aesthetic, ornate doors, classic architecture, dark academia'],
  [19, :thatgirl, 'Vanity Setup | Getting Ready Aesthetic', 'Your morning, set up the night before.', :plan, 'vanity setup, getting ready aesthetic, makeup vanity, night before routine'],
  [20, :slow,     'Pink Bow Coffee | Coquette Morning Aesthetic', 'Pretty little rituals.', :sub, 'coquette aesthetic, pink bow, coffee aesthetic, morning ritual'],
  [22, :slow,     'Fresh Bread Window | Cozy Bakery Aesthetic', 'Warm, quiet and worth the walk.', :sub, 'bakery aesthetic, fresh bread, cozy cafe, slow living'],
  [23, :books,    'Dark Academia Reading Desk | Cozy Study Aesthetic', 'Books, ink and a quiet hour.', :pick, 'dark academia desk, vintage books, study aesthetic, reading desk'],
  [24, :thatgirl, 'Hydration Reset | Healthy Habits Aesthetic', 'Drink the water.', :print, 'hydration aesthetic, healthy habits, water reset, wellness routine'],
  [25, :xmas,     'Candlelit Vanity | December Evening Aesthetic', 'Getting ready, by candlelight.', :chk, 'candlelit vanity, december evening, winter night aesthetic, cozy bedroom'],
  [26, :thatgirl, 'Getting Ready Routine | Morning Mirror Aesthetic', 'Make it a ritual, not a rush.', :plan, 'morning routine aesthetic, getting ready, bathroom aesthetic, hair routine'],
  [27, :books,    'Cozy Reading Robe | Slow Weekend Aesthetic', 'Headphones on, world off.', :pick, 'cozy reading aesthetic, slow weekend, robe aesthetic, reading at home'],
  [29, :xmas,     'Winter White Sweater | Cozy Coffee Aesthetic', 'Layers, coffee and a warm day.', :chk, 'winter white aesthetic, cozy sweater, coffee aesthetic, winter outfit'],
  [30, :slow,     'Slow City Walk | Feminine Outfit Inspo', 'Take the long way.', :sub, 'slow city walk, feminine outfit aesthetic, parisian aesthetic, walking outfit'],
  [31, :books,    'Moody City Evening | Dark Academia Aesthetic', 'Golden hour, then home.', :sub, 'moody city aesthetic, dark academia, evening aesthetic, city architecture'],
  [32, :thatgirl, 'Productive Desk Setup | Sunday Planning Aesthetic', 'Plan the week, then close the laptop.', :plan, 'desk setup aesthetic, sunday planning, productive desk, weekly reset'],
  [33, :thatgirl, 'Camel Trench Coat | Fall to Winter Outfit Aesthetic', 'The coat that goes with everything.', :sub, 'camel coat outfit, trench coat aesthetic, winter outfit, old money outfit'],
  [34, :thatgirl, 'Museum Day Outfit | Quiet Luxury Aesthetic', 'Wander slowly.', :sub, 'museum outfit, quiet luxury aesthetic, art museum date, neutral outfit'],
  [35, :books,    'Library Window | Cozy Reading Nook Aesthetic', 'Autumn light and a thousand books.', :pick, 'library aesthetic, reading nook, cozy library, book lover']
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
  n = 368 + idx
  src = Dir[File.join(SRC, format('ps-%02d-*', no))].first or raise "photo #{no} missing"
  out = File.join(WEB, 'pins', "pin-#{n}.jpg")
  w = `sips -g pixelWidth "#{src}"`[/pixelWidth: (\d+)/, 1].to_i
  args = ['sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '88']
  args += ['--resampleWidth', '1000'] if w > 1000
  system(*args, src, '--out', out, out: File::NULL, err: File::NULL)
  raise "convert failed for #{no}" unless File.size?(out)
  path, cta = D[dest]
  rows << [title[0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", BOARD[board], '', "#{tag} #{cta}"[0, 500],
           "https://vitalityritual.org/#{path}?from=pinterest&pin=#{n}", '2026-12-04T05:30:00', kw]
  figs << %(<figure><img src="file://#{out}"><figcaption>#{n} · #{board} · #{dest}</figcaption></figure>)
end
CSV.open(File.join(__dir__, 'photo-pins-01.csv'), 'w') do |csv|
  csv << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
  rows.each { |r| csv << r }
end
sheet = File.join(__dir__, 'batch15-sheet')
File.write("#{sheet}.html", %(<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:1500px;background:#efe9e1;font-family:Helvetica;display:grid;grid-template-columns:repeat(9,160px);gap:8px;padding:8px}figure{margin:0}img{display:block;width:160px;height:240px;object-fit:cover}figcaption{font-size:11px;color:#333;padding:2px 0 6px}</style></head><body>#{figs.join}</body></html>))
chrome = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')[/CHROME\s*=\s*['"]([^'"]+)['"]/, 1]
system(chrome, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=6000', '--allow-file-access-from-files', '--window-size=1520,1100', "--screenshot=#{sheet}.png", "file://#{sheet}.html", out: File::NULL, err: File::NULL)
puts "ok #{rows.size} pins 368..#{367 + rows.size}"
