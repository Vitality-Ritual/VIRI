# encoding: utf-8
# Pins 530-601 (12 Dec 2026): the six new pin types she picked ("All six"), twelve of each.
# A photo collage, B save-able checklist, C big question, D mood photo + one line, E show the thing, F held-back list.
#   ruby -E UTF-8:UTF-8 pinterest/batch19-types.rb
# Output: out/pin-530..601.png, website/pins/pin-*.jpg, pool-2026-12-12b-types.csv (topup.rb re-times it), batch19-sheet-*.png
require 'csv'
src = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')
eval(src[0...src.index('only = ARGV')].sub("require_relative 'pins-data'", "require File.join(__dir__, 'pins-data')").gsub('__dir__', "'#{__dir__}'"), binding, File.join(__dir__, 'make-pins.rb'))
WEB = File.join(ROOT, 'website')
BOARDS[:slow]     = 'Slow Mornings & Cozy Aesthetic'
BOARDS[:xmas]     = 'Christmas Aesthetic & December Mood Board'
BOARDS[:books]    = 'Books, Coffee & Cozy Reading'
BOARDS[:yoga]     = 'Yoga, Pilates & Wellness Aesthetic'
BOARDS[:thatgirl] = 'That Girl Routines & Healthy Habits'
BLUE = '#345578'; DEEP = '#2b4666'; PALE = '#bed3e6'; MIST = '#dfe7ee'; CREAM = '#f4eee2'; INK = '#2a3646'

def ph(x)
  f = x.is_a?(Integer) ? File.join(ROOT, 'instagram', 'ig-photos', format('viri-ig-%02d.jpg', x)) : File.join(WEB, 'assets', x)
  abort "excluded #{x}" if [25, 39, 64, 66, 68, 71].include?(x)
  abort "missing #{f}" unless File.exist?(f)
  "file://#{f}"
end
def img(x, style) %(<div style="background:url('#{ph(x)}') center/cover;#{style}"></div>) end
def site(color, extra = '') %(<div class="cap" style="font-size:15px;color:#{color};#{extra}">vitalityritual.org</div>) end
# [background, text, script accent, small text, blank bars, rules]
TONES = [[CREAM, INK, BLUE, '#4f5b69', PALE, '#c9d6e3'], [MIST, INK, BLUE, '#4f5b69', '#a9bfd6', '#a9b8c9'],
         [BLUE, CREAM, PALE, PALE, 'rgba(190,211,230,.34)', 'rgba(190,211,230,.36)'], [PALE, INK, BLUE, '#3b4a5c', '#f4eee2', '#8fa9c4'],
         [DEEP, CREAM, PALE, PALE, 'rgba(190,211,230,.34)', 'rgba(190,211,230,.36)']]

def a_collage(p, c)
  <<-H
<div class="pin" style="background:#{c[0]};color:#{c[1]};padding:24px;box-sizing:border-box">
 <div style="display:grid;grid-template-columns:1fr 1fr;gap:16px;height:100%;grid-template-rows:1fr 270px 1fr">
  #{img(p[:photos][0], '')}#{img(p[:photos][1], '')}
  <div style="grid-column:1/3;display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center">
   <div style="font-size:#{fit(p[:caps], 880, 86)}px;letter-spacing:4px;line-height:1">#{p[:caps]}</div>
   <div class="script" style="font-size:104px;line-height:1.05;color:#{c[2]}">#{p[:script]}</div></div>
  #{img(p[:photos][2], '')}#{img(p[:photos][3], '')}
 </div>
</div>
  H
end

def b_check(p, c)
  rows = [62, 74, 48, 68, 55, 70].first([p[:n_items], 6].min).map { |w| %(<div style="display:flex;align-items:center;gap:34px;height:104px;border-bottom:1px solid #{c[5]}"><div style="width:40px;height:40px;border:2px solid #{c[2]}"></div><div style="width:#{w}%;height:18px;background:#{c[4]}"></div></div>) }.join
  <<-H
