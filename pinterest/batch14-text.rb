# encoding: utf-8
# Pinterest batch 14 (28 Nov 2026): 24 text-only pins (344-367) for the five NEW niche boards. No photos needed.
# Same minimal word / one-line styles as batch 12 (what is getting traction). Every line is original.
# 4 a day from Mon Nov 30 to Sat Dec 5 at 5:30, 11:00, 15:00, 20:00 ET (clear of the batch 11/12/13 slots).
# Output: out/pin-344..367.png, website/pins/*.jpg, batch14-a.csv, batch14-b.csv (12 pins each), batch14-sheet-1.png
#   ruby pinterest/batch14-text.rb
require 'csv'
require 'time'
src = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')
eval(src[0...src.index('only = ARGV')].sub("require_relative 'pins-data'", "require File.join(__dir__, 'pins-data')").gsub('__dir__', "'#{__dir__}'"), binding, File.join(__dir__, 'make-pins.rb'))
WEB = File.join(ROOT, 'website')
BOARDS[:slow]     = 'Slow Mornings & Cozy Aesthetic'
BOARDS[:xmas]     = 'Christmas Aesthetic & December Mood Board'
BOARDS[:books]    = 'Books, Coffee & Cozy Reading'
BOARDS[:yoga]     = 'Yoga, Pilates & Wellness Aesthetic'
BOARDS[:thatgirl] = 'That Girl Routines & Healthy Habits'

D = {
  print: ['printable/', 'Free winter arc habit tracker printable from the VIRI Edit.'],
  plan:  ['read/winter-arc-planner/', 'Build a free one-page winter arc plan in about a minute.'],
  quiz:  ['quiz/', 'Take the free one-minute winter arc quiz from the VIRI Edit.'],
  wq:    ['workout-quiz/', 'Find the workout that fits you with a free one-minute quiz.'],
  pick:  ['read/pick-a-card/', 'Pick a card and answer one of 24 free end-of-year reflection questions.'],
  chk:   ['read/december-checklist/', 'A gentler December, one small activity at a time. Free checklist.'],
  tools: ['tools/', 'Free planners, quizzes and printables from the VIRI Edit.'],
  sub:   ['subscribe/', 'A free Sunday newsletter for women in their 20s, from the VIRI Edit.'],
}

S = :mini_script; G = :mini_garamond; C = :mini_caps; M = :mini_mix; TOP = :mini_top; FR = :mini_frame
# [template, palette, fields, dest, board, title, tagline, keywords]
GROUPS = {
  slow: [
    [S,  :cream,    { quote: 'slow morning' },                                   :sub,   :slow,     'Slow Morning | Cozy Coffee Aesthetic Quote', 'Coffee first, everything else second.', 'slow morning aesthetic, cozy coffee quote, slow living, morning routine'],
    [G,  :sand,     { quote: 'The best part of the day is the first quiet hour.' }, :print, :slow,  'The First Quiet Hour | Slow Morning Quote', 'Protect it if you can.', 'slow morning quote, quiet morning, morning routine aesthetic'],
    [C,  :oat,      { lines: ['COFFEE,', 'THEN THE WORLD'], size: 58 },          :tools, :slow,     'Coffee, Then the World | Slow Morning Aesthetic', 'A gentler way to start the day.', 'coffee aesthetic, slow morning, cozy morning quote'],
    [M,  :espresso, { caps: 'SLOW', script: 'saturdays' },                       :sub,   :slow,     'Slow Saturdays | Cozy Weekend Aesthetic', 'Nowhere to be, nothing to prove.', 'slow saturday, cozy weekend aesthetic, weekend reset'],
    [FR, :cream,    { quote: 'Light the candle. Start the day on purpose.' },    :plan,  :slow,     'Light the Candle, Start the Day on Purpose | Quote', 'Small rituals, big difference.', 'morning ritual quote, candle aesthetic, intentional living'],
  ],
  xmas: [
    [S,  :cocoa,    { quote: 'cozy season' },                                    :chk,   :xmas,     'Cozy Season | December Aesthetic Word', 'Settle in, it is the good part of the year.', 'cozy season aesthetic, december mood board, winter aesthetic'],
    [G,  :cream,    { quote: 'December is for slowing down, not catching up.' }, :chk,   :xmas,     'December Is for Slowing Down | Calm December Quote', 'Let this month be softer.', 'december quote, calm december, slow december, holiday stress'],
    [C,  :espresso, { lines: ['MERRY &', 'INTENTIONAL'], size: 62 },             :chk,   :xmas,     'Merry and Intentional | Christmas Aesthetic Quote', 'Do fewer things, enjoy them more.', 'intentional christmas, minimalist christmas aesthetic, calm holidays'],
    [M,  :sand,     { caps: 'HOLIDAY', script: 'slow down' },                    :chk,   :xmas,     'Holiday, Slow Down | Calm Christmas Quote', 'Nothing here needs to be perfect.', 'calm christmas, holiday slow down, cozy christmas quote'],
    [TOP,:oat,      { quote: 'Make this month feel like a snow globe: quiet and glowing.' }, :chk, :xmas, 'Quiet and Glowing | Winter Aesthetic Quote', 'Candles, lamps, nowhere to rush.', 'winter aesthetic quote, snow globe aesthetic, cozy december'],
  ],
  books: [
    [S,  :sand,     { quote: 'one more chapter' },                               :sub,   :books,    'One More Chapter | Cozy Reading Aesthetic', 'The best kind of bedtime negotiation.', 'cozy reading aesthetic, one more chapter, book lover quote'],
    [G,  :cream,    { quote: 'A good book is a quiet kind of travel.' },         :pick,  :books,    'A Good Book Is a Quiet Kind of Travel | Reading Quote', 'No passport required.', 'reading quote, book lover aesthetic, bookish quote'],
    [C,  :cocoa,    { lines: ['READ', 'SOMETHING SLOW'], size: 60 },             :sub,   :books,    'Read Something Slow | Cozy Winter Reading Quote', 'Put the phone in another room.', 'winter reading list, slow reading, cozy reading quote'],
    [M,  :cream,    { caps: 'BOOKS &', script: 'blankets' },                     :sub,   :books,    'Books and Blankets | Cozy Reading Aesthetic', 'The winter uniform.', 'books and blankets, cozy reading nook, winter reading aesthetic'],
    [FR, :oat,      { quote: 'Tea, a blanket and a book you cannot put down.' }, :sub,   :books,    'Tea, a Blanket and a Book | Cozy Evening Quote', 'Your whole plan for tonight.', 'cozy evening aesthetic, tea and books, slow evening quote'],
  ],
  yoga: [
    [S,  :oat,      { quote: 'stretch' },                                        :wq,    :yoga,     'Stretch | Yoga Aesthetic One Word', 'Ten minutes is enough to feel different.', 'yoga aesthetic, stretch quote, morning stretch, wellness'],
    [G,  :sand,     { quote: 'Move your body like you like it.' },               :wq,    :yoga,     'Move Your Body Like You Like It | Wellness Quote', 'Movement should feel good.', 'movement quote, wellness aesthetic, joyful movement'],
    [C,  :cream,    { lines: ['STRONG,', 'NOT RUSHED'], size: 64 },              :wq,    :yoga,     'Strong, Not Rushed | Pilates Aesthetic Quote', 'Slow reps count.', 'pilates aesthetic, strength quote, slow strength'],
    [M,  :cocoa,    { caps: 'PILATES', script: 'mornings' },                     :wq,    :yoga,     'Pilates Mornings | Slow Strength Aesthetic', 'Find the movement that fits you.', 'pilates mornings, morning workout aesthetic, slow strength'],
    [TOP,:cream,    { quote: 'Ten minutes of movement still counts.' },          :wq,    :yoga,     'Ten Minutes Still Counts | Fitness Motivation Quote', 'Short and consistent beats long and rare.', 'ten minute workout, fitness motivation quote, small workouts'],
  ],
  thatgirl: [
    [S,  :espresso, { quote: 'reset' },                                          :print, :thatgirl, 'Reset | Sunday Reset Aesthetic Word', 'Water, a walk, a plan. Start there.', 'sunday reset, that girl routine, reset aesthetic'],
    [G,  :cream,    { quote: 'Plan the week on Sunday, thank yourself on Friday.' }, :plan, :thatgirl, 'Plan the Week on Sunday | Weekly Reset Quote', 'Future you will notice.', 'sunday planning, weekly reset quote, that girl planner'],
    [C,  :sand,     { lines: ['WALK. WRITE.', 'PLAN. REPEAT.'], size: 52 },      :tools, :thatgirl, 'Walk, Write, Plan, Repeat | Healthy Routine Quote', 'A simple routine you can keep.', 'healthy routine, that girl habits, simple routine'],
    [M,  :oat,      { caps: 'THAT GIRL', script: 'routine' },                    :print, :thatgirl, 'That Girl Routine | Healthy Habits Aesthetic', 'Realistic, not perfect.', 'that girl routine, healthy habits aesthetic, realistic wellness'],
  ],
}

