# encoding: utf-8
# Pins 795-842 (29 Dec 2026): 48 January pins designed over her Pinterest photos, teasing only.
#   ruby -E utf-8:utf-8 -Ku pinterest/batch25-january.rb
src = File.read(File.join(__dir__, 'batch21-guides.rb'), encoding: 'utf-8')
eval(src[0...src.index('GIFT =')].sub('"g21-"', '"g25-"'), binding, File.join(__dir__, 'batch21-guides.rb'))

GOAL = 'Winter Arc Plans & Goal Setting'; GRAD = 'Post-Grad Life in Your 20s'; RUNB = 'Running & Marathon Training'
SLOW = 'Slow Mornings & Cozy Aesthetic'; BOOK = 'Books, Coffee & Cozy Reading'; YOGA = 'Yoga, Pilates & Wellness Aesthetic'
THAT = 'That Girl Routines & Healthy Habits'; HAB = 'Healthy Habits & Wellness'

# photo | layout | script | CAPS | line;line | board | title | path | description | keywords
T = <<~LIST
32|bottom|build your|WINTER ARC PLAN|One page, made for you|#{GOAL}|Make a One Page Winter Arc Plan for January|read/winter-arc-planner/|Build a free one-page winter arc plan in about a minute.|winter arc plan, january goals, winter arc planner
06|card|make your|2027 VISION BOARD|Free, in your browser|#{GOAL}|How to Make a 2027 Vision Board for Free|read/vision-board/|Pick photos and words, then save your 2027 vision board as a wallpaper.|2027 vision board, vision board ideas, free vision board maker
14|split|the|2027 BUCKET LIST|How many would you do?|#{GOAL}|A 2027 Bucket List Worth Actually Doing|read/bucket-list-2027/|Bucket list ideas for 2027, with a blank card you can fill in yourself.|2027 bucket list, bucket list ideas, things to do this year
54|bottom|money habits|FOR 2027|Which one are you missing?|#{GRAD}|Money Habits to Start in 2027|read/money-habits-2027/|Money habits for the new year from a post-grad paying her own rent.|money habits 2027, budgeting in your 20s, new year money goals
30|card|from a recruiter:|JOB HUNTING|Read this before you apply|#{GRAD}|Job Application Advice From a Recruiter|read/job-application-advice/|What I would tell you about applying, as a recruiter.|job application tips, recruiter advice, new grad job search
63|split|which|WORKOUT ARE YOU?|A one minute quiz|#{YOGA}|Which Workout Should You Try This January?|workout-quiz/|Find the workout that fits you with a free one-minute quiz.|workout quiz, what workout should i do, january fitness
29|bottom|what is your|WINTER ARC?|Take the one minute quiz|#{GOAL}|Winter Arc Quiz: What Should You Focus On?|quiz/|Take the free one-minute winter arc quiz from the VIRI Edit.|winter arc quiz, january focus, winter arc ideas
37|card|draw a|REFLECTION CARD|One question, one honest answer|#{GOAL}|New Year Journal Prompts, One Card at a Time|read/pick-a-card/|Pick a card and answer one of 24 free reflection questions.|new year journal prompts, reflection questions, journaling ideas
56|split|a free|HABIT TRACKER|Print it for your fridge|#{THAT}|Free Printable Habit Tracker for January|printable/|A free printable habit tracker from the VIRI Edit.|printable habit tracker, january habit tracker, free printable
27|bottom|training for|MARATHON TWO|What changes the second time|#{RUNB}|Marathon Number Two: What I Am Changing|read/marathon-2-training/|How I am training for marathon number two.|second marathon training, marathon plan, running in 2027
23|card|books that changed|HOW I THINK|Is yours on the list?|#{BOOK}|Books That Changed How I Think|read/books-changed-how-i-think/|The books that stayed with me long after the last page.|books to read in 2027, life changing books, book list
11|bottom|new job in|JANUARY|Start here before day one|#{GRAD}|New Year, New Corporate Job: Start Here|read/corporate-job-january/|What to know before starting a corporate job in the new year.|first corporate job, starting a job in january, new job tips
55|split|your first|SIX MONTHS|What nobody briefs you on|#{GRAD}|Your First Six Months in a Corporate Job|read/first-six-months-corporate/|Honest notes from the first six months of corporate life.|first job advice, corporate girl, first six months at work
51|card|how to|BUILD YOUR WEBSITE|Yes, you can do it yourself|#{GRAD}|Beginner Guide to Making Your Own Website|read/build-your-website/|How I approached building a website of my own.|build your own website, side project ideas, beginner website
44|bottom|the 2027|GUIDE|For the year you keep meaning to have|#{GOAL}|The Ultimate Guide to Starting 2027 Well|read/ultimate-guide-2027/|A guide to planning your 2027 from the VIRI Edit.|2027 guide, new year planning, how to plan your year
46|card|the sunday|NEWSLETTER|For women in their 20s|#{SLOW}|A Free Sunday Newsletter for Your 20s|subscribe/|A free Sunday newsletter for women in their 20s.|newsletter for women, life in your 20s, sunday reading
26|split|thinking about|TURNING 23?|Notes from the other side|#{GRAD}|Turning 23: What I Know Now|read/turning-23/|Thoughts on turning 23 from the VIRI Edit.|turning 23, life in your early 20s, birthday reflections
64|bottom|a very|BORING SATURDAY|And why I want more of them|#{SLOW}|The Case for a Boring Saturday|read/boring-saturday/|In defense of a Saturday with nothing impressive in it.|slow saturday, weekend routine, slow living in your 20s
33|card|are you|ALWAYS BUSY?|It might not be a flex|#{SLOW}|When Busy Becomes Your Personality|read/busy-personality-trait/|On being busy, and what it is covering for.|busy culture, slow living, work life balance
40|split|confessions of a|TYPE A GIRL|You may recognize yourself|#{THAT}|Confessions of a Type A Girl|read/type-a-confessions/|Honest confessions from a lifelong planner.|type a girl, organized girl aesthetic, planner girl
03|bottom|feeling|BURNT OUT?|Read this before Monday|#{GRAD}|Corporate Burnout in Your 20s|read/corporate-burnout/|On burnout in your first corporate years.|corporate burnout, burnout in your 20s, work stress
18|card|how to|SAVE MONEY|Without giving up your life|#{GRAD}|How to Save Money While Living on Your Own|read/saving-money/|Saving habits from a post-grad renting on her own.|how to save money, living alone budget, money tips for women
57|split|thinking about a|FIRST MARATHON?|Start with this guide|#{RUNB}|A First Marathon Guide for Real Beginners|read/first-marathon-guide/|A realistic beginner guide to your first 26.2.|first marathon, beginner marathon guide, marathon training 2027
61|bottom|things nobody|TELLS RUNNERS|About training for 26.2|#{RUNB}|What Nobody Tells You Before a Marathon|read/nobody-tells-marathon/|The things that surprised me in marathon training.|before your first marathon, marathon advice, running truths
49|card|what I pack|FOR A RUN|The things I reach for|#{RUNB}|Running Essentials I Actually Use|read/run-essentials/|The running essentials I keep reaching for.|running essentials, running gear for women, new runner
34|split|lessons from|A YEAR OF RUNNING|Learned the slow way|#{RUNB}|Running Lessons to Take Into 2027|read/running-lessons-2026/|What a year of running taught me.|running lessons, running motivation, new runner tips
45|bottom|press play|ON YOUR RUN|Podcasts for the long ones|#{RUNB}|Podcasts to Save for Your Next Run|read/podcasts-for-runs/|Podcasts for your next run or commute.|running podcasts, podcasts for women, commute listening
24|card|free tools|FOR A FRESH START|Planners, quizzes, printables|#{HAB}|Free Planners and Quizzes for a Fresh Start|tools/|Free planners, quizzes and printables from the VIRI Edit.|free planner, new year reset tools, printables
35|split|questions for|LAST YEAR|Answer them before you plan|#{GOAL}|Review 2026 Before You Plan 2027|read/performance-review-2026/|Questions to look back on your year, with a free printable.|annual review questions, review your year, reflection printable
59|bottom|one more|GOOD BOOK|A reading list with opinions|#{BOOK}|Nonfiction That Might Change Your Mind|read/books-changed-how-i-think/|Books that shifted how I see things.|nonfiction recommendations, reading list 2027, book ideas
07|card|a calmer|JANUARY PLAN|Pick less, keep it longer|#{HAB}|A Calm January Plan That Fits One Page|read/winter-arc-planner/|Build a free one-page plan for January.|calm january, gentle january goals, january reset
62|split|new year,|NEW ROUTINE|Track it on paper|#{HAB}|January Routine Tracker You Can Print|printable/|Print a free habit tracker and start your routine.|january routine, habit tracker printable, daily routine
09|bottom|plan something|TO LOOK FORWARD TO|Make a list for 2027|#{SLOW}|Things to Look Forward to in 2027|read/bucket-list-2027/|Ideas for your 2027 bucket list.|things to look forward to, 2027 ideas, new year fun
20|card|your next|WALLPAPER|Make it your vision board|#{THAT}|Make a Vision Board Phone Wallpaper|read/vision-board/|Make a free vision board and save it as your wallpaper.|vision board wallpaper, phone wallpaper 2027, vision board maker
48|split|a slow|SUNDAY NOTE|In your inbox each week|#{SLOW}|A Cozy Sunday Read in Your Inbox|subscribe/|A free Sunday newsletter from the VIRI Edit.|sunday reset, cozy reading, newsletter for your 20s
17|bottom|ask yourself|ONE THING|Then write it down|#{SLOW}|An Evening Journal Question for the New Year|read/pick-a-card/|Draw a card and answer one question tonight.|evening journaling, journal question, night routine
05|card|which kind of|MOVER ARE YOU?|The quiz has an answer|#{YOGA}|Find a Workout Routine You Will Keep|workout-quiz/|A free quiz to match you with a workout.|find your workout, pilates or running, fitness routine
12|split|where to|BEGIN IN JANUARY|Let the quiz pick|#{YOGA}|Not Sure Where to Start This January?|quiz/|A free one-minute quiz to find your winter focus.|where to start, january motivation, winter arc help
21|bottom|write your|APPLICATION|From the other side of the desk|#{GRAD}|Applying for Jobs in January? Read This|read/job-application-advice/|Application and interview advice from a recruiter.|january job search, resume advice, interview advice
58|card|before your|FIRST DAY|A January start, explained|#{GRAD}|New Corporate Job? Read Before You Start|read/corporate-job-january/|Notes for anyone starting a corporate job this month.|first day at work, corporate outfit and tips, new hire
38|split|make room|IN YOUR BUDGET|New year money habits|#{GRAD}|Budget Reset Habits for the New Year|read/money-habits-2027/|Money habits to try this year.|budget reset, money reset january, financial goals
31|bottom|from idea|TO FULL TIME|What a side project asks of you|#{GRAD}|Turning a Side Project Into a Full-Time Thing|read/side-project-full-time/|On side projects and what it takes to go all in.|side project, start something, career in your 20s
15|card|enough with|ROMANTICIZING|A slightly honest essay|#{SLOW}|Done Romanticizing Everything|read/done-romanticizing/|An honest essay on romanticizing your life.|romanticize your life, honest essay, life in your 20s
53|split|try something|NEW IN 2027|Start with the list|#{GOAL}|New Things to Try This Year|read/bucket-list-2027/|A 2027 bucket list to borrow from.|new hobbies 2027, things to try, year goals
42|bottom|a letter|EVERY SUNDAY|Career, running and real life|#{HAB}|Weekly Reading for Women in Their 20s|subscribe/|Career, running and life notes every Sunday.|weekly newsletter, women in their 20s, career and wellness
43|card|set up your|JANUARY DESK|Then make the plan|#{THAT}|Desk Reset and a One Page January Plan|read/winter-arc-planner/|Clear the desk, then build your one-page plan.|desk reset, january plan, that girl routine
LIST

