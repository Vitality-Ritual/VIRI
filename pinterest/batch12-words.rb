# encoding: utf-8
# Pinterest batch 12 (28 Nov 2026): 72 simple inspirational word / one-line pins (224-295), the minimal
# style that is already getting traction (Progress Over Perfection, Stop Waiting for the Perfect Time...).
# Every line is original (no quotes from other people). Each pin links to something that captures an email
# or to an article. 6 a day from Sun Nov 29 (evening-heavy), mixed formats and palettes, spread over boards.
# Output: out/pin-224..295.png, website/pins/*.jpg, batch12-a..f.csv (12 pins each), batch12-sheet-*.png
#   ruby pinterest/batch12-words.rb
require 'csv'
require 'time'
src = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')
eval(src[0...src.index('only = ARGV')].sub("require_relative 'pins-data'", "require File.join(__dir__, 'pins-data')").gsub('__dir__', "'#{__dir__}'"), binding, File.join(__dir__, 'make-pins.rb'))
WEB = File.join(ROOT, 'website')
BOARDS[:quotes] = 'Aesthetic Quotes & Daily Mantras'

D = {
  print: ['printable/', 'Free winter arc habit tracker printable from the VIRI Edit.'],
  plan:  ['read/winter-arc-planner/', 'Build a free one-page winter arc plan in about a minute.'],
  quiz:  ['quiz/', 'Take the free one-minute winter arc quiz from the VIRI Edit.'],
  wq:    ['workout-quiz/', 'Find the workout that fits you with a free one-minute quiz.'],
  guide: ['read/ultimate-guide-2027/', 'Part of the free nine-step 2027 guide from the VIRI Edit.'],
  pick:  ['read/pick-a-card/', 'Pick a card and answer one of 24 free end-of-year reflection questions.'],
  chk:   ['read/december-checklist/', 'A gentler December, one small activity at a time. Free checklist.'],
  tools: ['tools/', 'Free planners, quizzes and printables from the VIRI Edit.'],
  sub:   ['subscribe/', 'A free Sunday newsletter for women in their 20s, from the VIRI Edit.'],
  t23:   ['read/turning-23/', 'From 23 Things I’ve Learned So Far on the VIRI Edit.'],
  busy:  ['read/busy-personality-trait/', 'From the VIRI Edit: what changed when I stopped saying I’m so busy.'],
  save:  ['read/saving-money/', 'More small habits that add up, from the VIRI Edit.'],
}

