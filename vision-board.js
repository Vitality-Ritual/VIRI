/* The 2027 Vision Board Maker. Everything is drawn on one canvas, so what the reader sees is
   exactly what they save. Photos stay in the browser; nothing is uploaded.
   Saving asks for an email first, which joins the VIRI Edit list, then opens the downloads page.
   VBOARD.mount(element, {samples:{n:dataURL}|null, examples:{n:url}|null (shown, never saved), save:async(blob,filename)=>message,
     subscribe:async(email)=>({data}|{error:{message}}), previewNote:string}) */
const VBOARD=(()=>{

/* layouts are the ones Margaret approved on 4 Dec 2026. photo: [x,y,w,h,sample,cropY]
   card: {box:[x,y,w,h],style,text | title+body,at:'card name'} in design units */
const PHONE_SIZE={w:430,h:890,out:[1290,2796]};
const LAPTOP_SIZE={w:660,h:413,out:[2880,1800]};
const PRINT_SIZE={w:760,h:920,out:[2550,3300]};
/* laptop and print versions of the three phone looks: same cards and wording, new boxes */
const reuse=(from,boxes)=>LAYOUTS[from].cards.map((c,i)=>({...c,box:boxes[i][0],sc:boxes[i][1]}));
const LAYOUTS={
  three:{...PHONE_SIZE,family:'three',name:'Three little cards',
    photos:[[0,0,226,326,52],[216,0,214,308,46],[0,314,218,296,20],[206,296,224,336,8],[0,596,228,294,6,.2],[216,618,214,272,38]],
    cards:[{at:'Top card',style:'focus',bg:'#f3ece3',box:[40,112,224,124],text:'Remember why\nyou started.'},
      {at:'Middle card',style:'proud',bg:'#f3ece3',box:[102,340,228,230],text:'make\nyourself\nproud'},
      {at:'Bottom card',style:'steps',bg:'#f3ece3',box:[154,690,244,122],text:'good things\ntake time.'}],
    lock:{cards:{0:[40,222,224,104],1:[102,372,228,214]}}},
  note:{...PHONE_SIZE,family:'note',name:'A note to yourself',
    photos:[[0,0,224,330,46],[214,0,216,306,6,.2],[0,316,216,306,36],[206,292,224,340,70],[0,608,228,282,30],[216,620,214,270,52]],
    cards:[{at:'Your note',style:'letter',bg:'#f4efe6',box:[50,224,330,450],title:'A note to\n2027 me',
      body:'Keep the promises you make to yourself, even the small ones. Take the walk, book the trip, finish the book. You don’t have to do it all in January. You just have to keep showing up.'}],
    lock:{cards:{0:[50,262,330,440]}}},
  corners:{...PHONE_SIZE,family:'corners',name:'Corner cards',
    photos:[[166,0,150,300,50],[304,0,126,312,38],[0,270,146,318,55],[134,286,172,316,52],[292,298,138,304,36],[0,574,156,316,20],[142,588,172,302,70],[298,588,132,180,34]],
    cards:[{at:'Top corner',style:'strong',bg:'#f4efe6',box:[0,0,178,284],text:'Hard weeks\nhappen. We\ntake the nap,\ndrink the\ncoffee, and\nbegin again.'},
      {at:'Middle card',style:'keep',bg:'#f4efe6',box:[112,356,208,292],text:'slow\nprogress\nstill counts,\nso keep\ngoing.'},
      {at:'Bottom corner',style:'become',bg:'#f4efe6',box:[226,718,204,172],text:'Become her,\none ordinary\nday at a time.'}],
    lock:{photos:[[0,0,176,282,12]],cards:{0:[0,236,170,236],1:[196,452,196,240]}}},
  laptop:{...LAPTOP_SIZE,family:'collage',name:'Classic collage',sc:.9,
    photos:[[0,0,152,222,29,.3],[142,0,142,154,59],[274,0,172,202,58],[436,0,224,242,14],[0,212,122,201,52],[112,252,176,161,34],[276,190,134,223,53,.25],[396,336,116,77,46],[500,232,160,181,6,.2]],
    cards:[{at:'First card',style:'caps',bg:'#f7f6f3',box:[110,142,176,120],text:'Remember\nwhy you\nstarted.'},
      {at:'Second card',style:'goal',bg:'#f7f6f3',box:[396,192,114,152],text:'Set a goal\nthat makes you\nwant to jump\nout of bed\nin the morning.'}]},
  print:{...PRINT_SIZE,family:'collage',name:'Classic collage',sc:1.1,
    photos:[[0,0,216,208,29,.3],[206,0,174,216,59],[370,0,152,228,46],[510,0,250,384,58],[0,200,150,234,52],[316,216,142,164,51],[444,208,140,172,22],[98,356,176,244,34],[0,424,112,182,23],[262,350,178,252,53,.25],[424,372,160,236,21],[668,340,92,262,12],[376,590,206,206,38],[572,512,132,204,40],[0,590,206,330,27],[196,720,184,200,30],[686,594,74,326,8],[540,698,162,222,6,.2]],
    cards:[{at:'First card',style:'caps',bg:'#f7f6f3',box:[140,206,186,162],text:'Remember\nwhy you\nstarted.'},
      {at:'Second card',style:'goal',bg:'#f7f6f3',box:[570,372,112,156],text:'Set a goal\nthat makes you\nwant to jump\nout of bed\nin the morning.'},
      {at:'Third card',style:'type',bg:'#f7f6f3',box:[188,540,204,192],text:'born\nto\nmake\nhistory.'},
      {at:'Fourth card',style:'small',bg:'#f7f6f3',box:[366,778,202,142],text:'Good things take time.'}]}
};
Object.assign(LAYOUTS,{
  laptopThree:{...LAPTOP_SIZE,family:'three',name:'Three little cards',
    photos:[[0,0,176,224,52],[166,0,170,206,46],[326,0,176,230,8],[492,0,168,208,14],[0,214,170,199,20],[160,196,178,217,6,.2],[328,220,170,193,38],[488,198,172,215,30]],
    cards:reuse('three',[[[40,58,192,96],.85],[[244,108,172,184],.8],[[432,276,196,90],.8]])},
  laptopNote:{...LAPTOP_SIZE,family:'note',name:'A note to yourself',
    photos:[[0,0,250,214,46],[0,204,236,209,30],[240,0,190,206,38],[226,196,204,217,8],[420,0,240,222,6,.2],[414,212,246,201,52]],
    cards:reuse('note',[[[206,40,248,334],.8]])},
  laptopCorners:{...LAPTOP_SIZE,family:'corners',name:'Corner cards',
    photos:[[140,0,150,214,50],[280,0,130,198,38],[400,0,140,220,6,.2],[530,0,130,206,46],[0,180,128,233,55],[118,184,150,229,52],[258,190,150,223,36],[398,196,140,217,20],[528,196,132,217,34]],
    cards:reuse('corners',[[[0,0,150,192],.75],[[240,92,180,230],.75],[[470,288,190,125],.8]])},
  printThree:{...PRINT_SIZE,family:'three',name:'Three little cards',
    photos:[[0,0,266,320,52],[256,0,254,290,46],[500,0,260,336,38],[0,308,250,310,20],[240,280,276,344,8],[506,324,254,300,36],[0,606,270,314,6,.2],[260,610,246,310,30],[496,612,264,308,55]],
    cards:reuse('three',[[[62,168,292,152],1.35],[[258,352,268,268],1.25],[[392,718,306,146],1.35]])},
  printNote:{...PRINT_SIZE,family:'note',name:'A note to yourself',
    photos:[[0,0,266,322,46],[256,0,250,308,6,.2],[496,0,264,330,14],[0,310,262,316,36],[500,318,260,300,70],[0,614,270,306,30],[260,632,252,288,38],[498,606,262,314,52]],
    cards:reuse('note',[[[158,196,444,528],1.35]])},
  printCorners:{...PRINT_SIZE,family:'corners',name:'Corner cards',
    photos:[[250,0,260,316,50],[498,0,262,350,38],[0,316,262,300,55],[250,306,262,380,52],[500,340,260,310,36],[0,604,256,316,20],[244,660,256,260,70],[492,640,268,280,34]],
    cards:reuse('corners',[[[0,0,262,330],1.35],[[248,328,272,344],1.3],[[486,738,274,182],1.35]])}
});
/* on the lock-screen version no card goes above this line, so the clock stays clear */
const CLOCK=218;
/* "Need some help?": card ideas by theme, plus a longer one per theme for the note card */
const IDEAS={
  confidence:{name:'Confidence',
    lines:['Back yourself first.','Walk in like you belong.','I am allowed to want more.','Be the proof.','Quiet confidence, loud results.','I trust the way I’m going.','Do it nervous.','Take up your space.','My opinion of me counts most.','Brave looks good on you.'],
    notes:['You already have more in you than you give yourself credit for. Say the idea out loud. Apply anyway. Wear the thing. The confidence shows up after you do.','This year you stop waiting to feel ready. You raise your hand, you ask the question, and you let yourself be seen while you’re still learning.']},
  career:{name:'Career',
    lines:['Ask for the thing.','Make the work speak.','New title, same heart.','I am ready for the next role.','Send the email.','Build something that is mine.','Rooms I used to dream about.','Learn it, then lead it.','My name in good rooms.','Promotion energy.'],
    notes:['Keep a list of what you did well, even on slow weeks. Ask for the project, the raise and the introduction. The next step is closer than it looks from your desk.','You are allowed to be ambitious and kind in the same meeting. Do careful work, speak up about it, and go after the role that scares you a little.']},
  wellness:{name:'Wellness',
    lines:['Rest is part of the plan.','Water, sleep, sunlight.','Move because it feels good.','Strong and well rested.','A calm mind, a full life.','One walk can change a day.','I keep promises to my body.','Slow mornings, clear head.','Nourish, don’t punish.','Early nights, bright days.'],
    notes:['Drink the water, take the walk and go to bed on time more often than not. Nothing has to be perfect. You just keep coming back to the things that make you feel like you.','Treat your body like someone you love. Feed it well, move it often and let it rest without earning it first.']},
  money:{name:'Money',
    lines:['Pay future me first.','Save for the life I want.','Money is a skill I’m learning.','Spend it on what I love.','A full savings account.','Debt down, freedom up.','Check the account, no fear.','I can afford my goals.','Invest a little, often.','Calm about money.'],
    notes:['Look at the numbers, even when you’d rather not. Move a little into savings every payday and let it add up. Future you is going to be so relieved.','You don’t need to get it all right this month. Pick one goal, give it a name and put something toward it every time you get paid.']},
  love:{name:'Love & friends',
    lines:['Love that feels easy.','Call the people you miss.','Be the friend who shows up.','More long dinners.','I am loved and I love well.','Choose people who choose me.','Plans that actually happen.','A table full of favorites.','Say it while you can.','Good company, always.'],
    notes:['Text first. Book the dinner. Remember the birthday. The people you love are worth the effort, and the right ones will meet you halfway.','Make room for people who leave you feeling more like yourself. Show up for them, let them show up for you, and say the kind thing out loud.']},
  adventure:{name:'Travel & adventure',
    lines:['Book the trip.','Say yes to somewhere new.','Passport full, heart full.','Take the long way.','A new city this year.','Collect good mornings.','Go before you feel ready.','Window seat, big plans.','Try one new thing a month.','My life, wide open.'],
    notes:['Pick the place and put a date on it. Save a little, look up the flights and tell someone so it becomes real. You will never regret the photos.','Not every adventure needs a passport. Take the class, try the restaurant, drive somewhere new on a Saturday and see who you are there.']}
};
const LOOKS={phone:['three','note','corners'],laptop:['laptop','laptopThree','laptopNote','laptopCorners'],print:['print','printThree','printNote','printCorners']};
const THUMB={phone:[172,373],laptop:[330,207],print:[170,220]};
  /* what the downloads page offers */
  const DOWNLOADS=[
    {id:'phone',title:'Phone wallpaper',note:'Home screen',format:'phone',out:[1290,2796]},
    {id:'lock-screen',title:'Lock screen',note:'Cards sit below the clock',format:'phone',lock:true,out:[1290,2796]},
    {id:'laptop',title:'Laptop wallpaper',note:'Fits most laptop screens',format:'laptop',out:[2880,1800]},
    {id:'print-letter',title:'Printable board',note:'US Letter, 8.5 × 11 in',format:'print',out:[2550,3300]},
    {id:'print-a4',title:'Printable board, A4',note:'210 × 297 mm',format:'print',paper:true,out:[2480,3508]},
    {id:'story',title:'Instagram story',note:'Your board with “my 2027” on top',format:'phone',story:true,out:[1080,1920]}
  ];

const SERIF="'EB Garamond', Georgia, serif", DIDONE="'Bodoni Moda', Didot, serif",
  SANS="Jost, system-ui, sans-serif", TYPE="'Courier Prime', Courier, monospace";
const STYLE={
  caps:{family:SANS,weight:600,size:15,lh:1.75,ls:.14,upper:true,color:'#1e1c1a',scaled:true,pad:8},
  goal:{family:SERIF,weight:500,size:15.5,lh:1.35,align:'block',color:'#1e1c1a',scaled:true,pad:2},
  type:{family:TYPE,weight:400,size:21,lh:1.5,color:'#1e1c1a',scaled:true,pad:8},
  small:{family:SERIF,weight:400,size:15,lh:1.4,color:'#1e1c1a',scaled:true,pad:8},
  focus:{family:DIDONE,weight:600,size:21,lh:1.35,upper:true,color:'#8d7564',pad:12},
  proud:{family:SERIF,weight:400,size:36,lh:1.22,ls:.09,color:'#241f1a',pad:16},
  steps:{family:DIDONE,weight:600,size:26,lh:1.12,align:'stagger',color:'#241f1a',pad:18},
  strong:{family:SERIF,weight:600,size:20,lh:1.5,color:'#54463a',pad:18,top:14},
  keep:{family:SERIF,weight:400,size:25,lh:1.85,color:'#241f1a',pad:16},
  become:{family:DIDONE,weight:500,size:23,lh:1.25,align:'left',color:'#54463a',pad:24,left:32,bottom:18},
  letter:{family:SERIF,weight:400,size:17,lh:1.65,color:'#4c423a',pad:42}
};
/* card colors: [background, ink]. A reader's own color is any #rrggbb. */
const TONES={designed:null,white:['#ffffff','#1f1b17'],ivory:['#f4efe6','#241f1a'],oat:['#e6dccb','#241f1a'],tan:['#d6c5b0','#241f1a'],
  butter:['#f2e7c3','#33290f'],blush:['#ecd5cd','#3a2723'],rose:['#c39a90','#241a17'],sage:['#c6ccb9','#262b1f'],blue:['#c3ccd3','#1f272d'],
  mocha:['#82685a','#fbf7f0'],chocolate:['#4a382b','#f6f0e6'],black:['#1f1b18','#f4efe8']};
const TONE_NAMES={designed:'As designed',white:'White',ivory:'Ivory',oat:'Oat',tan:'Tan',butter:'Butter',blush:'Blush',rose:'Dusty rose',sage:'Sage',blue:'Dusty blue',mocha:'Mocha',chocolate:'Chocolate',black:'Black'};
function toneOf(v){
  if(!v||v[0]!=='#')return TONES[v]||null;
  const n=parseInt(v.slice(1),16),lum=.299*(n>>16)+.587*(n>>8&255)+.114*(n&255);
  return[v,lum>140?'#241f1a':'#f8f4ec'];
}
/* font choices. k evens out how big each face looks at the same point size. */
const FACES={
  designed:{name:'As designed',family:SERIF,weight:400},
  garamond:{name:'Garamond',family:SERIF,weight:400,k:1},
  bodoni:{name:'Bodoni',family:DIDONE,weight:500,k:.94},
  playfair:{name:'Playfair',family:"'Playfair Display', Georgia, serif",weight:500,k:.9},
  cormorant:{name:'Italic',family:"'Cormorant Garamond', Georgia, serif",weight:500,italic:true,k:1.12},
  typewriter:{name:'Typewriter',family:TYPE,weight:400,k:.84,ls:0},
  modern:{name:'Modern',family:SANS,weight:300,k:.9},
  script:{name:'Script',family:"'Mea Culpa', cursive",weight:400,k:1.4,ls:0,noUpper:true}
};
const BLANKS=['#d9d0c3','#cfc4b5','#e0d8cc'];
const FONTS=["600 20px 'Bodoni Moda'","500 20px 'Bodoni Moda'","400 20px 'Bodoni Moda'","400 20px 'EB Garamond'","500 20px 'EB Garamond'","600 20px 'EB Garamond'","italic 400 20px 'EB Garamond'","400 20px 'Courier Prime'","300 20px Jost","400 20px Jost","600 20px Jost","500 20px 'Playfair Display'","italic 500 20px 'Cormorant Garamond'","400 20px 'Mea Culpa'"];

/* ---------- drawing ---------- */
function setFont(g,st,size,italic){g.font=`${italic||st.italic?'italic ':''}${st.weight} ${size}px ${st.family}`;}
function width(g,s,sp){return sp?[...s].reduce((n,ch)=>n+g.measureText(ch).width+sp,0)-sp:g.measureText(s).width;}
function put(g,s,x,y,sp){if(!sp){g.fillText(s,x,y);return;}for(const ch of s){g.fillText(ch,x,y);x+=g.measureText(ch).width+sp;}}
function wrap(g,text,max,sp){
  const out=[];
  for(const line of text.split('\n')){
    let cur='';
    for(const word of line.split(/\s+/).filter(Boolean)){
      const next=cur?cur+' '+word:word;
      if(cur&&width(g,next,sp)>max){out.push(cur);cur=word;}else cur=next;
    }
    out.push(cur);
  }
  return out;
}
/* keep the typed line breaks for as long as a slightly smaller size will hold them, then wrap */
function fit(g,st,text,maxW,maxH,base){
  const typed=text.split('\n');
  for(let s=base;s>=base*.8;s*=.97){
    setFont(g,st,s);const sp=(st.ls||0)*s;
    if(typed.every(l=>width(g,l,sp)<=maxW)&&typed.length*s*st.lh<=maxH)return{size:s,lines:typed,sp};
  }
  let r;
  for(let s=base;s>=base*.3;s*=.95){
    setFont(g,st,s);const sp=(st.ls||0)*s,lines=wrap(g,text,maxW,sp);r={size:s,lines,sp};
    if(lines.every(l=>width(g,l,sp)<=maxW)&&lines.length*s*st.lh<=maxH)break;
  }
  return r;
}
function drawLetter(g,card,x,y,w,h,k,ink){
  k*=card.sc||1;
  const F=card.font&&card.font!=='designed'?FACES[card.font]:null;
  const st={...STYLE.letter,...(F&&card.font!=='script'?{family:F.family,weight:F.weight,italic:F.italic}:{})},maxW=w-2*STYLE.letter.pad*k;
  const head=F?{family:F.family,weight:F.weight,italic:F.italic}:st,hk=F?F.k:1,bk=F&&card.font!=='script'?F.k:1;
  let t,b,tl,bl,total,f=1;
  for(;f>.4;f*=.95){
    t=36*k*f*hk;b=17*k*f*bk;
    setFont(g,head,t,!F);tl=card.title?wrap(g,card.title,maxW,0):[];
    setFont(g,st,b);bl=card.body?wrap(g,card.body,maxW,0):[];
    total=tl.length*t*1.18+(bl.length?24*k*f+bl.length*b*st.lh:0)+36*k*f+14*k;
    if(total<=h-36*k)break;
  }
  let cy=y+(h-total)/2;
  g.textBaseline='middle';g.textAlign='left';
  g.fillStyle=ink||'#4c423a';
  setFont(g,head,t,!F);
  tl.forEach(l=>{g.fillText(l,x+(w-g.measureText(l).width)/2,cy+t*.59);cy+=t*1.18;});
  if(bl.length){cy+=24*k*f;setFont(g,st,b);bl.forEach(l=>{g.fillText(l,x+st.pad*k,cy+b*st.lh/2);cy+=b*st.lh;});}
  cy+=36*k*f;
  const fs=10*k,sp=.24*fs,foot='THE VIRI EDIT';
  g.font=`400 ${fs}px ${SANS}`;g.fillStyle=ink||'#7d6d60';
  put(g,foot,x+(w-width(g,foot,sp))/2,cy+7*k,sp);
}
function drawCard(g,L,card,box,k){
  k*=card.grown||1;
  const [x,y,w,h]=box,t=toneOf(card.tone);
  g.save();
  g.shadowColor='rgba(30,22,14,.22)';g.shadowBlur=7*k;
  g.fillStyle=t?t[0]:card.bg;g.fillRect(x,y,w,h);
  g.restore();
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();
  const ink=t?t[1]:null;
  if(card.style==='letter'){drawLetter(g,card,x,y,w,h,k,ink);g.restore();return;}
  const F=card.font&&card.font!=='designed'?FACES[card.font]:null;
  const st=F?{...STYLE[card.style],family:F.family,weight:F.weight,italic:F.italic,ls:F.ls!=null?F.ls:STYLE[card.style].ls,upper:F.noUpper?false:STYLE[card.style].upper}:STYLE[card.style];
  const base=st.size*(card.sc||(st.scaled?L.sc||1:1))*k*(F?F.k:1),ks=k*(card.sc||1);
  const text=(st.upper?card.text.toUpperCase():card.text).replace(/\s+$/,'');
  if(!text){g.restore();return;}
  const padL=(st.left!=null?st.left:st.pad)*ks,maxW=w-padL-(st.left!=null?10*ks:st.pad*ks);
  const r=fit(g,st,text,maxW,h-12*k,base),lineH=r.size*st.lh,blockH=r.lines.length*lineH;
  setFont(g,st,r.size);g.fillStyle=ink||st.color;g.textBaseline='middle';g.textAlign='left';
  const widest=Math.max(...r.lines.map(l=>width(g,l,r.sp)));
  let cy=y+(h-blockH+(st.top||0)*ks-(st.bottom||0)*ks)/2+lineH/2;
  r.lines.forEach((l,i)=>{
    const lw=width(g,l,r.sp);let lx=x+(w-lw)/2;
    if(st.align==='block')lx=x+(w-widest)/2;
    if(st.align==='left')lx=x+padL;
    if(st.align==='stagger'&&r.lines.length>1){
      const bw=Math.min(maxW,Math.max(widest,176*ks));
      lx=x+(w-bw)/2+(bw-lw)*(i/(r.lines.length-1));
    }
    put(g,l,lx,cy,r.sp);cy+=lineH;
  });
  g.restore();
}
function geometry(img,slot,view,w,h){
  const s=Math.max(w/img.width,h/img.height)*view.zoom,sw=w/s,sh=h/s;
  return{s,sw,sh,sx:(img.width-sw)*view.fx,sy:(img.height-sh)*view.fy};
}

/* ---------- any number of photos ----------
   The designed layouts have a fixed count. For another count the board is cut up again and again,
   always splitting the photo with the most space showing around the cards, then each piece is
   grown a little so neighbours overlap. Seeded, so a given count always comes out the same. */
const LIMITS={phone:[2,14],laptop:[3,16],print:[4,24]};
const EXTRA=[52,46,8,6,20,38,36,30,55,12,14,50,70,34,29,59,58,51,22,23,53,21,40,27];
const formatOf=k=>Object.keys(LOOKS).find(f=>LOOKS[f].includes(k));
const made={};
function arrange(k,n){
  const id=`${k}/${n}`;if(made[id])return made[id];
  const L=LAYOUTS[k],W=L.w,H=L.h,boxes=L.cards.map(c=>c.box);
  let seed=[...id].reduce((a,c)=>(a*31+c.charCodeAt(0))>>>0,7);
  const rnd=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
  const covered=(x,y)=>boxes.some(b=>x>=b[0]&&x<=b[0]+b[2]&&y>=b[1]&&y<=b[1]+b[3]);
  const showing=([x,y,w,h])=>{let v=0;for(let i=0;i<12;i++)for(let j=0;j<12;j++)if(!covered(x+w*(i+.5)/12,y+h*(j+.5)/12))v++;return v/144*w*h;};
  const shape=t=>Math.max(t[2]/t[3],t[3]/t[2]);
  const tiles=[[0,0,W,H]];
  while(tiles.length<n){
    let big=0,most=-1;tiles.forEach((t,i)=>{const v=showing(t);if(v>most){most=v;big=i;}});
    const [x,y,w,h]=tiles[big];let best=null;
    for(const across of [true,false])for(const f of [.38,.44,.5,.56,.62]){
      const a=across?[x,y,w*f,h]:[x,y,w,h*f],b=across?[x+w*f,y,w*(1-f),h]:[x,y+h*f,w,h*(1-f)];
      const va=showing(a),vb=showing(b);
      const score=Math.min(va,vb)/(Math.max(va,vb)||1)-.8*Math.max(0,Math.max(shape(a),shape(b))-1.4)+rnd()*.16;
      if(!best||score>best.score)best={score,a,b};
    }
    tiles.splice(big,1,best.a,best.b);
  }
  const samples=[...new Set([...L.photos.map(p=>p[4]),...EXTRA])],pad=W*.012;
  tiles.sort((a,b)=>(a[1]-b[1])||(a[0]-b[0]));
  return made[id]=tiles.map(([x,y,w,h],i)=>{
    const x0=x>.5?x-pad:0,y0=y>.5?y-pad:0,x1=x+w<W-.5?x+w+pad:W,y1=y+h<H-.5?y+h+pad:H;
    return[x0,y0,x1-x0,y1-y0,samples[i%samples.length]];
  });
}
/* where the board sits inside a download image, in that image's pixels */
function boardRect(opt,L){
  const [W,H]=opt.out;
  if(opt.paper){const h=W*L.h/L.w;return[0,(H-h)/2,W,h];}
  if(opt.story){const h=1500,w=h*430/890;return[(W-w)/2,270,w,h];}
  return[0,0,W,H];
}

  /* the "How many photos" control, on the builder and under each finished board */
  const stepperHTML='<div class="vb-howmany" role="group" aria-label="How many photos"><span>Photos</span><button type="button" data-step="-1" aria-label="Fewer photos">−</button><output></output><button type="button" data-step="1" aria-label="More photos">+</button><button type="button" class="vb-link" data-step="0">Back to the designed number</button></div>';

function mount(root,env={}){
  const samples={},examples={};
  const state={format:'phone',look:{phone:'three',laptop:'laptop',print:'print'},pool:[],over:{},views:{},text:{},tone:'designed',font:'designed',target:'all',per:{},
    useSamples:!!env.samples,repeat:!env.samples,lock:false,sel:null,email:null,
    count:{phone:null,laptop:null,print:null},order:{},pos:{},grow:{},size:{},pick:null,pickCard:null,swapping:false};
  const key=()=>state.look[state.format];
  const clampTo=(n,lo,hi)=>Math.max(lo,Math.min(hi,n));
  /* photos = the spaces on the board. slots[src(i)] = which photo sits in space i, so shuffling and
     swapping move a photo together with its crop and zoom. */
  function layout(k=key(),lock=state.lock){
    const L=LAYOUTS[k],v=lock&&L.lock,n=state.count[formatOf(k)],custom=!!n&&n!==L.photos.length;
    const slots=custom?arrange(k,n):L.photos.concat((L.lock&&L.lock.photos)||[]);
    const orderKey=`${k}/${custom?n:'designed'}`,order=state.order[orderKey]||{},sized=state.size[orderKey]||{};
    const photos=(custom?slots:slots.slice(0,L.photos.length+(v&&L.lock.photos?L.lock.photos.length:0))).map((p,i)=>sized[i]?[...sized[i].slice(0,4),p[4],p[5]]:p);
    const rise=i=>(sized[i]||[])[4]||0,pstack=photos.map((p,i)=>i).sort((a,b)=>rise(a)-rise(b));
    const src=i=>i in order?order[i]:i;
    const cards=L.cards.map((c,i)=>{
      const saved=(state.text[L.family]||{})[i]||{};
      const own=(state.per[L.family]||{})[i]||{};
      let box=v&&L.lock.cards[i]?L.lock.cards[i]:c.box;
      /* moved and resized cards: the whole card scales, words and margins with it */
      const at=(state.pos[k]||{})[i],top=v?CLOCK:0,grown=Math.min((state.grow[k]||{})[i]||1,L.w/box[2],(L.h-top)/box[3]);
      if(at||grown!==1){
        const w=box[2]*grown,h=box[3]*grown,cx=at?at[0]*L.w:box[0]+box[2]/2,cy=at?at[1]*L.h:box[1]+box[3]/2;
        box=[clampTo(cx-w/2,0,L.w-w),clampTo(cy-h/2,top,L.h-h),w,h];
      }
      return{...c,...saved,tone:own.tone||state.tone,font:own.font||state.font,box,grown};
    });
    const lift=i=>((state.pos[k]||{})[i]||[])[2]||0,stack=cards.map((c,i)=>i).sort((a,b)=>lift(a)-lift(b));
    return{...L,photos,cards,slots,src,orderKey,stack,pstack};
  }
  const viewOf=(k,i,slot)=>{const v=state.views[k]||(state.views[k]={});return v[i]||(v[i]={fx:.5,fy:slot[5]!=null?slot[5]:.5,zoom:1});};
  const hasOwn=()=>state.pool.length>0||Object.values(state.over).some(o=>Object.values(o).some(Boolean));
  function photoFor(k,i,slot){
    const o=(state.over[k]||{});
    if(i in o)return o[i];
    if(state.pool[i])return state.pool[i];
    if(state.useSamples&&samples[slot[4]])return samples[slot[4]];
    if(state.repeat&&state.pool.length)return state.pool[i%state.pool.length];
    if(examples[slot[4]]&&!hasOwn())return examples[slot[4]];
    return null;
  }
  /* the four round grips on a photo being resized; kept on the board even when the photo touches its edge,
     and pulled further in where the screen's rounded corner (radius R) would cut one off */
  const CORNERS=[[0,0],[1,0],[0,1],[1,1]];
  const roundness=el=>(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0)/(el.getBoundingClientRect().width||1);
  function gripAt(px,py,r,W,H,R){
    const x=clampTo(px,r,W-r),y=clampTo(py,r,H-r),d=Math.max(r,R-(R-r)*.7);
    return (x<R||x>W-R)&&(y<R||y>H-R)?[clampTo(x,d,W-d),clampTo(y,d,H-d)]:[x,y];
  }
  function handles(g,[x,y,w,h],r,W,H){
    const R=roundness(g.canvas)*W;
    CORNERS.forEach(([a,b])=>{
      g.save();g.beginPath();g.arc(...gripAt(x+a*w,y+b*h,r,W,H,R),r,0,Math.PI*2);
      g.fillStyle='#fff';g.shadowColor='rgba(30,22,14,.45)';g.shadowBlur=r*.7;g.fill();g.shadowBlur=0;
      g.lineWidth=r*.28;g.strokeStyle='#5a4433';g.stroke();g.restore();
    });
  }
  /* laid over every on-screen board while it is being built, so a screenshot is no substitute for saving.
     Finished boards (compose) never get it. */
  function watermark(g,W,H){
    const size=Math.max(9,Math.min(W,H)*.044),text='THE VIRI EDIT  ·  DRAFT',sp=size*.2,reach=Math.hypot(W,H)/2;
    g.save();g.translate(W/2,H/2);g.rotate(-Math.PI/6);
    g.font=`500 ${size}px ${SANS}`;g.textBaseline='middle';g.textAlign='left';
    const tw=width(g,text,sp),stepX=tw+size*2.4,stepY=size*5.2;
    g.lineWidth=size*.12;g.strokeStyle='rgba(46,34,22,.16)';g.fillStyle='rgba(255,255,255,.48)';
    for(let row=0,y=-reach;y<=reach;y+=stepY,row++)for(let x=-reach-(row%2)*stepX/2;x<=reach;x+=stepX){
      let at=x;for(const ch of text){g.strokeText(ch,at,y);g.fillText(ch,at,y);at+=g.measureText(ch).width+sp;}
    }
    g.restore();
  }
  function paint(g,W,H,k,opts={}){
    const L=layout(k),kx=W/L.w,ky=H/L.h,sb=b=>[b[0]*kx,b[1]*ky,b[2]*kx,b[3]*ky];
    g.clearRect(0,0,W,H);g.fillStyle='#c9bfb1';g.fillRect(0,0,W,H);
    L.pstack.forEach(i=>{
      const p=L.photos[i],j=L.src(i),s=L.slots[j],[x,y,w,h]=sb(p),img=photoFor(k,j,s);
      g.save();g.shadowColor='rgba(30,22,14,.22)';g.shadowBlur=7*kx;
      g.fillStyle=BLANKS[i%3];g.fillRect(x,y,w,h);g.restore();
      if(img){const q=geometry(img,s,viewOf(k,j,s),w,h);g.drawImage(img,q.sx,q.sy,q.sw,q.sh,x,y,w,h);}
      else if(opts.preview){
        const r=Math.min(w,h,60*kx)*.18,cx=x+w/2,cy=y+h/2;
        g.strokeStyle='#7d6d60';g.lineWidth=1.2*kx;g.beginPath();g.moveTo(cx-r,cy);g.lineTo(cx+r,cy);g.moveTo(cx,cy-r);g.lineTo(cx,cy+r);g.stroke();
      }
    });
    /* ghost: only the cards' footprints, pale, for the view where the photos are being arranged */
    L.stack.forEach(i=>{if(opts.ghost){g.fillStyle='rgba(246,241,233,.74)';g.fillRect(...sb(L.cards[i].box));}else drawCard(g,L,L.cards[i],sb(L.cards[i].box),kx);});
    if(opts.preview)watermark(g,W,H);
    if(opts.preview&&state.lock&&state.format==='phone'){
      g.save();g.font=`400 ${78*kx}px ${SANS}`;g.textAlign='center';g.textBaseline='middle';g.fillStyle='#fff';
      g.shadowColor='rgba(40,28,16,.6)';g.shadowBlur=14*kx;g.fillText('9:41',W/2,128*ky);
      g.font=`500 ${17*kx}px ${SANS}`;g.fillText('Friday, January 1',W/2,70*ky);g.restore();
    }
    if(opts.preview&&state.sel){
      const b=state.sel.type==='photo'?L.photos[state.sel.i]:L.cards[state.sel.i]&&L.cards[state.sel.i].box;
      if(b){const [x,y,w,h]=sb(b);g.save();g.lineWidth=2*kx;g.strokeStyle='#fff';g.strokeRect(x+3*kx,y+3*kx,w-6*kx,h-6*kx);
        g.setLineDash([6*kx,4*kx]);g.strokeStyle='#5a4433';g.strokeRect(x+3*kx,y+3*kx,w-6*kx,h-6*kx);g.restore();}
    }
  }

  /* ---------- page ---------- */
  root.classList.add('vb');
  root.innerHTML=`
  <div id="vb-build">
  <div class="vb-shapes" role="group" aria-label="Choose what to make">
    <button type="button" data-format="phone">Phone wallpaper</button>
    <button type="button" data-format="laptop">Laptop wallpaper</button>
    <button type="button" data-format="print">Printable board</button>
  </div>
  <div class="vb-grid">
    <div class="vb-stage">
      <div class="vb-frame" id="vb-frame"><canvas id="vb-canvas" aria-label="Preview of your vision board. Tap a photo or a card to change it."></canvas></div>
      <button type="button" class="vb-main" id="vb-start" hidden>Add your photos</button>
      <p class="vb-tap">Tap a photo or a card to change it. The draft mark isn’t on the board you save.</p>
      <div class="vb-selected" id="vb-selected" hidden>
        <p id="vb-selected-label">This photo</p>
        <div class="vb-row"><button type="button" class="vb-small" id="vb-replace">Choose a different photo</button><button type="button" class="vb-small" id="vb-remove">Take it out</button><button type="button" class="vb-small" id="vb-done">Done</button></div>
        <label class="vb-zoom" for="vb-zoom">Zoom<input type="range" id="vb-zoom" min="1" max="3" step="0.01" value="1"></label>
        <p class="vb-hint">Drag the photo to move it inside its frame. To move or resize the frame, use Arrange your photos.</p>
      </div>
    </div>
    <div class="vb-controls">
      <section id="vb-looks-wrap"><h3>Pick a look</h3><div class="vb-looks" id="vb-looks"></div>
        <p class="vb-credit" id="vb-credit" hidden>Example images courtesy of Pinterest</p>
        <label class="vb-check" for="vb-lock" id="vb-lock-row"><input type="checkbox" id="vb-lock">Leave room for the lock-screen clock</label></section>
      <section><h3>Add your photos</h3>
        ${stepperHTML}
        <button type="button" class="vb-main" id="vb-add">Choose photos</button>
        <p class="vb-hint" id="vb-count"></p>
        <label class="vb-check" for="vb-samples" id="vb-samples-row"><input type="checkbox" id="vb-samples">Fill empty spaces with sample photos</label>
        <label class="vb-check" for="vb-repeat"><input type="checkbox" id="vb-repeat">Repeat my photos to fill empty spaces</label>
      </section>
      <section><h3>Arrange your photos</h3>
        <p class="vb-hint">Tap a photo, then drag it to move it, or drag a corner dot to make it bigger or smaller. The pale boxes show where your cards sit.</p>
        <canvas class="vb-board" id="vb-photos" role="img" aria-label="Your photos on the board. Tap one, then drag it to move it or drag a corner to resize it."></canvas>
        <div class="vb-row"><button type="button" class="vb-small" id="vb-swap" hidden>Swap with another photo</button><button type="button" class="vb-link" id="vb-unphotos" hidden>Put photos back</button></div>
        <p class="vb-hint" id="vb-swap-said" role="status" aria-live="polite"></p>
      </section>
      <section><h3>Write your words</h3>
        <p class="vb-hint">If you already have Pinterest quotes that inspire you, simply write the quote here.</p>
        <div id="vb-words"></div>
        <div class="vb-help">
          <button type="button" class="vb-small" id="vb-help-toggle" aria-expanded="false" aria-controls="vb-help">Need some help?</button>
          <div class="vb-help-panel" id="vb-help" hidden>
            <p class="vb-hint">Pick a theme, then tap a quote to put it on your board.</p>
            <div class="vb-row" role="group" aria-label="Theme">${Object.entries(IDEAS).map(([id,t])=>`<button type="button" class="vb-theme" data-theme="${id}">${t.name}</button>`).join('')}</div>
            <label class="vb-field" for="vb-help-card" id="vb-help-label">Put it on</label>
            <select id="vb-help-card"></select>
            <div class="vb-quotes" id="vb-quotes"></div>
            <div class="vb-row"><button type="button" class="vb-link" id="vb-more">Show me more</button></div>
            <p class="vb-hint" id="vb-help-said" role="status" aria-live="polite"></p>
          </div>
        </div>
      </section>
      <section><h3>Style your cards</h3>
        <label class="vb-field" for="vb-target">Change</label>
        <select id="vb-target"></select>
        <figure class="vb-cardview"><canvas id="vb-cardview" role="img" aria-label="Preview of your card with the color and font you picked"></canvas><figcaption id="vb-cardview-hint"></figcaption></figure>
        <p class="vb-field" id="vb-tone-label">Card color</p>
        <div class="vb-swatches" role="group" aria-labelledby="vb-tone-label">${Object.keys(TONES).map(t=>`<button type="button" data-tone="${t}" aria-label="${TONE_NAMES[t]}" title="${TONE_NAMES[t]}"${TONES[t]?` style="background:${TONES[t][0]}"`:' class="vb-auto"'}></button>`).join('')}
          <label class="vb-own" title="Your own color"><input type="color" id="vb-custom" value="#b7a08c" aria-label="Your own color"><span>+</span></label></div>
        <p class="vb-field" id="vb-font-label">Font</p>
        <div class="vb-fonts" role="group" aria-labelledby="vb-font-label">${Object.entries(FACES).map(([id,F])=>`<button type="button" data-font="${id}" style="font-family:${F.family.replace(/"/g,"'")};${F.italic?'font-style:italic;':''}${id==='script'?'font-size:22px;':''}">${F.name}</button>`).join('')}</div>
      </section>
      <section><h3>Arrange your cards</h3>
        <p class="vb-hint">Drag a card to move it. Tap a card, then drag a corner dot to make it bigger or smaller.</p>
        <canvas class="vb-board" id="vb-cards" role="img" aria-label="Your word cards on the board. Drag a card to move it, or tap it and drag a corner to resize it."></canvas>
        <button type="button" class="vb-link" id="vb-uncards" hidden>Put cards back</button>
      </section>
      <section><h3>Save it</h3>
        <button type="button" class="vb-main" id="vb-save">Save my board</button>
        <p class="vb-hint" id="vb-status">Your photos stay on this device. Nothing is uploaded.</p>
        <button type="button" class="vb-link" id="vb-reset">Start over</button>
      </section>
    </div>
  </div>
  </div>
  <div class="vb-gate" id="vb-gate" hidden>
    <p class="vb-kicker">One last step</p>
    <h2 tabindex="-1">Enter your email to save your board.</h2>
    <p>You’ll join the VIRI Edit: one email every Sunday with the newest stories. Unsubscribe anytime. Your photos stay on your device.</p>
    <form id="vb-mail-form" novalidate>
      <label class="sr-only" for="vb-mail">Email address</label>
      <input type="email" id="vb-mail" placeholder="you@example.com" autocomplete="email" required>
      <button type="submit" class="vb-main" id="vb-mail-go">Get my downloads</button>
    </form>
    <p class="vb-hint" id="vb-mail-msg" role="status" aria-live="polite"></p>
    <button type="button" class="vb-link" data-back>Back to my board</button>
  </div>
  <div class="vb-ready" id="vb-ready" hidden>
    <p class="vb-kicker">Your board is ready</p>
    <h2 tabindex="-1">Pick what to download.</h2>
    <p class="vb-how">Drag a photo onto another spot to trade places. On a phone, press and hold it first, or tap one photo and then another.</p>
    <p class="vb-hint" id="vb-ready-note"></p>
    <div class="vb-options" id="vb-options"></div>
    <p class="vb-toastline" id="vb-ready-status" role="status" aria-live="polite"></p>
    <button type="button" class="vb-link" data-back>Back to editing</button>
  </div>
  <input type="file" id="vb-file" accept="image/*" multiple hidden>
  <input type="file" id="vb-one" accept="image/*" hidden>`;
  const q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
  const canvas=q('#vb-canvas'),g=canvas.getContext('2d'),frame=q('#vb-frame');

  let queued=false;
  function draw(){
    if(queued)return;queued=true;
    const run=()=>{if(!queued)return;queued=false;
      const L=layout(),cssW=canvas.clientWidth||360,dpr=Math.min(window.devicePixelRatio||1,2);
      const W=Math.round(cssW*dpr),H=Math.round(W*L.out[1]/L.out[0]);
      if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H;}
      paint(g,W,H,key(),{preview:true});drawCards();drawArrange();};
    requestAnimationFrame(run);setTimeout(run,120);
  }
  /* the cards on their own, over one of the board's photos, so a color or font can be judged up close */
  let cardSpots=[];
  function drawCards(){
    const view=q('#vb-cardview'),L=layout(),k=key(),one=state.target!=='all';
    const list=one?[+state.target]:L.cards.map((c,i)=>i),cols=list.length>1?2:1,pad=18,gap=14;
    const W=Math.min(440,view.parentNode.clientWidth||340),cell=(W-2*pad-gap*(cols-1))/cols;
    const boxes=list.map(i=>L.cards[i].box),wide=Math.max(...boxes.map(b=>b[2])),tall=Math.max(...boxes.map(b=>b[3]));
    const s=Math.min(cell/wide,(cols>1?200:290)/tall,1.3);
    const rows=[];for(let i=0;i<list.length;i+=cols)rows.push(list.slice(i,i+cols));
    const rowH=rows.map(r=>Math.max(...r.map(i=>L.cards[i].box[3]))*s);
    const H=Math.round(2*pad+rowH.reduce((a,b)=>a+b,0)+gap*(rows.length-1));
    const dpr=Math.min(window.devicePixelRatio||1,2),cw=Math.round(W*dpr),ch=Math.round(H*dpr);
    if(view.width!==cw||view.height!==ch){view.width=cw;view.height=ch;}
    view.style.width=W+'px';view.style.height=H+'px';
    const c=view.getContext('2d');c.setTransform(dpr,0,0,dpr,0,0);c.clearRect(0,0,W,H);
    c.fillStyle='#c9bfb1';c.fillRect(0,0,W,H);
    const back=L.photos.map((p,i)=>imageAt(L,k,i)).find(Boolean);
    if(back){const f=Math.max(W/back.width,H/back.height);c.drawImage(back,(W-back.width*f)/2,(H-back.height*f)/2,back.width*f,back.height*f);}
    cardSpots=[];let y=pad;
    rows.forEach((r,n)=>{
      const sizes=r.map(i=>[L.cards[i].box[2]*s,L.cards[i].box[3]*s]);
      let x=(W-sizes.reduce((a,b)=>a+b[0],0)-gap*(r.length-1))/2;
      r.forEach((i,m)=>{
        const [w,h]=sizes[m],at=[x,y+(rowH[n]-h)/2,w,h];
        drawCard(c,L,L.cards[i],at,s);cardSpots.push({i,at});x+=w+gap;
      });
      y+=rowH[n]+gap;
    });
    q('#vb-cardview-hint').textContent=L.cards.length<2?'':one?'Styling this card only. Tap it to go back to all cards.':'Tap a card to style just that one.';
  }
  /* arranging: two more views of the board, one for the photos on their own and one for the word cards.
     Photos: state.size[orderKey][i]=[x,y,w,h,stack]. Cards: state.pos[look][i]=[cx,cy,stack] as
     fractions of the board, and state.grow[look][i]=scale. The last one touched lies on top. */
  const BOARD_WIDTH={phone:270,laptop:440,print:340},MIN=60;
  const boardPoint=(el,e)=>{const r=el.getBoundingClientRect(),L=layout();return[(e.clientX-r.left)/r.width*L.w,(e.clientY-r.top)/r.height*L.h];};
  const above=(set,i)=>Math.max(0,...Object.entries(set).filter(([j])=>+j!==i).map(([,p])=>p[p.length-1]));
  function sizePhoto(i,[x,y,w,h]){
    const L=layout(),set=state.size[L.orderKey]||(state.size[L.orderKey]={});
    set[i]=[x,y,w,h,above(set,i)+1];draw();
  }
  function setCard(i,cx,cy,grown){
    const L=layout(),k=key(),set=state.pos[k]||(state.pos[k]={});
    if(grown!=null)(state.grow[k]||(state.grow[k]={}))[i]=grown;
    set[i]=[cx/L.w,cy/L.h,above(set,i)+1];draw();
  }
  const ceiling=L=>state.lock&&L.lock?CLOCK:0;
  const photoTool={
    pick:'pick',touchAny:false,at:()=>layout().orderKey,order:L=>L.pstack,box:(L,i)=>L.photos[i],
    swapping:()=>state.swapping,
    move(i,left,top){
      const L=layout(),[,,w,h]=L.photos[i],snap=(n,max)=>n<10?0:n>max-10?Math.max(0,max):n;
      sizePhoto(i,[snap(left,L.w-w),snap(top,L.h-h),w,h]);
    },
    stretch(i,{c:[a,b],from:[x,y,w,h]},px,py){
      const L=layout();let left=x,top=y,right=x+w,bottom=y+h;
      if(a)right=clampTo(px,left+MIN,L.w);else left=clampTo(px,0,right-MIN);
      if(b)bottom=clampTo(py,top+MIN,L.h);else top=clampTo(py,0,bottom-MIN);
      sizePhoto(i,[left,top,right-left,bottom-top]);
    },
    tap(i){
      const on=chosen(photoTool);
      if(state.swapping&&on!=null){
        if(i==null)return;
        if(i!==on){const L=layout(),ja=L.src(on),jb=L.src(i),o=orderFor(L);o[on]=jb;o[i]=ja;choose(photoTool,null);}
        state.swapping=false;drawLooks();
      }else choose(photoTool,on===i?null:i);
      draw();
    }
  };
  const cardTool={
    pick:'pickCard',touchAny:true,at:()=>key(),order:L=>L.stack,box:(L,i)=>L.cards[i]&&L.cards[i].box,
    swapping:()=>false,
    move(i,left,top){
      const L=layout(),[,,w,h]=L.cards[i].box;
      setCard(i,clampTo(left,0,L.w-w)+w/2,clampTo(top,ceiling(L),L.h-h)+h/2);
    },
    /* resizing keeps the card's shape, with the opposite corner staying put */
    stretch(i,{c:[a,b],from:[x,y,w,h],grown},px,py){
      const L=layout(),bw=w/grown,bh=h/grown,ax=a?x:x+w,ay=b?y:y+h;
      const want=((a?px-ax:ax-px)*bw+(b?py-ay:ay-py)*bh)/(bw*bw+bh*bh);
      const room=Math.min((a?L.w-ax:ax)/bw,(b?L.h-ay:ay-ceiling(L))/bh,2.2),s=clampTo(want,Math.min(.55,room),room);
      setCard(i,ax+(a?1:-1)*bw*s/2,ay+(b?1:-1)*bh*s/2,s);
    },
    tap(i){choose(cardTool,chosen(cardTool)===i?null:i);draw();}
  };
  /* the photo or card picked on its view; forgotten when the board or its photo count changes */
  const chosen=T=>{const p=state[T.pick];return p&&p.at===T.at()&&T.box(layout(),p.i)?p.i:null;};
  const choose=(T,i)=>{state[T.pick]=i==null?null:{at:T.at(),i};};
  function drawBoard(view,T,opts){
    const L=layout(),k=key();
    const room=view.parentNode.clientWidth||BOARD_WIDTH[state.format],W=Math.min(BOARD_WIDTH[state.format],room),H=Math.round(W*L.h/L.w);
    const dpr=Math.min(window.devicePixelRatio||1,2),cw=Math.round(W*dpr),ch=Math.round(H*dpr);
    if(view.width!==cw||view.height!==ch){view.width=cw;view.height=ch;}
    view.style.width=W+'px';view.style.height=H+'px';view.dataset.format=state.format;
    const c=view.getContext('2d'),kx=cw/L.w,keep=state.sel;state.sel=null;
    paint(c,cw,ch,k,{preview:true,...opts});state.sel=keep;
    const on=chosen(T);if(on==null)return;
    const box=T.box(L,on).slice(0,4).map(n=>n*kx),[x,y,w,h]=box;
    c.save();c.lineWidth=2.5*dpr;c.strokeStyle='#fff';c.strokeRect(x+dpr,y+dpr,w-2*dpr,h-2*dpr);
    c.lineWidth=1.2*dpr;c.setLineDash([5*dpr,4*dpr]);c.strokeStyle='#5a4433';c.strokeRect(x+dpr,y+dpr,w-2*dpr,h-2*dpr);c.restore();
    if(!T.swapping())handles(c,box,7*dpr,cw,ch);
  }
  function drawArrange(){
    const L=layout(),k=key(),on=chosen(photoTool),any=(set,at)=>Object.keys(set[at]||{}).length>0;
    if(on==null)state.swapping=false;
    drawBoard(q('#vb-photos'),photoTool,{ghost:true});drawBoard(q('#vb-cards'),cardTool);
    const swap=q('#vb-swap');swap.hidden=on==null||L.photos.length<2;swap.textContent=state.swapping?'Cancel swap':'Swap with another photo';
    q('#vb-swap-said').textContent=state.swapping?'Now tap the photo you want it to trade places with.':'';
    q('#vb-unphotos').hidden=!any(state.size,L.orderKey)&&!any(state.order,L.orderKey);
    q('#vb-uncards').hidden=!any(state.pos,k)&&!any(state.grow,k);
  }
  const cursorFor=c=>c[0]===c[1]?'nwse-resize':'nesw-resize';
  /* mouse: drag anything. Touch: a card drags straight away; a photo is tapped first, so the page can
     still be scrolled with a finger on the others */
  function arranging(el,T){
    let held=null;
    const at=(x,y)=>{
      const L=layout();
      for(const i of [...T.order(L)].reverse()){const [bx,by,w,h]=T.box(L,i);if(x>=bx&&x<=bx+w&&y>=by&&y<=by+h)return i;}
      return null;
    };
    function grip(x,y,pointer){
      const on=chosen(T);if(on==null||T.swapping())return null;
      const L=layout(),[bx,by,w,h]=T.box(L,on),unit=L.w/(el.getBoundingClientRect().width||L.w),R=roundness(el)*L.w;
      const reach=pointer==='mouse'?12*unit:Math.min(22*unit,Math.max(14*unit,Math.hypot(w,h)*.3));
      const c=CORNERS.find(([a,b])=>{const [gx,gy]=gripAt(bx+a*w,by+b*h,7*unit,L.w,L.h,R);return Math.hypot(x-gx,y-gy)<=reach;});
      return c?{i:on,c}:null;
    }
    const movable=(i,pointer)=>i!=null&&!T.swapping()&&(pointer==='mouse'||T.touchAny||i===chosen(T));
    el.addEventListener('pointerdown',e=>{
      if(e.button)return;
      const [x,y]=boardPoint(el,e),L=layout(),g_=grip(x,y,e.pointerType),i=g_?g_.i:at(x,y);
      held={i,x,y,going:false};if(i==null)return;
      const box=T.box(L,i).slice(0,4);held.from=box;
      if(g_){const [a,b]=g_.c;Object.assign(held,{c:g_.c,dx:box[0]+a*box[2]-x,dy:box[1]+b*box[3]-y,grown:T===cardTool?L.cards[i].grown:1});}
      else if(movable(i,e.pointerType))Object.assign(held,{move:true,dx:box[0]-x,dy:box[1]-y});
      else return;
      try{el.setPointerCapture(e.pointerId);}catch(err){}
    });
    el.addEventListener('pointermove',e=>{
      const [x,y]=boardPoint(el,e);
      if(!held){
        if(e.pointerType==='mouse'){const g_=grip(x,y,'mouse');el.style.cursor=g_?cursorFor(g_.c):at(x,y)==null?'':T.swapping()?'pointer':'grab';}
        return;
      }
      if(!held.going&&Math.hypot(x-held.x,y-held.y)<4)return;
      held.going=true;
      if(held.c){el.style.cursor=cursorFor(held.c);T.stretch(held.i,held,x+held.dx,y+held.dy);}
      else if(held.move){el.style.cursor='grabbing';choose(T,held.i);T.move(held.i,x+held.dx,y+held.dy);}
    });
    ['pointerup','pointercancel'].forEach(n=>el.addEventListener(n,()=>{
      if(!held)return;const was=held;held=null;el.style.cursor='';
      if(was.going){if(was.c||was.move){draw();drawLooks();}return;}
      if(n==='pointerup'&&!was.c)T.tap(was.i);
    }));
    const hold=e=>{
      if(e.touches.length!==1||!e.cancelable)return;
      if(held&&(held.c||held.move)){e.preventDefault();return;}
      if(e.type!=='touchstart')return;
      const [x,y]=boardPoint(el,e.touches[0]);
      if(grip(x,y,'touch')||movable(at(x,y),'touch'))e.preventDefault();
    };
    el.addEventListener('touchstart',hold,{passive:false});el.addEventListener('touchmove',hold,{passive:false});
    el.addEventListener('contextmenu',e=>e.preventDefault());
  }
  function drawLooks(){
    const wrapEl=q('#vb-looks'),f=state.format,list=LOOKS[f];
    if(wrapEl.dataset.for!==f){
      wrapEl.dataset.for=f;wrapEl.className='vb-looks vb-looks-'+f;wrapEl.textContent='';
      list.forEach(k=>{
        const b=document.createElement('button');b.type='button';b.dataset.look=k;
        b.innerHTML=`<canvas width="${THUMB[f][0]}" height="${THUMB[f][1]}"></canvas><span>${LAYOUTS[k].name}</span>`;
        b.addEventListener('click',()=>{state.look[state.format]=k;state.sel=null;refresh();});
        wrapEl.appendChild(b);
      });
    }
    const keep=state.sel,lock=state.lock;state.sel=null;state.lock=false;
    all('[data-look]').forEach(b=>{const c=b.querySelector('canvas');paint(c.getContext('2d'),c.width,c.height,b.dataset.look);b.setAttribute('aria-pressed',b.dataset.look===key());});
    state.sel=keep;state.lock=lock;
  }
  function words(){
    const box=q('#vb-words'),k=key(),L=layout();box.textContent='';
    L.cards.forEach((c,i)=>{
      const fields=c.style==='letter'?[['title','Title of your note',2],['body','Your note',6]]:[['text',c.at,Math.min(6,Math.max(2,c.text.split('\n').length))]];
      fields.forEach(([f,label,rows])=>{
        const l=document.createElement('label');l.className='vb-field';l.htmlFor=`vb-t-${i}-${f}`;l.textContent=label;
        const t=document.createElement('textarea');t.id=l.htmlFor;t.rows=rows;t.value=c[f]||'';t.maxLength=f==='body'?420:120;
        t.addEventListener('input',()=>{const s=state.text[L.family]||(state.text[L.family]={});(s[i]||(s[i]={}))[f]=t.value;draw();drawLooks();});
        t.addEventListener('focus',()=>{state.sel={type:'card',i};selectionPanel();draw();});
        box.append(l,t);
      });
    });
    helpCards();
  }
  /* quote ideas: three at a time from a shuffled deck per theme, so "more" doesn't repeat until the deck runs out */
  const help={theme:'confidence',card:0,decks:{},shown:[],kind:null};
  function deal(){
    const L=layout(),letter=(L.cards[help.card]||{}).style==='letter',kind=letter?'notes':'lines',id=`${help.theme}/${kind}`;
    const take=letter?1:3,all_=IDEAS[help.theme][kind];
    let deck=help.decks[id]||[];
    if(deck.length<take){
      const fresh=all_.filter(t=>!deck.includes(t)&&!help.shown.includes(t));
      const pool=fresh.length?fresh:all_.filter(t=>!deck.includes(t));
      deck=deck.concat(pool.map(t=>[Math.random(),t]).sort((a,b)=>a[0]-b[0]).map(p=>p[1]));
    }
    help.shown=deck.slice(0,take);help.decks[id]=deck.slice(take);help.kind=id;
    quotes();
  }
  function quotes(){
    const box=q('#vb-quotes');box.textContent='';
    help.shown.forEach(t=>{const b=document.createElement('button');b.type='button';b.className='vb-quote';b.textContent=t;b.addEventListener('click',()=>useQuote(t));box.appendChild(b);});
    all('[data-theme]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.theme===help.theme));
  }
  function helpCards(){
    const L=layout(),sel=q('#vb-help-card');
    if(!L.cards[help.card])help.card=0;
    sel.innerHTML=L.cards.map((c,i)=>`<option value="${i}">${c.at}</option>`).join('');sel.value=help.card;
    sel.hidden=q('#vb-help-label').hidden=L.cards.length<2;
    if(help.look!==key()){help.look=key();q('#vb-help-said').textContent='';}
    if(!q('#vb-help').hidden){
      const kind=`${help.theme}/${L.cards[help.card].style==='letter'?'notes':'lines'}`;
      if(kind!==help.kind)deal();else quotes();
    }
  }
  function useQuote(t){
    const L=layout(),i=help.card,c=L.cards[i],field=c.style==='letter'?'body':'text';
    const s=state.text[L.family]||(state.text[L.family]={});(s[i]||(s[i]={}))[field]=t;
    help.card=(i+1)%L.cards.length;
    words();draw();drawLooks();
    q('#vb-help-said').textContent=L.cards.length<2?'Added to your note.':`Added to your ${c.at.toLowerCase()}. The next one goes on your ${L.cards[help.card].at.toLowerCase()}.`;
  }
  /* color and font apply to every card, or to the one picked in "Change" */
  function styling(){
    const L=layout(),sel=q('#vb-target');
    sel.innerHTML='<option value="all">All cards</option>'+(L.cards.length>1?L.cards.map((c,i)=>`<option value="${i}">${c.at}</option>`).join(''):'');
    if(state.target!=='all'&&!L.cards[state.target])state.target='all';
    if(L.cards.length<2)state.target='all';
    sel.value=state.target;
    const c=state.target==='all'?null:L.cards[state.target],tone=c?c.tone:state.tone,font=c?c.font:state.font;
    all('[data-tone]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tone===tone));
    all('[data-font]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.font===font));
    const own=tone[0]==='#',chip=q('.vb-own');chip.classList.toggle('is-on',own);chip.style.background=own?tone:'';chip.style.color=own?toneOf(tone)[1]:'';
    q('#vb-tone-label').textContent=`Card color: ${own?'Your own':TONE_NAMES[tone]}`;
  }
  function restyle(attr,value){
    if(state.target==='all'){
      state[attr]=value;
      Object.values(state.per).forEach(f=>Object.values(f).forEach(o=>delete o[attr]));
    }else{
      const f=layout().family,s=state.per[f]||(state.per[f]={});(s[state.target]||(s[state.target]={}))[attr]=value;
    }
    styling();draw();drawLooks();
    if(document.fonts&&attr==='font'){const F=FACES[value];document.fonts.load(`${F.italic?'italic ':''}${F.weight} 20px ${F.family}`).then(()=>{draw();drawLooks();}).catch(()=>{});}
  }
  const viewAt=i=>{const L=layout(),j=L.src(i);return viewOf(key(),j,L.slots[j]);};
  const imageAt=(L,k,i)=>photoFor(k,L.src(i),L.slots[L.src(i)]);
  const photoCount=f=>state.count[f]||LAYOUTS[state.look[f]].photos.length;
  function syncStepper(el,f){
    const n=photoCount(f),[lo,hi]=LIMITS[f];
    el.querySelector('output').textContent=n;
    el.querySelector('[data-step="-1"]').disabled=n<=lo;
    el.querySelector('[data-step="1"]').disabled=n>=hi;
    el.querySelector('[data-step="0"]').hidden=n===LAYOUTS[state.look[f]].photos.length;
  }
  function step(f,by){
    const [lo,hi]=LIMITS[f];
    state.count[f]=by?Math.max(lo,Math.min(hi,photoCount(f)+by)):null;
    state.sel=null;
  }
  function selectionPanel(){
    const p=q('#vb-selected'),on=state.sel&&state.sel.type==='photo';p.hidden=!on;
    canvas.style.touchAction=on?'none':'manipulation';
    if(on)q('#vb-zoom').value=viewAt(state.sel.i).zoom;
  }
  function counts(){
    const L=layout(),k=key(),n=L.photos.length;
    q('#vb-start').hidden=state.useSamples||hasOwn();
    q('#vb-credit').hidden=!env.examples||hasOwn();
    const mine=L.photos.filter((p,i)=>{const img=imageAt(L,k,i);return img&&state.pool.concat(Object.values(state.over[k]||{})).includes(img);}).length;
    const own=new Set(state.pool.concat(Object.values(state.over[k]||{})).filter(Boolean)).size;
    q('#vb-count').textContent=!own&&!state.useSamples?(env.examples?`The photos shown are examples. Add yours to fill the ${n} spaces.`:`This board has ${n} spaces. Add your photos to fill them.`)
      :state.repeat&&own&&own<mine?`${own} ${own===1?'photo':'photos'} added, repeated to fill ${n} spaces. Add more, or use fewer spaces.`
      :`${mine} of ${n} spaces have your photos.`;
  }
  function refresh(){
    all('[data-format]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.format===state.format));
    frame.className='vb-frame vb-'+state.format;
    q('#vb-lock-row').hidden=state.format!=='phone';
    q('#vb-samples-row').hidden=!env.samples;
    q('#vb-samples').checked=state.useSamples;q('#vb-repeat').checked=state.repeat;q('#vb-lock').checked=state.lock;
    syncStepper(q('#vb-build .vb-howmany'),state.format);
    words();styling();selectionPanel();counts();draw();drawLooks();
  }

  async function load(file){
    const url=URL.createObjectURL(file);
    try{
      const img=new Image();img.src=url;await img.decode();
      const s=Math.min(1,2200/Math.max(img.naturalWidth,img.naturalHeight));
      const c=document.createElement('canvas');c.width=Math.round(img.naturalWidth*s);c.height=Math.round(img.naturalHeight*s);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);return c;
    }finally{URL.revokeObjectURL(url);}
  }
  const say=t=>{q('#vb-status').textContent=t;};
  let target=null;
  q('#vb-file').addEventListener('change',async e=>{
    const files=[...e.target.files];e.target.value='';let bad=0;
    for(const f of files){try{state.pool.push(await load(f));}catch(err){bad++;}}
    refresh();
    if(bad)q('#vb-count').textContent+=` ${bad} couldn’t be opened. Try a JPEG, PNG or screenshot.`;
  });
  q('#vb-one').addEventListener('change',async e=>{
    const f=e.target.files[0];e.target.value='';if(!f||target==null)return;
    try{
      const img=await load(f),k=key();(state.over[k]||(state.over[k]={}))[target]=img;
      delete (state.views[k]||{})[target];
      const L=layout(),at=L.photos.findIndex((p,i)=>L.src(i)===target);state.sel=at<0?null:{type:'photo',i:at};refresh();
    }catch(err){q('#vb-count').textContent='That photo couldn’t be opened. Try a JPEG, PNG or screenshot.';}
  });
  q('#vb-help-toggle').addEventListener('click',e=>{
    const p=q('#vb-help');p.hidden=!p.hidden;e.currentTarget.setAttribute('aria-expanded',!p.hidden);
    if(!p.hidden){q('#vb-help-said').textContent='';helpCards();}
  });
  all('[data-theme]').forEach(b=>b.addEventListener('click',()=>{help.theme=b.dataset.theme;deal();}));
  q('#vb-more').addEventListener('click',deal);
  q('#vb-help-card').addEventListener('change',e=>{help.card=+e.target.value;q('#vb-help-said').textContent='';helpCards();});
  q('#vb-add').addEventListener('click',()=>q('#vb-file').click());
  q('#vb-start').addEventListener('click',()=>q('#vb-file').click());
  q('#vb-replace').addEventListener('click',()=>{target=layout().src(state.sel.i);q('#vb-one').click();});
  q('#vb-remove').addEventListener('click',()=>{const k=key();(state.over[k]||(state.over[k]={}))[layout().src(state.sel.i)]=null;state.sel=null;refresh();});
  q('#vb-done').addEventListener('click',()=>{state.sel=null;selectionPanel();draw();});
  q('#vb-zoom').addEventListener('input',e=>{if(!state.sel)return;viewAt(state.sel.i).zoom=+e.target.value;draw();});
  q('#vb-build .vb-howmany').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b){step(state.format,+b.dataset.step);refresh();}});
  q('#vb-samples').addEventListener('change',e=>{state.useSamples=e.target.checked;refresh();});
  q('#vb-repeat').addEventListener('change',e=>{state.repeat=e.target.checked;refresh();});
  q('#vb-lock').addEventListener('change',e=>{state.lock=e.target.checked;state.sel=null;refresh();});
  all('[data-format]').forEach(b=>b.addEventListener('click',()=>{state.format=b.dataset.format;state.sel=null;refresh();}));
  all('[data-tone]').forEach(b=>b.addEventListener('click',()=>restyle('tone',b.dataset.tone)));
  all('[data-font]').forEach(b=>b.addEventListener('click',()=>restyle('font',b.dataset.font)));
  q('#vb-custom').addEventListener('input',e=>restyle('tone',e.target.value));
  q('#vb-target').addEventListener('change',e=>{state.target=e.target.value;styling();draw();});
  q('#vb-cardview').addEventListener('click',e=>{
    if(layout().cards.length<2)return;
    const r=e.currentTarget.getBoundingClientRect(),x=e.clientX-r.left,y=e.clientY-r.top;
    const hitCard=cardSpots.find(({at})=>x>=at[0]&&x<=at[0]+at[2]&&y>=at[1]&&y<=at[1]+at[3]);
    if(!hitCard)return;
    state.target=state.target==='all'?String(hitCard.i):'all';styling();draw();
  });
  q('#vb-reset').addEventListener('click',()=>{Object.assign(state,{pool:[],over:{},views:{},text:{},tone:'designed',font:'designed',target:'all',per:{},useSamples:!!env.samples,repeat:!env.samples,lock:false,sel:null,count:{phone:null,laptop:null,print:null},order:{},pos:{},grow:{},size:{},pick:null,pickCard:null,swapping:false});say('Your photos stay on this device. Nothing is uploaded.');refresh();});

  const point=e=>{const r=canvas.getBoundingClientRect(),L=layout();return[(e.clientX-r.left)/r.width*L.w,(e.clientY-r.top)/r.height*L.h];};
  const inside=(b,x,y)=>x>=b[0]&&x<=b[0]+b[2]&&y>=b[1]&&y<=b[1]+b[3];
  function hit(x,y){
    const L=layout();
    for(const i of [...L.stack].reverse())if(inside(L.cards[i].box,x,y))return{type:'card',i};
    for(const i of [...L.pstack].reverse())if(inside(L.photos[i],x,y))return{type:'photo',i};
    return null;
  }
  let drag=null,moved=false;
  arranging(q('#vb-photos'),photoTool);arranging(q('#vb-cards'),cardTool);
  q('#vb-swap').addEventListener('click',()=>{state.swapping=!state.swapping;draw();});
  q('#vb-unphotos').addEventListener('click',()=>{const at=layout().orderKey;delete state.size[at];delete state.order[at];state.pick=null;state.swapping=false;draw();drawLooks();});
  q('#vb-uncards').addEventListener('click',()=>{delete state.pos[key()];delete state.grow[key()];state.pickCard=null;draw();drawLooks();});
  canvas.addEventListener('pointerdown',e=>{
    moved=false;const [x,y]=point(e),h=hit(x,y);
    if(!h||!state.sel||state.sel.type!=='photo'||h.type!=='photo'||h.i!==state.sel.i)return;
    const L=layout(),p=L.photos[h.i],img=imageAt(L,key(),h.i);if(!img)return;
    const v=viewAt(h.i);drag={x,y,fx:v.fx,fy:v.fy,v,q:geometry(img,p,v,p[2],p[3]),img};
    try{canvas.setPointerCapture(e.pointerId);}catch(err){}
  });
  canvas.addEventListener('pointermove',e=>{
    if(!drag)return;const [x,y]=point(e),dx=x-drag.x,dy=y-drag.y;
    if(Math.abs(dx)+Math.abs(dy)>3)moved=true;
    const rx=drag.img.width-drag.q.sw,ry=drag.img.height-drag.q.sh,clamp=n=>Math.max(0,Math.min(1,n));
    if(rx>0)drag.v.fx=clamp(drag.fx-dx/drag.q.s/rx);
    if(ry>0)drag.v.fy=clamp(drag.fy-dy/drag.q.s/ry);
    draw();
  });
  ['pointerup','pointercancel'].forEach(n=>canvas.addEventListener(n,()=>{drag=null;}));
  canvas.addEventListener('click',e=>{
    if(moved){moved=false;return;}
    const [x,y]=point(e),h=hit(x,y);if(!h)return;
    if(h.type==='card'){
      const t=root.querySelector(`[id^="vb-t-${h.i}-"]`);state.sel=h;selectionPanel();draw();
      if(t){t.focus({preventScroll:true});t.scrollIntoView({block:'center',behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});}
      return;
    }
    const L=layout();
    /* nothing added yet (blank or an example): take several at once, so they carry across all the boards */
    if(!hasOwn()&&!state.useSamples){q('#vb-file').click();return;}
    if(!imageAt(L,key(),h.i)){
      target=L.src(h.i);q('#vb-one').click();return;
    }
    state.sel=h;selectionPanel();draw();
  });

  async function defaultSave(blob,filename){
    const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),4000);return 'Saved. Check your downloads.';
  }
  /* one finished image for a download option; f shrinks it for the on-page preview */
  function compose(opt,f){
    const keep={sel:state.sel,lock:state.lock};state.sel=null;state.lock=!!opt.lock;
    try{
      const k=state.look[opt.format],[W,H]=opt.out;
      const sheet=(w,h)=>{const c=document.createElement('canvas');c.width=Math.round(w);c.height=Math.round(h);return c;};
      const c=sheet(W*f,H*f),g2=c.getContext('2d');
      const [rx,ry,rw,rh]=boardRect(opt,LAYOUTS[k]);
      const board=()=>{const b=sheet(rw*f,rh*f);paint(b.getContext('2d'),b.width,b.height,k);return b;};
      if(opt.paper){
        g2.fillStyle='#fbf9f5';g2.fillRect(0,0,c.width,c.height);g2.drawImage(board(),rx*f,ry*f);
      }else if(opt.story){
        g2.fillStyle='#efe9e1';g2.fillRect(0,0,c.width,c.height);
        g2.save();g2.shadowColor='rgba(59,50,42,.28)';g2.shadowBlur=30*f;g2.shadowOffsetY=12*f;g2.fillStyle='#c9bfb1';g2.fillRect(rx*f,ry*f,rw*f,rh*f);g2.restore();
        g2.drawImage(board(),rx*f,ry*f,rw*f,rh*f);
        g2.textBaseline='alphabetic';g2.textAlign='left';
        g2.font=`400 ${118*f}px 'Mea Culpa', cursive`;const a=g2.measureText('my ').width;
        g2.font=`400 ${104*f}px ${DIDONE}`;const n=g2.measureText('2027').width,x=(c.width-a-n)/2;
        g2.fillStyle='#5a4433';g2.fillText('2027',x+a,190*f);
        g2.font=`400 ${118*f}px 'Mea Culpa', cursive`;g2.fillStyle='#7d6d60';g2.fillText('my ',x,190*f);
        g2.font=`400 ${26*f}px ${SANS}`;const foot='VITALITYRITUAL.ORG',sp=7*f;
        put(g2,foot,(c.width-width(g2,foot,sp))/2,1852*f,sp);
      }else paint(g2,c.width,c.height,k);
      return c;
    }finally{Object.assign(state,keep);}
  }
  function show(screen){
    ['build','gate','ready'].forEach(n=>{q('#vb-'+n).hidden=n!==screen;});
    if(screen==='build'){refresh();}
    const smooth=matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth';
    root.scrollIntoView({block:'start',behavior:smooth});
    if(screen!=='build')q(`#vb-${screen} h2`).focus({preventScroll:true});
  }
  function preview(opt){
    const card=q(`[data-option="${opt.id}"]`),box=card.querySelector('.vb-shot'),f=(opt.out[0]>opt.out[1]?1040:460)/opt.out[0];
    box.textContent='';box.appendChild(compose(opt,f));
    card.querySelector('.vb-saved').hidden=true;
    card.querySelector('select').value=state.look[opt.format];
    syncStepper(card.querySelector('.vb-howmany'),opt.format);
  }
  const repaint=format=>DOWNLOADS.filter(o=>o.format===format).forEach(preview);
  const orderFor=L=>state.order[L.orderKey]||(state.order[L.orderKey]={});
  function shuffle(k){
    const L=layout(k,false),now=L.photos.map((p,i)=>L.src(i));let next,tries=0;
    do{next=now.slice();for(let i=next.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[next[i],next[j]]=[next[j],next[i]];}}
    while(next.filter((v,i)=>v===now[i]).length>next.length/3&&tries++<20);
    const o=orderFor(L);next.forEach((v,i)=>{o[i]=v;});
  }
  function swapSpots(opt,a,b){
    const L=layout(state.look[opt.format],!!opt.lock),ja=L.src(a),jb=L.src(b),o=orderFor(L);o[a]=jb;o[b]=ja;
  }
  /* drag a photo onto another spot to trade places. Mouse: just drag. Touch: press and hold, so the
     page can still be scrolled. Tapping one photo and then another does the same. */
  function arrangeable(card,opt){
    const box=card.querySelector('.vb-shot'),status=q('#vb-ready-status');
    let down=null,drag=null,chosen=null,timer=null;
    const board=()=>{const k=state.look[opt.format],L=layout(k,!!opt.lock);return{k,L,r:boardRect(opt,LAYOUTS[k])};};
    function spot(cx,cy,overCards){
      const c=box.querySelector('canvas');if(!c)return null;
      const b=c.getBoundingClientRect(),{L,r}=board();
      const x=((cx-b.left)/b.width*opt.out[0]-r[0])/r[2]*L.w,y=((cy-b.top)/b.height*opt.out[1]-r[1])/r[3]*L.h;
      const has=p=>x>=p[0]&&x<=p[0]+p[2]&&y>=p[1]&&y<=p[1]+p[3];
      if(x<0||y<0||x>L.w||y>L.h||(!overCards&&L.cards.some(d=>has(d.box))))return null;
      for(const i of [...L.pstack].reverse())if(has(L.photos[i]))return i;
      return null;
    }
    function mark(...spots){
      box.querySelectorAll('.vb-mark').forEach(m=>m.remove());
      const c=box.querySelector('canvas');if(!c)return;
      const {L,r}=board();
      spots.filter(i=>i!=null&&L.photos[i]).forEach(i=>{
        const p=L.photos[i],m=document.createElement('div');m.className='vb-mark';
        const sx=c.clientWidth/opt.out[0],sy=c.clientHeight/opt.out[1];
        m.style.left=c.offsetLeft+(r[0]+p[0]/L.w*r[2])*sx+'px';m.style.top=c.offsetTop+(r[1]+p[1]/L.h*r[3])*sy+'px';
        m.style.width=p[2]/L.w*r[2]*sx+'px';m.style.height=p[3]/L.h*r[3]*sy+'px';
        box.appendChild(m);
      });
    }
    function lift(i,cx,cy){
      const {k,L}=board(),p=L.photos[i],img=imageAt(L,k,i),g3=document.createElement('canvas');
      g3.width=180;g3.height=Math.max(60,Math.min(300,Math.round(180*p[3]/p[2])));g3.className='vb-ghost';
      const g4=g3.getContext('2d');g4.fillStyle=BLANKS[0];g4.fillRect(0,0,g3.width,g3.height);
      if(img){const j=L.src(i),v=geometry(img,L.slots[j],viewOf(k,j,L.slots[j]),g3.width,g3.height);g4.drawImage(img,v.sx,v.sy,v.sw,v.sh,0,0,g3.width,g3.height);}
      root.appendChild(g3);chosen=null;drag={from:i,to:null,ghost:g3};move(cx,cy);
    }
    function move(cx,cy){drag.ghost.style.left=cx+'px';drag.ghost.style.top=cy+'px';drag.to=spot(cx,cy,true);mark(drag.from,drag.to);}
    function trade(a,b){swapSpots(opt,a,b);repaint(opt.format);status.textContent='Swapped those two photos.';}
    function end(drop){
      clearTimeout(timer);down=null;if(!drag)return;
      const {from,to,ghost}=drag;drag=null;ghost.remove();mark();
      if(drop&&to!=null&&to!==from)trade(from,to);
    }
    function tap(i){
      if(chosen==null){chosen=i;mark(i);status.textContent='Now tap the spot you want it in.';return;}
      const a=chosen;chosen=null;mark();if(a!==i)trade(a,i);else status.textContent='';
    }
    box.addEventListener('pointerdown',e=>{
      if(e.pointerType==='touch'||e.button)return;
      const i=spot(e.clientX,e.clientY);if(i==null)return;
      e.preventDefault();down={i,x:e.clientX,y:e.clientY};try{box.setPointerCapture(e.pointerId);}catch(err){}
    });
    box.addEventListener('pointermove',e=>{
      if(e.pointerType==='touch')return;
      if(drag)move(e.clientX,e.clientY);
      else if(down&&Math.hypot(e.clientX-down.x,e.clientY-down.y)>6)lift(down.i,e.clientX,e.clientY);
    });
    box.addEventListener('pointerup',e=>{if(e.pointerType==='touch')return;const d=down;if(drag)end(true);else{down=null;if(d)tap(d.i);}});
    box.addEventListener('pointercancel',e=>{if(e.pointerType!=='touch')end(false);});
    box.addEventListener('touchstart',e=>{
      if(e.touches.length>1){end(false);return;}
      const t=e.touches[0],i=spot(t.clientX,t.clientY);if(i==null)return;
      down={i,x:t.clientX,y:t.clientY};timer=setTimeout(()=>{if(down)lift(down.i,down.x,down.y);},300);
    },{passive:true});
    box.addEventListener('touchmove',e=>{
      const t=e.touches[0];
      if(drag){e.preventDefault();move(t.clientX,t.clientY);}
      else if(down&&Math.hypot(t.clientX-down.x,t.clientY-down.y)>10){clearTimeout(timer);down=null;}
    },{passive:false});
    box.addEventListener('touchend',e=>{
      clearTimeout(timer);const d=down;
      if(drag){e.preventDefault();end(true);}else if(d){e.preventDefault();down=null;tap(d.i);}
    },{passive:false});
    box.addEventListener('touchcancel',()=>end(false));
    box.addEventListener('contextmenu',e=>e.preventDefault());
    card.querySelector('[data-shuffle]').addEventListener('click',()=>{chosen=null;shuffle(state.look[opt.format]);repaint(opt.format);status.textContent='Shuffled.';});
  }
  function ready(){
    const wrapEl=q('#vb-options');wrapEl.textContent='';
    DOWNLOADS.forEach(opt=>{
      const card=document.createElement('article');card.className='vb-option';card.dataset.option=opt.id;
      card.innerHTML=`<div class="vb-shot"></div><h3>${opt.title}</h3><p>${opt.note}</p>
        <label class="sr-only" for="vb-pick-${opt.id}">Look for ${opt.title}</label>
        <select id="vb-pick-${opt.id}">${LOOKS[opt.format].map(k=>`<option value="${k}">${LAYOUTS[k].name}</option>`).join('')}</select>
        ${stepperHTML}
        <div class="vb-row"><button type="button" class="vb-small" data-shuffle>Shuffle photos</button><button type="button" class="vb-main" data-download>Download</button></div>
        <figure class="vb-saved" hidden><img alt="Your finished ${opt.title.toLowerCase()}"><figcaption>On a phone, press and hold this one to save it.</figcaption></figure>`;
      wrapEl.appendChild(card);
      card.querySelector('select').addEventListener('change',e=>{state.look[opt.format]=e.target.value;repaint(opt.format);});
      card.querySelector('.vb-howmany').addEventListener('click',e=>{const b=e.target.closest('[data-step]');if(b){step(opt.format,+b.dataset.step);repaint(opt.format);}});
      card.querySelector('[data-download]').addEventListener('click',()=>download(opt,card));
      arrangeable(card,opt);
    });
    q('#vb-ready-note').textContent=env.previewNote||'';
    q('#vb-ready-status').textContent='';
    show('ready');DOWNLOADS.forEach(preview);
  }
  async function download(opt,card){
    const btn=card.querySelector('[data-download]'),status=q('#vb-ready-status');btn.disabled=true;btn.textContent='Making it…';
    try{
      const c=compose(opt,1);
      const blob=await new Promise((ok,no)=>c.toBlob(b=>b?ok(b):no(new Error('no image')),'image/jpeg',.92));
      const saved=card.querySelector('.vb-saved');
      saved.querySelector('img').src=await new Promise(ok=>{const r=new FileReader();r.onload=()=>ok(r.result);r.readAsDataURL(blob);});
      saved.hidden=false;
      status.textContent=`${opt.title}: ${await (env.save||defaultSave)(blob,`viri-2027-${opt.id}.jpg`)}`;
    }catch(err){status.textContent='That download didn’t work. Try again, or take a screenshot of the picture.';}
    btn.disabled=false;btn.textContent='Download';
  }
  q('#vb-save').addEventListener('click',()=>{
    state.sel=null;
    if(!hasOwn()&&!state.useSamples){say('Add a photo or two first, then save your board.');draw();return;}
    if(state.email){ready();return;}
    q('#vb-mail-msg').textContent=env.previewNote?'Preview: any email works here, and nothing is sent.':'';
    show('gate');
  });
  q('#vb-mail-form').addEventListener('submit',async e=>{
    e.preventDefault();
    const email=q('#vb-mail').value.trim(),msg=q('#vb-mail-msg'),btn=q('#vb-mail-go');
    if(!/^[^@\s]+@[^@\s]+\.[^@\s]{2,}$/.test(email)){msg.textContent='Please enter a valid email address.';q('#vb-mail').focus();return;}
    btn.disabled=true;msg.textContent='One moment…';
    let r;
    try{r=env.subscribe?await env.subscribe(email):{error:{message:'Saving is unavailable right now. Please try again later.'}};}
    catch(err){r={error:{message:'That did not save. Please try again in a moment.'}};}
    btn.disabled=false;
    if(r.error){msg.textContent=r.error.message;return;}
    state.email=email;msg.textContent='';ready();
  });
  all('[data-back]').forEach(b=>b.addEventListener('click',()=>show('build')));
  refresh();
  const fonts=document.fonts?Promise.all(FONTS.map(f=>document.fonts.load(f).catch(()=>{}))):Promise.resolve();
  fonts.then(()=>{draw();drawLooks();});
  [[env.samples,samples],[env.examples,examples]].forEach(([from,to])=>Object.entries(from||{}).forEach(([n,src])=>{
    const img=new Image();img.onload=()=>{to[n]=img;draw();drawLooks();counts();};img.src=src;
  }));
  if(window.ResizeObserver)new ResizeObserver(()=>draw()).observe(canvas);
  return{state,redraw:refresh,paint,compose};
}
return{mount,LAYOUTS,LOOKS};
})();
