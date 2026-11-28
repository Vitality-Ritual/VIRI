# encoding: utf-8
# Pinterest batch 13 (28 Nov 2026): 48 pins (296-343) in two more simple styles Margaret asked for:
#   - stacked repeating word ("consistency." x5, fading), our own take on a style she liked
#   - soft patterned backgrounds (hand-drawn stripes, waves, a ribbon bow, tone-on-tone botanicals) with one
#     line of text. Every background is drawn here as SVG (nothing copied from other creators' pins).
# All lines are original. 6 a day from Sat Dec 5, link to the free tools / articles like batch 12.
# Output: out/pin-296..343.png, website/pins/*.jpg, batch13-a..d.csv (12 each), batch13-sheet-*.png
#   ruby pinterest/batch13-backgrounds.rb
require 'csv'
require 'time'
src = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')
eval(src[0...src.index('only = ARGV')].sub("require_relative 'pins-data'", "require File.join(__dir__, 'pins-data')").gsub('__dir__', "'#{__dir__}'"), binding, File.join(__dir__, 'make-pins.rb'))
WEB = File.join(ROOT, 'website')
BOARDS[:quotes] = 'Aesthetic Quotes & Daily Mantras'

D = {
  print: ['printable/', 'Free winter arc habit tracker printable from the VIRI Edit.', 'winter arc printable, habit tracker, free printable'],
  plan:  ['read/winter-arc-planner/', 'Build a free one-page winter arc plan in about a minute.', 'winter arc planner, free planner, goal setting'],
  quiz:  ['quiz/', 'Take the free one-minute winter arc quiz from the VIRI Edit.', 'winter arc quiz, personality quiz, winter goals'],
  wq:    ['workout-quiz/', 'Find the workout that fits you with a free one-minute quiz.', 'workout quiz, fitness motivation, workout personality'],
  guide: ['read/ultimate-guide-2027/', 'Part of the free nine-step 2027 guide from the VIRI Edit.', '2027 goals, new year goals, word of the year'],
  pick:  ['read/pick-a-card/', 'Pick a card and answer one of 24 free end-of-year reflection questions.', 'end of year reflection, journal prompts, year in review'],
  chk:   ['read/december-checklist/', 'A gentler December, one small activity at a time. Free checklist.', 'december checklist, cozy december, december reset'],
  tools: ['tools/', 'Free planners, quizzes and printables from the VIRI Edit.', 'free planner, free printable, goal setting tools'],
  sub:   ['subscribe/', 'A free Sunday newsletter for women in their 20s, from the VIRI Edit.', 'sunday newsletter, lifestyle newsletter, wellness newsletter'],
}

