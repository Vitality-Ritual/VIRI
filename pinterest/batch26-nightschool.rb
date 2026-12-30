# encoding: utf-8
# Pins 841-856 (30 Dec 2026): first Night School pins, over her Pinterest photos, teasing only.
#   ruby -E utf-8:utf-8 -Ku pinterest/batch26-nightschool.rb
src = File.read(File.join(__dir__, 'batch21-guides.rb'), encoding: 'utf-8')
eval(src[0...src.index('GIFT =')].sub('"g21-"', '"g26-"'), binding, File.join(__dir__, 'batch21-guides.rb'))
GOAL = 'Winter Arc Plans & Goal Setting'; GRAD = 'Post-Grad Life in Your 20s'
SLOW = 'Slow Mornings & Cozy Aesthetic'; BOOK = 'Books, Coffee & Cozy Reading'
THAT = 'That Girl Routines & Healthy Habits'; HAB = 'Healthy Habits & Wellness'
# photo | layout | script | CAPS | line | board | title | description | keywords
T = <<~LIST
23|card|welcome to|NIGHT SCHOOL|Free courses for curious people|#{BOOK}|Night School: Free Courses You Can Take at Home|Free courses you can read or watch at home. The first one is all about your attention.|free online courses, learn something new, personal curriculum
29|bottom|why can’t I|FOCUS ANYMORE?|There’s a free course for that|#{HAB}|Why Can’t I Focus Anymore? Start Here|A free course on how your attention works. Take it in 15 minutes, a weekend or a month.|how to focus, attention span, why can’t i focus
54|split|a personal|CURRICULUM|Already made for you|#{GRAD}|A Personal Curriculum That’s Already Made for You|Love the personal curriculum idea but never know where to start? Start with this one.|personal curriculum, personal curriculum ideas, learn something new
05|bottom|have you got|15 MINUTES?|Learn something new|#{THAT}|Learn Something New Today in 15 Minutes|A free mini course you can finish in about 15 minutes. No account needed to start.|learn something new, 15 minute habits, free mini course
06|card|back to school|IN YOUR PAJAMAS|No grades and no tuition|#{SLOW}|Back to School, but Make It Cozy|Free courses from the VIRI Edit that you can take from your couch.|cozy night in, free online courses, cozy hobbies
35|split|your weekend,|BUT INTERESTING|Something better than scrolling|#{SLOW}|What to Do This Weekend Instead of Scrolling|A free course that fits in one weekend, for when you want to do something with it.|things to do this weekend, instead of scrolling, screen time ideas
21|card|what even is|ATTENTION?|You use it all day long|#{BOOK}|What Is Attention, Really? A Free Course|A free course on something you use every single day. Read it or watch it.|psychology for beginners, attention, how the brain works
32|bottom|do you miss|LEARNING?|But not the homework|#{GRAD}|Miss Learning? Try a Free Course at Home|For anyone who misses learning new things and has a full calendar.|learning as an adult, lifelong learning, free courses online
61|split|a new kind of|NIGHT ROUTINE|For curious people|#{SLOW}|A Night Routine for Curious People|Trade the last scroll of the day for one short lesson.|night routine, evening routine ideas, learn at night
52|card|learn something|JUST FOR FUN|Nobody is grading you|#{BOOK}|Learn Something Just for Fun This Year|Free courses made for curiosity, not a certificate.|learn for fun, new hobbies 2027, free courses
46|bottom|for your next|LUNCH BREAK|A free mini course|#{GRAD}|Something Good to Learn on Your Lunch Break|A free course short enough for a lunch break.|lunch break ideas, learn at work, free mini course
03|split|wait, what did|I JUST READ?|Your brain has its reasons|#{BOOK}|Why Does My Mind Wander When I Read?|A free course on attention, for anyone who has ever read the same page twice.|mind wandering, reading focus, how to focus when reading
42|card|one subject,|ONE MONTH|A plan that’s ready to go|#{GOAL}|A One Month Learning Plan for January|A free month of lessons on one subject, already planned for you.|january learning plan, personal curriculum, 2027 goals
20|bottom|put your phone|DOWN GENTLY|Then come learn why it’s hard|#{THAT}|Why Is It So Hard to Put My Phone Down?|A free course on your attention, and what keeps pulling at it.|phone habits, screen time, attention span
37|split|this year, be a|BEGINNER AGAIN|Start with one small lesson|#{GOAL}|New Year, New Subject: Be a Beginner Again|Pick something you’re curious about and start with 15 minutes.|new year goals, learn something new 2027, beginner mindset
51|card|read it or|WATCH IT|A free course, your way|#{HAB}|Free Courses You Can Read or Watch|Choose your length, then read the lessons or watch them. Free from the VIRI Edit.|free online courses, video lessons, learn at home
LIST
used = File.read(File.join(__dir__, 'scheduled-titles.txt'), encoding: 'utf-8').lines.map(&:chomp).reject(&:empty?)
rows = []
jobs = T.lines.map(&:chomp).each_with_index.map do |line, i|
  ph, lay, script, caps, items, board, title, desc, kw = line.split('|')
  n = 841 + i; base = File.join(OUT, "pin-#{n}")
  abort "bad line #{i}" unless kw
  abort 'banned word' if line =~ /softer/i
  abort "title used: #{title}" if used.any? { |t| title.start_with?(t) }
  pal = i.even? ? :cream : (i % 4 == 1 ? :cocoa : :espresso)
  size = caps.length > 14 ? 58 : (caps.length > 10 ? 66 : 80)
  File.write("#{base}.html", head + over(lay.to_sym, pal, use(ps(ph.to_i)), script, caps, items.split(';'), size: size, fs: 36) + "</body></html>\n")
  rows << [title, "https://vitalityritual.org/pins/pin-#{n}.jpg", board, '', desc, "https://vitalityritual.org/night-school/browse.html?from=pinterest&pin=#{n}", '', kw]
  [n, base]
