# encoding: utf-8
# Pinterest batch 19 (25 Dec 2026): 54 text-only bridge pins (639-692), French Blue + cream, until Margaret's next photos.
# Every line is original. Output: out/pin-N.png, website/pins/pin-N.jpg, pool-2026-12-25.csv, batch19-sheet.png
#   ruby -E UTF-8:UTF-8 pinterest/batch19-text.rb
require 'csv'
require 'time'
src = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')
eval(src[0...src.index('only = ARGV')].sub("require_relative 'pins-data'", "require File.join(__dir__, 'pins-data')").gsub('__dir__', "'#{__dir__}'"), binding, File.join(__dir__, 'make-pins.rb'))
WEB = File.join(ROOT, 'website')
B = {
  slow: 'Slow Mornings & Cozy Aesthetic', xmas: 'Christmas Aesthetic & December Mood Board',
  books: 'Books, Coffee & Cozy Reading', yoga: 'Yoga, Pilates & Wellness Aesthetic',
  thatgirl: 'That Girl Routines & Healthy Habits', quotes: 'Aesthetic Quotes & Daily Mantras',
  arc: 'Winter Arc Plans & Goal Setting', habits: 'Healthy Habits & Wellness',
}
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
  quotes: [
    [S,  :cream,    { quote: 'begin again' },                                         :pick,  :quotes, 'Begin Again | New Year Aesthetic Quote', 'Every Monday is a small second chance.', 'begin again quote, new year quote, fresh start aesthetic'],
    [G,  :oat,      { quote: 'You do not have to earn a fresh start. You just have to take one.' }, :pick, :quotes, 'You Do Not Have to Earn a Fresh Start | Quote', 'Start where you are.', 'fresh start quote, new beginnings, new year mindset'],
    [C,  :cocoa,    { lines: ['BE KIND TO', 'FUTURE YOU'], size: 62 },                :plan,  :quotes, 'Be Kind to Future You | Daily Mantra', 'Make tomorrow a little easier.', 'daily mantra, future you quote, self care quote'],
    [M,  :sand,     { caps: 'SMALL', script: 'steps count' },                         :print, :quotes, 'Small Steps Count | Motivation Quote Aesthetic', 'Progress is allowed to be quiet.', 'small steps quote, motivation aesthetic, daily mantra'],
    [TOP,:cream,    { quote: 'Good things are built slowly and then all at once.' }, :quiz,  :quotes, 'Good Things Are Built Slowly | Quote Aesthetic', 'Keep going, quietly.', 'slow progress quote, consistency quote, aesthetic mantra'],
    [FR, :espresso, { quote: 'Today, choose the version of you that keeps promises.' }, :print, :quotes, 'Keep Promises to Yourself | Daily Mantra', 'Start with one small promise.', 'self trust quote, discipline quote, daily mantra'],
  ],
  arc: [
    [S,  :espresso, { quote: 'winter arc' },                                          :plan,  :arc, 'Winter Arc | Aesthetic Word and Free Planner', 'Your plan fits on one page.', 'winter arc, winter arc planner, winter arc aesthetic'],
    [G,  :cream,    { quote: 'A winter arc is just a few boring habits, kept.' },    :print, :arc, 'A Winter Arc Is a Few Boring Habits | Quote', 'Boring works.', 'winter arc quote, winter arc habits, consistency'],
    [C,  :oat,      { lines: ['THE QUIET', 'GLOW UP'], size: 70 },                   :quiz,  :arc, 'The Quiet Glow Up | Winter Arc Aesthetic', 'Find out what your winter arc needs.', 'quiet glow up, winter arc aesthetic, glow up era'],
    [M,  :cocoa,    { caps: 'WINTER', script: 'era' },                               :plan,  :arc, 'Winter Era | Winter Arc Goal Setting', 'Plan it before it starts.', 'winter era, winter arc goals, new season goals'],
    [TOP,:sand,     { quote: 'Pick three things. Do them every day. That is the whole arc.' }, :print, :arc, 'Pick Three Things | Winter Arc Plan Quote', 'A tracker makes it easier.', 'winter arc plan, habit tracker, three habits'],
    [FR, :cream,    { quote: 'Do not wait for January. Start the arc this week.' }, :plan,  :arc, 'Start the Arc This Week | Winter Arc Motivation', 'One page. One week. Go.', 'winter arc motivation, start now, january goals'],
  ],
  xmas: [
    [S,  :cocoa,    { quote: 'the quiet week' },                                      :pick,  :xmas, 'The Quiet Week | Between Christmas and New Year', 'The best week for a reset.', 'week between christmas and new year, quiet week, year end reset'],
    [G,  :cream,    { quote: 'The days between the holidays are for looking back and gently looking ahead.' }, :pick, :xmas, 'Between the Holidays | Year End Reflection Quote', 'Take a card and a minute.', 'year end reflection, end of year quote, reflect on the year'],
    [C,  :espresso, { lines: ['CLOSE THE', 'YEAR WELL'], size: 66 },                 :pick,  :xmas, 'Close the Year Well | End of Year Reflection', 'One question at a time.', 'end of year reflection, close the year, year in review'],
    [M,  :oat,      { caps: 'LEFTOVERS &', script: 'new plans' },                    :sub,   :xmas, 'Leftovers and New Plans | Holiday Week Aesthetic', 'A Sunday note for the week ahead.', 'holiday week aesthetic, cozy week, new year plans'],
    [TOP,:sand,     { quote: 'You are allowed to rest before you reinvent yourself.' }, :sub, :xmas, 'Rest Before You Reinvent Yourself | Quote', 'Nobody starts a new year tired and wins.', 'rest quote, new year reset, holiday rest'],
    [FR, :cream,    { quote: 'Let the year end the way you would like to start the next one: calm.' }, :chk, :xmas, 'End the Year Calm | December Quote', 'A gentler finish to December.', 'calm december, end of year quote, new year calm'],
  ],
  slow: [
    [S,  :cream,    { quote: 'slow start' },                                          :sub,   :slow, 'Slow Start | Cozy Morning Aesthetic Word', 'Wake up before the day does.', 'slow start, cozy morning, slow living aesthetic'],
    [G,  :sand,     { quote: 'There is no prize for starting the day in a rush.' },  :tools, :slow, 'No Prize for a Rushed Morning | Slow Living Quote', 'Give yourself the extra ten minutes.', 'slow living quote, calm morning, morning routine'],
    [C,  :cocoa,    { lines: ['MORNINGS,', 'ON PURPOSE'], size: 62 },                :plan,  :slow, 'Mornings, on Purpose | Morning Routine Aesthetic', 'A small plan beats a big mood.', 'morning routine, intentional mornings, morning aesthetic'],
    [M,  :oat,      { caps: 'WARM', script: 'kitchen' },                              :sub,   :slow, 'Warm Kitchen Mornings | Cozy Aesthetic', 'Kettle on, phone down.', 'warm kitchen aesthetic, cozy morning, slow morning'],
    [TOP,:cream,    { quote: 'Open the curtains. Drink the water. Begin gently.' },  :print, :slow, 'Open the Curtains, Begin Gently | Morning Quote', 'Three small things count.', 'gentle morning, morning ritual quote, slow morning'],
    [FR, :espresso, { quote: 'A slow morning is a quiet kind of luxury.' },          :sub,   :slow, 'A Slow Morning Is a Quiet Luxury | Quote', 'Worth protecting.', 'slow morning quote, quiet luxury, cozy aesthetic'],
  ],
  books: [
    [S,  :sand,     { quote: 'new year, new tbr' },                                   :sub,   :books, 'New Year, New TBR | Bookish Aesthetic', 'Start the list. Finish the list. Or do not.', 'new year tbr, reading goals, bookish aesthetic'],
    [G,  :cream,    { quote: 'Reading is the cheapest way to feel like you went somewhere.' }, :sub, :books, 'Reading Is Cheap Travel | Book Lover Quote', 'Library card, best investment.', 'book lover quote, reading quote, cozy reading'],
    [C,  :espresso, { lines: ['READING', 'GOALS'], size: 74 },                       :tools, :books, 'Reading Goals for the New Year | Bookish Aesthetic', 'A realistic number is the right number.', 'reading goals, reading challenge, new year reading'],
    [M,  :cocoa,    { caps: 'COFFEE &', script: 'chapters' },                        :sub,   :books, 'Coffee and Chapters | Cozy Reading Aesthetic', 'The ideal Saturday.', 'coffee and chapters, cozy reading aesthetic, saturday reading'],
    [TOP,:oat,      { quote: 'Stop finishing books you are not enjoying.' },         :sub,   :books, 'Stop Finishing Books You Do Not Enjoy | Reading Tip', 'Permission granted.', 'reading tips, reading slump, book lover'],
    [FR, :cream,    { quote: 'Some books are meant to be read in one blanket-wrapped sitting.' }, :sub, :books, 'One Blanket-Wrapped Sitting | Cozy Reading Quote', 'Clear the afternoon.', 'cozy reading quote, blanket and book, winter reading'],
  ],
  yoga: [
    [S,  :oat,      { quote: 'breathe' },                                             :wq,    :yoga, 'Breathe | Yoga Aesthetic One Word', 'Start with three slow breaths.', 'yoga aesthetic, breathe quote, calm wellness'],
    [G,  :cream,    { quote: 'Strength is built in the boring middle of the routine.' }, :wq, :yoga, 'Strength Is Built in the Boring Middle | Quote', 'Keep showing up.', 'strength quote, fitness consistency, wellness quote'],
    [C,  :sand,     { lines: ['SLOW', 'STRONG'], size: 80 },                         :wq,    :yoga, 'Slow and Strong | Pilates Aesthetic', 'Controlled reps, calm mind.', 'slow strong, pilates aesthetic, controlled movement'],
    [M,  :cocoa,    { caps: 'YOGA', script: 'before work' },                          :wq,    :yoga, 'Yoga Before Work | Morning Movement Aesthetic', 'Fifteen minutes changes the day.', 'yoga before work, morning yoga, morning movement'],
    [TOP,:oat,      { quote: 'Find a workout you would still do on a Tuesday.' },    :wq,    :yoga, 'A Workout You Would Do on a Tuesday | Fitness Quote', 'The best one is the one you keep.', 'sustainable workout, fitness quote, find your workout'],
    [FR, :cream,    { quote: 'You do not need a new body for the new year. You need a routine you like.' }, :wq, :yoga, 'A Routine You Like | New Year Fitness Quote', 'Take the quiz, find your fit.', 'new year fitness, routine you like, healthy mindset'],
  ],
  thatgirl: [
    [S,  :espresso, { quote: 'fresh start' },                                         :print, :thatgirl, 'Fresh Start | That Girl Reset Aesthetic', 'Tidy, plan, begin.', 'fresh start aesthetic, that girl reset, new year routine'],
    [G,  :cream,    { quote: 'A tidy desk, a clear plan, one glass of water. Begin.' }, :plan, :thatgirl, 'Tidy Desk, Clear Plan | Reset Routine Quote', 'The smallest reset that works.', 'reset routine, productive morning, tidy desk aesthetic'],
    [C,  :cocoa,    { lines: ['HABITS', 'OVER MOOD'], size: 68 },                    :print, :thatgirl, 'Habits Over Mood | Healthy Routine Quote', 'Show up even when you are not feeling it.', 'habits over motivation, healthy habits quote, discipline'],
    [M,  :sand,     { caps: 'WEEKLY', script: 'reset' },                              :plan,  :thatgirl, 'Weekly Reset | That Girl Sunday Routine', 'Fifteen minutes every Sunday.', 'weekly reset, sunday reset routine, that girl'],
    [TOP,:oat,      { quote: 'Make your routine so simple you cannot argue with it.' }, :print, :thatgirl, 'A Routine You Cannot Argue With | Habit Quote', 'Smaller than you think.', 'simple routine, habit building, easy habits'],
    [FR, :cream,    { quote: 'Becoming her is mostly just doing the dull things consistently.' }, :print, :thatgirl, 'Becoming Her Is Doing the Dull Things | Quote', 'A free tracker helps.', 'becoming that girl, consistency quote, habit tracker'],
  ],
  habits: [
    [S,  :cream,    { quote: 'drink water' },                                         :print, :habits, 'Drink Water | Healthy Habits Aesthetic', 'The easiest first habit.', 'healthy habits, drink water, simple wellness'],
    [G,  :sand,     { quote: 'Sleep is not a reward for finishing everything.' },    :tools, :habits, 'Sleep Is Not a Reward | Wellness Quote', 'Protect the early night.', 'sleep quote, wellness aesthetic, healthy habits'],
    [C,  :espresso, { lines: ['WALK', 'EVERY DAY'], size: 74 },                      :print, :habits, 'Walk Every Day | Healthy Habit Aesthetic', 'Free tracker inside.', 'daily walk, healthy habits, walking aesthetic'],
    [M,  :oat,      { caps: 'ONE', script: 'good habit' },                            :print, :habits, 'One Good Habit | Habit Tracker Aesthetic', 'Pick one. Track it.', 'one good habit, habit tracker, habit building'],
    [TOP,:cocoa,    { quote: 'Healthy does not have to be a personality. It can just be Tuesday.' }, :tools, :habits, 'Healthy Can Just Be Tuesday | Wellness Quote', 'Normal and consistent wins.', 'realistic wellness, healthy lifestyle quote, balanced habits'],
    [FR, :cream,    { quote: 'Make the healthy choice the easy choice, and let it be boring.' }, :print, :habits, 'Make the Healthy Choice the Easy One | Habit Quote', 'Set it up once.', 'habit design, healthy choices, easy habits'],
  ],
  post: [
    [S,  :sand,     { quote: 'your twenties' },                                       :sub,   :quotes, 'Your Twenties | Aesthetic Word for Post-Grad Girls', 'Nobody has it figured out.', 'your twenties, post grad life, 20s aesthetic'],
    [G,  :cream,    { quote: 'You are not behind. You are just on your own timeline.' }, :sub, :quotes, 'You Are Not Behind | Twenties Quote', 'Read this on Sunday.', 'not behind quote, twenties quote, life timeline'],
    [C,  :cocoa,    { lines: ['A FULL-TIME', 'JOB & A LIFE'], size: 56 },            :sub,   :thatgirl, 'A Full-Time Job and a Life | Post-Grad Girl Aesthetic', 'A free Sunday note for both.', 'post grad life, working girl, 9 to 5 aesthetic'],
    [M,  :oat,      { caps: 'SUNDAY', script: 'scaries' },                           :sub,   :thatgirl, 'Sunday Scaries | Post-Grad Girl Routine', 'A little ritual helps.', 'sunday scaries, sunday routine, post grad routine'],
    [TOP,:espresso, { quote: 'Money, career, health: pick one this month and be a little better at it.' }, :sub, :arc, 'Pick One Thing This Month | Twenties Goals Quote', 'Small and specific wins.', 'monthly goals, twenties goals, self improvement'],
    [FR, :cream,    { quote: 'The goal is a life you do not need a vacation from.' }, :sub,   :quotes, 'A Life You Do Not Need a Vacation From | Quote', 'Build it a little each week.', 'life quote, work life balance, twenties life goals'],
  ],
}
order = []
queues = GROUPS.values.map(&:dup)
until queues.all?(&:empty?)
  queues.each { |q| order << q.shift unless q.empty? }