rows = []
T.lines.map(&:chomp).each_with_index do |line, i|
  ph, lay, script, caps, items, board, title, path, desc, kw = line.split('|')
  n = 795 + i; base = File.join(OUT, "pin-#{n}")
  abort "exists #{n}" if File.exist?(File.join(WEB, 'pins', "pin-#{n}.jpg"))
  abort "bad line #{i}" unless kw
  abort 'banned word' if line =~ /softer/i
  pal = i.even? ? :cream : (i % 4 == 1 ? :cocoa : :espresso)
  size = caps.length > 14 ? 58 : (caps.length > 10 ? 66 : 80)
  body = over(lay.to_sym, pal, use(ps(ph.to_i)), script, caps, items.split(';'), size: size, fs: 36)
  File.write("#{base}.html", head + body + "</body></html>\n")
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=7000', '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL) or abort "shot #{n}"
  system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL) or abort "jpg #{n}"
  rows << [title, "https://vitalityritual.org/pins/pin-#{n}.jpg", board, '', desc, "https://vitalityritual.org/#{path}?from=pinterest&pin=#{n}", '', kw]
end
CSV.open(File.join(__dir__, 'pool-2026-12-29.csv'), 'w') { |c| c << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']; rows.each { |r| c << r } }
rows.each_slice(24).with_index do |slice, k|
  sheet = File.join(__dir__, "batch25-sheet#{k}.html")
  File.write(sheet, %(<!doctype html><body style="margin:0;background:#fbf8f1;display:grid;grid-template-columns:repeat(6,300px);gap:6px">) + slice.map { |r| %(<img src="out/#{File.basename(r[1], '.jpg')}.png" width="300">) }.join + '</body>')
  system(CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1830,1818', "--screenshot=#{File.join(__dir__, "batch25-sheet#{k}.png")}", "file://#{sheet}", out: File::NULL, err: File::NULL)
end
puts "#{rows.size} pins"
