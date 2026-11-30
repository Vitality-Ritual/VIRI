# Three ORIGINAL cover options (no photos) for "Which workout matches you?" (30 Nov 2026; Margaret: every cover must be original).
# Quiz motif = lettered answer bubbles, so the cover says "quiz" without listing any result (tease, do not summarize).
#   python3 substack/covers/make-workout-quiz-options.py [OUTDIR]
import subprocess, os, sys
D = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else D
os.makedirs(OUT, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FONTS = '<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Mea+Culpa&display=swap">'

def bubbles(filled, size, gap, ink, paper, line):
    out = ''
    for i, ch in enumerate('ABCD'):
        on = i == filled
        bg = ink if on else 'transparent'
        col = paper if on else ink
        out += f'<span style="width:{size}px;height:{size}px;border-radius:50%;border:1.5px solid {line if not on else ink};background:{bg};color:{col};display:grid;place-items:center;font:400 {int(size*0.42)}px \'Bodoni Moda\',serif;letter-spacing:.04em">{ch}</span>'
    return f'<div style="display:flex;gap:{gap}px;justify-content:center">{out}</div>'

def card_option(ground, name):
    return f'''{FONTS}<style>*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:{ground};display:grid;place-items:center}}
.card{{position:relative;width:660px;height:400px;background:#fcfaf7;box-shadow:0 26px 60px -18px rgba(40,32,26,.4),0 4px 14px rgba(40,32,26,.1);font-family:'Bodoni Moda',serif;color:#6e6055}}
.t{{position:absolute;top:30px;font-size:11.5px;letter-spacing:.24em;text-transform:uppercase}}.l{{left:44px}}.r{{right:44px}}
.title{{position:absolute;left:0;right:0;top:78px;text-align:center;font:400 104px/1 'Mea Culpa',cursive;color:#5a4433}}
.sub{{position:absolute;left:0;right:0;top:198px;text-align:center;font-size:24px;letter-spacing:.06em;text-transform:uppercase;color:#3b322a}}.sub i{{font-style:italic}}
.bub{{position:absolute;left:0;right:0;top:262px}}
.b{{position:absolute;bottom:38px;font-size:11.5px;letter-spacing:.24em;text-transform:uppercase}}
.seal{{position:absolute;bottom:24px;left:50%;margin-left:-23px;width:46px;height:46px;border:1px solid #bfb1a3;border-radius:50%;display:grid;place-items:center;font-size:15px;letter-spacing:.08em;color:#6e6055;padding-left:.08em}}
</style><div class="card"><span class="t l">The VIRI Edit</span><span class="t r">A one-minute quiz</span>
<div class="title">Which workout</div><div class="sub">matches <i>you?</i></div>
<div class="bub">{bubbles(2, 34, 18, '#4a382b', '#fcfaf7', '#8a7968')}</div>
<span class="b" style="left:44px">Take the quiz</span><span class="seal">VR</span><span class="b" style="right:44px">vitalityritual.org</span></div>'''

def frame_option():
    return f'''{FONTS}<style>*{{margin:0;box-sizing:border-box}}body{{width:1200px;height:630px;background:#efe7dc;display:grid;place-items:center;font-family:'Bodoni Moda',serif;color:#4a382b}}
.fr{{position:relative;width:1080px;height:510px;border:1px solid #b9a998}}.fr:before{{content:'';position:absolute;inset:10px;border:1px solid #d3c7b9}}
.t{{position:absolute;top:34px;font-size:12px;letter-spacing:.26em;text-transform:uppercase;color:#7a6a5c}}.l{{left:44px}}.r{{right:44px}}
.title{{position:absolute;left:0;right:0;top:96px;text-align:center;font:400 150px/1 'Mea Culpa',cursive;color:#5a4433}}
.sub{{position:absolute;left:0;right:0;top:262px;text-align:center;font-size:30px;letter-spacing:.08em;text-transform:uppercase}}.sub i{{font-style:italic}}
.bub{{position:absolute;left:0;right:0;top:346px}}
.b{{position:absolute;bottom:36px;font-size:12px;letter-spacing:.26em;text-transform:uppercase;color:#7a6a5c}}
</style><div class="fr"><span class="t l">The VIRI Edit</span><span class="t r">A one-minute quiz</span>
<div class="title">Which workout</div><div class="sub">matches <i>you?</i></div>
<div class="bub">{bubbles(1, 40, 22, '#4a382b', '#efe7dc', '#8a7968')}</div>
<span class="b" style="left:44px">Take the quiz</span><span class="b" style="right:44px">vitalityritual.org</span></div>'''

def shot(html, name):
    f = os.path.join(OUT, name + '-source.html')
    open(f, 'w', encoding='utf-8').write(html)
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-prefers-color-scheme=light',
                    '--virtual-time-budget=8000', '--window-size=1200,630', '--screenshot=' + os.path.join(OUT, name + '.png'), 'file://' + f],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(f)
    print(name, 'ok')

shot(card_option('#a9b3a0', 'sage'), 'workout-quiz-option-1-sage')
shot(card_option('#e4cdc3', 'blush'), 'workout-quiz-option-2-blush')
shot(frame_option(), 'workout-quiz-option-3-frame')