# [template, palette, fields, dest, board, title, tagline, keywords]
S = :mini_script; G = :mini_garamond; C = :mini_caps; M = :mini_mix; TOP = :mini_top; FR = :mini_frame
ROWS = [
  # ---- single words and short phrases in the script (24)
  [S, :cocoa,    { quote: 'begin again' },        :plan,  :arc,      'Begin Again | Fresh Start Quote', 'You are allowed to start over as many times as you need.', 'fresh start quote, begin again, new beginning quote, winter arc'],
  [S, :oat,      { quote: 'soft power' },         :sub,   :quotes,   'Soft Power | Feminine Strength Aesthetic Quote', 'Strength does not have to be loud.', 'soft power, feminine energy quote, aesthetic quote, quiet strength'],
  [S, :cream,    { quote: 'steady' },             :print, :arc,      'Steady | One Word Motivation for Your Winter Arc', 'Not fast. Not perfect. Steady.', 'one word motivation, winter arc, steady, consistency quote'],
  [S, :sand,     { quote: 'enough' },             :sub,   :quotes,   'Enough | One Word Affirmation Aesthetic', 'A small word to keep on your mood board.', 'one word affirmation, enough, aesthetic quote, self worth'],
  [S, :espresso, { quote: 'slow down' },          :pick,  :wellness, 'Slow Down | Calm Winter Aesthetic Quote', 'A reminder for the busiest part of the year.', 'slow down quote, calm aesthetic, winter slow living, self care'],
  [S, :cream,    { quote: 'show up' },            :print, :arc,      'Show Up | Discipline Quote for Your Winter Arc', 'Some days that is the whole plan.', 'discipline quote, show up, winter arc, habit quote'],
  [S, :oat,      { quote: 'gentle' },             :chk,   :wellness, 'Gentle | One Word for a Calmer December', 'Be gentle with the month and with yourself.', 'december aesthetic, gentle, calm december, self care quote'],
  [S, :cocoa,    { quote: 'momentum' },           :plan,  :arc,      'Momentum | Motivational Word for Your 2027 Goals', 'It builds quietly, one small day at a time.', 'momentum quote, 2027 goals, motivation, habit building'],
  [S, :espresso, { quote: 'ritual' },             :sub,   :quotes,   'Ritual | Aesthetic Word for Your Daily Routine', 'Ordinary things, done on purpose.', 'daily ritual, morning routine aesthetic, ritual quote'],
  [S, :sand,     { quote: 'bloom' },              :quiz,  :quotes,   'Bloom | One Word Aesthetic Quote', 'Even in winter, something is growing.', 'bloom quote, growth aesthetic, one word quote, winter'],
  [S, :cream,    { quote: 'ease' },               :pick,  :wellness, 'Ease | A Word for a Softer Season', 'You can move forward without forcing it.', 'ease quote, soft life, slow living, winter wellness'],
  [S, :oat,      { quote: 'glow' },               :quiz,  :quotes,   'Glow | Winter Glow Up One Word Aesthetic', 'The best glow up is how you feel.', 'glow up aesthetic, winter glow up, one word aesthetic'],
  [S, :cocoa,    { quote: 'patience' },           :plan,  :arc,      'Patience | Motivation for Slow Progress', 'Good things are built, not rushed.', 'patience quote, slow progress, motivation, winter arc'],
  [S, :espresso, { quote: 'quiet confidence' },   :sub,   :quotes,   'Quiet Confidence | Aesthetic Quote for Your 20s', 'No announcement needed.', 'quiet confidence, aesthetic quote, women in their 20s'],
  [S, :cream,    { quote: 'new chapter' },        :guide, :arc,      'New Chapter | 2027 Fresh Start Aesthetic', 'Start it before January if you want to.', '2027 fresh start, new chapter quote, new year aesthetic'],
  [S, :sand,     { quote: 'trust yourself' },      :sub,   :quotes,   'Trust Yourself | Affirmation for Your 20s', 'You know more than you think you do.', 'trust yourself, affirmation, 20s advice, self confidence'],
  [S, :oat,      { quote: 'lighter' },            :chk,   :wellness, 'Lighter | A Word for Your December Reset', 'Let go of one thing that is weighing on you this month.', 'december reset, lighter, letting go, winter reset'],
  [S, :cocoa,    { quote: 'rested' },             :pick,  :wellness, 'Rested | A Wellness Word for Winter', 'Rest is not a reward. It is part of the plan.', 'rest quote, wellness aesthetic, winter rest, self care'],
  [S, :espresso, { quote: 'focus' },              :print, :arc,      'Focus | One Word Quote for Your Goals Board', 'Fewer things, done properly.', 'focus quote, goals board, one word, winter goals'],
  [S, :cream,    { quote: 'be present' },         :pick,  :wellness, 'Be Present | Mindful Aesthetic Quote', 'The year is almost over. Look up.', 'be present, mindful quote, year end reflection, aesthetic'],
  [S, :sand,     { quote: 'worth it' },           :wq,    :wellness, 'Worth It | Workout Motivation Aesthetic', 'The workout you did not feel like doing usually is.', 'workout motivation, fitness aesthetic, worth it, gym quote'],
  [S, :oat,      { quote: 'kind to yourself' },   :chk,   :wellness, 'Kind to Yourself | Self Care Quote for December', 'The holidays are easier when you start with this.', 'self care quote, december self care, kind to yourself'],
  [S, :cocoa,    { quote: 'one step' },           :tools, :arc,      'One Step | Small Steps Quote for Your Goals', 'You only have to take the next one.', 'small steps quote, goal setting, motivation, one step at a time'],
  [S, :espresso, { quote: 'homecoming' },         :sub,   :quotes,   'Homecoming | Cozy Winter Aesthetic Word', 'Build a life you are glad to come home to.', 'cozy winter aesthetic, home quote, cozy season'],
  # ---- tracked caps lines (12)
  [C, :cream,    { lines: ['CONSISTENCY', 'OVER INTENSITY'], size: 56 },            :print, :arc,      'Consistency Over Intensity | Habit Quote', 'The boring middle is where it works.', 'consistency over intensity, habit quote, winter arc, motivation'],
  [C, :espresso, { lines: ['SMALL STEPS,', 'EVERY DAY'], size: 58 },                :plan,  :arc,      'Small Steps, Every Day | Goal Setting Quote', 'A winter plan made of small things.', 'small steps quote, goal setting quote, daily habits'],
  [C, :sand,     { lines: ['SHOW UP FOR', 'FUTURE YOU'], size: 56 },                :guide, :arc,      'Show Up for Future You | 2027 Motivation Quote', 'Start planning your 2027 now, kindly.', '2027 motivation, future you quote, new year goals'],
  [C, :oat,      { lines: ['QUIET DAYS', 'COUNT TOO'], size: 60 },                  :sub,   :quotes,   'Quiet Days Count Too | Gentle Motivation Quote', 'Not every day has to be a big one.', 'gentle motivation, quiet days, slow progress'],
  [C, :cocoa,    { lines: ['SLOW MORNINGS,', 'STRONG WEEKS'], size: 54 },           :print, :wellness, 'Slow Mornings, Strong Weeks | Routine Quote', 'The first hour sets the tone.', 'slow mornings, morning routine quote, weekly reset'],
  [C, :cream,    { lines: ['REST, THEN', 'RETURN'], size: 64 },                     :pick,  :wellness, 'Rest, Then Return | Recovery Quote', 'You come back better after a pause.', 'rest quote, recovery, burnout prevention, wellness quote'],
  [C, :espresso, { lines: ['START WHERE', 'YOU ARE'], size: 62 },                   :plan,  :arc,      'Start Where You Are | Beginner Motivation Quote', 'You do not need the perfect setup.', 'start where you are, beginner motivation, fresh start quote'],
  [C, :sand,     { lines: ['THIS SEASON', 'IS FOR YOU'], size: 58 },                :chk,   :quotes,   'This Season Is for You | Winter Aesthetic Quote', 'Make the cold months yours.', 'winter aesthetic quote, season of me, cozy season'],
  [C, :oat,      { lines: ['KEEP IT SIMPLE'], size: 64 },                           :tools, :arc,      'Keep It Simple | Minimalist Goal Quote', 'One planner. One habit. One page.', 'keep it simple, minimalist goals, simple habits'],
  [C, :cocoa,    { lines: ['BUILD A LIFE', 'YOU LOVE COMING HOME TO'], size: 46 },  :sub,   :postgrad, 'Build a Life You Love Coming Home To | 20s Quote', 'For the hours around your 9-to-5.', 'build a life you love, 20s quote, post grad life'],
  [C, :cream,    { lines: ['DISCIPLINE IS', 'SELF CARE'], size: 56 },               :wq,    :wellness, 'Discipline Is Self Care | Fitness Motivation Quote', 'The routine is the kind part.', 'discipline quote, self care motivation, fitness quote'],
  [C, :espresso, { lines: ['MAKE PLANS THAT', 'SURVIVE A BAD WEEK'], size: 46 },    :guide, :arc,      'Plans That Survive a Bad Week | Goal Setting Quote', 'Goals for your worst week, not your best one.', 'goal setting quote, realistic goals, 2027 planning'],
  # ---- one sentence in serif (24)
  [G, :cream,    { quote: 'You do not need a new year to begin.' },                 :guide, :arc,      'You Do Not Need a New Year to Begin | Fresh Start Quote', 'December works just fine.', 'fresh start quote, new year quote, start now'],
  [G, :sand,     { quote: 'Small habits are quiet promises to yourself.' },         :print, :arc,      'Small Habits Are Quiet Promises | Habit Quote', 'Keep a few of them this winter.', 'habit quote, small habits, promises to yourself'],
  [FR, :oat,     { quote: 'A calm morning is a kind of wealth.' },                  :sub,   :quotes,   'A Calm Morning Is a Kind of Wealth | Morning Quote', 'Protect the first hour of your day.', 'calm morning quote, morning routine, slow living'],
  [G, :cocoa,    { quote: 'Do it tired. Do it anyway. Then rest.' },                :wq,    :wellness, 'Do It Tired, Do It Anyway | Workout Quote', 'Then rest without guilt.', 'workout motivation quote, discipline, rest day quote'],
  [TOP, :cream,  { quote: 'Your pace is allowed to be your own.' },                 :sub,   :quotes,   'Your Pace Is Allowed to Be Your Own | Gentle Quote', 'Comparison is a thief in the winter, too.', 'your own pace quote, gentle reminder, comparison quote'],
  [G, :espresso, { quote: 'Some seasons are for building. Some are for resting.' }, :plan,  :arc,      'Some Seasons Are for Building, Some for Resting | Quote', 'Know which one you are in.', 'seasons of life quote, winter rest, building season'],
  [G, :sand,     { quote: 'Good habits are boring on purpose.' },                   :print, :arc,      'Good Habits Are Boring on Purpose | Habit Quote', 'That is how they last.', 'good habits quote, boring habits, consistency'],
  [FR, :cream,   { quote: 'You are not behind. You are on your own timeline.' },    :sub,   :postgrad, 'You Are Not Behind | Reminder for Your 20s', 'A note for the girl comparing her life to a feed.', 'not behind quote, 20s reminder, own timeline'],
  [G, :oat,      { quote: 'Romanticize your rest as much as your grind.' },         :pick,  :wellness, 'Romanticize Your Rest | Wellness Aesthetic Quote', 'The quiet parts count.', 'romanticize rest, wellness quote, slow living'],
  [TOP, :cocoa,  { quote: 'Let the winter be slow.' },                              :chk,   :wellness, 'Let the Winter Be Slow | Cozy Season Quote', 'Not every season is for hustle.', 'winter slow living, cozy season quote, slow winter'],
  [G, :cream,    { quote: 'Be the friend who texts first.' },                       :t23,   :postgrad, 'Be the Friend Who Texts First | Friendship Quote', 'Adult friendships take a little effort.', 'friendship quote, text first, adult friendships'],
  [FR, :espresso, { quote: 'Money habits are self care too.' },                     :save,  :money,    'Money Habits Are Self Care Too | Saving Money Quote', 'Future you says thank you.', 'saving money quote, money habits, 20s finance'],
  [G, :sand,     { quote: 'Showing up imperfectly still counts.' },                 :print, :arc,      'Showing Up Imperfectly Still Counts | Consistency Quote', 'Done messy beats postponed.', 'consistency quote, imperfect progress, show up'],
  [TOP, :oat,    { quote: 'December is a month, not a deadline.' },                 :chk,   :wellness, 'December Is a Month, Not a Deadline | Calm Quote', 'Take the pressure off the last few weeks.', 'december quote, calm december, holiday stress'],
  [G, :cream,    { quote: 'Look back kindly before you look ahead.' },              :pick,  :wellness, 'Look Back Kindly | End of Year Reflection Quote', 'Then look ahead.', 'end of year reflection, year in review quote, new year'],
  [FR, :cocoa,   { quote: 'Choose one thing and do it well today.' },               :tools, :arc,      'Choose One Thing and Do It Well | Focus Quote', 'The rest can wait.', 'focus quote, one thing a day, productivity quote'],
  [G, :espresso, { quote: 'Fall in love with the routine, not the result.' },       :plan,  :arc,      'Fall in Love With the Routine | Habit Quote', 'The result follows.', 'routine quote, habit building, love the process'],
  [G, :sand,     { quote: 'You can be ambitious and gentle with yourself.' },       :sub,   :quotes,   'Ambitious and Gentle | Quote for Overachievers', 'You are allowed to be both.', 'ambitious and gentle, overachiever quote, soft ambition'],
  [TOP, :cream,  { quote: 'Leave the day better than you found it.' },              :sub,   :quotes,   'Leave the Day Better Than You Found It | Daily Quote', 'A small goal for tonight.', 'daily mantra, evening reflection quote, gratitude'],
  [G, :oat,      { quote: 'A little progress is still progress.' },                 :print, :arc,      'A Little Progress Is Still Progress | Motivation Quote', 'Tick the small thing off.', 'progress quote, small progress, motivation'],
  [FR, :espresso, { quote: 'Your energy is worth protecting.' },                    :busy,  :career,   'Your Energy Is Worth Protecting | Boundaries Quote', 'Busy is not a personality.', 'boundaries quote, protect your energy, work life balance'],
  [G, :cocoa,    { quote: 'Winter is for becoming, quietly.' },                     :plan,  :arc,      'Winter Is for Becoming | Winter Arc Aesthetic Quote', 'A soft winter arc is still a winter arc.', 'winter arc quote, winter aesthetic, becoming'],
  [TOP, :sand,   { quote: 'Do the thing you said you would do.' },                  :wq,    :wellness, 'Do the Thing You Said You Would Do | Discipline Quote', 'Trust yourself again, one promise at a time.', 'discipline quote, keep promises, self trust'],
  [G, :cream,    { quote: 'Start the habit before you feel ready.' },               :quiz,  :arc,      'Start Before You Feel Ready | Habit Quote', 'You will not feel ready.', 'start before ready, habit quote, new habit'],
  # ---- caps over script (12)
  [M, :cream,    { caps: 'SOFT MORNINGS', script: 'slow starts' },                  :print, :wellness, 'Soft Mornings, Slow Starts | Morning Routine Aesthetic', 'A gentler way to begin the day.', 'morning routine aesthetic, soft mornings, slow living'],
  [M, :espresso, { caps: 'THIS WINTER', script: 'I choose peace' },                 :chk,   :quotes,   'This Winter I Choose Peace | Cozy Winter Quote', 'A season intention.', 'winter intention, choose peace, cozy winter quote'],
  [M, :cocoa,    { caps: 'BUILD YOUR', script: 'ritual' },                          :plan,  :arc,      'Build Your Ritual | Daily Routine Quote', 'One small ritual, then another.', 'build a ritual, daily routine, habit quote'],
  [M, :sand,     { caps: 'DAILY', script: 'discipline' },                           :print, :arc,      'Daily Discipline | Winter Arc Motivation', 'Boring. Effective. Yours.', 'daily discipline, winter arc motivation, habits'],
  [M, :oat,      { caps: 'DEAR DECEMBER', script: 'be gentle' },                    :chk,   :wellness, 'Dear December, Be Gentle | December Aesthetic Quote', 'Slow and steady into the new year.', 'dear december, december aesthetic, gentle december'],
  [M, :cream,    { caps: 'MORE', script: 'consistency' },                           :tools, :arc,      'More Consistency | Goal Aesthetic for 2027', 'Less pressure, more consistency.', 'consistency, 2027 goals, goal aesthetic, habit'],
  [M, :espresso, { caps: 'YOUR 2027', script: 'word' },                             :guide, :arc,      'Your 2027 Word | Word of the Year Inspiration', 'Find it with a free generator.', 'word of the year 2027, one word 2027, new year word'],
  [M, :cocoa,    { caps: 'COZY', script: 'consistency' },                           :print, :arc,      'Cozy Consistency | Winter Habit Aesthetic', 'Habits that fit a soft winter.', 'cozy consistency, winter habits, cozy aesthetic'],
  [M, :sand,     { caps: 'WINTER ARC', script: 'mindset' },                         :quiz,  :arc,      'Winter Arc Mindset | Aesthetic Reminder', 'Progress and consistency, not perfection.', 'winter arc mindset, winter arc quote, aesthetic'],
  [M, :oat,      { caps: 'EARLY MORNINGS', script: 'worth it' },                    :wq,    :wellness, 'Early Mornings Are Worth It | Morning Workout Quote', 'Future you will thank you.', 'early morning workout quote, morning motivation, 5am club'],
  [M, :cream,    { caps: 'THE LONG RUN', script: 'wins' },                          :wq,    :run,      'The Long Run Wins | Running Motivation Quote', 'Slow, steady, strong.', 'running motivation, long run quote, marathon quote'],
  [M, :espresso, { caps: 'NEW YEAR', script: 'softer me' },                         :guide, :arc,      'New Year, Softer Me | 2027 Intention Quote', 'An intention for next year.', '2027 intention, new year quote, soft life, new year goals'],
]
raise "row count #{ROWS.size}" unless ROWS.size == 72

