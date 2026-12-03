# encoding: utf-8
# Standing Pinterest top-up (Margaret, 29 Nov 2026: "always top off the Pinterest so we never run out of pins").
# Pinterest holds at most 100 SCHEDULED pins, so each run adds (100 - current "Scheduled Pins" count) pins, hourly at :30 ET,
# continuing after the last slot already used. State lives in pinterest/topup-state.json.
#
#   ruby -E UTF-8:UTF-8 pinterest/topup.rb plan FREE      builds pinterest/topup-<stamp>.csv (does NOT mark anything used)
#   ruby -E UTF-8:UTF-8 pinterest/topup.rb commit CSV     after a successful Pinterest upload: marks titles used + saves state
#   ruby -E UTF-8:UTF-8 pinterest/topup.rb status         pool size, last slot, hours of runway
#
# Pool = photo-*.csv first, then batch14-a/b, batch12-a..f, batch13-a..d, plus any pinterest/pool-*.csv (new batches: drop them in as pool-<name>.csv).
# Titles already used are the 26-char prefixes in pinterest/scheduled-titles.txt.
require 'csv'
require 'json'
require 'time'
DIR = __dir__
# Words Margaret does not want in any pin (29 Nov 2026: "avoid in every pin"); pool rows containing them are skipped.
BANNED = /softer/i
STATE = File.join(DIR, 'topup-state.json')
USED  = File.join(DIR, 'scheduled-titles.txt')
ET = 5 * 3600   # EST offset (UTC-5); revisit when daylight saving starts in March 2027
def now_et; Time.now.utc - ET; end            # a Time whose UTC fields read as ET wall clock
def fmt_et(t); t.utc.strftime('%Y-%m-%dT%H:%M'); end
def state; File.exist?(STATE) ? JSON.parse(File.read(STATE)) : {}; end
def used; File.exist?(USED) ? File.read(USED, encoding: 'UTF-8').lines.map(&:chomp).reject(&:empty?) : []; end
def pool
  # photo pins first (Margaret: photos outrank text pins), then the text pool
  photo = Dir[File.join(DIR, 'photo-*.csv')].sort.map { |f| File.basename(f, '.csv') }
  files = photo + %w[batch14-a batch14-b batch12-a batch12-b batch12-c batch12-d batch12-e batch12-f batch13-a batch13-b batch13-c batch13-d]
  files += Dir[File.join(DIR, 'pool-*.csv')].sort.map { |f| File.basename(f, '.csv') }
  have = used
  rows = []
  files.each do |f|
    p = File.join(DIR, "#{f}.csv")
    next unless File.exist?(p)
    CSV.read(p, headers: true, encoding: 'UTF-8').each { |r| rows << r unless have.any? { |t| r['Title'].start_with?(t) } || r.fields.compact.join(' ') =~ BANNED }
  end
  rows
end
def runway_hours; s = state; return 0 unless s['last_slot_et']; ((Time.parse(s['last_slot_et'] + ':00 UTC') - now_et) / 3600).floor; end

# 3 Dec 2026 (Margaret: "15 pins instead of 24"): publishing slots are hourly at :30 from 7:30 AM to 9:30 PM ET = 15 a day.
# (Until 5 Dec 2026 the already-scheduled queue is still the old 24/day.)
SLOT_HOURS = (7..21).to_a
def slots_after(t, n)
  out = []; day = Time.utc(t.year, t.month, t.day)
  while out.size < n
    SLOT_HOURS.each { |h| s = day + h * 3600 + 1800; out << s if s > t && out.size < n }
    day += 86400
  end
  out
end
# how many pins the queue should hold right now = slots still ahead of us up to last_slot_et
def expected_queue; s = state; return 0 unless s['last_slot_et']; last = Time.parse(s['last_slot_et'] + ':00 UTC'); slots_after(now_et, 5000).take_while { |x| x <= last }.size; end

cmd = ARGV[0]
case cmd
when 'status'
  s = state
  puts "pool=#{pool.size} last_slot_et=#{s['last_slot_et']} runway_hours=#{runway_hours} expected_queue=#{expected_queue} last_upload=#{s['uploaded_at']} (#{s['rows']} rows)"
when 'plan'
  free = ARGV[1].to_i
  abort 'FREE must be > 0' if free <= 0
  s = state
  earliest = Time.utc(now_et.year, now_et.month, now_et.day, now_et.hour, 30) + 3 * 3600   # 3 h ahead, on the :30
  after = s['last_slot_et'] ? [Time.parse(s['last_slot_et'] + ':00 UTC'), earliest - 1].max : earliest - 1
  rows = pool.first(free)
  abort 'pool is empty' if rows.empty?
  slots = slots_after(after, rows.size)
  start = slots.first
  out = File.join(DIR, "topup-#{Time.now.strftime('%Y%m%d-%H%M')}.csv")
  CSV.open(out, 'w') do |csv|
    csv << ['Title', 'Media URL', 'Pinterest board', 'Thumbnail', 'Description', 'Link', 'Publish date', 'Keywords']
    rows.each_with_index do |r, i|
      at = slots[i] + ET               # ET wall clock -> UTC
      csv << [r['Title'], r['Media URL'], r['Pinterest board'], '', r['Description'], r['Link'], at.strftime('%Y-%m-%dT%H:%M:%S'), r['Keywords']]
    end
  end
  puts "csv=#{out} rows=#{rows.size} first_et=#{fmt_et(start)} last_et=#{fmt_et(slots.last)} pool_after=#{pool.size - rows.size}"
when 'commit'
  csv = ARGV[1] or abort 'need CSV path'
  rows = CSV.read(csv, headers: true, encoding: 'UTF-8')
  last = rows.map { |r| Time.parse(r['Publish date'] + ' UTC') - ET }.max
  File.write(USED, (used + rows.map { |r| r['Title'][0, 26] }).uniq.join("\n") + "\n")
  File.write(STATE, JSON.pretty_generate('last_slot_et' => fmt_et(last), 'uploaded_at' => Time.now.strftime('%Y-%m-%dT%H:%M:%S%z'), 'rows' => rows.size, 'csv' => File.basename(csv)))
  puts "committed #{rows.size} rows; last_slot_et=#{fmt_et(last)}; pool left=#{pool.size}"
else
  abort 'usage: topup.rb plan FREE | commit CSV | status'
end
