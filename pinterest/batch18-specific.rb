# encoding: utf-8
# Pins 466-529 (12 Dec 2026): article pins with a specific promise in French Blue, four per article.
# WHY: in the Dec 5-11 numbers, specific article pins got clicked far more often than mood pins.
#   ruby -E UTF-8:UTF-8 pinterest/batch18-specific.rb
# Output: out/pin-466..529.png, website/pins/pin-*.jpg, pool-2026-12-12.csv (topup.rb re-times it), batch18-sheet.png
require 'csv'
src = File.read(File.join(__dir__, 'make-pins.rb'), encoding: 'UTF-8')
eval(src[0...src.index('only = ARGV')].sub("require_relative 'pins-data'", "require File.join(__dir__, 'pins-data')").gsub('__dir__', "'#{__dir__}'"), binding, File.join(__dir__, 'make-pins.rb'))
b17 = File.read(File.join(__dir__, 'batch17-articles.rb'), encoding: 'UTF-8')
eval(b17[b17.index('def t_photo_title')...b17.index('# the finished boards')])
WEB = File.join(ROOT, 'website')
BOARDS[:slow]     = 'Slow Mornings & Cozy Aesthetic'
BOARDS[:xmas]     = 'Christmas Aesthetic & December Mood Board'
BOARDS[:books]    = 'Books, Coffee & Cozy Reading'
BOARDS[:yoga]     = 'Yoga, Pilates & Wellness Aesthetic'
BOARDS[:thatgirl] = 'That Girl Routines & Healthy Habits'

