# New, original cover for "The December Checklist" (30 Nov 2026): no stripes (those are Pick a Card's), a cocoa ground, an off-white
# card, and a column of tick circles with blank lines (no real activities shown, so the cover teases and does not summarize).
# Fonts as the other covers: Bodoni Moda + Mea Culpa. Flat and straight.
#   python3 substack/covers/make-december-checklist-v2.py [OUTDIR]
# Writes substack-december-checklist.png (1200x630), december-checklist-cover-portrait.png (800x1224), december-checklist-lead.png (1280x960).
import subprocess, os, sys
D = os.path.dirname(os.path.abspath(__file__))
OUT = sys.argv[1] if len(sys.argv) > 1 else D
os.makedirs(OUT, exist_ok=True)
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FONTS = '<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Mea+Culpa&display=swap">'
TICK = '<svg viewBox="0 0 12 12"><path d="M2.4 6.4 4.9 8.8 9.8 3.4" fill="none" stroke="#fcfaf7" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>'

def rows(done, w, h, gap):
    out = ''
    for i in range(4):
        d = ' done' if i < done else ''
        out += f'<div class="row{d}"><span class="c">{TICK if i < done else ""}</span><span class="ln" style="width:{[w, w*0.82, w*0.92, w*0.7][i]}px"></span></div>'
    return out

CSS = '''*{margin:0;box-sizing:border-box}body{background:#4a382b;display:grid;place-items:center}
.card{position:relative;background:#fcfaf7;box-shadow:0 26px 60px -18px rgba(20,14,10,.55),0 4px 14px rgba(20,14,10,.12);font-family:'Bodoni Moda',serif;color:#6e6055}
.t{position:absolute;text-transform:uppercase;letter-spacing:.24em}
.title{position:absolute;font-family:'Mea Culpa',cursive;color:#5a4433;font-weight:400;line-height:1}
.sub{position:absolute;text-transform:uppercase;letter-spacing:.04em;color:#3b322a}.sub i{font-style:italic}
.seal{position:absolute;left:50%;border:1px solid #bfb1a3;border-radius:50%;display:grid;place-items:center;letter-spacing:.08em;color:#6e6055;padding-left:.08em}
.row{display:flex;align-items:center}
.c{flex:none;border:1.5px solid #8a7968;border-radius:50%;display:grid;place-items:center;background:#fcfaf7}
.done .c{background:#4a382b;border-color:#4a382b}.c svg{width:62%;height:62%}
.ln{height:1.5px;background:#cfc5b8;display:block}.done .ln{background:#b9ac9d}
'''

def landscape(W, H, zoom=1):
    z = f'zoom:{zoom};' if zoom != 1 else ''
    return f'''{FONTS}<style>{CSS}body{{width:{W}px;height:{H}px}}
.card{{{z}width:660px;height:400px}}
.t{{top:30px;font-size:11.5px}}.l{{left:44px}}.r{{right:44px}}
.title{{left:44px;top:128px;font-size:96px}}
.sub{{left:48px;top:262px;font-size:19px}}
.list{{position:absolute;left:392px;top:124px;display:grid;gap:24px}}
.row{{gap:16px}}.c{{width:30px;height:30px}}
.b{{position:absolute;bottom:38px;font-size:11.5px;letter-spacing:.24em;text-transform:uppercase}}
.seal{{bottom:24px;margin-left:-23px;width:46px;height:46px;font-size:15px}}
</style><div class="card"><span class="t l">The VIRI Edit</span><span class="t r">December 1, 2026</span>
<div class="title">December</div><div class="sub">A gentler <i>checklist</i></div>
<div class="list">{rows(2, 130, 30, 24)}</div>
<span class="b" style="left:44px">Sixteen small activities</span><span class="seal">VR</span><span class="b" style="right:44px">vitalityritual.org</span></div>'''

def portrait():
    return f'''{FONTS}<style>{CSS}body{{width:800px;height:1224px}}
.card{{width:600px;height:880px}}
.t{{top:40px;font-size:13px}}.l{{left:44px}}.r{{right:44px}}
.title{{left:0;right:0;top:112px;text-align:center;font-size:140px}}
.sub{{left:0;right:0;top:420px;text-align:center;font-size:28px}}
.list{{position:absolute;left:50%;margin-left:-110px;top:500px;display:grid;gap:26px}}
.row{{gap:20px}}.c{{width:36px;height:36px}}
.b{{position:absolute;bottom:50px;font-size:12px;letter-spacing:.2em;text-transform:uppercase}}
.seal{{bottom:34px;margin-left:-26px;width:52px;height:52px;font-size:17px}}
</style><div class="card"><span class="t l">The VIRI Edit</span><span class="t r">December 1, 2026</span>
<div class="title">December<br>Checklist</div><div class="sub">A gentler <i>month</i></div>
<div class="list">{rows(2, 150, 36, 30)}</div>
<span class="b" style="left:44px">Sixteen small activities</span><span class="seal">VR</span><span class="b" style="right:44px">vitalityritual.org</span></div>'''

def shot(html, name, w, h):
    f = os.path.join(OUT, name + '-source.html')
    open(f, 'w', encoding='utf-8').write(html)
    subprocess.run([CHROME, '--headless=new', '--disable-gpu', '--hide-scrollbars', '--force-prefers-color-scheme=light',
                    '--virtual-time-budget=8000', f'--window-size={w},{h}', '--screenshot=' + os.path.join(OUT, name + '.png'), 'file://' + f],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    os.remove(f)
    print(name, 'ok')

shot(landscape(1200, 630), 'substack-december-checklist', 1200, 630)
shot(portrait(), 'december-checklist-cover-portrait', 800, 1224)
shot(landscape(1280, 960, 1.3), 'december-checklist-lead', 1280, 960)
