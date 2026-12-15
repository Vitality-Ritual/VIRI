/* Design Your Homepage (15 Dec 2026). A small tool that goes with the "build your own website" article:
   pick a style, a layout and your words, watch a phone homepage draw itself, then save it as a picture.
   Everything is drawn on one canvas, so the preview and the download are the same drawing. Photos never
   leave the browser; saving asks for an email, which joins the list (same pattern as the vision board).
   HPMAKER.mount(slot,{subscribe:async(email)=>({error}|{data}), save:async(blob,name)=>string, count:(path,title)=>void}) */
const HPMAKER=(()=>{
const W=1080,H=1920;
/* four palettes: [page, card, ink, accent]; the swatches are also what the brand quiz shows */
const PALS=[
 {id:'editorial',name:'Editorial',c:['#f4eee2','#e6dccb','#2a3140','#7a2e3a'],sw:['#2a3140','#f4eee2','#7a2e3a','#b8975a']},
 {id:'minimal',name:'Quiet minimal',c:['#faf8f4','#e8e0d2','#3d352d','#8a7b68'],sw:['#e8e0d2','#b9ad9a','#5d5348','#faf8f4']},
 {id:'fresh',name:'Fresh and sporty',c:['#ffffff','#dce9f5','#1f3b5c','#f2786b'],sw:['#8fb8de','#1f3b5c','#ffffff','#f2786b']},
 {id:'romantic',name:'Romantic',c:['#fbf4ee','#f3d9d9','#4a2f35','#c9737f'],sw:['#f3d9d9','#c9737f','#fbf4ee','#a8b79a']},
 {id:'frenchblue',name:'French blue',c:['#f4eee2','#dfe7ee','#2a3646','#345578'],sw:['#345578','#dfe7ee','#f4eee2','#bed3e6']},
 {id:'midnight',name:'Midnight',c:['#1e2633','#2c3646','#f4eee2','#d9b97a'],sw:['#1e2633','#2c3646','#f4eee2','#d9b97a']},
];
/* heading font, body font, and whether the headline is italic */
const FONTS=[
 {id:'editorial',name:'Sharp serif',h:'"Bodoni Moda"',b:'"EB Garamond"',it:false,w:400},
 {id:'minimal',name:'Light and clean',h:'"Cormorant Garamond"',b:'Jost',it:false,w:500},
 {id:'fresh',name:'Bold and friendly',h:'Poppins',b:'Poppins',it:false,w:600},
 {id:'romantic',name:'Romantic script',h:'"Playfair Display"',b:'Lora',it:true,w:500},
];
const STYLES=[
 {id:'editorial',name:'The Editorial',pal:0,font:0,layout:1},
 {id:'minimal',name:'The Quiet Minimalist',pal:1,font:1,layout:0},
 {id:'fresh',name:'The Fresh and Sporty',pal:2,font:2,layout:2},
 {id:'romantic',name:'The Romantic',pal:3,font:3,layout:0},
];
const LAYOUTS=['Centered','Photo on top','Poster'];
const FONT_LOADS=['400 40px "Bodoni Moda"','400 40px "EB Garamond"','500 40px "Cormorant Garamond"','500 40px Jost','600 40px Poppins','400 40px Poppins','italic 500 40px "Playfair Display"','500 40px "Playfair Display"','400 40px Lora'];
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

function wrap(x,t,font,max){x.font=font;const out=[];let cur='';String(t).split(/\s+/).forEach(w=>{if(!w)return;const n=cur?cur+' '+w:w;if(x.measureText(n).width>max&&cur){out.push(cur);cur=w;}else cur=n;});if(cur)out.push(cur);return out;}
function cover(x,img,bx,by,bw,bh){const r=Math.max(bw/img.width,bh/img.height),w=img.width*r,h=img.height*r;x.save();x.beginPath();x.rect(bx,by,bw,bh);x.clip();x.drawImage(img,bx+(bw-w)/2,by+(bh-h)/2,w,h);x.restore();}
function arch(x,bx,by,bw,bh){x.beginPath();x.moveTo(bx,by+bh);x.lineTo(bx,by+bw/2);x.arc(bx+bw/2,by+bw/2,bw/2,Math.PI,0);x.lineTo(bx+bw,by+bh);x.closePath();}
function rr(x,bx,by,bw,bh,r){x.beginPath();x.moveTo(bx+r,by);x.arcTo(bx+bw,by,bx+bw,by+bh,r);x.arcTo(bx+bw,by+bh,bx,by+bh,r);x.arcTo(bx,by+bh,bx,by,r);x.arcTo(bx,by,bx+bw,by,r);x.closePath();}

/* the whole drawing; s = {pal,font,layout,name,tag,sub,btn,nav:[3],photo:Image|null} */
function paint(cv,s){
  const x=cv.getContext('2d'),P=PALS[s.pal].c,F=FONTS[s.font];
  const [BG,CARD,INK,ACC]=P;
  const head=(px)=>`${F.it?'italic ':''}${F.w} ${px}px ${F.h}, Georgia, serif`;
  const body=(px,w=400)=>`${w} ${px}px ${F.b}, Arial, sans-serif`;
  x.clearRect(0,0,W,H);x.fillStyle=BG;x.fillRect(0,0,W,H);x.textBaseline='alphabetic';
  const dark=PALS[s.pal].id==='midnight';
  const photoBox=(bx,by,bw,bh,shape)=>{
    x.save();
    if(shape==='arch')arch(x,bx,by,bw,bh);else if(shape==='round')rr(x,bx,by,bw,bh,36);else{x.beginPath();x.rect(bx,by,bw,bh);}
    x.clip();
    if(s.photo)cover(x,s.photo,bx,by,bw,bh);
    else{x.fillStyle=CARD;x.fillRect(bx,by,bw,bh);x.fillStyle=ACC;x.globalAlpha=.16;x.beginPath();x.arc(bx+bw*.68,by+bh*.34,bw*.2,0,7);x.fill();x.globalAlpha=.1;x.beginPath();x.arc(bx+bw*.3,by+bh*.82,bw*.38,0,7);x.fill();x.globalAlpha=1;
      x.fillStyle=INK;x.globalAlpha=.45;x.textAlign='center';x.font=body(30,500);x.fillText('YOUR PHOTO HERE',bx+bw/2,by+bh/2+10);x.globalAlpha=1;}
    x.restore();
  };
  const nav=(over)=>{
    const col=over?'#ffffff':INK;x.fillStyle=col;x.textAlign='left';x.font=head(46);x.fillText(s.name||'Your name',64,150);
    x.fillStyle=col;[0,1,2].forEach(i=>x.fillRect(W-64-54,118+i*16,54,4));
  };
  const button=(cx,by,left)=>{
    x.font=body(34,500);const t=(s.btn||'Join').toUpperCase(),sp=3;const w=[...t].reduce((a,c)=>a+x.measureText(c).width+sp,0)+96,h=100;const bx=left?72:cx-w/2;
    x.fillStyle=ACC;rr(x,bx,by,w,h,h/2);x.fill();x.fillStyle=dark?INK:'#ffffff';if(PALS[s.pal].id==='minimal'||PALS[s.pal].id==='romantic'||PALS[s.pal].id==='editorial'||PALS[s.pal].id==='frenchblue')x.fillStyle='#fdfaf4';
    x.textAlign='left';let tx=bx+48;[...t].forEach(c=>{x.fillText(c,tx,by+64);tx+=x.measureText(c).width+sp;});return by+h;
  };
  const chips=(col,y)=>{
    const labels=(s.nav||[]).slice(0,3);const gw=(W-144-2*24)/3;
    labels.forEach((l,i)=>{const bx=72+i*(gw+24);x.fillStyle=col.bg;rr(x,bx,y,gw,150,28);x.fill();x.fillStyle=col.fg;x.textAlign='center';x.font=body(32,500);
      const ls=wrap(x,l||'Page',body(32,500),gw-40).slice(0,2);ls.forEach((t,k)=>x.fillText(t,bx+gw/2,y+(ls.length>1?62:85)+k*40));});
    x.textAlign='center';x.fillStyle=col.fg;x.globalAlpha=.55;x.font=body(28);x.fillText('yourwebsite.com',W/2,y+150+90);x.globalAlpha=1;
  };
  const lines=(t,font,max,cx,y,lh,align,col)=>{x.fillStyle=col;x.textAlign=align;x.font=font;const ls=wrap(x,t,font,max);ls.forEach((l,i)=>x.fillText(l,cx,y+i*lh));return y+ls.length*lh;};
  if(s.layout===0){            /* centered */
    nav(false);
    x.fillStyle=ACC;x.globalAlpha=.9;x.fillRect(W/2-40,250,80,3);x.globalAlpha=1;
    let y=lines(s.tag||'Your headline goes here',head(96),880,W/2,370,106,'center',INK);
    y=lines(s.sub||'',body(40),780,W/2,y+30,56,'center',INK);
    y=button(W/2,y+50,false);
    {const top=y+70,hh=Math.max(300,Math.min(1560-top,760));photoBox(180,top,720,hh,'arch');}
    chips({bg:CARD,fg:INK},1620);
  }else if(s.layout===1){      /* photo on top */
    photoBox(0,0,W,900,'rect');x.fillStyle='rgba(0,0,0,.18)';x.fillRect(0,0,W,260);nav(true);
    let y=lines(s.tag||'Your headline goes here',head(88),900,72,1040,98,'left',INK);
    y=lines(s.sub||'',body(38),860,72,y+24,54,'left',INK);
    button(0,y+44,true);
    chips({bg:CARD,fg:INK},1650);
  }else{                        /* poster */
    photoBox(0,0,W,H,'rect');x.fillStyle=dark?'#0f1520':INK;x.globalAlpha=s.photo?.46:.9;x.fillRect(0,0,W,H);x.globalAlpha=1;
    if(!s.photo){x.save();x.fillStyle=ACC;x.globalAlpha=.25;x.beginPath();x.arc(W*.78,H*.3,300,0,7);x.fill();x.restore();}
    nav(true);
    const tc=dark?INK:'#ffffff';
    let y=lines(s.tag||'Your headline goes here',head(112),900,W/2,720,122,'center','#ffffff');
    y=lines(s.sub||'',body(40),760,W/2,y+30,56,'center','#ffffff');
    button(W/2,y+56,false);
    chips({bg:'rgba(255,255,255,.92)',fg:'#2a3140'},1650);void tc;
  }
}

const DEF={style:0,pal:0,font:0,layout:1,name:'Maya Ellis',tag:'Slow mornings and small wins',sub:'A newsletter for women building a life they love, one ritual at a time.',btn:'Join the list',nav:['About','Journal','Shop']};
const KEY='viri-hp-v1';

function mount(slot,env){
  let st;try{st={...DEF,...JSON.parse(localStorage.getItem(KEY)||'{}')};}catch(e){st={...DEF};}
  try{const pre=localStorage.getItem('viri-hp-style');if(pre!==null){const i=STYLES.findIndex(z=>z.id===pre);if(i>=0){const z=STYLES[i];st={...st,style:i,pal:z.pal,font:z.font,layout:z.layout};}localStorage.removeItem('viri-hp-style');}}catch(e){}
  st.photo=null;let photoURL=null,joined=false;try{joined=localStorage.getItem('viri-hp-joined')==='1';}catch(e){}
  slot.innerHTML=`<div class="hp">
   <div class="hp-grid">
    <div class="hp-stage"><div class="hp-phone"><canvas id="hp-cv" width="${W}" height="${H}" aria-label="Preview of your homepage"></canvas></div>
     <p class="hp-hint">This is a mock-up of a phone homepage. Change anything on the right and it redraws.</p></div>
    <div class="hp-ctl">
     <section><h3>1. Pick a style</h3><div class="hp-row" id="hp-style">${STYLES.map((z,i)=>`<button type="button" data-i="${i}">${esc(z.name.replace('The ',''))}</button>`).join('')}</div></section>
     <section><h3>2. Make it yours</h3>
      <p class="hp-lab">Colors</p><div class="hp-row" id="hp-pal">${PALS.map((p,i)=>`<button type="button" class="hp-sw" data-i="${i}" aria-label="${esc(p.name)}"><i style="background:${p.c[0]}"></i><i style="background:${p.c[1]}"></i><i style="background:${p.c[2]}"></i><i style="background:${p.c[3]}"></i><em>${esc(p.name)}</em></button>`).join('')}</div>
      <p class="hp-lab">Fonts</p><div class="hp-row" id="hp-font">${FONTS.map((f,i)=>`<button type="button" data-i="${i}" style="font-family:${f.h},Georgia,serif;${f.it?'font-style:italic;':''}">${esc(f.name)}</button>`).join('')}</div>
      <p class="hp-lab">Layout</p><div class="hp-row" id="hp-layout">${LAYOUTS.map((l,i)=>`<button type="button" data-i="${i}">${l}</button>`).join('')}</div></section>
     <section><h3>3. Add your words</h3>
      <label>Your name or site name<input id="hp-name" maxlength="28"></label>
      <label>Headline<input id="hp-tag" maxlength="60"></label>
      <label>One line under it<textarea id="hp-sub" rows="2" maxlength="110"></textarea></label>
      <label>Button<input id="hp-btn" maxlength="20"></label>
      <div class="hp-three"><label>Page 1<input id="hp-n0" maxlength="14"></label><label>Page 2<input id="hp-n1" maxlength="14"></label><label>Page 3<input id="hp-n2" maxlength="14"></label></div></section>
     <section><h3>4. Add a photo <span>(optional)</span></h3><div class="hp-row"><label class="hp-file">Choose a photo<input type="file" accept="image/*" id="hp-photo"></label><button type="button" id="hp-nophoto" hidden>Remove photo</button></div><p class="hp-hint">Your photo stays on your device.</p></section>
     <section class="hp-save"><button type="button" class="hp-go" id="hp-save">Save my homepage</button><p class="hp-hint" id="hp-msg"></p>
      <div class="hp-gate" id="hp-gate" hidden><p>Save it free. Join the VIRI Edit, one email every Sunday, and your picture downloads. Unsubscribe anytime.</p>
       <form id="hp-form"><input type="email" id="hp-email" placeholder="you@email.com" required autocomplete="email" aria-label="Your email"><button type="submit">Save</button></form></div></section>
    </div></div></div>`;
  const $=s=>slot.querySelector(s),cv=$('#hp-cv');
  const draw=()=>paint(cv,st);
  const sync=()=>{
    slot.querySelectorAll('#hp-style button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===st.style)));
    slot.querySelectorAll('#hp-pal button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===st.pal)));
    slot.querySelectorAll('#hp-font button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===st.font)));
    slot.querySelectorAll('#hp-layout button').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.i===st.layout)));
  };
  const store=()=>{try{const {photo,...rest}=st;localStorage.setItem(KEY,JSON.stringify(rest));}catch(e){}};
  const set=(k,v)=>{st[k]=v;sync();store();draw();};
  [['name','#hp-name'],['tag','#hp-tag'],['sub','#hp-sub'],['btn','#hp-btn']].forEach(([k,id])=>{const el=$(id);el.value=st[k];el.addEventListener('input',()=>{st[k]=el.value;store();draw();});});
  [0,1,2].forEach(i=>{const el=$('#hp-n'+i);el.value=st.nav[i]||'';el.addEventListener('input',()=>{st.nav[i]=el.value;store();draw();});});
  $('#hp-style').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const z=STYLES[+b.dataset.i];st.style=+b.dataset.i;st.pal=z.pal;st.font=z.font;st.layout=z.layout;sync();store();draw();env.count&&env.count('homepage-style-'+z.id,'Picked a homepage style');});
  $('#hp-pal').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set('pal',+b.dataset.i);});
  $('#hp-font').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set('font',+b.dataset.i);});
  $('#hp-layout').addEventListener('click',e=>{const b=e.target.closest('button');if(b)set('layout',+b.dataset.i);});
  $('#hp-photo').addEventListener('change',e=>{const f=e.target.files&&e.target.files[0];if(!f)return;if(photoURL)URL.revokeObjectURL(photoURL);photoURL=URL.createObjectURL(f);const im=new Image();im.onload=()=>{st.photo=im;$('#hp-nophoto').hidden=false;draw();};im.src=photoURL;});
  $('#hp-nophoto').addEventListener('click',()=>{st.photo=null;$('#hp-nophoto').hidden=true;$('#hp-photo').value='';draw();});
  const msg=t=>{$('#hp-msg').textContent=t;};
  const finish=async()=>{
    draw();const blob=await new Promise(r=>cv.toBlob(r,'image/png'));if(!blob){msg('Could not save. Please try again.');return;}
    env.count&&env.count('homepage-download','Saved a homepage design');
    msg(env.save?await env.save(blob,'my-homepage-design.png'):'');
  };
  $('#hp-save').addEventListener('click',()=>{if(joined){finish();}else{$('#hp-gate').hidden=false;$('#hp-email').focus();}});
  $('#hp-form').addEventListener('submit',async e=>{e.preventDefault();const b=e.target.querySelector('button');b.disabled=true;
    let r;try{r=env.subscribe?await env.subscribe($('#hp-email').value):{error:{message:'Saving is unavailable right now. Please try again later.'}};}catch(err){r={error:{message:'Something went wrong. Please try again.'}};}
    b.disabled=false;if(r&&r.error){msg(r.error.message||'Something went wrong.');return;}
    joined=true;try{localStorage.setItem('viri-hp-joined','1');}catch(err){}$('#hp-gate').hidden=true;finish();});
  sync();draw();
  /* the fonts load from Google; redraw once they are in so the first picture is right */
  Promise.all(FONT_LOADS.map(f=>document.fonts.load(f).catch(()=>0))).then(()=>draw());
}
return {mount,paint,PALS,FONTS,STYLES};
})();
