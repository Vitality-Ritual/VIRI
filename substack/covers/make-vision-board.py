# Covers for the 2027 Vision Board Maker: striped ground, off-white card, type only (no photographs).
#   python3 substack/covers/make-vision-board.py   (run from the project folder)
import subprocess, os
D=os.path.dirname(os.path.abspath(__file__))
A=os.path.join(D,'..','..','website','assets')
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
def shot(w,h,cw,ch,stripe,out):
    html=f"""<meta charset="utf-8"><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;1,6..96,400&family=Mea+Culpa&display=swap">
<style>*{{margin:0;box-sizing:border-box}}body{{width:{w}px;height:{h}px;background:repeating-linear-gradient(90deg,#e8e3db 0 {stripe}px,#d3cabd {stripe}px {stripe*2}px);display:grid;place-items:center}}
.card{{position:relative;width:{cw}px;height:{ch}px;background:#fcfaf7;box-shadow:0 26px 60px -18px rgba(59,50,42,.38),0 4px 14px rgba(59,50,42,.08);font-family:'Bodoni Moda',serif;color:#6e6055;display:flex;flex-direction:column;align-items:center;justify-content:center}}
.t{{position:absolute;top:32px;font-size:12px;letter-spacing:.22em;text-transform:uppercase}}.l{{left:40px}}.r{{right:40px}}
.my{{font:400 66px/1 'Mea Culpa',cursive;color:#7d6d60}}
.year{{font:400 138px/1 'Bodoni Moda',serif;color:#5a4433;margin-top:-10px}}
.sub{{font-size:26px;letter-spacing:.14em;text-transform:uppercase;color:#3b322a;margin-top:22px;text-align:center}}
.b{{position:absolute;bottom:36px;left:0;right:0;text-align:center;font-size:12px;letter-spacing:.22em;text-transform:uppercase}}</style>
<div class="card"><span class="t l">The VIRI Edit</span><span class="t r">Free tool</span>
<div class="my">make your</div><div class="year">2027</div><div class="sub">Vision board</div>
<span class="b">vitalityritual.org</span></div>"""
    f=os.path.join(D,'vision-board-source.html'); open(f,'w',encoding='utf-8').write(html)
    png=os.path.join(D,'vision-board-tmp.png') if out.endswith('.jpg') else out
    subprocess.run([CHROME,'--headless=new','--disable-gpu','--hide-scrollbars','--force-prefers-color-scheme=light','--virtual-time-budget=8000',f'--window-size={w},{h}','--screenshot='+png,'file://'+f],stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
    if png!=out:
        subprocess.run(['sips','-s','format','jpeg','-s','formatOptions','88',png,'--out',out],stdout=subprocess.DEVNULL); os.remove(png)
    os.remove(f); print(os.path.basename(out))
os.makedirs(os.path.join(A,'og'),exist_ok=True)
shot(800,1224,600,880,40,os.path.join(A,'vision-board-cover.jpg'))
shot(1280,960,860,620,40,os.path.join(A,'vision-board-lead.jpg'))
shot(1200,630,700,430,30,os.path.join(A,'og','vision-board.jpg'))
shot(1200,630,700,430,30,os.path.join(D,'substack-vision-board.png'))