<div class="pin" style="background:#{c[0]};color:#{c[1]};padding:96px 96px 64px;box-sizing:border-box;justify-content:space-between">
 <div style="text-align:center">
  <div class="cap" style="color:#{c[3]};margin-bottom:24px">#{p[:tl]}</div>
  <div style="font-size:#{fit(p[:caps], 800, 88)}px;line-height:1.05;letter-spacing:3px">#{p[:caps]}</div>
  <div class="script" style="font-size:96px;line-height:1.1;color:#{c[2]}">#{p[:script]}</div></div>
 <div>#{rows}</div>
 <div style="text-align:center"><div class="garamond" style="font-style:italic;font-size:36px;margin-bottom:22px">#{p[:foot]}</div>#{site(c[3])}</div>
</div>
  H
end

def c_question(p, c)
  <<-H
<div class="pin" style="background:#{c[0]};color:#{c[1]};padding:110px 90px 70px;box-sizing:border-box;justify-content:space-between;text-align:center">
 <div class="cap" style="color:#{c[3]}">#{p[:tl]}</div>
 <div>
  <div class="garamond" style="font-style:italic;font-size:108px;line-height:1.12">#{p[:q]}</div>
  <div style="width:120px;height:1px;background:#{c[2]};margin:64px auto"></div>
  <div class="script" style="font-size:90px;line-height:1.15;color:#{c[2]}">#{p[:script]}</div></div>
 #{site(c[3])}
</div>
  H
end

def d_mood(p, _c)
  <<-H
<div class="pin" style="background:url('#{ph(p[:photo])}') center/cover;color:#fbf7f1;justify-content:flex-end;text-align:center;position:relative">
 <div style="position:absolute;inset:0;background:linear-gradient(to top,rgba(18,28,44,.76),rgba(18,28,44,0) 36%)"></div>
 <div style="position:relative;padding:0 80px 70px">
  <div class="garamond" style="font-style:italic;font-size:56px;line-height:1.25">#{p[:line]}</div>
  #{site('rgba(251,247,241,.85)', 'margin-top:26px')}</div>
</div>
  H
end

def e_show(p, c)
  art = if p[:phone]
          %(<img src="file://#{OUT}/vb-#{p[:phone]}.png" style="height:930px;border-radius:34px;box-shadow:0 34px 60px -34px rgba(20,30,48,.6)">)
        elsif p[:board]
          %(<img src="file://#{OUT}/vb-#{p[:board]}.png" style="width:900px;box-shadow:0 34px 60px -34px rgba(20,30,48,.6)">)
        else
          %(<img src="#{ph(p[:shot])}" style="max-width:920px;max-height:880px;box-shadow:0 34px 60px -34px rgba(20,30,48,.6)">)
        end
  <<-H
<div class="pin" style="background:#{c[0]};color:#{c[1]};align-items:center;justify-content:space-between;padding:80px 40px 60px;box-sizing:border-box;text-align:center">
 <div>
  <div class="cap" style="color:#{c[3]};margin-bottom:22px">#{p[:tl]}</div>
  <div style="font-size:#{fit(p[:caps], 900, 74)}px;letter-spacing:3px;line-height:1.05">#{p[:caps]}</div>
  <div class="script" style="font-size:96px;color:#{c[2]};line-height:1.1">#{p[:script]}</div></div>
 #{art}
 #{site(c[3])}
</div>
  H
end