# interleave the formats so neighbours differ: script, serif, caps, serif, script, mix
script = ROWS[0, 24]; caps = ROWS[24, 12]; serif = ROWS[36, 24]; mix = ROWS[60, 12]
order = []
12.times do |d|
  order << script[d * 2] << serif[d * 2] << caps[d] << serif[d * 2 + 1] << script[d * 2 + 1] << mix[d]
end
raise 'lost rows' unless order.compact.size == 72 && order.uniq.size == 72

# 6 a day (ET): 6:30, 10:30, 13:30, 17:00, 21:00, 22:30; the csv times are UTC like batch 11
SLOTS = [[6, 30], [10, 30], [13, 30], [17, 0], [21, 0], [22, 30]]
rows = []; sheet = []
order.each_with_index do |(tpl, pal, f, dest, board, title, tag, kw), idx|
  n = 224 + idx
  day = idx / 6; slot = SLOTS[idx % 6]
  at = Time.utc(2026, 11, 29) + day * 86400 + (slot[0] + 5) * 3600 + slot[1] * 60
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
  sheet << %(<figure><img src="file://#{base}.png" width=200><figcaption>#{n} · #{dest} · #{(at - 5 * 3600).strftime('%a %b %-d %-l:%M%p')}</figcaption></figure>)
end
HDR = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
%w[a b c d e f].each_with_index do |l, k|
  CSV.open(File.join(__dir__, "batch12-#{l}.csv"), 'w') { |csv| csv << HDR; rows[k * 12, 12].each { |r| csv << r } }
end
sheet.each_slice(36).each_with_index do |s, k|
  f = File.join(__dir__, "batch12-sheet-#{k + 1}")
  File.write("#{f}.html", %(<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:1260px;background:#efe9e1;font-family:Georgia;display:grid;grid-template-columns:repeat(6,200px);gap:10px;padding:10px}figure{margin:0}figcaption{font-size:11px;color:#555}img{display:block}</style></head><body>#{s.join}</body></html>))
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--window-size=1280,1480', "--screenshot=#{f}.png", "file://#{f}.html", out: File::NULL, err: File::NULL)
end
puts "ok #{rows.size}"