# ---- drawn backgrounds (svg, 1000 x 1500) ----------------------------------------------------------
def svg(inner, bg)
  %(<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="1500" viewBox="0 0 1000 1500" style="position:absolute;inset:0"><rect width="1000" height="1500" fill="#{bg}"/>#{inner}</svg>)
end

def bg_stripes(seed)
  r = Random.new(seed); out = +''
  5.times do |i|
    xl = 40 + i * 200 + r.rand(-6..6); xr = xl + 105 + r.rand(-8..8); ph = r.rand * 6
    pts_l = (0..1500).step(50).map { |y| [(xl + 9 * Math.sin(y / 170.0 + ph) + r.rand(-2.0..2.0)).round(1), y] }
    pts_r = (0..1500).step(50).map { |y| [(xr + 9 * Math.sin(y / 160.0 + ph + 0.8) + r.rand(-2.0..2.0)).round(1), y] }
    poly = (pts_l + pts_r.reverse).map { |x, y| "#{x},#{y}" }.join(' ')
    out << %(<polygon points="#{poly}" fill="#d9cdbc" opacity="#{(0.85 + r.rand * 0.15).round(2)}"/>)
  end
  svg(out, '#f4ede1')
end

def bg_waves(seed)
  r = Random.new(seed); out = +''
  28.times do |i|
    ph = r.rand * 6; amp = 26 + r.rand * 14
    pts = (0..1500).step(30).map { |y| "#{(i * 38 + 6 + amp * Math.sin(y / 150.0 + ph + i * 0.22)).round(1)},#{y}" }.join(' ')
    out << %(<polyline points="#{pts}" fill="none" stroke="#dbd0c3" stroke-width="17" stroke-linecap="round"/>)
  end
  svg(out, '#f1ebe3')
end

def bg_bow(seed)
  bow = <<-S
<g fill="none" stroke="#8a7c6e" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" transform="translate(0,0)">
 <path d="M 500 330 C 430 255 330 262 352 330 C 372 392 462 372 500 330 C 538 372 628 392 648 330 C 670 262 570 255 500 330 Z"/>
 <path d="M 500 330 C 476 392 420 440 350 452 C 320 457 296 448 282 438"/>
 <path d="M 500 330 C 526 394 586 448 662 456 C 690 459 714 450 728 440"/>
 <path d="M 150 372 C 230 322 300 330 352 366"/>
 <path d="M 648 366 C 704 330 780 322 858 372"/>
 <path d="M 500 330 C 494 346 506 346 500 330"/>
</g>
<g fill="none" stroke="#b3a699" stroke-width="1.6" stroke-linecap="round" opacity=".8" transform="translate(4,5)">
 <path d="M 500 330 C 430 255 330 262 352 330 C 372 392 462 372 500 330 C 538 372 628 392 648 330 C 670 262 570 255 500 330 Z"/>
</g>
S
  svg(bow, '#e8dfd4')
end

def sprig(x, y, rot, s, r)
  leaves = (0..5).map do |k|
    side = k.even? ? -1 : 1
    ly = -28 - k * 26
    %(<ellipse cx="#{side * 15}" cy="#{ly}" rx="#{16 - k}" ry="6.5" transform="rotate(#{side * (38 + r.rand(-8..8))} #{side * 15} #{ly})"/>)
  end.join
  petals = (0..4).map { |k| %(<ellipse cx="0" cy="-196" rx="6.5" ry="13" transform="rotate(#{k * 72} 0 -188)"/>) }.join
  %(<g transform="translate(#{x} #{y}) rotate(#{rot}) scale(#{s})"><path d="M 0 0 C 12 -60 -12 -120 0 -178" fill="none"/>#{leaves}#{petals}<circle cx="0" cy="-188" r="4"/></g>)
end

def bg_botanical(seed)
  r = Random.new(seed)
  out = +'<g fill="rgba(255,251,242,.30)" stroke="rgba(255,251,242,.62)" stroke-width="2.4">'
  44.times { out << sprig(r.rand(-40..1040), r.rand(120..1620), r.rand(-35..35), (0.55 + r.rand * 0.55).round(2), r) }
  out << '</g>'
  svg(out, '#dfd5c3')
end

BGS = { stripes: :bg_stripes, waves: :bg_waves, bow: :bg_bow, botanical: :bg_botanical }

# ---- templates -------------------------------------------------------------------------------------
INK = '#3a2f26'
def foot_mark(color = '#6b5d50')
  %(<div class="cap" style="position:absolute;left:0;right:0;bottom:70px;text-align:center;font-size:13px;letter-spacing:6px;color:#{color}">vitalityritual.org</div>)
end

# stacked repeating word, fading: our own take on the typographic style
def t_stack(p)
  w = p[:word]; n = 5
  fs = w.length <= 6 ? 190 : (w.length <= 9 ? 150 : 124)
  lines = (0...n).map { |i| %(<div style="opacity:#{[1, 0.8, 0.6, 0.42, 0.26][i]}">#{w}.</div>) }.join
  <<-H
<div class="pin" style="position:relative;background:#{p[:bg] || '#fbf6ec'};color:#1f1812;justify-content:center;align-items:center">
 <div style="font-family:'Bodoni Moda',serif;font-size:#{fs}px;line-height:.98;letter-spacing:-3px;text-align:center;transform:scaleX(.78)">#{lines}</div>
 #{foot_mark}
</div>
  H
end

# one line over a drawn background; stripes get a cream card so the text stays readable
def t_bgtext(p)
  bg = send(BGS[p[:bg]], p[:seed] || 1)
  txt =
    case p[:style]
    when :script then %(<div class="script" style="font-size:#{p[:size] || 150}px;line-height:1.08;text-align:center;color:#{INK}">#{p[:text]}</div>)
    when :caps   then %(<div style="font-size:#{p[:size] || 66}px;letter-spacing:9px;line-height:1.4;text-align:center;color:#{INK}">#{p[:text]}</div>)
    else              %(<div class="garamond" style="font-style:italic;font-size:#{p[:size] || 76}px;line-height:1.25;text-align:center;color:#{INK}">#{p[:text]}</div>)
    end
  top = p[:bg] == :bow ? 'padding-top:260px' : ''
  inner =
    if p[:bg] == :stripes
      %(<div style="background:#f8f3ea;padding:80px 70px;margin:0 90px;border:1px solid #cdbfae">#{txt}</div>)
    elsif p[:bg] == :waves
      %(<div style="background:rgba(241,235,227,.9);padding:60px 80px;margin:0 90px">#{txt}</div>)
    else
      %(<div style="padding:0 110px;#{top}">#{txt}</div>)
    end
  <<-H
<div class="pin" style="position:relative;color:#{INK};justify-content:center;align-items:center">
 #{bg}
 <div style="position:relative">#{inner}</div>
 #{foot_mark}
</div>
  H
end

# [template, fields, dest, board, title, tagline]
ST = :stack; BT = :bgtext
ROWS = [
  # ---- stacked words (16)
  [ST, { word: 'consistency' },  :print, :arc,      'Consistency | Typography Aesthetic for Your Mood Board', 'Say it until it is a habit.'],
  [ST, { word: 'discipline', bg: '#efe8dc' }, :print, :arc, 'Discipline | Minimalist Word Poster Aesthetic', 'Quiet, daily, unglamorous.'],
  [ST, { word: 'patience' },    :plan,  :arc,      'Patience | Aesthetic Word Poster for Slow Progress', 'Good things take the time they take.'],
  [ST, { word: 'momentum', bg: '#f1eadf' }, :plan, :arc, 'Momentum | Typography Poster for Your 2027 Goals', 'Small days stack up.'],
  [ST, { word: 'enough' },      :sub,   :quotes,   'Enough | Repeating Word Affirmation Aesthetic', 'A reminder worth repeating.'],
  [ST, { word: 'softer', bg: '#efe8dc' }, :sub, :quotes, 'Softer | One Word Typography Aesthetic', 'Soft is a strength.'],
  [ST, { word: 'begin' },       :guide, :arc,      'Begin | Fresh Start Typography Poster', 'You can start today.'],
  [ST, { word: 'rest', bg: '#f1eadf' }, :pick, :wellness, 'Rest | Wellness Word Poster for a Calmer Winter', 'Part of the plan.'],
  [ST, { word: 'ritual' },      :sub,   :quotes,   'Ritual | Daily Routine Typography Aesthetic', 'Ordinary things, done on purpose.'],
  [ST, { word: 'glow', bg: '#efe8dc' }, :quiz, :quotes, 'Glow | Glow Up Word Poster Aesthetic', 'It starts on the inside.'],
  [ST, { word: 'focus' },       :tools, :arc,      'Focus | Minimalist Goal Typography', 'One thing at a time.'],
  [ST, { word: 'gratitude', bg: '#f1eadf' }, :pick, :wellness, 'Gratitude | Aesthetic Word Poster for the End of the Year', 'Look back kindly.'],
  [ST, { word: 'courage' },     :sub,   :quotes,   'Courage | Motivation Word Poster Aesthetic', 'Do it scared.'],
  [ST, { word: 'balance', bg: '#efe8dc' }, :chk, :wellness, 'Balance | Calm December Typography Aesthetic', 'A gentler month ahead.'],
  [ST, { word: 'ease' },        :chk,   :wellness, 'Ease | Soft Life Word Poster', 'Let it be easy.'],
  [ST, { word: 'bloom', bg: '#f1eadf' }, :quiz, :quotes, 'Bloom | Growth Word Poster Aesthetic', 'Even in winter.'],
  # ---- stripes + a cream card (8)
  [BT, { bg: :stripes, seed: 1, style: :serif, text: 'Start small. Start today.' },                :plan,  :arc,      'Start Small, Start Today | Motivation Quote Aesthetic', 'The plan can be one page.'],
  [BT, { bg: :stripes, seed: 2, style: :serif, text: 'Be proud of the quiet progress.' },          :print, :arc,      'Be Proud of the Quiet Progress | Aesthetic Quote', 'Not all wins are loud.'],
  [BT, { bg: :stripes, seed: 3, style: :serif, text: 'Make room for rest.' },                      :pick,  :wellness, 'Make Room for Rest | Wellness Quote on Neutral Stripes', 'Put it in the calendar.'],
  [BT, { bg: :stripes, seed: 4, style: :serif, text: 'The habit is the hero.' },                   :print, :arc,      'The Habit Is the Hero | Habit Quote Aesthetic', 'Keep it small enough to keep.'],
  [BT, { bg: :stripes, seed: 5, style: :serif, text: 'Today counts too.' },                        :sub,   :quotes,   'Today Counts Too | Gentle Reminder Quote', 'Even the ordinary ones.'],
  [BT, { bg: :stripes, seed: 6, style: :serif, text: 'Plan the week, protect the peace.' },        :tools, :arc,      'Plan the Week, Protect the Peace | Weekly Reset Quote', 'A calm Sunday helps.'],
  [BT, { bg: :stripes, seed: 7, style: :serif, text: 'You are building something.' },              :sub,   :postgrad, 'You Are Building Something | Quote for Your 20s', 'Keep going.'],
  [BT, { bg: :stripes, seed: 8, style: :serif, text: 'Keep the promise you made to yourself.' },   :guide, :arc,      'Keep the Promise You Made to Yourself | 2027 Quote', 'It builds self trust.'],
  # ---- waves (8)
  [BT, { bg: :waves, seed: 11, style: :script, text: 'find your rhythm', size: 150 },              :plan,  :arc,      'Find Your Rhythm | Aesthetic Wave Background Quote', 'Not everyone moves at the same pace.'],
  [BT, { bg: :waves, seed: 12, style: :caps, text: 'FIND<br>YOUR PACE', size: 78 },               :wq,    :wellness, 'Find Your Pace | Fitness Motivation Quote', 'Slow runs count.'],
  [BT, { bg: :waves, seed: 13, style: :script, text: 'ease into it', size: 160 },                  :chk,   :wellness, 'Ease Into It | Calm Winter Wave Aesthetic', 'December does not need a sprint.'],
  [BT, { bg: :waves, seed: 14, style: :caps, text: 'ONE WAVE<br>AT A TIME', size: 72 },            :sub,   :quotes,   'One Wave at a Time | Calm Reminder Quote', 'You do not have to solve the whole year.'],
  [BT, { bg: :waves, seed: 15, style: :script, text: 'keep going', size: 170 },                    :print, :arc,      'Keep Going | Motivation Quote on Soft Waves', 'Quietly, steadily.'],
  [BT, { bg: :waves, seed: 16, style: :caps, text: 'STEADY,<br>NOT RUSHED', size: 74 },           :plan,  :arc,      'Steady, Not Rushed | Winter Arc Quote', 'A softer way through the season.'],
  [BT, { bg: :waves, seed: 17, style: :script, text: 'trust the timing', size: 140 },              :guide, :arc,      'Trust the Timing | Aesthetic Quote for 2027', 'Your season is coming.'],
  [BT, { bg: :waves, seed: 18, style: :caps, text: 'LET IT<br>FLOW', size: 84 },                   :wq,    :wellness, 'Let It Flow | Yoga and Movement Quote', 'Move how you like to move.'],
  # ---- ribbon bow (8)
  [BT, { bg: :bow, seed: 21, style: :script, text: 'a little softness', size: 130 },               :sub,   :quotes,   'A Little Softness | Coquette Aesthetic Quote', 'Bring some into the week.'],
  [BT, { bg: :bow, seed: 22, style: :serif, text: 'Be gentle with yourself.', size: 78 },          :chk,   :wellness, 'Be Gentle With Yourself | Soft Reminder Quote', 'Especially in December.'],
  [BT, { bg: :bow, seed: 23, style: :serif, text: 'Treat yourself like someone you love.', size: 70 }, :pick, :wellness, 'Treat Yourself Like Someone You Love | Self Love Quote', 'Start with one kind thing today.'],
  [BT, { bg: :bow, seed: 24, style: :script, text: 'small joys, daily', size: 130 },                :tools, :arc,      'Small Joys, Daily | Coquette Aesthetic Reminder', 'The little ones count.'],
  [BT, { bg: :bow, seed: 25, style: :script, text: 'a quiet december', size: 130 },                 :chk,   :wellness, 'A Quiet December | Cozy Month Aesthetic', 'A calmer way through the holidays.'],
  [BT, { bg: :bow, seed: 26, style: :serif, text: 'Tie up the loose ends, then rest.', size: 72 },  :pick,  :wellness, 'Tie Up the Loose Ends, Then Rest | Year End Quote', 'Finish kindly.'],
  [BT, { bg: :bow, seed: 27, style: :serif, text: 'Wrap the year kindly.', size: 80 },               :pick,  :wellness, 'Wrap the Year Kindly | End of Year Reflection Quote', 'Look back before you look ahead.'],
  [BT, { bg: :bow, seed: 28, style: :script, text: 'a gift to your future self', size: 118 },        :guide, :arc,      'A Gift to Your Future Self | 2027 Planning Quote', 'Start the plan now.'],
  # ---- botanical (8)
  [BT, { bg: :botanical, seed: 31, style: :serif, text: 'Growth is quiet.' },                       :plan,  :arc,      'Growth Is Quiet | Botanical Aesthetic Quote', 'Most of it happens unseen.'],
  [BT, { bg: :botanical, seed: 32, style: :serif, text: 'Let things bloom in their own time.', size: 70 }, :sub, :quotes, 'Let Things Bloom in Their Own Time | Patience Quote', 'Including you.'],
  [BT, { bg: :botanical, seed: 33, style: :serif, text: 'Nourish what you want to grow.', size: 72 },   :print, :arc,      'Nourish What You Want to Grow | Habit Quote', 'Water the habit daily.'],
  [BT, { bg: :botanical, seed: 34, style: :serif, text: 'Slow growth is still growth.', size: 74 },     :quiz,  :arc,      'Slow Growth Is Still Growth | Winter Arc Quote', 'Slow is allowed.'],
  [BT, { bg: :botanical, seed: 35, style: :serif, text: 'Rooted, not rushed.' },                        :sub,   :quotes,   'Rooted, Not Rushed | Aesthetic Quote', 'A slower kind of ambition.'],
  [BT, { bg: :botanical, seed: 36, style: :serif, text: 'Take up space, gently.' },                     :sub,   :postgrad, 'Take Up Space, Gently | Quote for Women in Their 20s', 'You belong in the room.'],
  [BT, { bg: :botanical, seed: 37, style: :serif, text: 'Plant the habit. Water it daily.', size: 72 }, :print, :arc,      'Plant the Habit, Water It Daily | Habit Quote', 'Tick it off.'],
  [BT, { bg: :botanical, seed: 38, style: :serif, text: 'Even winter is a season of growing.', size: 70 }, :plan, :arc,     'Even Winter Is a Season of Growing | Winter Arc Quote', 'Roots first.'],
]
raise "row count #{ROWS.size}" unless ROWS.size == 48

stack = ROWS[0, 16]; stripes = ROWS[16, 8]; waves = ROWS[24, 8]; bows = ROWS[32, 8]; bota = ROWS[40, 8]
order = []
8.times do |d|
  order << stack[d * 2] << stripes[d] << waves[d] << stack[d * 2 + 1] << bows[d] << bota[d]
end
raise 'lost rows' unless order.size == 48 && order.uniq.size == 48

# 6 a day (ET): 7:30, 9:30, 14:30, 16:30, 18:30, 20:30, from Sat Dec 5 (csv times are UTC like batches 11-12)
SLOTS = [[7, 30], [9, 30], [14, 30], [16, 30], [18, 30], [20, 30]]
rows = []; sheet = []
order.each_with_index do |(tpl, f, dest, board, title, tag), idx|
  n = 296 + idx
  day = idx / 6; slot = SLOTS[idx % 6]
  at = Time.utc(2026, 12, 5) + day * 86400 + (slot[0] + 5) * 3600 + slot[1] * 60
  base = File.join(OUT, "pin-#{n}")
  File.write("#{base}.html", head + send("t_#{tpl}", f) + "</body></html>\n")
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=7000', '--allow-file-access-from-files',
         '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL)
  system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL)
  path, cta, dk = D[dest]
  kw = title.downcase.split('|').map(&:strip).join(', ') + ', ' + dk
  rows << [title[0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", BOARDS[board], '', "#{tag} #{cta}"[0, 500],
           "https://vitalityritual.org/#{path}?from=pinterest&pin=#{n}", at.strftime('%Y-%m-%dT%H:%M:%S'), kw]
  sheet << %(<figure><img src="file://#{base}.png" width=200><figcaption>#{n} · #{dest} · #{(at - 5 * 3600).strftime('%a %b %-d %-l:%M%p')}</figcaption></figure>)
end
HDR = ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
%w[a b c d].each_with_index do |l, k|
  CSV.open(File.join(__dir__, "batch13-#{l}.csv"), 'w') { |csv| csv << HDR; rows[k * 12, 12].each { |r| csv << r } }
end
sheet.each_slice(24).each_with_index do |s, k|
  f = File.join(__dir__, "batch13-sheet-#{k + 1}")
  File.write("#{f}.html", %(<!doctype html><html><head><meta charset="utf-8"><style>body{margin:0;width:1260px;background:#efe9e1;font-family:Georgia;display:grid;grid-template-columns:repeat(6,200px);gap:10px;padding:10px}figure{margin:0}figcaption{font-size:11px;color:#555}img{display:block}</style></head><body>#{s.join}</body></html>))
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=5000', '--allow-file-access-from-files', '--window-size=1280,1100', "--screenshot=#{f}.png", "file://#{f}.html", out: File::NULL, err: File::NULL)
end
puts "ok #{rows.size}"