# article => [board, keywords, [photo, small label, CAPS, script, title, description] x4]
A = {
 'holiday-gift-guide' => [:xmas, 'gift guide for her, fitness gifts, gifts for runners, christmas gift ideas', [
  ['holiday-gifts.webp','Gift guide','FOR THE FIT GIRL','gift ideas','Christmas Gift Ideas for the Fitness Girl in Your Life','Gift ideas for every kind of fitness girl. Save it before you shop.'],
  [34,'For the runner','SHE RUNS?','gift her this','What to Get a Girl Who Loves to Run','Shopping for a runner? Start with this gift guide.'],
  [57,'For the class girl','PILATES FRIEND','gift ideas','Gift Ideas for Your Friend Who Never Misses Pilates','For the friend who is always on her way to class.'],
  [20,'Last minute','STILL SHOPPING?','start here','Last Minute Holiday Gifts for Active Women','Still shopping? A short gift guide for the active women on your list.']]],
 'first-marathon-guide' => [:run, 'first marathon, marathon training for beginners, running tips, 26.2', [
  ['first-marathon-guide-watch.jpg','Beginner runners','FIRST MARATHON','a realistic guide','A Realistic First Marathon Guide for Beginner Runners','What I would tell anyone training for their first 26.2.'],
  [23,'26.2','CAN YOU RUN IT?','start like this','How to Start Marathon Training When It Feels Impossible','A realistic look at training for your first marathon.'],
  [34,'Save for training','RACE TRAINING','for first timers','Marathon Training for First Timers: Save This','Save this for the start of your training block.'],
  [48,'Real talk','26.2 MILES','without the hype','Training for 26.2 Without Losing Your Whole Life','Honest, realistic advice for a first marathon.']]],
 'nobody-tells-marathon' => [:run, 'marathon advice, running for beginners, first marathon tips', [
  ['nobody-tells-marathon-cover.jpg','First marathon','NOBODY TELLS YOU','about training','What Nobody Tells You About Marathon Training','Five things I wish I had known before my first marathon.'],
  [63,'Before you sign up','5 THINGS','I wish I knew','5 Things to Know Before Your First Marathon','Read this before you sign up for 26.2.'],
  [59,'Runner girl','LONG RUN LIFE','the real version','The Honest Side of Long Run Season','The parts of marathon training that do not make the photos.'],
  [2,'Thinking about it?','SIGNING UP?','read this first','Thinking of Signing Up for a Marathon? Read This','Five honest notes from a first marathon.']]],
 'run-essentials' => [:run, 'running essentials, running gear for women, beginner running', [
  ['run-essentials.jpg','Starting out','NEW TO RUNNING','what you need','Running Essentials for Women Who Are Just Starting','The gear that has carried me through every mile.'],
  ['gear-shoe.jpg','Gear list','RUNNING GEAR','worth having','Beginner Running Gear List: What Is Worth Buying','Starting your running journey? A short list to begin with.'],
  ['gear-vest.jpg','Day one','GOING RUNNING?','pack these','What to Buy Before You Start Running','Top essentials to get your running journey going.'],
  ['dc-run-mount-vernon-trail.jpg','My kit','WHAT I RUN WITH','every mile','What I Actually Run With: A Runner’s Kit','The things I reach for on every run.']]],
 'podcasts-for-runs' => [:wellness, 'podcasts for women, running podcasts, commute podcasts, podcast recommendations', [
  ['podcasts-cover.jpg','Press play','4 PODCASTS','for your next run','4 Podcasts for Your Next Run or Commute','What I press play on when the miles get long.'],
  [21,'Commute','LONG COMMUTE?','listen to these','Podcast Recommendations for a Long Commute','Four shows to make the commute go faster.'],
  [52,'Hot girl walk','WALK AND LISTEN','4 good ones','Podcasts to Listen to on Your Daily Walk','Lace up and press play on one of these four.'],
  [29,'For your 20s','NEED A SHOW?','start here','Looking for a New Podcast? 4 I Keep Playing','Four podcasts worth adding to your queue.']]],
 'books-changed-how-i-think' => [:books, 'books to read in your 20s, book recommendations for women, reading list', [
  ['books-library-cover.jpg','Reading list','BOOKS FOR YOUR 20s','that stayed with me','Books That Changed How I See My 20s','The books that changed how I see this decade.'],
  [62,'Winter reading','COZY READING','worth your time','Winter Reading List for Women in Their 20s','Save this for your next bookshop trip.'],
  [30,'Book stack','READ NEXT','these ones','What to Read Next if You Feel a Bit Stuck','A short list of books that shifted my thinking.'],
  [36,'2027 reading','NEW YEAR READS','start the list','Books to Put on Your 2027 Reading List','Start your 2027 reading list with these.']]],
 'december-checklist' => [:xmas, 'december bucket list, december activities, christmas aesthetic, winter checklist', [
  [7,'Free checklist','DECEMBER LIST','16 small things','December Bucket List: 16 Small Activities','Sixteen small activities across four weeks of December.'],
  [16,'This month','BORED IN DECEMBER?','try one','16 Cozy Things to Do in December','Do the ones you like, skip the ones you do not.'],
  [55,'Cozy nights','COZY NIGHT IN','free checklist','Cozy December Activities for Nights In','A free checklist for a gentler month.'],
  [3,'Winter in the city','HOLIDAY PLANS','made easy','Things to Do in December That Are Not Shopping','Small plans for the busiest month of the year.']]],
 'vision-board' => [:arc, '2027 vision board, vision board maker, vision board wallpaper, printable vision board', [
  [18,'Free tool','2027 VISION BOARD','make it in minutes','Make a 2027 Vision Board Online for Free','Your photos and your words, made into a wallpaper or a board to print.'],
  [46,'Phone wallpaper','NEW LOCK SCREEN','for 2027','Turn Your 2027 Goals Into a Phone Wallpaper','Make your own vision board wallpaper, free.'],
  ['coffee-table.jpg','Vision board night','INVITE THE GIRLS','print and plan','Vision Board Night Idea: Make Them Printable','Make a board to print and bring to your next girls night.'],
  ['money-desk.jpg','Laptop wallpaper','DESK VIEW','your 2027 goals','Free Vision Board Wallpaper for Your Work Laptop','Put your 2027 where you will see it every workday.']]],
 'dc-long-run-route' => [:run, 'washington dc running route, long run route, running in dc, dc guide', [
  ['dc-run-cover.jpg','Washington, D.C.','21 MILE TOUR','run the city','A 21 Mile Running Route Through Washington, D.C.','My favorite 21 mile tour of D.C.'],
  ['dc-run-tidal-basin.jpg','D.C. runners','LONG RUN ROUTE','past the monuments','Where to Do Your Long Run in Washington, D.C.','A long run route I love, with the views to match.'],
  ['dc-run-lincoln-memorial.jpg','Sightsee on foot','SEE D.C.','on a run','See the D.C. Monuments on a Run','Sightseeing and mileage in one morning.'],
  [53,'Save for your trip','RUNNING IN D.C.','the route I love','Visiting D.C.? A Running Route to Save','Pack your shoes and save this route.']]],
 'first-six-months-corporate' => [:career, 'first job advice, corporate girl, new grad tips, career advice for women', [
  ['corporate-six-months.webp','New job','FIRST 6 MONTHS','7 things to know','7 Things to Know in Your First 6 Months of Work','The lessons nobody tells you on day one.'],
  [42,'Corporate girl','NEW IN CORPORATE?','read this','New in Corporate? 7 Things I Wish I Had Known','Seven honest notes from my first six months.'],
  [5,'New grads','9 TO 5 NOTES','save for monday','First Job Advice for New Graduates','Save this for your first week.'],
  ['corporate-six-months.webp','Career advice','WORK LESSONS','learned early','Career Lessons I Learned in My First Job','What I would tell myself before I started.']]],
 'saving-money' => [:postgrad, 'saving money tips, post grad budget, living alone, money in your 20s', [
  ['money-desk.jpg','Money in your 20s','13 WAYS','I save money','13 Ways to Save Money Living on Your Own','The small habits that add up.'],
  ['money-autumn.jpg','Post grad','RENT AND REAL LIFE','how I save','Post Grad Budget Tips for Girls Living Alone','How I save money as a post grad living on my own.'],
  [40,'Spend less','SPENDING LESS','without misery','How to Spend Less in Your 20s','Thirteen habits I actually use.'],
  [51,'Money habits','SMALL HABITS','that add up','Money Saving Habits for Your First Apartment','Small habits for a first salary and a first place.']]],
 'side-project-full-time' => [:career, 'side project ideas, start a side hustle, 9 to 5, creative project', [
  ['side-project-cover.jpg','After 5 PM','SIDE PROJECT','with a day job','How to Start a Side Project With a Full Time Job','What I have learned building VIRI around a 9 to 5.'],
  ['typing.jpg','Creative girls','START THE THING','after work','Want to Start Something After Work? Read This','Honest notes on building around a 9 to 5.'],
  [14,'Your idea','STILL JUST AN IDEA?','begin here','How to Finally Start the Idea You Keep Putting Off','For the idea that has been sitting in your notes app.'],
  [11,'9 to 5 plus','NO TIME?','do this','Finding Time for a Side Project When You Work 9 to 5','How I fit VIRI around a full time job.']]],
 'turning-23' => [:postgrad, 'life lessons in your 20s, turning 23, birthday reflections, advice for 20s', [
  ['turning-23.webp','Birthday notes','23 THINGS','I have learned','23 Things I Learned by 23','What 23 years have taught me so far.'],
  [8,'Early 20s','IN YOUR 20s?','save this','Life Advice for Women in Their Early 20s','Twenty three honest lessons to save for later.'],
  [32,'Birthday month','TURNING 23?','read this','Turning 23? Read This Before Your Birthday','A birthday read for your early 20s.'],
  [61,'Lessons','WISHED I KNEW','sooner','Lessons in Your 20s I Wish I Knew Sooner','The things I would tell a younger me.']]],
 'winter-arc-planner' => [:arc, 'winter arc plan, winter arc quiz, winter goals, free planner', [
  [1,'One minute quiz','YOUR WINTER ARC','build it free','Build Your Winter Arc Plan in One Minute','A one minute quiz for your own winter plan.'],
  [27,'Free planner','WINTER PLAN','made for you','Free Winter Arc Planner Made From a Short Quiz','Answer a few questions and get a plan that fits you.'],
  [58,'Not too late','LATE TO START?','begin today','Starting Your Winter Arc Late? Build a Plan Today','It is not too late. Build a plan that fits your week.'],
  [6,'Winter goals','NO PLAN YET?','take the quiz','Winter Goals but No Plan? Take This Quiz','One minute, one page, your own plan.']]],
 'pick-a-card' => [:slow, 'reflection questions, end of year journal prompts, new year reflection', [
  [38,'December reflection','PICK A CARD','24 questions','24 Questions to Reflect on Before the New Year','A December reflection in five cards.'],
  [12,'Journal night','JOURNAL PROMPTS','for year end','End of Year Journal Prompts to Try Tonight','Pick a card and see what it asks.'],
  [69,'Before 2027','HOW WAS 2026?','ask yourself','Year in Review Questions Before 2027','A calm way to close the year.'],
  [22,'Quiet hour','PICK ONE CARD','answer honestly','A Card Game for Reflecting on Your Year','Pick one card and answer honestly.']]],
 'loving-december' => [:faves, 'december favorites, winter favorites, monthly favorites, cozy finds', [
  ['loving-december-cover.jpg','Favorites','LOVING THIS','December','6 Things I Am Loving This December','Six things making my December.'],
  [70,'Winter finds','SMALL JOYS','on repeat','Winter Favorites for Women in Their 20s','A short list of what I keep reaching for.'],
  [44,'Monthly list','ON REPEAT','this month','December Favorites Worth Saving','What has been on repeat for me this month.'],
  [26,'Cozy season','WHAT I LOVE','right now','My Cozy Season Favorites Right Now','Six small favorites from this month.']]],
}