def f_list(p, c)
  widths = [70, 52, 64, 46, 58]
  items = (1..[p[:n_items], 5].min).map { |i| %(<div style="display:flex;align-items:center;gap:44px;height:112px;border-bottom:1px solid #{c[5]}"><div class="garamond" style="font-style:italic;font-size:62px;width:60px;color:#{c[2]}">#{i}</div><div style="width:#{widths[i - 1]}%;height:18px;background:#{c[4]}"></div></div>) }.join
  <<-H
<div class="pin" style="background:#{c[0]};color:#{c[1]}">
 #{img(p[:photo], 'height:520px')}
 <div style="padding:52px 90px 44px;flex:1;display:flex;flex-direction:column;justify-content:space-between;text-align:center">
  <div><div style="font-size:#{fit(p[:caps], 840, 76)}px;letter-spacing:3px;line-height:1.05">#{p[:caps]}</div>
  <div class="script" style="font-size:#{p[:script].length > 24 ? 72 : 84}px;color:#{c[2]};line-height:1.15">#{p[:script]}</div></div>
  <div style="text-align:left">#{items}</div>
  #{site(c[3])}</div>
</div>
  H
end

# page => [board, keywords]
PAGE = {
  'read/december-checklist' => [:xmas, 'december bucket list, december aesthetic, december activities'],
  'read/holiday-gift-guide' => [:xmas, 'gift ideas for girlfriend, gift ideas for best friend, gift ideas for christmas'],
  'read/books-changed-how-i-think' => [:books, 'books to read in your 20s, books to read for women'],
  'read/vision-board' => [:arc, 'vision board ideas 2027, vision board 2027 aesthetic'],
  'read/winter-arc-planner' => [:arc, 'winter arc plan, winter arc rules, winter arc women'],
  'read/loving-december' => [:faves, 'december favorites, december aesthetic'],
  'read/first-marathon-guide' => [:run, 'marathon training plan beginner, marathon training for beginners'],
  'read/nobody-tells-marathon' => [:run, 'marathon training for beginners, first marathon tips'],
  'read/dc-long-run-route' => [:run, 'long run route, running in washington dc'],
  'read/saving-money' => [:postgrad, 'saving money tips, saving money challenge'],
  'read/side-project-full-time' => [:career, 'side project ideas, start a side hustle'],
  'read/dc-restaurants' => [:faves, 'washington dc restaurants, dc food guide'],
  'read/run-essentials' => [:run, 'running essentials, running for beginners'],
  'read/job-application-advice' => [:career, 'job application tips, first job advice'],
  'read/corporate-job-january' => [:career, 'first job advice, corporate girl'],
  'read/pick-a-card' => [:slow, 'reflection questions, end of year journal prompts'],
  'read/podcasts-for-runs' => [:wellness, 'podcasts for women, running podcasts'],
  'read/first-six-months-corporate' => [:career, 'first job advice, new grad tips'],
  'read/turning-23' => [:postgrad, 'life in your 20s, advice for your 20s'],
  'read/marathon-2-training' => [:run, 'marathon training, second marathon'],
  'read/boring-saturday' => [:slow, 'slow weekend, slow living'],
  'printable' => [:arc, 'winter arc printable, habit tracker printable'],
}

# A: [page, [4 photos], CAPS, script, title, description]
A = [
  ['read/december-checklist', [7,55,46,16], 'DECEMBER', 'bucket list', 'December Bucket List for a Cozy, Slow Month', 'Save this mood, then get the free December checklist.'],
  ['read/holiday-gift-guide', [20,'holiday-gifts.webp',57,34], 'GIFT IDEAS', 'for your best friend', 'Gift Ideas for Your Best Friend Who Loves to Move', 'A gift guide for the fitness girl in your life.'],
  ['read/books-changed-how-i-think', ['books-library-cover.jpg','books-shelf-cover.jpg',30,36], 'BOOKS TO READ', 'in your 20s', 'Books to Read in Your 20s: A Cozy Reading Mood Board', 'The books that changed how I see this decade.'],
  ['read/vision-board', [18,46,6,55], '2027', 'vision board', 'Vision Board 2027 Aesthetic Ideas', 'Make your own vision board with your photos and words, free.'],
  ['read/winter-arc-planner', [27,58,1,23], 'WINTER ARC', 'for women', 'Winter Arc for Women: Aesthetic and Plan', 'Build your own winter arc plan with a one minute quiz.'],
  ['read/loving-december', ['loving-december-cover.jpg',70,8,44], 'DECEMBER', 'favorites', 'December Favorites Mood Board', 'Six things making my December.'],
  ['read/first-marathon-guide', ['first-marathon-guide-watch.jpg',48,63,'run-essentials.jpg'], 'MARATHON', 'training era', 'Marathon Training Aesthetic for First Timers', 'A realistic guide to training for your first marathon.'],
  ['read/dc-long-run-route', ['dc-run-cover.jpg','dc-run-tidal-basin.jpg','dc-run-lincoln-memorial.jpg','dc-run-mount-vernon-trail.jpg'], 'RUNNING', 'through D.C.', 'Running Through Washington, D.C.: My Favorite Views', 'My favorite 21 mile tour of D.C.'],
  ['read/saving-money', ['money-desk.jpg','money-autumn.jpg',51,5], 'POST GRAD', 'money habits', 'Post Grad Money Habits Mood Board', 'How I save money as a post grad living on my own.'],
  ['read/side-project-full-time', ['typing.jpg','side-project-cover.jpg',14,11], 'AFTER 5 PM', 'side project era', 'Side Project Era: Building After Work', 'How to start a side project while working full time.'],
  ['read/dc-restaurants', ['dc-restaurants-cover.jpg',1,51,'dc-run-library-of-congress.jpg'], 'WHERE TO EAT', 'in D.C.', 'Where to Eat in D.C.: A Little Food Mood Board', 'My favorite places to eat in Washington, D.C.'],
  ['read/run-essentials', [34,54,'run-essentials.jpg',59], 'RUNNING', 'essentials', 'What to Pack Before a Run: Visual Guide', 'The gear that has carried me through every mile.'],
].map { |a| a[1] = a[1].map { |x| x == 54 ? 'gear-vest.jpg' : x }; { kind: :a_collage, page: a[0], photos: a[1], caps: a[2], script: a[3], title: a[4], desc: a[5] } }

# lists: [page, count, noun for B, script for B, script for F, photo for F]
def list_pins(kind, set) set.map { |page, n, tl, caps, script, foot, photo, title, desc| { kind: kind, page: page, n_items: n, tl: tl, caps: caps, script: script, foot: foot, photo: photo, title: title, desc: desc } } end
B = list_pins(:b_check, [
  ['read/december-checklist',16,'Save and tick them off','16 THINGS','for December','the full checklist is free',nil,'December Checklist: 16 Things to Tick Off','Save it, then get the whole free checklist.'],
  ['read/loving-december',6,'Monthly favorites','6 FAVORITES','this December','see what made the list',nil,'December Favorites List: 6 Things','Six things making my December.'],
  ['read/saving-money',13,'Money in your 20s','13 HABITS','to keep more money','all thirteen on the VIRI edit',nil,'Saving Money Checklist: 13 Habits for Your 20s','The small habits that add up.'],
  ['read/first-six-months-corporate',7,'New job','7 THINGS','for your first job','the full notes are free',nil,'First Job Checklist: 7 Things to Know','The lessons nobody tells you on day one.'],
  ['read/corporate-job-january',6,'Starting in January','6 NOTES','before day one','read them before you start',nil,'New Job in January Checklist','Six things I would want a new grad to know.'],
  ['read/turning-23',23,'Birthday reading','23 LESSONS','from 23 years','the rest are on the VIRI edit',nil,'Life Lessons List for Your 20s','What 23 years have taught me so far.'],
  ['read/nobody-tells-marathon',5,'First marathon','5 THINGS','nobody tells you','read all five',nil,'Marathon Checklist: What Nobody Tells You','Five things I wish I had known before my first marathon.'],
  ['read/podcasts-for-runs',4,'Press play','4 PODCASTS','for your commute','see the four picks',nil,'Podcast List for Your Commute','What I press play on when the miles get long.'],
  ['read/marathon-2-training',4,'Marathon number two','4 CHANGES','I am making','the full plan is free to read',nil,'Second Marathon Checklist: 4 Changes','What my first marathon taught me.'],
  ['read/dc-restaurants',7,'Save for your trip','7 TABLES','to book in D.C.','the list is on the VIRI edit',nil,'D.C. Restaurant Checklist: 7 to Try','My favorite places to eat in Washington, D.C.'],
  ['read/pick-a-card',24,'Before 2027','24 QUESTIONS','for year end','pick a card for the first one',nil,'Year End Reflection Checklist: 24 Questions','A December reflection in five cards.'],
  ['read/run-essentials',5,'Starting to run','RUNNING KIT','before you go','the full gear list is free',nil,'Beginner Running Checklist','Top essentials to get your running journey going.'],
])
F = list_pins(:f_list, [
  ['read/nobody-tells-marathon',5,nil,'5 THINGS','before your first marathon',nil,34,'5 Things to Know Before Marathon Training','Five honest notes from my first marathon.'],
  ['read/saving-money',13,nil,'13 WAYS','I save money on my own',nil,'money-desk.jpg','13 Money Saving Tips for Living Alone','How I save money as a post grad.'],
  ['read/first-six-months-corporate',7,nil,'7 THINGS','I wish I knew at work',nil,42,'7 Things I Wish I Knew at My First Job','Notes from my first six months in corporate.'],
  ['read/turning-23',23,nil,'23 THINGS','I have learned so far',nil,8,'23 Things I Learned in My Early 20s','A birthday list of honest lessons.'],
  ['read/december-checklist',16,nil,'16 ACTIVITIES','for a calmer month',nil,16,'Cozy December Activities List','Sixteen small activities across four weeks.'],
  ['read/loving-december',6,nil,'6 THINGS','I love this month',nil,'loving-december-cover.jpg','What I Am Loving This December: 6 Picks','Six things making my December.'],
  ['read/corporate-job-january',6,nil,'6 THINGS','to know for a January start',nil,5,'Starting a Job in January: 6 Tips','What I would tell someone starting a corporate job.'],
  ['read/podcasts-for-runs',4,nil,'4 PODCASTS','I play on long runs',nil,'podcasts-cover.jpg','4 Podcasts I Play on Long Runs','What I press play on when the miles get long.'],
  ['read/marathon-2-training',4,nil,'4 CHANGES','for marathon number two',nil,23,'4 Things I Am Changing for Marathon Two','What I am doing differently this time.'],
  ['read/dc-restaurants',7,nil,'7 RESTAURANTS','for your foodie friend',nil,'dc-restaurants-cover.jpg','7 Restaurants in D.C. for Foodie Friends','Save this list of my D.C. favorites.'],
  ['read/pick-a-card',24,nil,'24 QUESTIONS','before the new year',nil,38,'New Year Reflection Questions: 24 Prompts','Pick a card and see what it asks.'],
  ['read/run-essentials',5,nil,'MY ESSENTIALS','for every run',nil,59,'Running Essentials List for Beginners','The gear that has carried me through every mile.'],
])

C = [
  ['read/first-marathon-guide','First marathon','Can I really run 26.2 miles?','a realistic guide','Can I Really Run a Marathon? A Beginner Guide','What I would tell anyone training for their first 26.2.'],
  ['read/nobody-tells-marathon','Marathon training','Why does nobody warn you about this?','five honest notes','What Does Marathon Training Really Feel Like?','Five things I wish I had known.'],
  ['read/side-project-full-time','After work','When would I even find the time?','a side project and a 9 to 5','How Do You Find Time for a Side Project?','What I have learned building VIRI around a day job.'],
  ['read/job-application-advice','Job search','Why am I not hearing back?','advice from a recruiter','Not Hearing Back From Job Applications?','What I look for on the other side of the hiring process.'],
  ['read/corporate-job-january','New job','Am I ready for my first 9 to 5?','read this before January','Nervous About Your First Corporate Job?','Six things I would tell a new grad.'],
  ['read/winter-arc-planner','Winter arc','Where do I even start?','a one minute plan','How Do You Start a Winter Arc?','A one minute quiz for your own winter plan.'],
  ['read/pick-a-card','Before the new year','What did this year teach me?','pick a card','What Did 2026 Teach You? Reflection Questions','Twenty four questions for the end of the year.'],
  ['read/books-changed-how-i-think','Reading','What should I read next?','for your 20s','What Should I Read Next in My 20s?','The books that changed how I think.'],
  ['read/saving-money','Post grad','Where is my money going?','13 ways I save','Where Does Your Money Go? Saving Tips for Your 20s','Small habits that add up.'],
  ['read/dc-long-run-route','Washington, D.C.','Where should I run long?','a 21 mile tour','Where Should I Do My Long Run in D.C.?','My favorite long run route through the city.'],
  ['read/holiday-gift-guide','Holiday gifts','What do you get the girl who runs?','a little gift guide','What to Get a Friend Who Runs for Christmas','Gift ideas for every kind of fitness girl.'],
  ['read/podcasts-for-runs','Long runs','What do I listen to now?','four podcasts','Out of Things to Listen to on Your Run?','Four podcasts for your next run or commute.'],
].map { |a| { kind: :c_question, page: a[0], tl: a[1], q: a[2], script: a[3], title: a[4], desc: a[5] } }

D = [
  ['read/books-changed-how-i-think',30,'books to read in your 20s','Books to Read in Your 20s, Cozy Edition','A short reading list for this decade.'],
  ['read/holiday-gift-guide',20,'gift ideas for your best friend','Gift Ideas for Friends Who Love Wellness','A holiday gift guide for the fitness girl.'],
  ['read/december-checklist',7,'the december bucket list','Christmas Aesthetic: The December Bucket List','Sixteen small activities for a calmer month.'],
  ['read/vision-board',18,'make your 2027 vision board','2027 Vision Board Inspiration','Your photos and your words, free to make.'],
  ['read/first-marathon-guide',63,'training for your first marathon','First Marathon Training Inspiration','A realistic guide for beginners.'],
  ['read/saving-money',51,'money habits for your 20s','Money Habits for Your 20s, Aesthetic Edition','How I save money living on my own.'],
  ['read/turning-23',12,'things I learned by 23','Early 20s Lessons Worth Saving','What 23 years have taught me.'],
  ['read/job-application-advice',29,'job advice from a recruiter','Job Hunting Inspiration and Real Advice','From someone on the hiring side.'],
  ['read/podcasts-for-runs',21,'podcasts for your next walk','Walking Podcast Recommendations','Four to press play on.'],
  ['read/winter-arc-planner',3,'your winter arc starts here','Winter Arc Aesthetic: Start Here','Build your plan with a short quiz.'],
  ['read/pick-a-card',38,'questions to end the year with','End of Year Reflection, Quiet Edition','Pick a card and answer honestly.'],
  ['read/boring-saturday',46,'a very boring saturday','Slow Saturday Aesthetic','The boring Saturday I unexpectedly needed.'],
].map { |a| { kind: :d_mood, page: a[0], photo: a[1], line: a[2], title: a[3], desc: a[4] } }

E = [
  ['read/vision-board',{phone:'three'},'Free to make','VISION BOARD 2027','your photos, your words','Make a 2027 Vision Board Wallpaper for Free','See it every time you pick up your phone.'],
  ['read/vision-board',{phone:'note'},'For your lock screen','A NOTE TO 2027 ME','as your wallpaper','A Note to Your 2027 Self: Wallpaper Maker','Write your own words and keep them on your phone.'],
  ['read/vision-board',{phone:'corners'},'Phone wallpaper','YOUR OWN QUOTES','in your own fonts','Custom Quote Vision Board for Your Phone','Choose your photos, quotes, colors and fonts.'],
  ['read/vision-board',{board:'print'},'Print it out','PRINTABLE','vision board','Printable Vision Board With Your Own Photos','Make it, print it, put it up.'],
  ['read/vision-board',{board:'laptop'},'For your desk','LAPTOP WALLPAPER','for 2027','Vision Board Laptop Wallpaper Maker','Your goals on your desktop, free.'],
  ['read/vision-board',{board:'laptopThree'},'Pick a layout','THREE QUOTES','one calm desktop','Simple Desktop Vision Board for 2027','A clean layout with room for three lines.'],
  ['printable',{shot:'printable-preview.jpg'},'Free printable','HABIT TRACKER','three pages to print','Free Winter Arc Habit Tracker Printable','Print the tracker and start this week.'],
  ['printable',{shot:'printable-preview.jpg'},'Print and tick','YOUR WINTER PLAN','on paper','Printable Winter Arc Planner Pages','Three free pages for your winter plan.'],
  ['read/pick-a-card',{shot:'tool-card-cover.jpg'},'A December reflection','PICK A CARD','which one is yours?','Pick a Card: Free Year End Reflection','Five cards, one question at a time.'],
  ['read/pick-a-card',{shot:'tool-card-lead.jpg'},'Try it with a friend','24 QUESTIONS','one card at a time','Reflection Card Game for Girls Night','Take turns picking a card.'],
  ['read/winter-arc-planner',{shot:'tool-planner-lead.jpg'},'Free quiz','BUILD YOUR PLAN','in a minute','Winter Arc Quiz: Get Your Own Plan','Five questions, one plan.'],
  ['read/december-checklist',{shot:'tool-checklist-lead.jpg'},'Free and clickable','DECEMBER CHECKLIST','tick as you go','Interactive December Checklist','Tick them off as you go.'],
].map { |a| { kind: :e_show, page: a[0], tl: a[2], caps: a[3], script: a[4], title: a[5], desc: a[6] }.merge(a[1]) }

SETS = [A, B, C, D, E, F]
abort 'twelve each' unless SETS.all? { |s| s.size == 12 }
pins = []
12.times { |k| SETS.each_with_index { |s, i| pins << s[k].merge(n: 530 + pins.size, tone: (k + i) % 5) } }
# phone and printable art sit on light or deep blue only
pins.each { |p| p[:tone] = [0, 1, 3][p[:n] % 3] if p[:kind] == :e_show && (p[:shot] || p[:board]) }
abort 'banned word' if pins.any? { |p| p.values.join(' ') =~ /softer/i }
dupe = pins.map { |p| p[:title][0, 26] }.tally.select { |_, v| v > 1 } rescue {}
abort "same title start: #{dupe}" unless dupe.empty?

sheet = []
rows = pins.map do |p|
  n = p[:n]; base = File.join(OUT, "pin-#{n}")
  abort "no page #{p[:page]}" unless File.exist?(File.join(WEB, p[:page], 'index.html'))
  File.write("#{base}.html", head + send(p[:kind], p, TONES[p[:tone]]) + "</body></html>\n")
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=9000',
         '--allow-file-access-from-files', '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL)
  system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL) or abort "jpg #{n}"
  board, kw = PAGE.fetch(p[:page])
  sheet << %(<figure style="margin:0"><img style="width:100%" src="file://#{base}.png"><figcaption>#{n}</figcaption></figure>)
  [p[:title][0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", BOARDS[board], '', p[:desc],
   "https://vitalityritual.org/#{p[:page]}/?from=pinterest&pin=#{n}", '2027-01-01T12:00:00', kw]
end
CSV.open(File.join(__dir__, 'pool-2026-12-12b-types.csv'), 'w') do |csv|
  csv << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
  rows.each { |r| csv << r }
end
sheet.each_slice(24).with_index do |part, i|
  h = File.join(__dir__, "batch19-sheet-#{i + 1}.html")
  File.write(h, %(<!doctype html><meta charset="utf-8"><body style="margin:0;width:1600px;display:grid;grid-template-columns:repeat(6,1fr);gap:10px;padding:10px;box-sizing:border-box;background:#999;font-size:18px">#{part.join}))
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=20000', '--allow-file-access-from-files', '--window-size=1600,1680',
         "--screenshot=#{File.join(__dir__, "batch19-sheet-#{i + 1}.png")}", "file://#{h}", out: File::NULL, err: File::NULL)
end
puts "ok #{pins.size}"