end
jobs.reject! { |n, b| File.size?(File.join(WEB, 'pins', "pin-#{n}.jpg")) && File.size?("#{b}.png") }
jobs.each_slice(3) do |g|
  g.map { |n, base| Thread.new do
    system(CHROME, '--headless=new', "--user-data-dir=/private/tmp/claude-501/s/579716229781/scratchpad/pq#{n}", '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=7000', '--window-size=1000,1500', "--screenshot=#{base}.png", "file://#{base}.html", out: File::NULL, err: File::NULL) or abort "shot #{n}"
    system('sips', '-s', 'format', 'jpeg', '-s', 'formatOptions', '86', "#{base}.png", '--out', File.join(WEB, 'pins', "pin-#{n}.jpg"), out: File::NULL) or abort "jpg #{n}"
  end }.each(&:join)
end
et = 5 * 3600
slots = [[30, [20, 21]], [31, [8, 12, 17, 20]]].flat_map { |d, hs| hs.map { |h| Time.utc(2026, 12, d, h) } } + [1, 2].flat_map { |d| [8, 12, 17, 20].map { |h| Time.utc(2027, 1, d, h) } } + [8, 12].map { |h| Time.utc(2027, 1, 3, h) }
CSV.open(File.join(__dir__, 'nightschool-1230-upload.csv'), 'w') { |c| c << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']; rows.each_with_index { |r, i| r[6] = (slots[i] + et).strftime('%Y-%m-%dT%H:%M:%S'); c << r } }
sheet = File.join(__dir__, 'batch26-sheet.html')
File.write(sheet, %(<!doctype html><body style="margin:0;background:#fbf8f1;display:grid;grid-template-columns:repeat(6,300px);gap:6px">) + rows.map { |r| %(<img src="out/#{File.basename(r[1], '.jpg')}.png" width="300">) }.join + '</body>')
system(CHROME, '--headless=new', "--user-data-dir=/private/tmp/claude-501/s/579716229781/scratchpad/pqs", '--disable-gpu', '--hide-scrollbars', '--allow-file-access-from-files', '--window-size=1830,1362', "--screenshot=#{File.join(__dir__, 'batch26-sheet.png')}", "file://#{sheet}", out: File::NULL, err: File::NULL)
puts "#{rows.size} pins, #{slots.size} slots, longest title #{rows.map { |r| r[0].size }.max}"