# round-robin across boards so neighbours differ
order = []
queues = GROUPS.values.map(&:dup)
until queues.all?(&:empty?)
  queues.each { |q| order << q.shift unless q.empty? }
end
raise "row count #{order.size}" unless order.size == 24

SLOTS = [[5, 30], [11, 0], [15, 0], [20, 0]]   # ET
rows = []; sheet = []
order.each_with_index do |(tpl, pal, f, dest, board, title, tag, kw), idx|
  n = 344 + idx
  day = idx / 4; slot = SLOTS[idx % 4]
  at = Time.utc(2026, 11, 30) + day * 86400 + (slot[0] + 5) * 3600 + slot[1] * 60
  p = { pal: pal }.merge(f)
  base = File.join(OUT, "pin-#{n}")
  File.write("#{base}.html", head + send("t_#{tpl}", p) + "</body></html>\n")
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=7000', '--allow-file-access-from-files',
         '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL)
  system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL)
  path, cta = D[dest]
  desc = "#{tag} #{cta}"
  rows << [title[0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", BOARDS[board], '', desc[0, 500],
           "https://vitalityritual.org/#{path}?from=pinterest&pin=#{n}", at.strftime('%Y-%m-%dT%H:%M:%S'), kw]
  sheet << %(<figure><img src="file://#{base}.png" width=200><figcaption>#{n} · #{dest} · #{BOARDS[board][0, 18]} · #{(at - 5 * 3600).strftime('%a %b %-d %-l:%M%p')}</figcaption></figure>)
end
HDR = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
%w[a b].each_with_index do |l, k|
  CSV.open(File.join(__dir__, "batch14-#{l}.csv"), 'w') { |csv| csv << HDR; rows[k * 12, 12].each { |r| csv << r } }
end
f = File.join(__dir__, 'batch14-sheet-1')
File.write("#{f}.html", %(<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:1260px;background:#efe9e1;font-family:Georgia;display:grid;grid-template-columns:repeat(6,200px);gap:10px;padding:10px}figure{margin:0}figcaption{font-size:11px;color:#555}img{display:block}</style></head><body>#{sheet.join}</body></html>))
system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--window-size=1280,1080', "--screenshot=#{f}.png", "file://#{f}.html", out: File::NULL, err: File::NULL)
puts "ok #{rows.size}"