end
raise "row count #{order.size}" unless order.size == 54
banned = order.flatten.map(&:to_s).join(' ')
raise 'banned word' if banned =~ /soft/i

START = 639
rows = []; sheet = []
order.each_with_index do |(tpl, pal, f, dest, board, title, tag, kw), idx|
  n = START + idx
  p = { pal: pal }.merge(f)
  base = File.join(OUT, "pin-#{n}")
  File.write("#{base}.html", head + send("t_#{tpl}", p) + "</body></html>\n")
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=7000', '--allow-file-access-from-files',
         '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL)
  system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL)
  path, cta = D[dest]
  desc = "#{tag} #{cta}"
  rows << [title[0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", B[board], '', desc[0, 500],
           "https://vitalityritual.org/#{path}?from=pinterest&pin=#{n}", '2027-01-01T12:00:00', kw]
  sheet << %(<figure><img src="file://#{base}.png" width=200><figcaption>#{n}</figcaption></figure>)
end
HDR = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
CSV.open(File.join(__dir__, 'pool-2026-12-25.csv'), 'w') { |csv| csv << HDR; rows.each { |r| csv << r } }
f = File.join(__dir__, 'batch19-sheet')
File.write("#{f}.html", %(<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:1660px;background:#f4eee2;font-family:Georgia;display:grid;grid-template-columns:repeat(8,200px);gap:10px;padding:10px}figure{margin:0}figcaption{font-size:11px;color:#555}img{display:block}</style></head><body>#{sheet.join}</body></html>))
system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--window-size=1680,2200', "--screenshot=#{f}.png", "file://#{f}.html", out: File::NULL, err: File::NULL)
puts "ok #{rows.size}"