P = %i[cream sand oat cocoa espresso]
pins = []
4.times do |k|
  A.each_with_index do |(art, (board, kw, list)), ai|
    ph, tl, caps, script, title, desc = list[k]
    img = ph.is_a?(Integer) ? File.join(ROOT, 'instagram', 'ig-photos', format('viri-ig-%02d.jpg', ph)) : File.join(WEB, 'assets', ph)
    abort "missing #{img}" unless File.exist?(img)
    abort "no page #{art}" unless File.exist?(File.join(WEB, 'read', art, 'index.html'))
    t = %i[photo_title photo_band photo_full][(ai + k) % 3]
    pins << { n: 466 + pins.size, a: art, t: t, pal: P[(ai + k) % 5], tl: tl, caps: caps, script: script,
              line: 'on the viri edit', sub: 'on the viri edit', photo: "file://#{img}", board: board, kw: kw, title: title, desc: desc }
  end
end
abort 'banned word' if pins.any? { |p| p.values.join(' ') =~ /softer/i }

sheet = []
rows = pins.map do |p|
  n = p[:n]; base = File.join(OUT, "pin-#{n}")
  File.write("#{base}.html", head + send("t_#{p[:t]}", p) + "</body></html>\n")
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=9000',
         '--allow-file-access-from-files', '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL)
  system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL) or abort "jpg #{n}"
  sheet << %(<figure style="margin:0"><img style="width:100%" src="file://#{base}.png"><figcaption>#{n}</figcaption></figure>)
  [p[:title][0, 100], "https://vitalityritual.org/pins/pin-#{n}.jpg", BOARDS[p[:board]], '', p[:desc],
   "https://vitalityritual.org/read/#{p[:a]}/?from=pinterest&pin=#{n}", '2027-01-01T12:00:00', p[:kw]]
end
CSV.open(File.join(__dir__, 'pool-2026-12-12.csv'), 'w') do |csv|
  csv << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
  rows.each { |r| csv << r }
end
sheet.each_slice(32).with_index do |part, i|
  h = File.join(__dir__, "batch18-sheet-#{i + 1}.html")
  File.write(h, %(<!doctype html><meta charset="utf-8"><body style="margin:0;width:1600px;display:grid;grid-template-columns:repeat(8,1fr);gap:10px;padding:10px;box-sizing:border-box;background:#999">#{part.join}))
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--virtual-time-budget=20000', '--allow-file-access-from-files', '--window-size=1600,1270',
         "--screenshot=#{File.join(__dir__, "batch18-sheet-#{i + 1}.png")}", "file://#{h}", out: File::NULL, err: File::NULL)
end
puts "ok #{pins.size}"
