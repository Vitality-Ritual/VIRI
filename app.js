const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const escapeHTML = value => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const A = 'assets/';
const arrow = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6"/></svg>';
const arrowLeft = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 12H5m6-6-6 6 6 6"/></svg>';
const pin = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 9c0 6-7 12-7 12S5 15 5 9a7 7 0 1 1 14 0Z"/><circle cx="12" cy="9" r="2"/></svg>';
const studyURL = 'https://journals.plos.org/plosmedicine/article?id=10.1371/journal.pmed.1000316';
const studios = [
  {id:'cyclebar',name:'CycleBar',category:'Cycling',url:'https://www.cyclebar.com/',intro:'Find your rhythm. Ride to the music. Leave with a little more energy.',description:'An indoor cycling experience built around music, movement, and a room full of people riding together. Explore the brand’s studios and find a ride that fits your routine.',focus:'Indoor cycling',bring:'Water, comfortable workout clothes, and your energy.'},
  {id:'solidcore',name:'[solidcore]',category:'Strength',url:'https://solidcore.co/',intro:'Slow, intentional movement. A challenge you can share.',description:'A strength workout on a specialized reformer, with slow, controlled movement and resistance. Discover a new way to challenge yourself alongside your workout circle.',focus:'Resistance training',bring:'Water and fitted, comfortable workout clothes.'},
  {id:'purebarre',name:'Pure Barre',category:'Barre',url:'https://www.purebarre.com/',intro:'Small movements. Shared motivation. A stronger everyday.',description:'Barre classes combine small, controlled movements with an emphasis on strength, balance, and flexibility. Find your place at the barre and connect with others who keep coming back.',focus:'Barre',bring:'Water and grip socks; check the studio’s requirements.'},
  {id:'corepower',name:'CorePower Yoga',category:'Yoga',url:'https://www.corepoweryoga.com/',intro:'Make space for your practice—and for new connections.',description:'Explore yoga and yoga-inspired fitness classes, including heated formats. Choose a class style that fits your experience and make your practice part of a shared routine.',focus:'Yoga & yoga sculpt',bring:'A mat, towel, and water; confirm the class temperature.'},
  {id:'soulcycle',name:'SoulCycle',category:'Cycling',url:'https://www.soul-cycle.com/',intro:'A room, a rhythm, and a reason to come back.',description:'Music-led indoor cycling brings a group together for a shared ride. Find an instructor, playlist, and studio atmosphere that make movement something to look forward to.',focus:'Indoor cycling',bring:'Water and workout clothes; check cycling shoe options.'},
  {id:'orangetheory',name:'Orangetheory Fitness',category:'Strength',url:'https://www.orangetheory.com/',intro:'A little encouragement goes a long way. Find yours here.',description:'Group fitness classes combine treadmill, rowing, and strength work with heart-rate tracking. Explore the format and check the studio’s current class options.',focus:'Cardio & strength',bring:'Water, a towel, and supportive training shoes.'},
  {id:'clubpilates',name:'Club Pilates',category:'Pilates',url:'https://www.clubpilates.com/',intro:'Find your flow with a Pilates practice that grows with you.',description:'Reformer Pilates classes offer a place to build strength and explore controlled movement. Look through the studio’s class levels to find the right starting point for you.',focus:'Reformer Pilates',bring:'Water and grip socks; ask about an introductory class.'},
  {id:'barrys',name:'Barry’s',category:'Strength',url:'https://www.barrys.com/',intro:'Meet in the Red Room. Leave with something in common.',description:'A group workout combining strength training and cardio in Barry’s signature Red Room. Check the local studio’s formats and book your workout directly with the studio.',focus:'Cardio & strength',bring:'Water and supportive training shoes.'},
  {id:'barre3',name:'Barre3',category:'Barre',url:'https://barre3.com/',intro:'Balance, strength, and a room that moves together.',description:'A full-body class that moves between strength, cardio and mindful work at the barre, with every posture meant to be modified to the day you are having. Find a studio nearby and a class you can keep coming back to.',focus:'Barre & balance',bring:'Water and grip socks; check the studio’s requirements.'},
  {id:'equinox',name:'Equinox',category:'Gym',url:'https://www.equinox.com/',intro:'A full gym, a full class schedule, and the same faces at the same hour.',description:'A membership gym with strength and cardio floors and a schedule of group classes. Clubs, classes and amenities differ from one location to the next, so check the one you plan to use.',focus:'Gym training and group classes',bring:'Water, a towel and your membership. Most visits need a membership or a guest pass, and VIRI members sometimes share theirs.'},
  {id:'crunch',name:'Crunch Fitness',category:'Gym',url:'https://www.crunch.com/',intro:'Weights, cardio and classes when you want company.',description:'A membership gym with weights, cardio equipment and group fitness classes. Equipment, classes and hours vary by location, so check the club you plan to use.',focus:'Gym training and group classes',bring:'Water, a towel and your membership. Most visits need a membership or a guest pass, and VIRI members sometimes share theirs.'},
  {id:'golds',name:'Gold’s Gym',category:'Gym',url:'https://www.goldsgym.com/',intro:'A long-standing name in strength training.',description:'A membership gym built around weights and strength training, with cardio and, at many locations, group classes. Check the club you plan to use.',focus:'Strength training',bring:'Water, a towel and your membership. Most visits need a membership or a guest pass, and VIRI members sometimes share theirs.'},
  {id:'lifetime',name:'Life Time',category:'Gym',url:'https://www.lifetime.life/',intro:'Big clubs with room for everything, from the weight floor to the pool.',description:'Large athletic clubs with gym floors and group classes and, at many locations, pools and courts. Amenities vary by club, so check the one you plan to use.',focus:'Gym training, classes and more',bring:'Water, a towel and your membership. Most visits need a membership or a guest pass, and VIRI members sometimes share theirs.'},
  {id:'vida',name:'VIDA Fitness',category:'Gym',url:'https://vidafitness.com/',intro:'Washington, DC gyms with weights, cardio and classes.',description:'Gyms in Washington, DC with strength and cardio floors and group fitness classes. Amenities vary by location, so check the one you plan to use.',focus:'Gym training and group classes',bring:'Water, a towel and your membership. Most visits need a membership or a guest pass, and VIRI members sometimes share theirs.'}
];
function dateOffset(days, hour=7) { const d=new Date();d.setDate(d.getDate()+days);d.setHours(hour,0,0,0);return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}T${String(hour).padStart(2,'0')}:00`; }
const seedEvents = [
  {id:'e1',title:'Pilates & a coffee after',category:'Pilates',studio:'clubpilates',img:null,area:'Dupont Circle',place:'Dupont Circle, Washington, DC',date:dateOffset(2,7),duration:50,people:8,host:'The morning circle',lat:38.9096,lon:-77.0434},
  {id:'e2',title:'Find your flow, together',category:'Yoga',studio:'corepower',img:null,area:'Georgetown',place:'Georgetown, Washington, DC',date:dateOffset(2,18),duration:60,people:10,host:'After-work flow',lat:38.9050,lon:-77.0620},
  {id:'e3',title:'A ride to start your day',category:'Cycling',studio:'cyclebar',img:null,area:'NoMa',place:'NoMa, Washington, DC',date:dateOffset(3,7),duration:45,people:6,host:'Early birds',lat:38.9070,lon:-77.0030},
  {id:'e4',title:'The easy Sunday run',category:'Running',img:null,area:'Georgetown',place:'Georgetown Waterfront Park',date:dateOffset(4,9),duration:40,people:12,host:'The Sunday circle',lat:38.9020,lon:-77.0620},
  {id:'e5',title:'Meet me at the barre',category:'Barre',studio:'purebarre',img:null,area:'Capitol Hill',place:'Capitol Hill, Washington, DC',date:dateOffset(4,18),duration:50,people:5,host:'The evening circle',lat:38.8868,lon:-76.9960},
  {id:'e6',title:'A stronger kind of morning',category:'Strength',studio:'solidcore',img:null,area:'Logan Circle',place:'Logan Circle, Washington, DC',date:dateOffset(5,8),duration:50,people:7,host:'Weekend movement',lat:38.9097,lon:-77.0298}
];
const defaultState={profile:null,loggedOut:false,plans:[],logged:[],joined:[],saved:[],created:[],posts:[],connections:[],requests:[],drafts:[]};
let state;
try {state={...defaultState,...JSON.parse(localStorage.getItem('viri-preview')||'{}')};}catch {state={...defaultState};}
/* Anything the database owns is left out. Keeping a copy of threads,
   connections or the feed in localStorage only creates ways to show
   somebody a stale version of a conversation, or the same message twice. */
const SERVER_OWNED=['threads','unread','feed','people','connections','requests','incoming','blocked','found'];
function save(){try{
  const keep={...state}; SERVER_OWNED.forEach(k=>{delete keep[k];});
  localStorage.setItem('viri-preview',JSON.stringify(keep));
}catch{toast('This browser cannot save changes. Your preview still works for this visit.');}}
let studioIndex=0, revealObserver;
let toastTimer;
const allEvents=()=>[...seedEvents,...state.created];
function prettyDate(date){return new Date(date).toLocaleDateString('en-US',{weekday:'short',month:'short',day:'numeric'});}
function prettyTime(date){return new Date(date).toLocaleTimeString('en-US',{hour:'numeric',minute:'2-digit'});}
function initials(name){return (name||'Your Circle').split(' ').map(v=>v[0]).slice(0,2).join('').toUpperCase();}
const button=(text,href,cls='')=>`<a class="button ${cls}" href="${href}">${text}</a>`;
/* Two kinds of box. note() is for things that are still a preview and will
   stop being true; info() is for standing facts, which should not wear a
   label implying they are temporary. */
const note=text=>`<div class="preview-note"><strong>Preview</strong> ${text}</div>`;
const info=text=>`<div class="preview-note is-plain">${text}</div>`;
function toast(text){clearTimeout(toastTimer);$('#toast').textContent=text;$('#toast').classList.add('visible');toastTimer=setTimeout(()=>$('#toast').classList.remove('visible'),4500);}
function openModal(title,content,after){modalSeq++;$('#modal').innerHTML=`<div class="dialog-top"><p>VIRI · Vitality Ritual</p><button class="icon-button" data-action="close-modal" aria-label="Close dialog">×</button></div><h2>${title}</h2>${content}`;$('#modal').showModal();after?.();}
function closeModal(){const was=$('#modal').open;$('#modal').close();if(was)modalClosed();}
/* Whatever is waiting for the box to close (the goal question, the new-week
   prompt) is told here, by closeModal itself. The dialog's own "close" event is
   also listened for, for Escape, but not relied on: browsers hold it back in a
   background tab, and anything waiting on it waited for ever. */
let modalSeq=0, modalClosedSeq=-1;
const modalWaiters=[];
function whenModalCloses(fn){modalWaiters.push(fn);}
function modalClosed(){
  if(modalClosedSeq===modalSeq)return;
  modalClosedSeq=modalSeq;
  if(typeof weekPromptClosed==='function')weekPromptClosed();
  modalWaiters.splice(0).forEach(fn=>setTimeout(fn,0));
}
$('#modal').addEventListener('close',modalClosed);
$('#modal').addEventListener('click',e=>{if(e.target===$('#modal')){const b=e.target.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)closeModal();}});
/* The seal is the brand kit's viri-01, letterforms already outlined so it needs
   no font. The hand-rolled one it replaces ran VITALITY RITUAL EST. 2026 as a
   single run around the ring, which left the back half upside down. Colour comes
   from currentColor so .footer-seal can still tint it cream on the dark footer. */
function seal(label){return `<svg class="seal" viewBox="0 0 400 400" role="img" aria-label="${label}"><circle cx="200.0" cy="200.0" r="176" fill="none" stroke="currentColor" stroke-width="2.4"/><circle cx="200.0" cy="200.0" r="160" fill="none" stroke="currentColor" stroke-width="1.2" opacity=".55"/><g fill="currentColor"><g transform="translate(200.0 200.0) rotate(-58.4879) translate(0 -139) translate(-6.2605 0) scale(0.019000 -0.019000)"><path d="M634 699 369 0H289L24 699H100L329 76L560 699Z"/></g><g transform="translate(200.0 200.0) rotate(-51.0946) translate(0 -139) translate(-2.1755 0) scale(0.019000 -0.019000)"><path d="M150 699V0H80V699Z"/></g><g transform="translate(200.0 200.0) rotate(-44.2457) translate(0 -139) translate(-4.9400 0) scale(0.019000 -0.019000)"><path d="M489 699V641H295V0H225V641H30V699Z"/></g><g transform="translate(200.0 200.0) rotate(-35.7404) translate(0 -139) translate(-6.1940 0) scale(0.019000 -0.019000)"><path d="M485 166H167L106 0H32L287 690H366L620 0H546ZM464 224 326 602 188 224Z"/></g><g transform="translate(200.0 200.0) rotate(-27.6227) translate(0 -139) translate(-3.9995 0) scale(0.019000 -0.019000)"><path d="M150 57H401V0H80V699H150Z"/></g><g transform="translate(200.0 200.0) rotate(-21.1615) translate(0 -139) translate(-2.1755 0) scale(0.019000 -0.019000)"><path d="M150 699V0H80V699Z"/></g><g transform="translate(200.0 200.0) rotate(-14.3126) translate(0 -139) translate(-4.9400 0) scale(0.019000 -0.019000)"><path d="M489 699V641H295V0H225V641H30V699Z"/></g><g transform="translate(200.0 200.0) rotate(-6.1519) translate(0 -139) translate(-5.3580 0) scale(0.019000 -0.019000)"><path d="M542 699 318 272V0H248V272L22 699H101L283 336L464 699Z"/></g><g transform="translate(200.0 200.0) rotate(6.7510) translate(0 -139) translate(-1.7385 0) scale(0.019000 -0.019000)"><path d="M43 347Q43 369 57.5 383.5Q72 398 94 398Q115 398 129.5 383.5Q144 369 144 347Q144 325 129.5 310.0Q115 295 94 295Q72 295 57.5 310.0Q43 325 43 347Z"/></g><g transform="translate(200.0 200.0) rotate(19.7440) translate(0 -139) translate(-5.5765 0) scale(0.019000 -0.019000)"><path d="M452 0 279 292H150V0H80V699H290Q407 699 467.5 643.0Q528 587 528 496Q528 420 484.5 366.5Q441 313 356 297L536 0ZM150 349H291Q373 349 414.5 389.0Q456 429 456 496Q456 565 416.0 602.5Q376 640 290 640H150Z"/></g><g transform="translate(200.0 200.0) rotate(26.8552) translate(0 -139) translate(-2.1755 0) scale(0.019000 -0.019000)"><path d="M150 699V0H80V699Z"/></g><g transform="translate(200.0 200.0) rotate(33.7041) translate(0 -139) translate(-4.9400 0) scale(0.019000 -0.019000)"><path d="M489 699V641H295V0H225V641H30V699Z"/></g><g transform="translate(200.0 200.0) rotate(42.2447) translate(0 -139) translate(-6.2795 0) scale(0.019000 -0.019000)"><path d="M147 699V259Q147 155 196.5 105.0Q246 55 332 55Q418 55 466.5 104.5Q515 154 515 259V699H585V260Q585 127 514.5 60.0Q444 -7 331 -7Q218 -7 147.5 60.0Q77 127 77 260V699Z"/></g><g transform="translate(200.0 200.0) rotate(51.3022) translate(0 -139) translate(-6.1940 0) scale(0.019000 -0.019000)"><path d="M485 166H167L106 0H32L287 690H366L620 0H546ZM464 224 326 602 188 224Z"/></g><g transform="translate(200.0 200.0) rotate(59.4198) translate(0 -139) translate(-3.9995 0) scale(0.019000 -0.019000)"><path d="M150 57H401V0H80V699H150Z"/></g><g transform="translate(200.0 200.0) rotate(209.4577) translate(0 -139) rotate(180) translate(-4.2755 0) scale(0.017000 -0.017000)"><path d="M150 642V381H415V323H150V58H445V0H80V700H445V642Z"/></g><g transform="translate(200.0 200.0) rotate(201.7753) translate(0 -139) rotate(180) translate(-4.8620 0) scale(0.017000 -0.017000)"><path d="M56 180H130Q135 129 175.0 90.5Q215 52 292 52Q363 52 404.5 88.5Q446 125 446 181Q446 226 423.0 253.5Q400 281 366.0 294.5Q332 308 272 324Q202 343 161.0 361.0Q120 379 91.0 417.0Q62 455 62 520Q62 574 90.0 616.5Q118 659 169.0 683.0Q220 707 286 707Q383 707 442.5 659.5Q502 612 511 537H435Q428 580 388.0 613.5Q348 647 280 647Q217 647 175.0 613.5Q133 580 133 522Q133 478 156.0 451.0Q179 424 213.5 410.0Q248 396 307 380Q375 361 417.0 342.5Q459 324 488.0 286.0Q517 248 517 184Q517 135 491.0 91.0Q465 47 414.0 20.0Q363 -7 292 -7Q223 -7 170.5 17.0Q118 41 88.0 84.0Q58 127 56 180Z"/></g><g transform="translate(200.0 200.0) rotate(194.0333) translate(0 -139) rotate(180) translate(-4.4200 0) scale(0.017000 -0.017000)"><path d="M489 699V641H295V0H225V641H30V699Z"/></g><g transform="translate(200.0 200.0) rotate(187.6578) translate(0 -139) rotate(180) translate(-1.5470 0) scale(0.017000 -0.017000)"><path d="M41 47Q41 69 55.5 83.5Q70 98 92 98Q113 98 127.5 83.5Q142 69 142 47Q142 25 127.5 10.0Q113 -5 92 -5Q70 -5 55.5 10.0Q41 25 41 47Z"/></g><g transform="translate(200.0 200.0) rotate(175.2642) translate(0 -139) rotate(180) translate(-4.8620 0) scale(0.017000 -0.017000)"><path d="M436 517Q436 586 401.5 627.5Q367 669 289 669Q213 669 171.5 621.5Q130 574 125 495H57Q63 606 125.5 667.5Q188 729 289 729Q386 729 446.0 674.5Q506 620 506 520Q506 399 405.5 285.5Q305 172 158 64H528V5H51V55Q235 193 335.5 302.5Q436 412 436 517Z"/></g><g transform="translate(200.0 200.0) rotate(167.1859) translate(0 -139) rotate(180) translate(-5.2360 0) scale(0.017000 -0.017000)"><path d="M308 727Q445 727 498.0 632.0Q551 537 551 365Q551 190 498.0 94.0Q445 -2 308 -2Q170 -2 117.5 94.0Q65 190 65 365Q65 537 118.0 632.0Q171 727 308 727ZM308 664Q236 664 198.0 625.0Q160 586 147.0 522.0Q134 458 134 365Q134 269 147.0 204.5Q160 140 198.0 101.0Q236 62 308 62Q380 62 418.0 101.0Q456 140 469.0 204.5Q482 269 482 365Q482 458 469.0 522.0Q456 586 418.0 625.0Q380 664 308 664Z"/></g><g transform="translate(200.0 200.0) rotate(159.1077) translate(0 -139) rotate(180) translate(-4.8620 0) scale(0.017000 -0.017000)"><path d="M436 517Q436 586 401.5 627.5Q367 669 289 669Q213 669 171.5 621.5Q130 574 125 495H57Q63 606 125.5 667.5Q188 729 289 729Q386 729 446.0 674.5Q506 620 506 520Q506 399 405.5 285.5Q305 172 158 64H528V5H51V55Q235 193 335.5 302.5Q436 412 436 517Z"/></g><g transform="translate(200.0 200.0) rotate(150.9838) translate(0 -139) rotate(180) translate(-5.3465 0) scale(0.017000 -0.017000)"><path d="M326 672Q228 672 179.0 596.0Q130 520 134 347Q154 407 210.5 441.5Q267 476 340 476Q445 476 506.5 411.5Q568 347 568 234Q568 168 542.5 114.5Q517 61 464.5 29.0Q412 -3 334 -3Q185 -3 128.5 92.0Q72 187 72 361Q72 731 326 731Q422 731 477.0 678.5Q532 626 542 542H477Q455 672 326 672ZM143 245Q143 164 191.0 110.0Q239 56 331 56Q408 56 454.0 103.0Q500 150 500 231Q500 318 455.0 367.0Q410 416 327 416Q280 416 238.0 397.0Q196 378 169.5 339.5Q143 301 143 245Z"/></g></g><circle cx="103.0" cy="200.0" r="2.4" fill="currentColor" opacity=".8"/><circle cx="297.0" cy="200.0" r="2.4" fill="currentColor" opacity=".8"/><g fill="currentColor"><g transform="translate(115.120 240.0)"><g transform="translate(0.000 0) scale(0.120000 -0.120000)"><path d="M682 657V683C659 681 633 681 608 681C584 681 543 681 520 683V657C570 654 572 619 572 613C572 602 569 595 566 587L369 74L163 613C160 620 158 625 158 630C158 657 198 657 219 657V683C187 681 140 681 107 681C81 681 34 681 10 683V657C68 657 79 653 91 621L329 0C334 -14 335 -16 346 -16C357 -16 358 -14 363 0L590 591C599 613 615 656 682 657Z"/></g><g transform="translate(88.160 0) scale(0.120000 -0.120000)"><path d="M682 84C682 90 682 97 673 97C665 97 664 91 664 87C659 22 630 0 599 0C544 0 538 63 532 124C529 145 527 160 525 182C519 232 511 305 392 341C487 360 567 424 567 504C567 598 461 683 321 683H52V657C121 657 132 657 132 612V71C132 26 121 26 52 26V0C81 2 133 2 164 2C195 2 247 2 276 0V26C207 26 196 26 196 71V334H313C370 334 402 311 416 298C456 259 456 232 456 164C456 97 456 63 486 29C524 -12 575 -16 597 -16C671 -16 682 67 682 84ZM491 504C491 375 385 350 310 350H196V618C196 652 198 657 238 657H311C394 657 491 628 491 504Z"/></g></g></g></svg>`;}
function renderFooter(){ $('#footer').innerHTML=`<div class="footer-main ft-new"><div class="wrap">
<div class="ft-cta"><div><p class="ft-kicker">The Sunday email</p><h2>One short email, every Sunday.</h2><p>The week’s best story, a tool worth trying and a little encouragement for the hours after work.</p></div><a class="ft-btn" href="#/subscribe">Get the Sunday email</a></div>
<div class="footer-grid"><div class="footer-brand"><a class="footer-seal" href="#/" aria-label="VIRI home">${seal('VIRI — Vitality Ritual')}</a><a class="footer-logo" href="#/" aria-label="VIRI home">VIRI</a><p>Vitality Ritual</p><p>Life outside the inbox.</p></div>
<div class="footer-links"><p class="footer-label">The VIRI Edit</p><a href="#/read">Read the edit</a><a href="#/tools">Free tools</a><a href="#/subscribe">Subscribe</a><a href="#/about">About VIRI</a><a href="#/connect">Contact us</a></div>
<div class="footer-links ft-follow"><p class="footer-label">Follow along</p>
<a href="https://www.instagram.com/vitalityritual.co/" target="_blank" rel="noopener" aria-label="VIRI on Instagram, opens in a new tab"><svg viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".5"/></svg><span>Instagram<em>Daily photos and behind the scenes</em></span></a>
<a href="https://www.pinterest.com/vitalityritual/" target="_blank" rel="noopener" aria-label="VIRI on Pinterest, opens in a new tab"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M11 8.5c3-1 5 1 4.3 3.6-.6 2.3-2.6 3.3-3.8 2.4-.8-.6-.6-2.2 0-4M10.6 11.8 9 19"/></svg><span>Pinterest<em>Boards to save and plan from</em></span></a>
<a href="https://theviriedit.substack.com/" target="_blank" rel="noopener" aria-label="The VIRI Edit on Substack, opens in a new tab"><svg viewBox="0 0 24 24"><path d="M5 4h14M5 8h14M5 12h14v8l-7-4-7 4z"/></svg><span>Substack<em>Read the Edit and join the conversation</em></span></a></div></div>
<div class="footer-bottom"><span>© ${new Date().getFullYear()} VIRI · Vitality Ritual</span><span><a href="#/privacy">Privacy</a> · <a href="#/terms">Terms</a> · <button class="plain-link" data-action="credits">Image credits</button></span></div></div></div>`;}
function revealWords(text){return text.split(' ').map((word,i)=>`<span class="reveal-word" style="--word:${i}">${word}</span>`).join(' ');}
/* The front door (21 Oct 2026): signed-out visitors land on the VIRI Edit. The
   community's old homepage is home(), now at #/community, and its About page is
   aboutPage(), now at #/community/about. Signed-in members still go to their feed. */
function editorialHome(){const arts=stories();const lead=arts[0];const next=arts.slice(1,4);
return `<div class="ed-home">
${brandMast()}${brandDoors()}${brandWhy()}
${lead?`<section class="wrap ed-lead" data-reveal><a class="ed-lead-link" href="#/read/${lead.id}"><div class="ed-lead-col"><figure class="ed-lead-media"><img src="${A+(lead.leadImg||lead.img)}" alt="${escapeHTML(lead.desc)}"></figure>${PIN_CREDIT.has(lead.id)?'<p class="figure-credit">Image courtesy of Pinterest</p>':''}</div><div class="ed-lead-text"><p class="ed-kicker">${escapeHTML(lead.category)} &middot; The latest</p><h2>${escapeHTML(lead.title)}</h2><p>${escapeHTML(lead.desc)}</p><span class="ed-more">Read the story ${arrow}</span></div></a></section>`:''}
${brandNumbers()}${brandWho()}${freeShelf()}
<section class="wrap ed-latest"><div class="ed-row-head"><p class="eyebrow">Latest stories</p><a class="ed-all" href="#/read">All stories ${arrow}</a></div><div class="cards-three">${next.map((a,i)=>articleCard(a,i+1)).join('')}</div></section>
<section class="ed-sub-band"><div class="wrap">${editSignup('home','sub-email-home')}</div></section>
</div>`;}
function viriAboutPage(){return `<section class="page-head edit-head about-viri"><div class="wrap">
  <p class="eyebrow">About VIRI</p>
  <h1>Life outside the inbox.</h1>
  <p>VIRI is a home for everything that happens when you close the laptop: the early run, the Sunday reset, the friend you keep meaning to call, the money you&rsquo;d like to stop worrying about.</p>
</div></section>
<div class="av-bands">
  <section class="av-edit"><div class="wrap av-edit-grid" data-reveal>
    <div class="av-edit-text"><p class="av-kicker">The journal</p><h2>The VIRI Edit</h2><p>Honest, practical stories about fitness, wellness, career, money and lifestyle, from someone figuring it out in real time. A new story arrives every week, and every Sunday the VIRI Edit newsletter brings the newest ones to your inbox.</p><div class="ed-actions">${button('Read the edit','#/read','small')}${button('Subscribe','#/subscribe','small outline')}</div></div>
    <div class="av-edit-covers">${stories().filter((x,i,l)=>l.findIndex(y=>y.category===x.category)===i).slice(0,3).map(x=>`<a class="av-cover" href="#/read/${x.id}"><img src="${A+x.img}" alt="${escapeHTML(x.title)}" loading="lazy"><span>${escapeHTML(x.category)}</span></a>`).join('')}</div>
  </div></section>
  <section class="av-founder"><div class="wrap" data-reveal>
    <p class="av-kicker">A note from the founder</p>
    <p class="av-note">I started VIRI while trying to balance training for my first marathon and finding my feet in my first full-time job. Work took over fast, and the things I cared about outside it kept getting pushed to whenever I had energy left. VIRI is where I write about taking that part back. If something here helps, or there&rsquo;s a topic you&rsquo;d like my take on, I&rsquo;d love to hear from you.</p>
    <p class="av-sign">Margaret</p>
    <p class="av-sign-role">Margaret Cole, founder</p>
    <div class="ed-actions">${button('Get in touch','#/connect','small outline')}</div>
  </div></section>
  </div></div>`;}
function home(){return `<div class="home-page">
<section class="cover">
  <div class="cover-rail cover-rail-l" aria-hidden="true"><span class="rail-type">Vitality Ritual</span></div>
  <figure class="cover-plate"><img class="cover-image" src="${A}pin-trail.jpg" alt="Two women on a trail at golden hour, one holding a quad stretch"><span class="cover-veil" aria-hidden="true"></span></figure>
  <div class="cover-rail cover-rail-r" aria-hidden="true"><span class="rail-seal">${seal('VIRI \u2014 Vitality Ritual')}</span><span class="rail-hair"></span><span class="rail-cap">Est. 2026</span></div>
  <h1 id="home-title" class="cover-title"><span class="cw">Socialize</span><em class="cw">your</em><span class="cw">Fitness</span></h1>
</section>
<section class="statement" data-reveal>
  <h2>Community built for your goals</h2>
  <p>Connect with the people in your city who already share your fitness interests. Instead of trying to convince your friend to take that morning spin class with you, connect with someone who is already signed up.</p>
  <a class="button" href="#/signup">Join now</a>
</section>
<section class="feature feature-connect" data-reveal>
  <figure class="feature-media connect-media">
    <img src="${A}connect-steps.jpg" alt="Two friends sitting on marble steps with iced coffees after a workout" loading="lazy">
  </figure>
  <div class="feature-panel">
    <h2>Find your circle</h2>
    <ol class="panel-list">
      <li><span class="panel-n">1</span><span class="panel-body"><span class="panel-t">Build your profile</span><span class="panel-d"><span>What moves you, where you go, and when.</span></span></span></li>
      <li><span class="panel-n">2</span><span class="panel-body"><span class="panel-t">Explore what’s nearby</span><span class="panel-d"><span>Add your classes.</span></span></span></li>
      <li><span class="panel-n">3</span><span class="panel-body"><span class="panel-t">Find your people</span><span class="panel-d"><span>See who’s booked the same classes as you, connect, and go together.</span></span></span></li>
    </ol>
    <a class="panel-link" href="#/signup">Start your profile ${arrow}</a>
  </div>
</section>
<section class="section studio-section"><div class="wrap"><div class="section-head" data-reveal><h2 class="section-title">Find your next favorite</h2><div class="head-controls"><a class="text-link" href="#/studios">All studios &amp; gyms ${arrow}</a></div></div><div class="studio-carousel"><button class="circle-button carousel-arrow" data-action="studio-prev" aria-label="Previous studios" disabled>‹</button><div class="cards-three" id="studio-grid" aria-live="polite" aria-label="Featured studios">${studioCards()}</div><button class="circle-button carousel-arrow" data-action="studio-next" aria-label="Next studios">›</button></div></div></section>
<section class="section longevity-split" data-reveal><div class="wrap">
  <div class="longevity-grid">
    <h2 class="longevity-title">Connection is part of longevity</h2>
    <div class="longevity-body">
      <p class="longevity-figure"><strong>50%</strong> higher odds of survival</p>
      <p class="longevity-lede">People with strong social ties outlived those without them across 148 studies and <a href="${studyURL}" target="_blank" rel="noopener">308,849 people</a>—an effect researchers put on par with quitting smoking. VIRI functions by bringing you the connections that already exist in your day-to-day routines.</p>
      <a class="longevity-cta" href="#/signup">Find your circle ${arrow}</a>
    </div>
  </div>
  
</div></section>
<section class="section edit-section"><div class="wrap"><div class="section-head" data-reveal><h2 class="section-title">The VIRI edit</h2><a class="text-link" href="#/read">All stories ${arrow}</a></div><div class="cards-three">${allArticles().slice(0,3).map((a,i)=>articleCard(a,i)).join('')}</div></div></section>
<section class="home-facts" data-reveal><div class="wrap">
  <ul class="home-facts-grid">
    <li><strong>${(Math.floor(VIRI.venues.length/50)*50).toLocaleString('en-US')}+</strong><span>studios and gyms to explore</span></li>
    <li><strong>${VIRI.cities.length}</strong><span>cities to find your people in</span></li>
    <li><strong>Free</strong><span>for women 18 and over</span></li>
  </ul>
</div></section>
${joinFinale()}</div>`;}
/* the carousel runs to the end and stops on an All studios card rather than
   wrapping back round to the first studio */
const STUDIO_LAST=()=>studios.length+1-3;
function studioCards(){return [0,1,2].map(i=>studioIndex+i).filter(i=>i<=studios.length)
  .map(i=>i<studios.length?studioCard(studios[i]):allStudiosCard()).join('');}
function syncStudioNav(){
  const p=$('[data-action="studio-prev"]'), n=$('[data-action="studio-next"]');
  if(p)p.disabled=studioIndex<=0;
  if(n)n.disabled=studioIndex>=STUDIO_LAST();
}
/* No studio photographs (9 October 2026). They were other people's pictures with no
   licence, two of them not even of the studio named (see image-rights-audit.md), so
   every studio and gym is a type-only card and a name panel. The files are still in
   assets/ until they are removed on purpose. To bring a photograph back, add
   id:'file' here, and only for a picture VIRI has the right to use. */
const STUDIO_PHOTO={};
const studioPhoto=s=>STUDIO_PHOTO[s.id]||null;
function studioCard(s){return `<article class="tile tile-studio" data-reveal><a href="#/studios/${s.id}"><div class="tile-plate">${studioPhoto(s)?`<img class="plate-photo" src="${A+studioPhoto(s)}" alt="" aria-hidden="true" loading="lazy">`:''}<h3 class="plate-name">${s.name}</h3><span class="plate-cat">${s.category}</span></div></a></article>`;}
function allStudiosCard(){return `<article class="tile tile-studio tile-all" data-reveal><a href="#/studios"><div class="tile-plate tile-plate-all"><h3 class="plate-name">All studios &amp; gyms</h3><span class="plate-cat">See every one ${arrow}</span></div><p class="tile-meta"><span class="tile-index">${studios.length} brands</span></p></a></article>`;}
function statistics(){return `<section class="longevity-section"><a class="longevity-inner" href="#/signup" data-reveal><p class="eyebrow">Wellness goes beyond the workout</p><h2>Connection is part of longevity</h2><p class="longevity-figure"><strong>50%</strong> higher odds of survival</p><p class="longevity-lede">People with strong social ties outlived those without them across 148 studies and <a href="${studyURL}" target="_blank" rel="noopener">308,849 people</a>—an effect researchers put on par with quitting smoking. VIRI functions by bringing you the connections that already exist in your day-to-day routines.</p><span class="longevity-cta">Find your circle ${arrow}</span></a></section>`;}
function joinFinale(){return `<section class="join-finale" aria-label="Join VIRI" data-reveal><div class="join-inner"><p class="eyebrow">Your people. Your pace. Your ritual.</p><h2>Find your circle</h2>${button('Join now','#/signup','light')}</div></section>`;}
function joinSection(){return joinFinale();}
const reviews=[{title:'A familiar face at class',text:'“I came for a workout and found people I look forward to seeing every week.”',name:'The studio regular'},{title:'A new city, a new circle',text:'“Having someone to meet for a run makes a big city feel a little more like home.”',name:'The new neighbor'},{title:'A ritual worth keeping',text:'“A shared class and a coffee afterward became the part of my week I never want to miss.”',name:'The weekend mover'}];
function artDate(s){if(!s)return null;const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d);}
const fmtLong=s=>{const d=artDate(s);return d?d.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'';};
const fmtShort=s=>{const d=artDate(s);return d?d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'}):'';};
// Cover photos saved from Pinterest: their article page shows a small credit under the cover.
const PIN_CREDIT=new Set(['bucket-list-2027','performance-review-2026','running-lessons-2026','build-your-website','money-habits-2027','podcasts-for-runs','loving-december','boring-saturday','ultimate-guide-2027','nobody-tells-marathon','type-a-confessions','loving-november','dc-long-run-route','side-project-full-time','books-changed-how-i-think','done-romanticizing','winter-arc','first-marathon-recap','holiday-gift-guide','turning-23','first-marathon-guide','first-six-months-corporate','fall-things-to-do','busy-personality-trait','saving-money','run-essentials','corporate-burnout','september-reset','corporate-job-january','marathon-2-training','job-application-advice']);
const articles=[
  {id:'bucket-list-2027',pull:'If even half of this list happens, it’ll be a really good one.',category:'Lifestyle',title:'My 2027 Bucket List as a Post-Grad 23-Year-Old',titleLines:['My 2027','Bucket List','as a Post-Grad','23-Year-Old'],img:'bucket-list-2027-cover.jpg',leadImg:'bucket-list-2027-cover.jpg',author:'Margaret Cole',date:'2026-12-26',desc:'Eleven things that happen if I have the perfect 2027.',body:`<div class="bl"><p>There are only five days left in 2026, so what better way to end the year than with some manifesting? To be clear, these aren't resolutions or goals. I shared those in my <a href="#/read/performance-review-2026">performance review</a> and <a href="#/read/ultimate-guide-2027">2027 planning guide</a>, and they're the work. This is the fun part: if I had the perfect 2027, all of these things would happen.</p><h2><span>1</span>Visit San Francisco</h2><figure><img src="assets/bucket-2027/01.jpg" alt="Visit San Francisco" loading="lazy"></figure><p>I haven’t made my way over to the west coast in years, but I’m yearning to.  A 3-day weekend trip to the city would be perfect.</p><h2><span>2</span>Learn to crochet clothing</h2><figure><img src="assets/bucket-2027/02.jpg" alt="Learn to crochet clothing" loading="lazy"></figure><p>Imagine being able to show up to work in a sweater that I made…so chic!</p><h2><span>3</span>Join a run club</h2><figure><img src="assets/bucket-2027/03.jpg" alt="Join a run club" loading="lazy"></figure><p>Because running with friends is always better!</p><h2><span>4</span>Create my perfect coffee corner</h2><figure><img src="assets/bucket-2027/04.jpg" alt="Create my perfect coffee corner" loading="lazy"></figure><p>Featuring an espresso machine, cute mugs, and accessories.</p><h2><span>5</span>Bake bread from scratch</h2><figure><img src="assets/bucket-2027/05.jpg" alt="Bake bread from scratch" loading="lazy"></figure><p>A canon event I’ve accepted must happen.</p><h2><span>6</span>Make homemade Christmas gifts again, but start earlier</h2><figure><img src="assets/bucket-2027/06.jpg" alt="Make homemade Christmas gifts again, but start earlier" loading="lazy"></figure><p>If you wondered why I went AWOL for a few days, it’s because I tried to make all of my Christmas gifts in the course of 5 days.  It was stressful but fun, so I want a repeat in 2027 but with a lot more planning.</p><h2><span>7</span>Complete a wellness or writing challenge</h2><figure><img src="assets/bucket-2027/07.jpg" alt="Complete a wellness or writing challenge" loading="lazy"></figure><p>Whether that be something like 75 Hard or a Substackmas of sorts.  Stick with it and see it through.</p><h2><span>8</span>Turn VIRI into a real community</h2><figure><img src="assets/bucket-2027/08.jpg" alt="Turn VIRI into a real community" loading="lazy"></figure><p>I love VIRI, but right now it pretty much feels like I’m writing into the void or talking to a wall.  I want to create a real community with real people.</p><h2><span>9</span>Start a VIRI reader question section</h2><figure><img src="assets/bucket-2027/09.jpg" alt="Start a VIRI reader question section" loading="lazy"></figure><p>This requires having a real audience, but I want to interact with real readers and write personalized pieces.</p><h2><span>10</span>Become a cycling instructor</h2><figure><img src="assets/bucket-2027/10.jpg" alt="Become a cycling instructor" loading="lazy"></figure><p>I’ve been dreaming about this one since I moved to D.C., so why not actually do it in 2027?</p><h2><span>11</span>Cook a meal I remember forever</h2><figure><img src="assets/bucket-2027/11.jpg" alt="Cook a meal I remember forever" loading="lazy"></figure><p>Something my boyfriend and I talk about for years.</p><hr class="prose-hr"><p>A year ago I couldn't have guessed where I'd be today, so I'm not going to pretend I know exactly how 2027 will go. But if even half of this list happens, it'll be a really good one. Tell me what you're hoping for.</p><figure><img src="assets/bucket-2027/card.png" alt="A blank 2027 bucket list card with eleven lines" loading="lazy"></figure><p class="bl-save"><a href="assets/bucket-2027/card.png" download="VIRI-2027-Bucket-List.png">Save the blank card and fill in yours</a></p></div>`},
  {id:'performance-review-2026',pull:'The rating matters far less than what you do with it.',category:'Lifestyle',title:'I Gave Myself a 2026 Performance Review (And You Can Too)',titleLines:['I Gave Myself','a 2026','Performance Review','(And You Can Too)'],img:'performance-review-cover.jpg',leadImg:'performance-review-cover.jpg',author:'Margaret Cole',date:'2026-12-26',desc:'Six steps to review your year, plus a free printable to fill in.',body:`<div class="pr"><p>I recently had my year-end performance review at work.  Almost everybody dreads them (including me), but they’re so important for your growth.  Reflecting on your accomplishments and areas for improvement is a normal part of any job, but as I’ve preached on VIRI, there is so much more to life than your career.  So, as the year comes to a close, I thought it only fitting that I give myself a personal one.</p>
<p>By the end of this article, you’ll have written your own 2026 performance review, from your biggest wins to the honest “needs improvement” section, plus a plan for 2027.  Take as much or as little as you need.  I filled mine in at every step, so you have an example as you go.</p>
<nav class="sheet toc"><div class="bar"><span>The VIRI Edit</span><span>Form No. 2026</span></div><div class="script">annual</div><h3>Performance Review</h3>
<div class="grid"><div class="f "><b>Employee</b></div><div class="f "><b>Review period</b></div></div><a href="#/read/performance-review-2026" data-step="step-1"><span class="num">1</span><span class="body"><span class="name">Remember where you started</span><span class="ln"></span><span class="ln"></span></span><span class="go">&rarr;</span></a><a href="#/read/performance-review-2026" data-step="step-2"><span class="num">2</span><span class="body"><span class="name">Key accomplishments</span><span class="ln"></span><span class="ln"></span></span><span class="go">&rarr;</span></a><a href="#/read/performance-review-2026" data-step="step-3"><span class="num">3</span><span class="body"><span class="name">Goals vs. results</span><span class="marks"><i></i>Exceeded <i></i>Met <i></i>Needs work</span></span><span class="go">&rarr;</span></a><a href="#/read/performance-review-2026" data-step="step-4"><span class="num">4</span><span class="body"><span class="name">Core competencies</span><span class="marks"><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o">5</i></span></span><span class="go">&rarr;</span></a><a href="#/read/performance-review-2026" data-step="step-5"><span class="num">5</span><span class="body"><span class="name">2027 goals</span><span class="ln"></span><span class="ln"></span></span><span class="go">&rarr;</span></a><a href="#/read/performance-review-2026" data-step="step-6"><span class="num">6</span><span class="body"><span class="name">Final verdict</span><span class="marks">Rating<span class="ln short"></span></span></span><span class="go">&rarr;</span></a><p class="hint">Tap a section to jump to it.</p></nav>
<h2 id="step-1"><span>Step 1</span>Remember where you started</h2>
<p>To evaluate where you are now, you need to remember where you started.  It’s virtually impossible to see how far you’ve come otherwise.  Open your camera roll, calendar, fitness apps, banking app and anything else that shows who you were one year ago, and take a few minutes to get reacquainted with the old you.  If you’re feeling stuck, here are a few prompts:</p>
<ul>
<li>Where were you living and working?  What were your hobbies?  How did you spend your time?</li>
<li>What did a normal week look like?</li>
<li>What were you worried about? What were you hoping would happen?</li>
<li>What hadn’t you done, tried or started yet?</li>
</ul>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 1 of 6</span></div><div class="script">employee file</div><h3>Remember where you started</h3><div class="grid"><div class="f "><b>Where I lived</b></div><div class="f "><b>Work or school</b></div><div class="f "><b>Hobbies</b></div><div class="f "><b>How I spent my time</b></div><div class="f wide"><b>A normal week</b></div><div class="f "><b>Worried about</b></div><div class="f "><b>Hoping for</b></div><div class="f wide"><b>Hadn&rsquo;t tried yet</b></div></div></figure>
<p class="mine">Here’s mine:</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 1 of 6</span></div><div class="script">employee file</div><h3>Remember where you started</h3><div class="grid"><div class="f "><b>Where I lived</b><p>At college, in my senior year</p></div><div class="f "><b>Work or school</b><p>Fall semester and my last Japanese course done, job search not started</p></div><div class="f "><b>Hobbies</b><p>Running and reading</p></div><div class="f "><b>How I spent my time</b><p>Classes, training and a new relationship</p></div><div class="f wide"><b>A normal week</b><p>A light course load ahead, half marathon training and time with a small circle</p></div><div class="f "><b>Worried about</b><p>Classmates landing jobs before I had even applied</p></div><div class="f "><b>Hoping for</b><p>A job on Capitol Hill and a strong half marathon</p></div><div class="f wide"><b>Hadn&rsquo;t tried yet</b><p>A marathon, or building anything like VIRI</p></div></div></figure>
<h2 id="step-2"><span>Step 2</span>List your key accomplishments</h2>
<p>Most people skip this step, either because they’re busy comparing their accomplishments to everyone else’s or because it feels like bragging.  Do it anyway.  Your wins are easy to forget by December, and remembering them can give you a boost going into the new year.</p>
<p>Spend a few minutes asking yourself:</p>
<ul>
<li>What were my proudest accomplishments this year?</li>
<li>What were the best decisions I made?</li>
<li>What did I finish, or overcome, that felt impossible at the time?</li>
<li>What did I start that I’m still doing now?</li>
</ul>
<p>List at least 10 accomplishments, even if they feel insignificant.  They should span all parts of life, not just career or school.</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 2 of 6</span></div><div class="script">the wins</div><h3>Key accomplishments</h3><ol class="lines"><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li><li></li></ol><div class="f wide tint"><b>One small win nobody else would notice</b></div></figure>
<p class="mine">Here’s mine:</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 2 of 6</span></div><div class="script">my wins</div><h3>Key accomplishments</h3><ol class="lines done"><li><span>Ran over 1,200 miles, including my first marathon, and started training for #2</span></li><li><span>Got a job offer I was excited to accept in my dream city</span></li><li><span>Graduated from a top 10 university with honors</span></li><li><span>Became financially independent enough to move into my own apartment</span></li><li><span>Built VIRI from scratch</span></li><li><span>Published 30 articles and 8 free tools, and sent 9 issues of the VIRI Edit without missing a week</span></li><li><span>Read multiple books for fun</span></li><li><span>Learned how to cook</span></li><li><span>Opened a brokerage account and a Roth IRA</span></li><li><span>Built a consistent sleep schedule, waking easily before 6am for about half the year</span></li></ol></figure>
<h2 id="step-3"><span>Step 3</span>Goals vs. results</h2>
<p>Now think back to the goals you set last January.  If you wrote them down, amazing!  If not, look to your answers from Step 1: what were you worried about or hoping for going into the new year?  Maybe it was a fitness or health goal, something for your career or school, or a new hobby like reading.  If you can’t remember exactly, give it your best guess.</p>
<p>Now rate each one honestly: exceeded, met or needs work.</p>
<p>Format them like this: Goal | What actually happened | Rating</p>
<p>If every goal comes out met or exceeded, you may want to look again.  Like any performance review, nothing is perfect across the board.</p>
<p>Finally, for any goal that needs work, ask what got in the way.  Was it the goal itself or your plan for reaching it?</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 3 of 6</span></div><div class="script">your honest part</div><h3>Goals vs. results</h3><div class="row"><b>Goal 1</b><span class="ln"></span><b>What actually happened</b><span class="ln"></span><div class="chips"><span class="chip">Exceeded</span><span class="chip">Met</span><span class="chip">Needs work</span></div></div><div class="row"><b>Goal 2</b><span class="ln"></span><b>What actually happened</b><span class="ln"></span><div class="chips"><span class="chip">Exceeded</span><span class="chip">Met</span><span class="chip">Needs work</span></div></div><div class="row"><b>Goal 3</b><span class="ln"></span><b>What actually happened</b><span class="ln"></span><div class="chips"><span class="chip">Exceeded</span><span class="chip">Met</span><span class="chip">Needs work</span></div></div><div class="row"><b>Goal 4</b><span class="ln"></span><b>What actually happened</b><span class="ln"></span><div class="chips"><span class="chip">Exceeded</span><span class="chip">Met</span><span class="chip">Needs work</span></div></div></figure>
<p class="mine">Here’s mine:</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 3 of 6</span></div><div class="script">my honest part</div><h3>Goals vs. results</h3><div class="row"><h4>Half marathons and a full marathon</h4><p>No official half race, but 12 training runs longer than a half, and a marathon in October.</p><div class="chips"><span class="chip on">Exceeded</span><span class="chip">Met</span><span class="chip">Needs work</span></div></div><div class="row"><h4>A full-time job I&rsquo;m happy with</h4><p>Accepted in April: my field, my city, a higher salary than I expected.</p><div class="chips"><span class="chip on">Exceeded</span><span class="chip">Met</span><span class="chip">Needs work</span></div></div><div class="row"><h4>Build my savings</h4><p>Opened an emergency fund, Roth IRA and brokerage account. Could have put in much more.</p><div class="chips"><span class="chip">Exceeded</span><span class="chip">Met</span><span class="chip on">Needs work</span></div></div><div class="row"><h4>Find a social hobby</h4><p>Nothing stuck. My weekly cycling class isn&rsquo;t social.</p><div class="chips"><span class="chip">Exceeded</span><span class="chip">Met</span><span class="chip on">Needs work</span></div></div></figure>
<h2 id="step-4"><span>Step 4</span>Rate your core competencies</h2>
<p>Real performance reviews score you on skills, not just results.  Rate yourself from 1 to 5 on each of these, with real evidence from your year:</p>
<ul>
<li>Consistency</li>
<li>Time management</li>
<li>Rest and recovery</li>
<li>Follow-through</li>
<li>Curiosity</li>
<li>(Bonus, if you’re looking for more: adaptability, communication, ambition)</li>
</ul>
<p>What moment from this year proves each rating?  Did any score surprise you?</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 4 of 6</span></div><div class="script">your scorecard</div><h3>Core competencies</h3><div class="row"><div class="score"><h4>Consistency</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o">5</i></div></div><b>Proof from this year</b><span class="ln"></span></div><div class="row"><div class="score"><h4>Time management</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o">5</i></div></div><b>Proof from this year</b><span class="ln"></span></div><div class="row"><div class="score"><h4>Rest and recovery</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o">5</i></div></div><b>Proof from this year</b><span class="ln"></span></div><div class="row"><div class="score"><h4>Follow-through</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o">5</i></div></div><b>Proof from this year</b><span class="ln"></span></div><div class="row"><div class="score"><h4>Curiosity</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o">5</i></div></div><b>Proof from this year</b><span class="ln"></span></div></figure>
<p class="mine">Here’s mine:</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 4 of 6</span></div><div class="script">my scorecard</div><h3>Core competencies</h3><div class="row"><div class="score"><h4>Consistency</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o on">4</i><i class="o">5</i></div></div><p>Stuck to race plans about 80% of the time, with steady sleep and work.</p></div><div class="row"><div class="score"><h4>Time management</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o on">4</i><i class="o">5</i></div></div><p>No missed work deadlines, and mornings that fit my priorities.</p></div><div class="row"><div class="score"><h4>Rest and recovery</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o on">4</i><i class="o">5</i></div></div><p>Strong sleep. My food choices could use work.</p></div><div class="row"><div class="score"><h4>Follow-through</h4><div><i class="o">1</i><i class="o">2</i><i class="o on">3</i><i class="o">4</i><i class="o">5</i></div></div><p>Good with running and VIRI, weak with social plans.</p></div><div class="row"><div class="score"><h4>Curiosity</h4><div><i class="o">1</i><i class="o">2</i><i class="o">3</i><i class="o">4</i><i class="o on">5</i></div></div><p>Started several projects of my own, including VIRI.</p></div></figure>
<p>Overall, running and launching VIRI held me accountable to these competencies.  Both took discipline and dedication, which spilled over into the rest of my life.  My curiosity surprised me most.  I thought it would be hard to find direction and passions outside my career after college, so it’s refreshing to know I still have a deep desire to learn and improve outside an academic environment.</p>
<h2 id="step-5"><span>Step 5</span>Set your 2027 goals</h2>
<p>A performance review always ends with what comes next.  You’ve looked at where you were at the start of 2026, what you accomplished, how your goals turned out and how you rate, which is plenty to decide where you want to go in 2027.</p>
<p>If you’ve read my <a href="https://vitalityritual.org/read/ultimate-guide-2027/">2027 planning guide</a>, you may already have goals in mind.  If not, use your review to build them.  If you’re stuck, try asking yourself:</p>
<ul>
<li>Which goals and competencies need the most work?</li>
<li>Picture your best self in December 2027.  What needs to happen to become that person?</li>
<li>Is there anything you wish you had done in 2026 but didn’t get to?</li>
</ul>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 5 of 6</span></div><div class="script">what comes next</div><h3>2027 goals</h3><div class="f wide tall"><b>Goal 1</b></div><div class="f wide tall"><b>Goal 2</b></div><div class="f wide tall"><b>Goal 3</b></div></figure>
<p class="mine">Here’s mine:</p>
<p>Thanks to the work I did in 2026, I’m going into 2027 with good momentum in a few areas, but there’s still plenty to figure out and explore.  This list could be endless, so I’m focusing on the three goals I want to spend the most time on:</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 5 of 6</span></div><div class="script">my next year</div><h3>2027 goals</h3><div class="grid"><div class="f wide"><b>Goal 1</b><p>Build financial discipline by saving and investing at least $10,000.</p></div><div class="f wide"><b>Goal 2</b><p>Break into tech policy.  I plan to approach this a few ways, and by the end of 2027 I want several substantive lines on my resume showing work in the field.</p></div><div class="f wide"><b>Goal 3</b><p>Deepen my personal passions meaningfully.<ul><li>Run a 3:20 marathon and raise $6,000 for charity</li><li>Expand VIRI</li><li>Read at least one book a month</li><li>Crochet consistently, or pick up a similarly creative hobby</li><li>Keep learning outside of work, through Coursera or graduate school</li></ul></p></div></div></figure>
<h2 id="step-6"><span>Step 6</span>Give your final verdict</h2>
<p>You’re almost done!  You’ve looked back and planned ahead, so now it’s time to be your own manager.  Write yourself a short note that starts with something you did well and ends with one piece of advice.  Then give yourself an overall rating (exceeds expectations, meets expectations or needs improvement) and, of course, a raise.  A long weekend, new running shoes or a day with no plans all count.</p>
<p>Next, write a short message to the you of last January.  Finally, sum up your year in two sentences.  If you’re stuck, try these:</p>
<ul>
<li>What would you tell the person you were last January?</li>
<li>Template: “This year, I exceeded expectations in ___ and had room to grow in ___.”</li>
</ul>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 6 of 6</span></div><div class="script">your verdict</div><h3>Final verdict</h3><div class="grid"><div class="f wide tall"><b>Manager&rsquo;s note</b></div><div class="f wide"><b>Overall rating</b><div class="chips"><span class="chip">Exceeds expectations</span><span class="chip">Meets expectations</span><span class="chip">Needs improvement</span></div></div><div class="f wide"><b>My raise</b></div><div class="f wide tall"><b>To the me of last January</b></div><div class="f wide tall"><b>My 2026 in two sentences</b></div></div></figure>
<p class="mine">Here’s mine:</p>
<figure class="sheet"><div class="bar"><span>2026 Performance Review</span><span>Section 6 of 6</span></div><div class="script">my verdict</div><h3>Final verdict</h3><div class="row"><b>Manager’s note</b><p>This was your biggest year yet.  You ran a marathon, landed a job you’re excited about, and built VIRI from scratch, all while adjusting to life after college.  Next year, give the other categories of your life the same effort you give your training plan.  Say yes to social plans, keep learning, and then actually follow through.</p></div><div class="row"><b>Overall rating</b><p class="big">Exceeds expectations.  I hit my biggest goals and started something I hadn’t even imagined last January, though my finances and social life have room to grow.</p></div><div class="row"><b>My raise</b><p>One weekend with absolutely no plans.</p></div><div class="row"><b>To the me of last January</b><p>Stop worrying about things out of your control.  By April you’ll have an offer in the field and city you wanted.  It all works out, so enjoy your last semester.</p></div><div class="row"><b>My 2026 in two sentences</b><p>This year I exceeded expectations in running, my career and my sense of curiosity.  I have room to grow in saving and showing up for people.</p></div></figure>
<hr>
<p>And that’s your review.  The rating matters far less than what you do with it, so pick one thing from your “needs work” list and start on it this week.  If your year didn’t go the way you hoped, a new review period starts in a matter of days.  What rating are you giving yourself for 2026?  Tell me in the comments or hit reply, because I would love to know.</p>
<section class="sheet get" id="download"><div class="bar"><span>Free download</span><span>6 pages · PDF</span></div><div class="script">your turn</div><h3>Download your free performance review</h3><!--pr-signup--></section></div>`},
  {id:'running-lessons-2026',pull:'What matters is your ability to handle them and endure anyway.',category:'Fitness',title:'13 Running Lessons I Learned in 2026',titleLines:['13 Running Lessons','I Learned','in 2026'],img:'running-lessons-cover.jpg',author:'Margaret Cole',date:'2026-12-19',desc:'The big and small things running taught me this year.',body:`<p>Today is a Saturday, and so I woke up, put on my running gear, and headed out the door to complete my weekly long run. This has been my routine for the last year and today was no different.</p><p>It’s week three of training for the 2027 London Marathon and all I had was 13 miles to get through before I had the rest of the weekend to myself. Today’s run was a little out of the ordinary because I just flew home to Colorado for the holidays and this would be my first run at altitude in about a year, but I wasn’t worried. I had run this distance more times than I could count and it would be over before I knew it. And so I pressed start on my watch and began jogging.</p><p>Almost immediately, I ran out of breath and looked down at my watch to check how far I had gone: 0.3 miles. Dear lord, this was going to be a long run.</p><p>Throughout the next hour, I huffed and puffed and forced myself up and down some of the biggest hills I have ever run until I finally had to call it quits. I had completed a measly 7.5 miles at a pace almost a minute slower than my usual. I felt embarrassed to walk through the front door roughly an hour earlier than was expected of me, especially only 3 weeks into a 21-week training block, but I was reminded of one of the running lessons I had learned earlier in the year: even one mile run is better than no miles at all. And so I hit post on Strava anyway and decided to celebrate the fact that I had just run for an hour straight at 6,000 ft of altitude.</p><p>I have been running for most of my life, but I still regularly encounter situations like today. They never stop, no matter how long you’ve been running for, but what matters is your ability to handle them and endure anyway. And so, as the year comes to a close, I thought I’d give you my list of all the running lessons I’ve learned in 2026, small and big, so that you can enter your 2027 running season wiser and more excited than ever to hit the trails.</p><ul><li><strong>Your mindset is everything.</strong> There will be days you dread running, but if you go into your run with a negative mindset, your run will suck. You might not want to run that day, but you can still choose to think about the positives, such as: “when I finish this run, I’m so excited to take a hot shower,” or “completing this run will help me get one step closer to my goal.”</li><li><strong>If there’s a chance your hair might bother you on your run, put it up.</strong> There are still days when I think to myself, “oh it’s only 4 miles, my hair certainly won’t get that tangled,” and somehow I always come back home with huge knots in it anyway. Even though it might not be the most stylish hairstyle, if I had just put my hair up in a bun before I left, I could’ve brushed through it when I got home in 30 seconds instead of 5 minutes.</li><li><strong>To that end, any clothing or gear that you have to convince yourself, “oh I’ll be fine,” in, you probably want to change.</strong> Those old shorts that you sometimes chafe in? That shirt that’s just a little bit too tight? Do yourself a favor and change them before you’re 10 miles in wishing you’d done so before you left the house.</li><li><strong>Go in with a plan.</strong> If it’s a training run, you are much more likely to complete it if you go in with a plan rather than trying to wing it. This goes for any distance, but especially long runs and tempo runs. Decide where you’re going to run beforehand, when you’ll take your gels, if you run out of water, what you’ll do, etc.</li><li><strong>When in doubt, bring water.</strong></li><li><strong>Listen to your body.</strong> Your body will tell you if you need to rest, whether it be a little extra pain in your legs or a run that felt way harder than it should have been. It’s always better to listen to the signs your body is giving you before they become much bigger problems.</li><li><strong>Fuel.</strong> Eat the pasta, the bagel, the pastry, because your body needs it to perform at a high level.</li><li><strong>No day is the same.</strong> That run that felt so easy last week might feel like a fight to the death this week and that’s normal. There are so many factors that influence your running performance such as sleep, hydration, fueling, stress, and fatigue, and there are no two days where each of these factors are completely identical. Your running performance will vary but that doesn’t necessarily mean you are regressing.</li><li><strong>The workout you’re dreading is the one you need to do the most.</strong> Hard workouts are what make us better runners.</li><li><strong>Warm up before and stretch after EVERY run.</strong> Whether it’s one mile or a marathon, your body will thank you and this is one of the easiest ways to prevent injury.</li><li><strong>Monitor your mileage.</strong> It’s recommended that runners increase their weekly mileage by no more than 10% week to week. Increases in mileage that are greater than this are also an extremely common reason for injury. A proper training plan will account for this rule. Even though you may feel amazing one day and might be itching to get in another run, it’s sometimes better to swap the extra miles for a form of cross training to prevent injury.</li><li><strong>Rest days are a part of the plan.</strong> Skipping them doesn’t make you tougher, it makes you fatigued.</li><li><strong>Celebrate the finish, not just the PR.</strong> Not every run will be a personal best, and some will be a lot slower than you planned. Finishing still counts, and even one mile run is better than no miles at all.</li></ul><p>Looking back, running this year was never about perfect runs. It was about the mornings I laced up anyway, the hard days I got through, and the finishes I celebrated even when they didn’t go to plan. I know there will be plenty more lessons (and plenty more hills) waiting for me on the road to London, but that’s part of what makes running worth it. Here’s to a strong 2027 running season!</p>`},
  {id:'build-your-website',category:'Career',title:'How to Build Your Own Website in Less Than a Week With No Experience and No Coding Required',titleLines:['How to Build Your Own Website','in Less Than a Week','With No Experience','and No Coding Required'],img:'website-how-to-cover.jpg',author:'Margaret Cole',date:'2026-12-15',desc:'Every prompt, tool and cost behind building VIRI, step by step.',body:`<p>At the beginning of September, I knew next to nothing about web development. In my mind, web developers were people who spent 50% of their time playing video games and the other 50% frantically coding in a dark room filled with computers. And so, when I came up with the idea for VIRI, the concept of actually building it felt near impossible.</p><p>Luckily, we're living in an age where AI tools can teach anyone almost anything, so even though I didn't know how to build a website at that moment, I knew I could learn.</p><hr class="prose-hr"><p>If you’re new here, you’re probably reading this article on Substack. If that’s the case, take the next 30 seconds and click this link <a href="http://vitalityritual.org" target="_blank" rel="noopener">vitalityritual.org</a> to browse VIRI’s independent website. There, you will find every article I’ve written (owning your own website allows you a lot more creative liberty than Substack does) as well as a variety of free AI-assisted tools to enhance your day-to-day life.</p><p>Done browsing? I’m now going to walk you through exactly how I built it, from the prompts I gave Claude to the stack I use, and how much it cost (spoiler alert, it cost me less than $35!). By the end, you'll have a live website with your own domain and a way to email your readers, and the best part is you <strong>don't need any coding experience</strong>.</p><p>It took me one month to teach myself how to build a website from scratch, but with the knowledge I have now, it could take you <strong>less than a week </strong>to do the same because I already did the trial and error for you.</p><figure class="how-fig tall"><img src="${A}how-to/roadmap.png" alt="The roadmap: your website, from idea to live, in seven steps" loading="lazy"></figure><p class="phase-label">PHASE 1: PLAN</p><h2>Step 1. Write your concept document</h2><p>Before you touch anything else, you need a clear concept of what it is that you’re trying to build. Open up a Google Doc and start writing. <strong>You don’t need a business plan, but you do need enough detail that someone else could picture your website</strong>.</p><p>Here are a few ideas to get you started:</p><ol><li>The goal: What is your website for?<ol><li>Are you building a portfolio of your art or your writing?</li><li>Do you want to create a video game?</li><li>Are you trying to sell a product?</li><li>Are you creating a community group like a run club?</li></ol></li><li>The audience: Who is it for?<ol><li>Is this website just for your own use or are you targeting a segment of the population?</li></ol></li><li>The Function: What can people do on it?<ol><li>If it’s a portfolio, do you just want your user to be able to see your work or do you want them to be able to interact with it? Buy your artwork? Comment on your posts?</li><li>If it’s a video game, are people playing by themselves or with others?</li><li>If it’s a community group, are you linking resources or just sharing information?</li></ol></li><li>The look and feel.<ol><li>How do you want someone to feel when they are on your website? Inspired? Relaxed? Motivated? Informed?</li><li>If it’s hard to picture this, start by asking yourself what websites you regularly use. Go to that website and observe. Write down what you like about it and what you don’t like.</li><li>Still stuck? In my planning document, I wrote these words: elegant, minimalist, sophisticated. I then created a list of websites I liked for various reasons. Stylistically, I liked <a href="https://www.meritbeauty.com" target="_blank" rel="noopener">https://www.meritbeauty.com</a>. Practically, I liked <a href="https://ouraring.com/" target="_blank" rel="noopener">https://ouraring.com/</a>.</li></ol></li></ol><p>Your concept document will likely end up being somewhere from 1-4 pages, depending on how detailed you decide to be. In my opinion, the more detail the better. Your vision will change over time, but <strong>being able to put your idea into words is critical for the later steps</strong>.</p><h2>Step 2. Get Claude Pro</h2><p>In the beginning stages of building VIRI, I tried using the free version of Claude, but was constantly encountering problems where the vision I would communicate to Claude simply could not be built. After a few days, I decided to commit and buy the paid version ($20 per month) and I can tell you after having used it for four months now, <strong>it is probably the best subscription I have ever bought</strong>.</p><p>Every step going forward is going to require you to use Claude to an extent, and so I would recommend you save yourself the frustration and time and buy Claude Pro, at least while you are in the beginning stages of building. You could cancel your subscription after a month, but you’ll likely find that you want to keep it because it is so practical across all areas of your life.</p><p>Once you have Pro, you also need to download the Claude desktop app, because that is where you’ll use Claude Code, the version of Claude that can build and edit real files on your computer. Go to claude.com/download, download the app for your computer, open it, and sign in with the account you just upgraded. Next, create a new folder on your computer for your website (I called mine “VIRI”). Then click the Code tab in the app, choose that folder when it asks where you want to work, and start a new session. That session is your Claude Code chat, and it’s where you’ll be working for the rest of this guide. If you get stuck at any point, ask the regular Claude chat to walk you through it.</p><figure class="how-fig wide"><img src="${A}how-to/code-tab.png" alt="How to open Claude Code in four steps" loading="lazy"></figure><p>While you’re setting things up, I also recommend adding the Claude extension to Chrome (search for “Claude” in the Chrome Web Store, add it, and sign in with the same account). This lets Claude open web pages and see what you see, so it can look at your Canva mock-up, your Pinterest inspiration, or the live version of your website without you having to take screenshots of everything. It will ask your permission first, and you can turn it off at any time. We’ll use it in Step 4.</p><h2>Step 3. Build your brand and write your script</h2><p>This is the step that will take the most work from you. <strong>Almost everything else can be automated, but your vision is something only you can do</strong>.</p><p>Your script is a document that describes your website page by page. You'll give it to Claude, and Claude will build your website from it. Open a new Google Doc and include these three parts. Mine ended up 12 pages long, but yours can be shorter. The more detail you write now, the fewer rounds of fixes you'll need later.</p><h3>Your brand</h3><p>Write down your name, colors, fonts, and logo. Your name is the name of your brand, not your URL (for example VIRI, Photos by Margaret, or VIRI Games). To pick colors and fonts, open a blank Canva page and play around until it feels right. Most brands use 2-4 fonts and 2-4 colors.</p><p>Here is VIRI’s branding, as an example:</p><figure class="how-fig wide"><img src="${A}how-to/brand.png" alt="VIRI’s brand: colors and fonts" loading="lazy"></figure><p>Finally, build your logo. I used Claude to help me brainstorm before deciding on the circular logo below.</p><figure class="how-fig logo"><img src="${A}how-to/logo.png" alt="The VIRI logo" loading="lazy"></figure><p>Branding comes first because it affects everything else. Strict guidelines help every page of your website look like it belongs together.</p><h3>A mock-up of your home page</h3><p>Canva has a website template that makes this easy. <strong>Go back to the websites you listed in your concept document and try to recreate the pieces you liked</strong>. It doesn't need to be polished. Mine was a rough layout of my home page as well as a few simple layouts for the other pages of my website.</p><figure class="how-fig wide"><img src="${A}how-to/canva.png" alt="The original Canva mock-up of VIRI’s home page" loading="lazy"><figcaption>The original vision for VIRI’s home page</figcaption></figure><figure class="how-fig wide"><img src="${A}how-to/home-today.png" alt="VIRI’s home page today" loading="lazy"><figcaption>What VIRI’s home page looks like today</figcaption></figure><p>As you can see, VIRI has changed quite a lot since I originally made my Canva mock-up, but there are elements that have remained the same. When you're done, make a public link to your Canva design and paste it into your script. If Claude can't open it, take screenshots instead. It will tell you if so.</p><h3>A description of your website’s functions</h3><p>Now that you have your visuals, you need to explain the actual functionality of your website. This will be the bulk of your script. Here is an example of one page of my original script. As you can see, I describe every element in detail because Claude can’t read your mind.</p><figure class="how-fig wide"><img src="${A}how-to/script-page.png" alt="One page of the original script" loading="lazy"></figure><p>Pinterest is a great tool for this step as well if you find yourself unsure of your vision. I included multiple Pinterest website inspo photos in my script and described the parts of the photo that I wanted Claude to replicate in my own website.</p><p>By the end of writing, you should have a clear vision of every page, every graphic, and every function on your website. The next step is letting Claude do the magic.</p><p class="phase-label">PHASE 2: BUILD</p><h2>Step 4. Build it with Claude, step by step</h2><h3>Stage 1. Build the perfect site (before going online)</h3><p>Open up a new chat in Claude Code and give it your script (either copy/pasted, with a shareable link, or grant Claude access to your Chrome—the last one is my recommendation, and I explained how in Step 2). Once your script is in Claude, give it the following prompt:</p><blockquote class="prompt"><p>Here is my script. Build a website from it as an HTML file that I can open in my browser, one page at a time. Tell me if you cannot access any of the links or see any of the pictures currently on the script and I will send screenshots.</p></blockquote><p>After Claude has given you your HTML file, this is where you will refine and perfect. As I said earlier, the first version that Claude gives you will have many tweaks to make, and so instead of giving them to Claude one-by-one, write out a new script on a Google Doc that lists every edit you want to be made in the same descriptive format as your first script. <strong>The more thorough you are, the better the results</strong>.</p><p>The process of tweaking and refining will likely take a while because your vision might change, there might be elements that you do not describe precisely enough, etc. Continue to go back and forth with Claude on edits until your HTML is as perfect as can be.</p><h3>Stage 2. Put it online</h3><p>Once you're happy with how your site looks, it's time to make it real. Go back to your Claude Code chat and paste in this prompt, changing the parts in brackets:</p><blockquote class="prompt"><p>My website is finished and works on my computer in the form of the HTML we created. I have no coding experience. Walk me through putting it online, one step at a time, in extreme detail. Give me one step, wait until I tell you it's done, then give me the next. Tell me exactly what to click and what to type. If I get stuck or something looks different from what you described, I'll tell you what I see and you'll help me fix it. Tell me what each service costs before I sign up for it.</p><p>I want:</p><ul><li>My site published on the internet</li><li>My own domain name, like [yourname.com]</li><li>A real email address on that domain, such as through Google Workspace</li><li>[Optional: a way for people to sign up, an email list, or a contact form]</li><li>The basic legal pages I need</li><li>A way to check my site for mistakes before I publish a change</li></ul></blockquote><p>Claude will take you through the following steps, usually in this order. You don't have to memorize it. This is just so you know what's coming.</p><p><strong>Publishing it</strong>. You'll likely put your files on GitHub and turn on GitHub Pages, which publishes your site from them. At first it lives at a yourname.github.io address. Cost: $0.</p><p><strong>Your domain</strong>. Claude will help you buy a domain (I used Spaceship). Domains aren't free, so expect to pay each year. Cost: usually $5-10 a year. Then you'll add a few settings (called DNS records) that point the domain at your site. It can take a little while to start working, so don't panic if it doesn't right away.</p><p><strong>Email</strong>. Google Workspace gave me a real address on my domain, like me@yourdomain, and a shared inbox for messages from my contact form. Cost: $8.40 a month. If your site sends emails, like sign-up confirmations or a newsletter, you'll need a sending service too (I use Resend). Cost: $0.</p><p><strong>Emailing your users</strong>. This is how I send The VIRI Edit, and it’s much easier than it sounds. I tell Claude what the email should say and what I want it to look like, and Claude writes the email as an HTML file, which is just the code version of an email. I open the file in my browser to preview it, and Claude and I go back and forth on changes until I like it. Then I upload that HTML to Resend, send myself a test email, and schedule it to go out to my subscribers at the time I want. If you’ve never done this, ask Claude: “Walk me through creating an email in Resend and scheduling it to send to my subscribers, one step at a time.”</p><p><strong>Sign-ups</strong>. Skip this if you don't need accounts. If you do, I used Supabase so I didn't have to build my own server. It remembers who signed up and keeps their information safe. Cost: $0. Ask Claude to explain the security rules and to help you test them, because they're what keeps people's information private.</p><p><strong>Legal basics</strong>. If you collect anyone's information, you'll need a privacy policy and terms of use, linked from your sign-up page. Claude can draft them. I'm not a lawyer, so if your site does more than the basics, get one to look at it or publish at your own risk.</p><p><strong>A safety check</strong>. I added a small script that checks my site before I publish. It catches things like broken buttons or a deleted file. Ask Claude to build one for you.</p><p><strong>Use your own logins</strong>. Make every account under your own login and save the passwords somewhere safe. They're your accounts, and you can't recover them if you forget.</p><p>There are many of these steps that Claude can do completely for you, but understanding the mechanics of your website and doing some of them through a step-by-step Claude walkthrough can help you in the long run if you ever need to make big changes to your website.</p><p class="phase-label">PHASE 3: LAUNCH</p><h2>Step 5. Test it everywhere</h2><p>Your website works on your computer, but that doesn't mean it works for everyone. Before you tell anyone about it, spend 20 minutes checking it a few ways:</p><ol><li><strong>On your phone.</strong> Most people will find your website on their phone, not a computer. Click through every page and every button.</li><li><strong>In a private window.</strong> This shows you what a brand new visitor sees, without any of your saved logins. (In Chrome: File &gt; New Incognito Window.)</li><li><strong>In a different browser.</strong> If you built in Chrome, open it in Safari or Firefox.</li><li><strong>As a new user.</strong> If your site has sign-ups, sign up with a fresh email address and make sure the confirmation email arrives (check spam too) or that everything works as intended.</li></ol><p>When something is broken, tell Claude what you see, ideally with a screenshot. After every fix, hard-refresh the page (Cmd + Shift + R on a Mac, Ctrl + Shift + R on Windows) because your browser holds on to old versions.</p><p><strong>If you get stuck</strong>. At some point, something won’t work, and that’s normal. It happened to me constantly. When it does, tell Claude exactly what you see: copy any error message word for word or share a screenshot, and say what you expected to happen instead. Ask it to explain the next step as if you’ve never done this before, and try one fix at a time so you know which one worked. If you’ve been going back and forth for a while with no luck, open a fresh Claude Code chat, give it your script and a short summary of where you are, and explain the problem. A fresh start can clear things up faster than a long, tangled conversation.</p><h2>Step 6. Make it findable</h2><p>If you want people to find your website through Google, there are three things to do:</p><ol><li><strong>Make sure Google can read your pages.</strong> The text of every page has to be in the page itself. I learned this the hard way: for months, Google couldn't read my articles, and I only found out and fixed it in December. Ask Claude: “Can Google read the text on every page of my website? How can I check?”</li><li><strong>Add a sitemap.</strong> It's a list of all your pages that you hand to Google. Ask Claude to create one for you.</li><li><strong>Set up Google Search Console.</strong> It's free, and it shows you how Google sees your site. Claude will walk you through verifying that you own your domain and submitting your sitemap.</li></ol><p>If you're not trying to get found, like a personal site or a private tool, you can skip all of this.</p><p>Telling people about your website is up to you. A link in your bio, a message to people who'd use it, or a post wherever your audience spends time all work, and none of it is required.</p><h2>Step 7. Maintain it and keep building</h2><p>Your website isn't finished when it goes live, because you'll keep wanting to change things. Every change I make follows the same loop:</p><ol><li>Tell Claude what you want to change, in the same detailed way you wrote your script.</li><li>Have Claude check it with your safety script before anything goes live.</li><li>Publish it.</li><li>Hard-refresh and look. Check it on your phone too.</li></ol><p>That loop is how every article, tool and fix on VIRI has been built, and it's how I'm still building it today.</p><figure class="how-fig wide"><img src="${A}how-to/week.png" alt="What a week could look like" loading="lazy"></figure><p>That’s it. Seven steps, one very patient AI assistant, and a website that is completely yours, with your own domain, your own email address and a way to reach your readers.</p><p>When I started, I thought building a website was something only “real” web developers could do. What I learned is that the hard part was never the code. It was knowing what I wanted and describing it in enough detail, and you already know how to do that. Claude does the rest.</p><p>And when you hit a wall, which you will, go back to the one rule that got me through: tell Claude exactly what you see, ask it to explain the next step like you’ve never done this before, and take it one step at a time. Every problem I ran into had an answer that was one message away.</p><p>If you build something using this guide, I would love to see it. Leave a comment and share your link.</p>`},
  {id:'money-habits-2027',pull:'It’s impossible to save and invest if your fixed expenses are too high.',category:'Money',title:'6 Small Money Habits I’m Starting in 2027',titleLines:['6 Small Money Habits','I’m Starting','in 2027'],img:'money-habits-cover.jpg',author:'Margaret Cole',date:'2026-12-15',desc:'The small changes I’m making before the new year.',body:`<p>Of all the topics I write about, money is the one where I frankly need the most work. I do my best to minimize expenses when possible, but there is still a lot more I can do to save in the new year.</p><p>Invest is my word for 2027. This applies to all areas of my life, but especially to money. So before 2027, I wanted to map out all of the different ways I plan to invest and save in the new year.</p><h2>Money in my brokerage account every month</h2><p>Up until now, I have been going about this the wrong way. Previously, I had only been investing when I felt like I had enough money to do so, so there were many months where I would dip into my savings after a trip or overspending the previous month, and then there would be “no money left” to invest.</p><p>After your basic living expenses are paid, investing should be the next priority. So, going into the new year, I plan to change my paycheck distribution so that a set amount goes into my investments, regardless of how much I spent over the previous month. This will also help me build the discipline I need to lower my monthly expenses overall if I begin to see the effects in my savings and checking accounts.</p><h2>Actually tracking how much I spend each month</h2><p>I’m embarrassed to admit that I currently do not track how much I spend each month. Perhaps it’s out of fear of knowing what the real number is. This is one of the most important money habits one can have, because it allows you to reflect on what expenses are necessary and which are not. Without awareness of what your spending habits are, it’s very difficult to change them. I have not decided yet which method I’m going to use for tracking my spending, but if you have one that you love, please send it my way.</p><h2>Treating coffee as a treat, NOT a normal occurrence</h2><p>This is a big one. A few months into working, I got into the habit of getting coffee with my coworker almost every day. If I buy coffee four times a week, that’s roughly $30 a week, which adds up to over $1,000 per year on coffee alone. I have been in the process of lowering my coffee spending over the last month or so, but I still have room to improve. The way I plan to get this habit in check is by treating coffee as a treat rather than a mindless expense I swipe my card for whenever I feel like it. One way I have begun to lower my coffee spending is by making good quality coffee at home. It might not taste exactly like the coffee from my favorite shop, but it’s close enough that the expense is no longer worth it.</p><h2>When my lease ends, moving to a cheaper apartment</h2><p>This may go against what most people do, but I must admit that when I graduated from college and looked for my first apartment, I valued comfort over living within my means. I am currently spending over 40% of my take-home income on rent alone. That excludes my other fixed expenses. This is simply not okay for someone fresh out of college trying to set themselves up for financial success in the future. Thus, when my lease ends in April, I am committed to finding somewhere cheaper to live, because it’s impossible to save and invest if your fixed expenses are too high. I know that there are going to be comforts I give up in this decision, but they will be worth it a few years down the line when I can actually afford the lifestyle I want.</p><h2>Removing my cards from Apple Pay (again)</h2><p>This is something I did for about a year, and, surprise, surprise, I saved a ton of money. For the sake of convenience, I eventually added my cards back, but right before I wrote this sentence, I went back into my Wallet app and removed them again. This simple habit makes me much more aware when I make purchases, even seemingly small ones. The act of having to bring your physical card with you and consciously tap it allows you to reconsider in the moment if the purchase is really necessary.</p><h2>Actively pursuing a second source of income</h2><p>If I want to continue living the lifestyle I currently have, the only way I’ll be able to save and invest is by creating another source of income. So, in 2027 I am committed to spending real time exploring what a second source of income could look like. For starters, I set up my own Etsy shop yesterday. I have also played around with the idea of becoming a cycling instructor and teaching classes a few times a week. By May, my goal is to be making at least something on top of my 9-to-5 pay.</p><p>Each of these habits is relatively small, but combined, they could allow me to save tens of thousands of dollars in the next year. Saving is one of the best things you can do for future you and I am committed to leading by example.</p>`},
  {id:'podcasts-for-runs',pull:'When you’re running outside, that becomes a lot harder.',category:'Lifestyle',title:'4 Podcasts to Listen to on Your Next Run or Commute',titleLines:['4 Podcasts to Listen to','on Your Next Run','or Commute'],img:'podcasts-cover.jpg',author:'Margaret Cole',date:'2026-12-12',desc:'What I press play on when the miles get long.',body:`<p>One of the harsh realities of marathon training is that eventually your weekend long run is going to take multiple hours. Beyond the physical demand of being on your feet that long, there’s also a large mental demand: <em>how am I going to occupy my mind for this long?</em> On a treadmill, it’s easy enough to put on your favorite TV show, movie or YouTube video to pass the time, but when you’re running outside, that becomes a lot harder. So whether it’s your next long run or a commute with nothing to do, here are my current favorite podcasts to make the time go by quicker.</p><h2>1. Aspire with Emma Grede</h2><p>Emma Grede is a British businesswoman, entrepreneur and author best known as the co-founder and CEO of Good American and a founding partner of SKIMS. She started Aspire last year, and on it she interviews founders and cultural figures about their journeys to success. Her podcast is relevant and timely, and when I am really in the trenches on a long run, I’ll put on an episode to escape and shift my mind away from running.</p><p>Fun fact: I listened to music for the first 20 miles of my marathon, but when I began to struggle in the final 6, I switched to an episode of Aspire, which got me all the way to the finish.</p><p><strong>Favorite episodes:</strong> <em>Emma Chamberlain On Building Chamberlain Coffee, Burnout &amp; Walking Away From YouTube</em>; <em>Nara Smith’s Secret Ingredient For Building a Multimillion-Dollar Business</em></p><h2>2. Ali on the Run Show</h2><p>Ali Feller is a runner turned sports announcer and podcast host who started Ali on the Run in 2017, where she interviews the biggest names in running today. If I’m looking for a little extra motivation to get through a tough workout, I’ll often listen to this podcast. Her interviews are real and down-to-earth, and they turn the world’s best runners into everyday people.</p><p><strong>Favorite episodes:</strong> <em>Rachel Entrekin, 2026 Cocodona 250 Champion</em>; <em>Jess McClain’s 2026 TCS New York City Marathon Recap</em></p><h2>3. anything goes with emma chamberlain</h2><p>As you can probably tell, I am a big Emma Chamberlain fan, so this podcast is fitting for my list. Unfortunately, she’s been on a break from podcasting since April 23, but I still love to go back to her episodes because they’re always so relatable, raw and funny, with a fresh perspective.</p><p><strong>Favorite episodes:</strong> any of her Q&amp;As</p><h2>4. The Runna Podcast</h2><p>As you may or may not know, I use Runna for all of my marathon training. One of the great things Runna offers is its podcast, which features interviews with runners of all backgrounds and paces. The hosts, Anya Culling and Ben Parker (who recently stepped down), also occasionally do episodes where they share running tips and tricks. This is a great podcast if you need a little motivational boost in the middle of a tough long run.</p><p><strong>Favorite episodes:</strong> <em>I Consistently Showed Up for Myself and It Changed Everything: Randi Zuckerberg, CEO, Mum, and Ultrarunner</em>; <em>Reggie Yates, BBC Filmmaker | “If You Can Lace Up Your Trainers, You’re a Runner”</em></p><p>I hope one of these gets you through your next long run or commute. If you have a favorite I missed, send it my way.</p>`},
  {id:'loving-december',category:'Lifestyle',title:'The Things I’m Loving This December',titleLines:['The Things I’m Loving','This December'],img:'loving-december-cover.jpg',author:'Margaret Cole',date:'2026-12-08',desc:'Six things making my December.',body:`<p>The string lights are up and the holidays are officially close. Here are the things I’ve been loving so far this December:</p><div class="faves"><section class="fave"><p class="fave-kicker"><span class="fave-num">01</span>A Workout</p><h2>Actually completing my weekly tempo run</h2><p>During the last three months of training for my first marathon, I skipped practically every tempo run on my training plan. And that’s not an exaggeration. This time around, I’m committed to at least attempting every tempo run and giving it my best. The feeling of completing a hard run that I was doubtful I had the strength to do is so underrated.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">02</span>A Product</p><h2>String lights</h2><p>I hung a strand of these above my bed as a small festive decoration for the holiday season, but they have become multi-purpose. When I want to get into the cozy reading mood before bed, I’ll turn off all the other lights in my house but keep the string lights on, and it’s the perfect ambiance.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">03</span>Something I’m Reading</p><h2>Nine Perfect Strangers <em>by Liane Moriarty</em></h2><p>I’ve been hopping around between a few books recently but haven’t been able to commit to any of them. This month, though, I’m officially committing to reading <em>Nine Perfect Strangers</em> while I’m at home for the holidays. It’ll be a nice treat to be able to watch the TV show afterwards!</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">04</span>A Food/Drink</p><h2>La Betty’s Iced Salted Caramel Latte</h2><p>This latte is literally heaven in a cup. My amazing boyfriend ordered it for me and I am absolutely obsessed.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">05</span>A DC Spot</p><h2>The National Mall</h2><p>I’m well aware that this is quite literally the most generic answer I could’ve given to this question, but I do have a rationale. I thought long and hard about this and asked myself, “Where do I actually spend my free time in DC?” And what I realized was that my happiest moments so far this December have been while running on the National Mall. Since moving to DC, I have run on the Mall countless times, but after completing my first marathon, which had an unforgettable segment there, and subsequently beginning training for my second, I’ve gained a much greater appreciation for this stunning running route that I am so lucky to have access to.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">06</span>One Small Habit</p><h2>Writing my workouts in my Reminders app every Sunday</h2><p>This has helped me tremendously with staying consistent and not falling short on my runs during my new marathon training block. Writing each workout in my Reminders app is almost like a written commitment that I don’t want to break.</p></section></div><p class="prose-break">I’d love to hear what some of your favorites have been so far this month and who knows, maybe they’ll show up in January’s edition.</p><div class="fave-reply" id="fave-reply" data-month="December"><p class="fave-kicker">Your turn</p><h2>What are you loving this month?</h2><form id="fave-form" novalidate><p class="fave-hint">Fill in as many or as few as you like.</p><div class="fave-fields"><div class="field"><label for="fv-workout">A Workout/Class</label><input id="fv-workout" name="workout" data-label="A Workout/Class" placeholder="A class, a routine, a run" maxlength="300"></div><div class="field"><label for="fv-product">A Product</label><input id="fv-product" name="product" data-label="A Product" placeholder="Something you use every day" maxlength="300"></div><div class="field"><label for="fv-read">Something You Read</label><input id="fv-read" name="read" data-label="Something You Read" placeholder="A book, an article, a newsletter" maxlength="300"></div><div class="field"><label for="fv-food">A Food/Drink</label><input id="fv-food" name="food" data-label="A Food/Drink" placeholder="Your go-to order or recipe" maxlength="300"></div><div class="field"><label for="fv-spot">A Local Spot</label><input id="fv-spot" name="spot" data-label="A Local Spot" placeholder="A restaurant, café or shop near you" maxlength="300"></div><div class="field"><label for="fv-habit">One Small Habit</label><input id="fv-habit" name="habit" data-label="One Small Habit" placeholder="Something that’s working for you" maxlength="300"></div></div><div class="field-pair"><div class="field"><label class="visually-hidden" for="fv-first">First name (optional)</label><input id="fv-first" name="first" placeholder="First name (optional)" autocomplete="given-name" maxlength="40"></div><div class="field"><label class="visually-hidden" for="fv-email">Email (optional)</label><input id="fv-email" name="email" type="email" placeholder="Email (optional)" autocomplete="email" maxlength="120"></div></div><label class="reply-quote"><input type="checkbox" name="quote" value="yes"> It’s okay to feature my pick (first name only) in a future edition</label><p id="fv-error" class="field-error" role="alert"></p><button class="button contact-send" type="submit">Send my favorites</button></form></div>`},
  {id:'boring-saturday',pull:'The only way out was through.',category:'Lifestyle',title:'The Boring Saturday I Unexpectedly Needed',titleLines:['The Boring Saturday','I Unexpectedly Needed'],img:'boring-saturday-cover.jpg',author:'Margaret Cole',date:'2026-12-06',desc:'I spent a whole month avoiding this day.',body:`<p>I had spent several days mentally preparing for what was to be a long, boring Saturday.</p><p>Back in October, when I was ambitiously hashing out my plans for my first official Winter Arc, I wrote down, for all of my roughly 0 readers, that I was going to hold myself accountable to reading consistently by starting a book club. This was something that frankly I had no desire to do, but I knew that writing it down and subsequently hitting “post” would be enough to actually convince me to follow through with it. And so sure enough, I posted the article “How I’m Starting My Winter Arc,” and a few minutes later, I texted my group chat asking if anyone wanted to read the book Yesteryear together over the next month.</p><p>For context, I had bought the book back in the beginning of October, took it on vacation with me where I read about 100 pages, and then I went back to work and never picked it up again. The funny thing is, I was completely sucked in when I began reading it, but once I had gone back to work, the last thing I wanted to do after a long day when the sun had already set well before I had left the office was read.</p><p>So what I really needed was an external motivator to hold me accountable. There just so happened to be one girl in the group chat who, coincidentally, had also just started Yesteryear and was happy to read it with me. Everyone else was too busy, traveling, etc. And so I got exactly what I had asked for. We texted back and forth and ultimately agreed to meet up over coffee roughly one month later to discuss the book. I put it in my calendar—Sunday, December 6th: Yesteryear &amp; Coffee with Emily. And then I looked at the words every day for the next month, telling myself that “today is the day I’ll actually pick it back up and start reading again.”</p><p>Surprise surprise, “today” never came. Even during the Thanksgiving holiday when I had all the time in the world to read, I still couldn’t bring myself to do it. I resented ambitious Margaret for what she had signed lazy Margaret up for.</p><p>My procrastination had reached a level I hadn’t experienced since college. It was now the week of December 6th and I still had not opened Yesteryear since mid-October. I mentally accepted defeat. Somehow, I convinced myself that it would be worse to spread my reading out across the course of five days than it would be to just read the entire rest of the book in one day. I was delusional, but I knew that technically, if I just spent my entire Saturday dedicated to finishing this book, I could get it all done in one day.</p><p>It was going to be one very long, boring Saturday.</p><p>300 pages stood between me and an iced vanilla latte. The thought crossed my mind, “Margaret, why don’t you just say you’re sick in order to buy yourself a few more days?” But I knew deep down that even if I did that, I would still wait until the last possible day to read the book, and so the only way out was through.</p><p class="prose-break">My Hatch went off at 5:30am and I reluctantly got out of bed to go on my long run. Today I had 12 miles to complete before anything else could get done. So, I spent roughly two hours running around Washington D.C. before the rest of the city had woken up. To a non-runner, this probably sounds psychotic, but to me, it was incredibly therapeutic.</p><p>It was roughly 9am by the time I had showered, eaten breakfast and gotten ready for the day. And so I finally wrapped myself in a blanket on my couch and cracked open my very heavy, very unread book. I told myself that if I read until 9:45, I could take a little break—not too bad, right?</p><p>As I began reading, I immediately remembered why I had signed myself up for this “book club” in the first place—because this was a book that was actually worth reading. I was sucked right back into the protagonist’s universe and every chapter I was on the edge of my seat and had to keep reading. It felt like I had only been reading for 10 minutes when I glanced at the clock and it was already 9:45.</p><p>Maybe today wasn’t going to be so bad after all.</p><p>I could have tried to keep reading for a few extended periods, but knowing myself, I sensed this would be unsustainable, and when I inevitably got antsy, I would likely give up and put the book away for good. So I scrolled through Instagram and Substack for a little while and then picked right back up.</p><p>10-10:30am: another quicker-than-expected reading block.</p><p>10:30-11am: play with my cat and make myself what turned out to be the perfect iced latte.</p><p>11-11:30am: sucked back into the Yesteryear universe.</p><p>11:30-12pm: meal prep a pasta lunch.</p><p>12-12:30pm: you guessed it—read. And wait, I’ve actually made good progress. I only have 150 pages left!</p><p>12:30-1pm: build the weekly VIRI Edit email newsletter that you should have received in your inbox a few days ago.</p><p>1-1:45pm: 30 minutes wasn’t enough time. I just had to finish the chapter I was on before I put down the book.</p><p>1:45-2:15pm: you know what, while I’m in this productive mood, I might as well try my hand at something else I’ve been procrastinating for a few weeks now—crocheting. I had decided that I wanted to teach myself how to crochet an accessory for my cat and, just like my book a few hours prior, the yarn I had bought was beginning to collect dust from being neglected for so long. I pulled out my phone and searched YouTube for “crochet cat accessory.” Unamused by the first few results, I scrolled until I came across an 18-minute tutorial for a cat sweater—perfect! I had no idea what I was doing, but decided to just go along with it anyway. And sure enough, 30 minutes later, I had started to make the base of what loosely resembled a sweater!</p><p>2:15-3pm: I didn’t think this book could get any better, but somehow it did. All the dots are connecting and I am slowly being mind-blown.</p><p>3-3:30pm: continue crocheting my little cat sweater. This was almost as addictive as reading the book!</p><p>3:30-4pm: somehow, against all odds, I finished the book. And so much earlier than I had anticipated! As I closed the book, I couldn’t believe I had procrastinated a story this captivating. I was so shocked by the ending that I almost wanted to re-read the whole book again. I genuinely could not believe that this was Caro Claire Burke’s first novel. It was so well done.</p><p>After that, I went back to crocheting the sweater. I put Home Alone 2 on in the background, and as I saw my project come to life while tuning into one of the most nostalgic holiday movies, I realized that the boring, grandma-like Saturday I had been avoiding for so long was exactly what I needed.</p><p class="prose-break">I think I dreaded this Saturday because I assumed boring meant wasted. But with nowhere to rush off to, I just did the thing in front of me for half an hour, and then I did the next one. Somewhere between the last chapter and the first rows of a questionable cat sweater, I stopped checking how much of the day I had left to get through.</p><p>So I have to hand it to ambitious Margaret on this one. She knew what she was doing. And if there’s something you’ve been putting off for weeks, consider this your sign to give it one long, boring Saturday. You might not want it to end.</p><p>P.S. You’ll never believe it: the Sunday coffee didn’t even happen, because Emily ended up being sick.</p>`},
  {id:'vision-board',tool:'vb-tool',category:'Lifestyle',title:'The 2027 Vision Board Maker',titleLines:['The 2027','Vision Board','Maker'],img:'tool-vision-cover.jpg',leadImg:'tool-vision-lead.jpg',author:'Margaret Cole',date:'2026-12-04',desc:'Your photos and your words, made into a phone wallpaper, a laptop wallpaper or a board to print.',body:`<p>It’s officially vision board season, so I made you a tool to aid in your manifestations.</p><p><strong>How it works:</strong> pick a look, add your photos, write your words and style your cards. Then save it as a phone wallpaper, a laptop wallpaper or a board to print. Your photos stay on your device.</p><div class="vb-tool" id="vb-tool"><p><strong><a href="https://vitalityritual.org/?from=substack#/read/vision-board">Make your 2027 vision board free on vitalityritual.org.</a></strong></p></div><p>When you’re done, put it somewhere you’ll see it every day.</p>`},
  {id:'job-application-advice',pull:'Your interview is everything.',category:'Career',title:'Applying for Jobs? Here’s the Advice I Would Give You as a Recruiter',titleLines:['Applying for Jobs?','Here’s the Advice I Would','Give You as a Recruiter'],img:'job-application-advice-cover.jpg',author:'Margaret Cole',date:'2026-12-04',desc:'What I look for now that I’m on the other side of the hiring process.',body:`<p>Shifting gears from my traditional lifestyle content, I thought I’d spend some time today giving you practical advice as someone who now does corporate recruiting in consulting.</p><p>A little bit of background: One year ago today, I was a senior in college with no job and no idea what I was going to be doing after I graduated. Less than six months later, though, I moved to the city of my dreams, signed a lease on my first apartment, and started a job I love in political consulting. I have now been at my firm for over six months and have already started gaining additional responsibility, including taking over my company’s recruiting process.</p><p>While every firm is different, I’ve now gotten a fair grasp on what makes an outstanding applicant. Back when I was imagining the possibility of being a college graduate who had to move back home with their parents because they were unemployed, I really could have used some advice from someone on the other side. So, if you are a college senior currently in the application process or you are a young professional trying to pivot careers, this is the perfect article for you.</p><h2>1. The Resume</h2><p>In this job market, having a strong resume is, unfortunately, the bare minimum. Think about it like this: you have roughly 30 seconds to wow whoever is reviewing your application. This person has likely reviewed dozens, if not hundreds, of applications. Here are a few things I would keep in mind as someone who is now on the other side of the process:</p><ul><li>Your recruiter can tell when you are using fancy terminology to pad your achievements.</li><li>Any typos or formatting errors will likely disqualify you immediately. We all assume there are no errors in our resumes, but seriously, double-check, because you might surprise yourself.</li><li>Use a serif font, please.</li><li>Be consistent—if you end a bullet point with a period, end all your bullet points with periods.</li><li>Everybody is proficient in Microsoft Office, so leave it off the resume.</li><li>To that end, only put a skill on your resume if it is genuinely uncommon and could add to the workplace.</li><li>Keep it to one page. I used to think this was impossible, but I promise you, it’s far from it.</li><li>Delete anything from before college unless it is absolutely essential to the job you are applying for.</li><li>Eliminate gaps in employment, if possible (e.g., having an internship one summer but no indication of professional development another summer).</li><li>This one may be firm-dependent, but convert your resume to a PDF, not a Word doc.</li><li>When you download your resume, the file name should include your name and be professional (e.g., Margaret Cole Resume).</li><li>If you have to go smaller than size 10 font, you have too much on your resume.</li><li>Greek life is a touchy subject to put on a resume—sometimes it can help you if your interviewer was also affiliated (though there is often no way of knowing beforehand), but other times it will hurt you if your interviewer has strong opinions on Greek life (which, in some workplaces, they do). Think about the industry you’re applying to before you choose to put it on your resume (and obviously only put it on if you had an impressive executive position), but even then, it’s often a gamble. Be careful with this one.</li></ul><p>And the last thing to keep in mind when building your resume is that it should be tailored to whatever job you are applying for. If you downloaded your resume a month ago and didn’t alter it at all for the application you’re about to submit, you’re doing it wrong.</p><p>Similar to the college admissions process, you need to find a way to make your resume stand out against every other qualified person who is also applying for the same job. Your resume needs to be objectively excellent. That way, even if the person reviewing your application is in a bad mood, they can still glance at it and say, “yes, this is a qualified person.”</p><h2>2. The Interview</h2><p>This is arguably the most important piece. Once you’ve landed your interview, your resume will pretty much stop mattering. I used to think that even if my interview went just okay, my resume would always be strong enough to carry me to the next round. This is simply untrue. They wouldn’t have an interview in the application process if the results of it weren’t important. Your interview is everything. This is where the recruiter is gauging if they could actually see themselves working with you. Here are a few things I look for when interviewing someone:</p><ul><li>How well do they understand the company? Did they actually do their research? Are they referencing specific wording from our website or materials we’ve published?<ul><li>Negative points if I can tell they are reading from a script. Put your notes away and show me you know your material.</li></ul></li><li>Are they personable? Show me your personality (professionally, of course). Give me a glimpse of who you are outside the workplace, if the right time arises. I am asking myself, “Do I want to be working with you on a project in six months?” Show me that I do.</li><li>Are they passionate? Just like with college applications, your resume and your interview need to tell a story. In plain terms, I should be able to convey who you are in one sentence. Let me elaborate. As an example, “Emily is a policy researcher passionate about the intersection between AI and renewable energy solutions.” Now, Emily didn’t just tell me this; I concluded it from a combination of the experiences on her resume and her answers to my interview questions, which mostly led back to the convergence of these two policy topics. She was also able to explain this intersection in a way that anybody could understand, which demonstrates a level of expertise.</li><li><strong>No matter how complicated your passion is, you should be able to explain it to an 8th grader.</strong> If you cannot, are you really that well versed in it?</li><li>Know your resume like the back of your hand. Every single element. If you struggle to articulate anything from your resume, I will assume it was an exaggeration.</li><li>Try to find common ground with your recruiter. The more positively memorable you can make yourself, the better. They will remember you if you had a rich conversation. Going off this, research your interviewer beforehand. And if you can find a similarity in experience before the interview, this is your golden ticket.</li><li>And obviously, have a strong understanding of the industry you’re applying to. For instance, if you’re applying for a position in politics, you need to understand the political landscape. At least at a basic level. What are the biggest headlines in that industry from the past week, month, or year? I often want my interviews to be a conversation rather than me asking traditional questions, but we can’t have a conversation if you don’t have enough basic knowledge to contribute to the discussion.</li><li>And finally, send a thank-you email afterward. It will make you more memorable. I might forget you in a week if I don’t have some kind of reminder of who you are in my email inbox.</li></ul><h2>Other Honorable Mentions</h2><ul><li>Dress appropriately—most often, for a first round, think business casual.</li><li>Ensure your background is professional and you are in a quiet location with a good internet connection.</li><li>Avoid using “um” or “like” as much as possible. If you need to, practice saying your standard answers out loud a few times beforehand.</li><li>If you cannot make a logical case for why you are highly qualified for this position, consider getting some more professional experience first, whether that be earning an online certificate, joining a new club, writing a research paper, etc. Again, the process starts with a strong resume, and so if you are struggling to meet that minimum, it might not be time to apply yet.</li><li>If you don’t know the answer to a question in your interview, BSing your way through it can sometimes shoot you in the foot more than simply saying, “I’m actually unsure, but would love to research this more after our interview.”</li></ul><h2>Final Thoughts</h2><p>If all of this feels like a lot, remember that I was in your shoes only a year ago. I had no job and no plan, and things changed much faster than I ever expected. So tailor the resume, do your research, and walk into that interview ready to have a real conversation. You can’t control how many other people are applying, but you can control how prepared you are when your application lands in front of someone like me. And if the rejections start to pile up, please don’t let them convince you that you won’t end up somewhere great. Good luck.</p>`},
  {id:'marathon-2-training',pull:'The workout you don’t want to do is the one you likely need to do the most.',category:'Fitness',title:'What I’m Doing Differently Training for Marathon #2',titleLines:['What I’m Doing Differently','Training for','Marathon #2'],img:'marathon-2-training-cover.jpg?v=2',author:'Margaret Cole',date:'2026-12-02',desc:'Four things I’m changing for marathon #2, after what my first one taught me.',body:`<p>It feels like I crossed the finish line of my first marathon just a few days ago, but somehow it’s already been five weeks and I’ve officially started training for marathon #2. Why this early you may ask? Hear me out. My first marathon was on October 25th and I trained for six months leading up to it (26 weeks). My second marathon, the London Marathon, is on April 24th, 2027. A standard post-race recovery plan is five weeks, meaning that by the time I finished mine, it would already be 21 weeks until my marathon—five less weeks to train than my first marathon build. And with the ambitious goal of cutting 13 minutes off my marathon time by April, it was obvious to me that I had to get right back to training, as soon as my body was in good enough shape. Hence, it is time to let you in on everything I’m doing differently this time around. If you just signed up for your first race, give this article a glance so you can avoid making the same mistakes I did.</p><h2>1. Better mid-run fueling</h2><p>On race day, I brought 5 gels with me, the same number I had used on my longest run (20 miles). Somehow it didn’t cross my mind beforehand that my longest run was still 6 miles short of a marathon and that I would probably need at least one more gel to make it through. It wasn’t until I hit roughly mile 14 that I realized I only had one more gel left and 12 miles to go. Big problem. I decided to wait as long as possible before taking my last gel—I took it around mile 19 and then hunkered down for what was to be the hardest 7 miles of my life. The whole time I was running completely on empty, I could literally feel myself going in and out of consciousness, and by some miracle I crossed the finish line in 3:33:15.</p><p>The first problem here was that I did not properly account for how much fuel I would need beforehand.</p><p>The second problem was that I didn’t have a proper plan for how I was going to consume my gels on race day. In my training, there were some long runs where I took a gel every 30-minutes but then other runs where I took a gel every 3 miles. I packed my five gels for race day but somehow neglected to build a structure for when I would take them. And so after I began my race, I took my first gel at 3 miles but then my second 30 minutes later, my third 3 miles later, and so on.</p><p>Thus, this time around, I am going to build an actual structure for how I consume gels during my long runs. Every 3 miles, I will take a gel. That way, come race day in April, I will just follow the same structure I did throughout my training and take a gel every 3 miles until I cross the finish line.</p><h2>2. Trusting my training plan</h2><p>The majority of my training for my first marathon was completed during a brutal summer in Washington D.C. For months, despite waking up before the sun rose, I was hit by unbearable weather, which I let control my training. After my “easy runs,” I would come back dripping sweat, and so the thought of completing a 6 mile speed session felt near impossible most weeks. And so I skipped them entirely or I replaced them with more “easy runs.” What I didn’t internalize back then was that completing these speed sessions was only going to make me a stronger runner. Because I skipped the workouts that intimidated me, every other workout became harder as a result.</p><p>Since then, I have embraced the principle that the workout you don’t want to do is the one you likely need to do the most. While speed sessions and long runs are absolutely grueling in the moment, they are the only way I will get faster and stand at the start line in April actually prepared to take 13 minutes off my previous time.</p><p>Even this morning, I woke up dreading my very first speed session of my London Marathon training block, but I got up and did it anyway. The feeling of finishing this workout, despite thinking it was impossible beforehand, was exactly the confidence boost I needed to write this article today.</p><h2>3. Strength training and cross training</h2><p>During my first marathon build I did not strength train in the gym a single time. 100% of my training was running—there was no diversity whatsoever. In hindsight, it is astonishing that I did not get injured. This go around, I’m not taking that chance. During my post-race recovery, I began strength training once a week and going to indoor cycling classes 1-2 times a week. Diversifying your training allows you to build strength in the areas that running doesn’t target, which ultimately makes you a fitter, more prepared athlete. In the five weeks since I began this regimen, I have already seen my physique change.</p><h2>4. Pacing despite the adrenaline</h2><p>One of the greatest mistakes I made during my marathon was allowing the adrenaline I felt cloud my judgment. Whatever excitement you expect to feel on race day, multiply it by 50. That’s how you are actually going to feel during your race. It is so motivating, but it is also so dangerous. I went into marathon day hoping that on my very best day, I would have an overall pace of 8:10—keep in mind, this is a pace I never attained during any of my long runs.</p><p>During the race, I glanced at my watch every time it notified me I had completed another mile and my pace was always significantly faster than 8:10—for the first 16 or so miles, I was instead running between a 7:40 and 7:50 pace. I knew logically that this was a pace I was not going to be able to maintain, but I let the adrenaline control me anyway. Sure enough, the last six miles, I crashed. I did ultimately run an average pace of 8:08, but my “strategy” was completely irresponsible.</p><p>During my next marathon, I am actually going to run a pace I know I can maintain. And even though it will feel near impossible, I must ignore the tiny voice in my head telling me “it’s fine, you can go faster.”</p><p>The plan I intended to execute during my first marathon was to run the first half relaxed and controlled and if I felt good by 13.1 miles, I would speed up in the second half (also known as negative-splitting). This is the strategy I must actually implement in April. And the best way to ensure this is a reality is to practice it in training.</p><h2>Final thoughts</h2><p>None of these changes are complicated. A plan for my gels, a commitment to the workouts that scare me, a little strength work each week, and pacing myself are all things I could have done the first time around. I just didn’t know I needed them until I was at mile 19 running on empty. I finished my first marathon in 3:33:15, and I’m proud of that, but I also know there is room to be better prepared this time.</p><p>There are 21 weeks until London, and I’m sure I’ll make new mistakes along the way. But I’d rather be learning from them in training than on race day. If you’re building toward your first race, I hope this saves you a few of the lessons I learned the hard way. And if you’re training for a second one like me, I’d love to hear what you’re doing differently.</p>`},
  {id:'corporate-job-january',pull:'Have fun and enjoy your life, but also think about how future you can enjoy their life as well.',category:'Career',title:'What I’d Tell Someone Starting a Corporate Job in January',titleLines:['What I’d Tell Someone','Starting a Corporate Job','in January'],img:'corporate-job-january-cover.jpg',author:'Margaret Cole',date:'2026-12-01',desc:'Six things I’d want a new grad to know before their first corporate job starts.',body:`<p>If you came upon this article, congrats on the new job! Working in corporate can be exciting, but it’s also not for the weak. With that in mind, here is what I would tell someone starting their first corporate job in January:</p><h2>1. Your free time will change dramatically</h2><p>Working a 9-5 (or longer, as many people in corporate experience) seemingly sucks away almost every hour in your day.</p><p>Let’s take a minute to walk through the bare minimum hours someone in corporate (with an in-person job) likely spends just dedicated to work in an average day. Say it takes you 30 minutes to get ready and 30 minutes to commute to work. If you have to be in the office by 9, that means, at a very bare minimum, you are waking up at 8. And if you are lucky to leave at 5, you’ll be home by 5:30. That’s 9.5 hours. And say you sleep 8 hours a night. That means you have 6.5 hours left in your day. 6.5 hours is actually quite a lot of time when you think about it, but without structure and intention, that time very quickly slips away.</p><p>It took me a solid 3-4 months on the job to finally establish a routine where I was happily and productively using the hours I had outside of work. In the present day, this is what that looks like:</p><ul><li>Before work: workout, write or work on VIRI, breakfast and get ready, commute to work</li><li>After work: make and eat dinner, then a combination of unwinding, reading, VIRI work, online course work, or calling family and friends</li></ul><p>It is really challenging to hold yourself to spending your time productively outside of work. A corporate job can be exhausting at times and often the easiest thing to do at the end of a long day is to order takeout and lay on the couch watching TV. While a good binge watch is totally warranted at times, you will thank yourself for setting intentions and accomplishing them despite your work schedule.</p><p>So, the key point here is when you start working, don’t let your hobbies slip away because of the seeming lack of time. They will keep you going, and with proper time management and discipline, you can sustain them.</p><h2>2. You likely do not need to revamp your wardrobe</h2><p>When I got my job offer, one of the first places my mind went to was “I have to get a new wardrobe, my current clothes aren’t good enough.” I decided it would be smart to at least wait a few days until I had seen what the dress code was like at my office, and thank goodness I did. I quickly began to realize that everyone repeated their outfits all the time and that there was no need to have 15+ outfits in my rotation. Revamping my wardrobe would have likely cost me literally thousands of dollars, but instead, I only bought 2-3 shirts (all discounted) over the course of my first 1-2 months and nothing since.</p><p>Now this is not me telling you, “don’t buy any work clothes.” Rather, I would caution you to reflect on how much is really necessary versus in your own head.</p><h2>3. Avoid the convenience spending trap</h2><p>Once you start working, you will quickly realize that the temptation of convenience spending is absolutely real. Forgot to make your lunch? Oh well, there’s a Chipotle around the corner. Want to take a break from staring at your computer screen? There’s a coffee shop around the corner. Had a long day and can’t stand the thought of cooking dinner? Just DoorDash it this one time. These expenses might seem small in the moment, but boy do they add up. If you get takeout for lunch twice a week and buy coffee twice a week, you likely spent at least $50 on convenience food and drink that week. $50 might not seem like that much, but it adds up fast, and by the end of the year you could have easily spent thousands on coffee alone.</p><p>In order to minimize the amount of convenience spending you do, consider meal prepping once a week. Some weeks it only takes me 30 minutes to make 8 meals. Try making your fancy coffee at home (and if it just “doesn’t taste the same as the coffee shop,” try tricking your brain by putting it in a to-go cup, though do your best to be cognizant of how much waste you produce, and adding your favorite flavor syrup or cold foam). And never leave your pantry or fridge completely empty, because this will dramatically increase the chance that you order that takeout meal instead of cooking.</p><h2>4. Your character is often more important than how many hours you work</h2><p>I have seen several friends start their first corporate job and convince themselves that the best way to stand out is to work the longest hours or find some other way of showing that they are the most committed person to the job. More often than not, this is unsustainable and leads to burnout.</p><p>Perhaps unconventional, my perceived character outside of work has been one of the best ways that I have distinguished myself since starting my job. As someone who runs marathons for fun, aside from my coworkers possibly thinking I’m crazy, they associate my running with having discipline, being hard working, and having motivation. My running has nothing to do with my work, but it still shapes how people see me in the office.</p><p>Maybe this is a coincidence, but there are several other runners and endurance athletes who work at my office (someone should do a study on if there is a connection between endurance sports and working a corporate job). There is an unspoken shared sense of camaraderie and understanding between these employees, several of whom are senior executives at the company. And while one’s running ability is not always an indicator of job performance, commonly, it is.</p><p>To this end, if you have a passion outside of work, you might consider sharing this with some of your colleagues. It is a lot easier to invest in someone when you see them as a real person rather than an employee.</p><h2>5. Prioritize intentional movement outside of work</h2><p>For the vast majority of people working in corporate, this means sitting at a desk for the majority of your day. Numerous studies and books have been written on the effects of being stationary for prolonged periods of time on your body. Long story short, it’s bad for you! Aside from getting enough sleep and eating a balanced, healthy diet, one of the best things you can do for yourself once you begin working in corporate is to prioritize movement several times a week. This can be as simple as going for a walk on your lunch break or as intense as signing up for a marathon (I obviously took the latter route). You will come into work feeling alert, confident, and happier the more time you spend moving your body.</p><h2>6. Know how much you’re actually making</h2><p>As ridiculous as this sounds, many people don’t actually know how much money they are making compared to how much they are spending. I will admit, I am not the best role model for budgeting, however, it is something I am committed to working on in 2027. Take some time to actually calculate how much money you spend on essential purchases each month (e.g. rent, utilities, subscriptions, groceries, transportation, etc.). Compare this to how much money is coming in each month and then you will have a clear idea of how much leeway you actually have each month for non-essential spending. As I’ve stated in my previous articles, investing should be something you prioritize as early as you are able, so account for this as well. Have fun and enjoy your life, but also think about how future you can enjoy their life as well.</p><h2>Final thoughts</h2><p>Starting your first corporate job is exciting, and a little overwhelming, and both of those are completely normal. You don’t need a brand new wardrobe, a perfect routine, or the longest hours in the office to do well. What helps most is protecting your time, paying attention to your money, and staying a real person outside of your job title. I’m still figuring a lot of this out myself, but these are the habits that have made the biggest difference for me so far. Congrats again, and good luck in January.</p>`},
  {id:'december-checklist',pull:'Do the ones you like, skip the ones you don’t.',category:'Lifestyle',title:'The December Checklist: 16 Small Activities for a Gentler Month',titleLines:['The December','Checklist:','16 Small Activities','for a Gentler Month'],img:'tool-checklist-cover.jpg',leadImg:'tool-checklist-lead.jpg',author:'Margaret Cole',date:'2026-11-29',desc:'Sixteen small activities across four weeks of December. Do the ones you like, skip the ones you don’t.',body:`<p>December has a way of filling up before it even starts. Gifts, plans, deadlines, and somewhere in there, the month itself.</p><p>So this is the opposite of a to-do list: sixteen small activities, four a week, and none of them are required. Do the ones you like, skip the ones you don’t, and come back whenever you want. Almost everything on it is free, and nothing on it costs much.</p><div class="chk" id="chk-tool"><h2>Week 1: Dec 1–7 (settle in)</h2><p>The first week is about letting December in. Nothing here takes more than a few minutes, and most of it is about making your space a little calmer before the month speeds up. Start with whichever one sounds easiest.</p><ul><li>Light a candle</li><li>Put up something festive (even one thing)</li><li>Make a December playlist</li><li>Make your space cozy with what you already have</li></ul><h2>Week 2: Dec 8–14 (the fun part)</h2><p>This is the week to actually enjoy it. Go out, eat something warm, watch the movie you always say you’ll watch. It’s the stretch before everything gets busy, so use it.</p><ul><li>Walk through a holiday market or a decorated street</li><li>Drink something seasonal</li><li>Watch a holiday movie</li><li>Bake or cook something warm</li></ul><h2>Week 3: Dec 15–21 (get it done)</h2><p>Here’s where December gets practical. Wrap up the gifts, the cards and the inbox, so the last week can belong to you. A little tidying now saves a lot of stress later.</p><ul><li>Finish gifts and cards</li><li>Clear your inbox and your camera roll</li><li>Do a mini reset of your space</li><li>Plan your days off</li></ul><h2>Week 4: Dec 22–31 (wind down)</h2><p>The last week is for slowing down. Look back at the year, rest without earning it, and pick the word or feeling you want to carry into January.</p><ul><li>Write down one good thing from each month of 2026</li><li><a href="#/read/pick-a-card">Pull a few cards from the December reflection</a></li><li>Rest on purpose</li><li>Choose one word or feeling for next year</li></ul></div><p>Which one are you doing first? Tell me in the comments.</p><p>Want to tick them off as you go? There’s an interactive version of this checklist on the VIRI website: <a href="https://vitalityritual.org/?from=substack#/read/december-checklist">vitalityritual.org/read/december-checklist</a>.</p>`},
  {id:'pick-a-card',pull:'Five cards, face down. Pick the one you’re drawn to.',category:'Wellness',title:'Pick a Card: 24 Questions to Reflect On Before the New Year',titleLines:['Pick a Card:','24 Questions to','Reflect On Before','the New Year'],img:'tool-card-cover.jpg',leadImg:'tool-card-lead.jpg',author:'Margaret Cole',date:'2026-11-21',desc:'A December reflection in five cards. Pick one and see what it asks.',body:`<p>December is almost here, and it makes everyone either very busy or very reflective. I’m trying for the second one, without the pressure.</p><p>So I made you a little deck, and you can play it right here.</p><p><strong>How it works:</strong> each round, you’ll see five cards, face down. Pick the one you’re drawn to, don’t overthink it, and remember its color. Then find out what it says. Answer it out loud, in your notes app, or not at all.</p><div class="pick" id="pick-tool"><h2>Round one: Light</h2><p><em>Easy ones. Go with your gut.</em></p><figure><img src="${A}pick-backs-light.jpg" alt="Five face-down cards: Cream, Mist, Sky, Cornflower, Slate"></figure><p><strong>Cream:</strong> <em>What was the best movie or TV show you watched this year?</em></p><p><strong>Mist:</strong> <em>What’s the best thing you ate this year?</em></p><p><strong>Sky:</strong> <em>What song was the soundtrack to your year?</em></p><p><strong>Cornflower:</strong> <em>Which day this year would you relive?</em></p><p><strong>Slate:</strong> <em>What’s a purchase you’re glad you made?</em></p><h2>Round two: Medium</h2><p><em>A little more honest.</em></p><figure><img src="${A}pick-backs-medium.jpg" alt="Five face-down cards: Frost, Cloud, Denim, Steel, Indigo"></figure><p><strong>Frost:</strong> <em>What are you proud of that nobody noticed?</em></p><p><strong>Cloud:</strong> <em>What did you say no to that you’re glad about?</em></p><p><strong>Denim:</strong> <em>What’s something you’re finally letting go of?</em></p><p><strong>Steel:</strong> <em>What did you do this year that past you would be surprised by?</em></p><p><strong>Indigo:</strong> <em>What’s one habit you developed that you love?</em></p><h2>Round three: Deeper</h2><p><em>Take your time with these.</em></p><figure><img src="${A}pick-backs-deeper.jpg" alt="Five face-down cards: French, Cobalt, Navy, Ink, Midnight"></figure><p><strong>French:</strong> <em>What do you want more of next year?</em></p><p><strong>Cobalt:</strong> <em>What do you want less of next year?</em></p><p><strong>Navy:</strong> <em>What are you still carrying that you could put down?</em></p><p><strong>Ink:</strong> <em>When did you feel most like yourself this year?</em></p><p><strong>Midnight:</strong> <em>What would need to happen for December to be a “successful” month?</em></p><p>If one of them stuck with you, write it down somewhere you’ll see it this month.</p><p><strong>Comment what color you picked and what your answer was.</strong></p><p>Want to flip the cards yourself, and keep the ones you want to write about? <a href="https://vitalityritual.org/?from=substack#/read/pick-a-card">Play the interactive version on vitalityritual.org.</a></p></div>`},
  {id:'dc-restaurants',pull:'You literally cannot go wrong with anything on this menu.',category:'Lifestyle',title:'The 7 D.C. Restaurants You Need to Take Your Foodie Friend',titleLines:['The 7 D.C. Restaurants','You Need to Take','Your Foodie Friend'],img:'dc-restaurants-cover.jpg',leadImg:'dc-restaurants-cover.jpg',author:'Margaret Cole',date:'2026-11-25',desc:'My favorite places to eat in Washington, D.C.',body:`<p>As someone who self-identifies as a huge foodie, Washington D.C. has been the biggest blessing on my palate. I lost count a long time ago of how many restaurants my boyfriend and I have tried since I moved here, but the thing I do remember is which ones were an A+ dining experience. So here is your guide to all of the best restaurants in Washington D.C. If I missed any, feel free to let me know so I can put them on my list of where to go next!</p>
<h2>Perry’s</h2>
<figure><img src="${A}dc-restaurants-1-perrys.jpg" alt="The dining room at Perry’s in Adams Morgan"></figure>
<p>Perry’s is a Japanese fusion restaurant in Adams Morgan. The appetizers are insane, especially the Amazake Focaccia and the Karaage Fried Chicken. You literally cannot go wrong with anything on this menu.</p>
<h2>Moon Rabbit</h2>
<figure><img src="${A}dc-restaurants-2-moon-rabbit.jpg" alt="A spread of dishes at Moon Rabbit"></figure>
<p>This is the most elegant Vietnamese restaurant you will ever go to. The dishes are literal works of art. Every ingredient is clearly intentionally chosen and the service is immaculate. You must try the summer roll.</p>
<h2>Your Only Friend</h2>
<figure><img src="${A}dc-restaurants-3-your-only-friend.jpg" alt="The menu and counter at Your Only Friend"></figure>
<p>This was the post-marathon meal I picked months in advance. These sandwiches are to die for. You have to try the Chicky Pep No. 2.</p>
<h2>Rasika</h2>
<figure><img src="${A}dc-restaurants-4-rasika.jpg" alt="The dining room at Rasika"></figure>
<p>Fun fact, President Obama has had multiple of his birthdays here. Rasika is an elegant, artistic Indian restaurant. The Palak Chaat is to die for.</p>
<h2>Zaytinya</h2>
<figure><img src="${A}dc-restaurants-5-zaytinya.jpg" alt="The dining room at Zaytinya"></figure>
<p>Zaytinya is a modern Mediterranean restaurant. The ambiance is exciting yet tasteful. I have come back here so many times, and the thing I always order is simply the hummus.</p>
<h2>Unconventional Diner</h2>
<figure><img src="${A}dc-restaurants-6-unconventional-diner.jpg" alt="The dining room at Unconventional Diner"></figure>
<p>Think of your classic local diner. Unconventional Diner is simply the elevated version. The dishes are mouth-watering, the coffee drinks delectable, and the service is excellent. There are so many comfort foods to try on this menu, but the one I would recommend for your first time is the chicken and waffles.</p>
<h2>Bistro Du Jour</h2>
<figure><img src="${A}dc-restaurants-7-bistro-du-jour.jpg" alt="The salmon crogel at Bistro Du Jour"></figure>
<p>Right along the water on the Wharf, Bistro Du Jour is the perfect brunch place to take your friends who are visiting for the weekend. You have to sit outside to get the full experience. I have gone here multiple times and my favorite dish by far is the salmon crogel (croissant-bagel).</p>`},
  {id:'ultimate-guide-2027',pull:'Set goals for your worst week, not your best one.',category:'Lifestyle',title:'The Ultimate Guide to Making 2027 Your Best Year Yet',titleLines:['The Ultimate Guide','to Making 2027','Your Best Year Yet'],img:'guide-2027-cover-photo.jpg',leadImg:'guide-2027-cover-photo.jpg',author:'Margaret Cole',date:'2026-11-25',desc:'The nine steps you need to start your 2027 off right.',body:`<p>If you’re like me, when December rolls around each year, you insist that the next year is finally going to be your year. You make Pinterest boards and set a few ambitious goals, but then somehow you look back 6 months later and realize that none of it actually stuck.</p>
<p>Yearning to finally break the cycle? In this article you’ll find everything you need to actually make 2027 your best year yet. By the end, you’ll have your goals, themes for the year, a clear vision, and action steps to carry it all out. This guidebook is exhaustive, so take as little or as much as you need. And if you need a practical example of each of these steps as you’re reading, take a look at Step 8 for my personal 2027 plan.</p>
<div class="gtoc" id="guide-toc"><figure><img src="${A}guide-2027-toc.png" alt="Your 2027 guide in nine steps: look back, choose your themes and word, goals that survive a bad week, a vision board, habits and systems, your calendar, the not doing list, my 2027 as an example, and start this week"></figure></div>

<h2 id="step-1">Step 1: Look back before you leap forward</h2>
<p>A successful plan starts by acknowledging where you are now. 2026 surely had its ups and its downs. You may have built habits that make you feel amazing and then others that you know deep down you could do without. So, before you decide what your vision for 2027 is, you must reflect on your current state.</p>
<p>Spend a few minutes and reflect on any of the questions below that you feel drawn to:</p>
<ul>
<li>What was my proudest accomplishment this year?</li>
<li>What was the best decision I made this year?</li>
<li>Which moments brought me the most joy?</li>
<li>What new skill, habit, or mindset did I build that I want to keep?</li>
<li>What is one habit I want to stop doing?</li>
<li>What was the biggest obstacle I faced, and how did I navigate it?</li>
<li>What mistake or setback taught me the most valuable lesson?</li>
<li>Where did I spend too much time, energy, or money without getting much in return?</li>
<li>What is one thing I was afraid to do at the start of the year that feels easy now?</li>
<li>What project or task gave me the greatest sense of purpose?</li>
<li>When did I feel most burnt out, and what triggered it?</li>
<li>Did my daily actions align with my long-term goals?</li>
</ul>
<p>Want more questions to choose from? <a href="#/read/pick-a-card">Pick a Card</a> has 24 more, free on the site.</p>
<figure><a href="#/read/pick-a-card"><img src="${A}guide-2027-step1-pick-a-card.png" alt="Five face-down cards. Pick a Card: 24 reflection questions, three decks."></a></figure>
<p>With that, you should now be adequately equipped to look onward towards 2027.</p>

<h2 id="step-2">Step 2: Choose your themes and your word</h2>
<p>Rather than immediately setting 20+ ambitious goals for 2027, we’re going to start the process by choosing a few focus areas to improve this next year. Here are six areas to choose from:</p>
<ul>
<li><strong>Health:</strong> how you move, eat, sleep, and feel in your body</li>
<li><strong>Career:</strong> your work, your growth, and where you want to go next</li>
<li><strong>Money:</strong> what you earn, save, and spend</li>
<li><strong>Relationships:</strong> friends, family, and your romantic relationships</li>
<li><strong>Learning:</strong> new skills, books, classes, and anything you’re curious about</li>
<li><strong>Fun:</strong> hobbies, travel, and anything that is purely for joy</li>
</ul>
<figure><img src="${A}guide-2027-step2-life-areas.png" alt="A wheel of the six life areas: health, career, money, relationships, learning and fun, with three highlighted as an example"></figure>
<p>Now I want you to look back at your answers from Step 1. Which areas kept coming up, whether as something that drained you or something that lit you up? Those are your clues. Choose the three that feel most important to you right now. For example, if burnout was your biggest obstacle this year, health might be one. If you’re ready for a promotion or a pivot, career might be another. And if you realized you’ve barely had any fun, fun might make the list.</p>
<p>One thing to keep in mind. You might want to focus on improving in each of the categories I outlined above, and that is great, but in order to make sustainable and noteworthy progress, I want you to really hone in on just a few categories for now. Being selective here will allow you to really focus your energy and allow you to actually remember your categories months from now. If you can’t say your themes out loud without checking your notes, there are too many.</p>
<p>Have your themes? Now it’s time to choose your word.</p>
<p>Your word is the one-word version of your year. It isn’t a goal, so you can’t fail it. Think of it as a filter you can hold your decisions up to: does this fit my word? Some popular ones are rest, courage, consistency, ease, bold, and enough. The best words are short, feel a little exciting, and sound like something you’d actually say to yourself on a hard day.</p>
<p>If you’re feeling stuck, try asking yourself:</p>
<ul>
<li>What do I want more of next year?</li>
<li>What do I want less of?</li>
<li>How do I want to feel on an ordinary Tuesday?</li>
<li>What would the version of me at the end of 2027 thank me for?</li>
</ul>
<p>Still can’t land on one? Use VIRI’s 2027 word generator below. Pick a few answers, hit generate, and keep going until one feels right.</p>
<div class="wg" id="wordgen-tool"><figure><img src="${A}guide-2027-word-generator.png" alt="The VIRI 2027 word generator: pick what matters, what you want more of, and how you want to feel, then get a word"></figure><p>The word generator is interactive, so it lives on the website. <a href="https://vitalityritual.org/?from=substack#/read/ultimate-guide-2027">Find your 2027 word on vitalityritual.org.</a></p></div>
<p>By the end of this step, you should have a few themes and one word. Write them somewhere you’ll see them every day, because we’ll use them in every step that follows.</p>

<h2 id="step-3">Step 3: Goal setting that survives a bad week</h2>
<p>Most goals don’t fail because you stop caring. They fail because of a bad week. You get sick, work gets chaotic, or you travel, and suddenly you’re behind on a goal that only works if everything goes right. So you decide you’ve failed and quit altogether. This step is about setting goals for your worst week, not your best one.</p>
<p>What we’re going to do next is write out 1-2 goals for each of your themes. Here’s what makes a goal that lasts:</p>
<ul>
<li><strong>Make it specific.</strong> “Get healthier” can’t be checked off. “Strength train three times a week” can.</li>
<li><strong>Focus on what you do, not what happens.</strong> You can’t fully control whether you get the promotion, but you can control whether you ask for a stretch project every quarter. Aim for the part that’s in your hands.</li>
<li><strong>Give it a bad-week version.</strong> Write your normal version and the smallest version that still counts. Normal: three workouts a week. Bad week: one ten-minute walk. The goal is to never drop to zero.</li>
<li><strong>Internally, add one sentence on why.</strong> Why does this matter to you? On day 90, when the excitement has worn off, this is what you’ll remember.</li>
</ul>
<figure><img src="${A}guide-2027-step3-bad-week.png" alt="A normal week of three workouts next to a bad week of one ten-minute walk: same goal, just a smaller version"></figure>
<p>Here’s what that might look like:</p>
<ul>
<li><strong>Health:</strong> Strength train three times a week. Bad week: one ten-minute walk.</li>
<li><strong>Career:</strong> Spend one hour a week on something that builds my skills. Bad week: ten minutes.</li>
<li><strong>Fun:</strong> Plan one thing a week just for me. Bad week: put on a favorite movie.</li>
</ul>
<p>Once you have your goals, test each one. Could you still do the bad-week version on your worst day? If not, make it smaller. And when you do miss a day, don’t spiral. Just don’t miss twice. One missed day is a blip. Two is the start of a new habit.</p>
<p>By the end of this step, you should have multiple specific goals, each with a normal version, a bad-week version, and a reason why. Keep them right next to your themes and your word.</p>

<h2 id="step-4">Step 4: Build your 2027 vision board</h2>
<p>As a girl with a million Pinterest boards for every mood, every season, and every dream, this might be my favorite part. A few years ago, I made a physical vision board where I cut out dozens of photos and quotes and strategically placed them onto a poster board. I hung up my board on the wall in front of my bed so that every morning when I woke up, it was the first thing I saw.</p>
<p>Having a visual reminder of your goals is one of the greatest ways you can honor them. A vision board you’re proud of though takes time. Start the process today but feel free to come back to it later.</p>
<p>Create a Pinterest board called “2027.” Next, spend some time going through Pinterest and adding every photo that resonates with how you envision your 2027. Think through what your perfect day would look like and find pins associated with every aspect of it. Remember your themes. Find cute photos of your 2027 word. Do you want your 2027 to be associated with a certain color? Find quotes that inspire you. Add it all to the board. By the end, you should have a solid 50-100 pins saved.</p>
<p>Now comes the crafty portion. Start by getting yourself a poster board, any size works. I’m planning on making mine either 16x20” or 22x28.” Next, go through your Pinterest board and save every photo that you think you’d want on your vision board to a Google or Word doc. When you save the photos, make them different sizes depending on how much emphasis you want them to have on your board. It’s no fun if all your photos are the same size. You should have a solid 5-6 pages worth of photos by the end of this step. Print out your doc and cut out each of your pictures.</p>
<figure><img src="${A}guide-2027-step4-board-layout.png" alt="A vision board layout mixing big, medium and small tiles, with a word tile, a quote tile and a color tile"></figure>
<p>It’s now time to assemble your board. Put all your photos onto your poster board and play around with where each one goes. Try swapping in other photos depending on sizing until you have a mock-up that you absolutely love. The final step is to glue or tape everything to your board.</p>
<p>You should now have a beautifully assembled vision board. Hang it up on your wall, put it on your desk. The important part is that your board is in a spot that you’ll see every day.</p>

<h2 id="step-5">Step 5: Habits and systems</h2>
<p>Your goals tell you where you’re going. Your habits are how you actually get there. Here’s the part nobody tells you: motivation makes a terrible plan. It shows up in January, disappears by March, and definitely can’t be counted on during a random Wednesday. What you can count on is a system that works even when you don’t feel like it.</p>
<p>A system is just a small, repeatable setup that makes your goals the default instead of a decision. Here’s how to build one:</p>
<p><strong>Attach it to something you already do.</strong> This is called habit stacking. Instead of “I’ll read more,” try “After I get into bed, I’ll read ten pages.” Or “After I pour my morning coffee, I’ll write down my top three goals for the day.” Your existing routines become the reminder, so you never have to remember.</p>
<figure><img src="${A}guide-2027-step5-habit-stack.png" alt="Habit stacking: after I pour my morning coffee, I will write down my top three; after I get into bed, I will read ten pages; after I finish dinner, I will take a ten-minute walk"></figure>
<p><strong>Make the first step ridiculously easy.</strong> Lay out your workout clothes the night before. Put your book on your pillow. Charge your phone across the room. Every bit of friction you remove is one less thing you have to talk yourself into.</p>
<p><strong>Start small.</strong> Remember the bad-week versions from Step 3? That’s where you begin. A tiny habit you do every day beats a big one you do twice. Once it feels automatic, you can always do more.</p>
<p><strong>Track it somewhere you’ll see it.</strong> A habit tracker, a calendar you X off each day, or a note on your phone all work. Seeing a streak builds momentum, and seeing a gap is your cue to get back on before it turns into two missed days.</p>
<p><strong>Add a weekly reset.</strong> Pick one 15-minute slot each week (Sunday evening works well) to look at your themes, your word, and the week ahead. What’s coming up that might make your goals harder? What’s the smallest version you’ll commit to if it gets busy? Then once a month, ask what’s working, what isn’t, and adjust. A plan that never changes eventually gets abandoned.</p>
<p>One last thing: resist the urge to start everything on January 1st. Pick one or two habits to begin with and add the next one once the first feels automatic. We’ll map that out in the next step.</p>
<p>By the end of this step, you should have a trigger and a tracker for each of your goals, plus a weekly reset on your calendar.</p>

<h2 id="step-6">Step 6: Your 2027 calendar</h2>
<p>A plan that only lives in your head is just a wish. This step is about getting your year onto an actual calendar, so you can stop reacting to 2027 and start planning for it. Open your calendar, whether that’s Google Calendar or a paper planner, and work through these in order:</p>
<p><strong>Block out what’s already happening.</strong> Birthdays, weddings, trips, work deadlines, races, and the months you already know will be chaotic. Seeing your whole year in one place shows you when you’ll have room for something new and when you won’t. If you know October is going to be slammed, don’t plan to start something big in October.</p>
<p><strong>Give each quarter one milestone per theme.</strong> Look at your goals from Step 3 and ask yourself what progress would look like by the end of March, June, September, and December. Keep it small. For example, Health: three workouts a week for a full month. Career: finish the first project that builds my skills. Fun: book one trip or event for later in the year. A quarter is long enough to see real change and short enough that you won’t forget about it.</p>
<figure class="wide"><a href="${A}guide-2027-step6-year.png" target="_blank" rel="noopener"><img src="${A}guide-2027-step6-year.png" alt="Your year on one page: four quarters, a milestone for each theme, a start date for each new habit, and a review date at the end of every quarter"></a><figcaption>Click to enlarge</figcaption></figure>
<p><strong>Stagger your start dates.</strong> Here’s where we map out the “don’t start everything on January 1st” rule from Step 5. Choose one or two habits to begin in January, then put the next start dates on your calendar for February, March, and so on. Each new habit begins once the last one feels automatic.</p>
<p><strong>Schedule your check-ins.</strong> Add your weekly reset from Step 5 as a recurring event. Then add a monthly check-in and a quarterly review at the end of each quarter, where you look at your milestones, see what worked, and adjust. Changing the plan isn’t failing. It’s the whole point.</p>
<p><strong>Plan your rest.</strong> Block off a few days, or even a full week, for downtime before the year fills up. If you wait until you need a break, you’ll feel guilty taking it. Think back to when you felt most burnt out in Step 1, and plan a break before that time of year comes around again.</p>
<p>By the end of this step, you should have your year mapped out: key dates, a milestone for each theme every quarter, staggered start dates for your habits, and your check-ins on the calendar.</p>

<h2 id="step-7">Step 7: The “not doing” list</h2>
<p>Every planning guide tells you what to add. Almost none tell you what to take away. But you’ll have the same 24 hours in 2027 that you had in 2026, so if you’re adding goals and habits, something has to make room for them. That’s what this list is for.</p>
<p>A “not doing” list is a short list of things you’re deliberately choosing to stop, so your plan actually fits into your real life. Here’s how to make yours:</p>
<p><strong>Start with Step 1.</strong> Look back at your answers to “What is one habit I want to stop doing?” and “Where did I spend too much time, energy, or money without getting much in return?” Then think about when you felt burnt out. Those answers are the first things on your list.</p>
<p><strong>Keep it short.</strong> Aim for three to five items. A list of fifteen is just another to-do list that makes you feel guilty.</p>
<p><strong>Make each one specific.</strong> “Stop wasting time” can’t be checked. “No phone in bed” can. A few others: no saying yes to plans I don’t actually want to go to, no buying things just because they’re on sale, no checking my work email after 7 PM.</p>
<p><strong>Give each one a replacement.</strong> If you remove a habit without replacing it, it leaves a gap, and the old habit will happily fill it back in. If you’re giving up your phone in bed, decide what you’ll do instead. Remember “After I get into bed, I’ll read ten pages” from Step 5? That’s your replacement.</p>
<figure><img src="${A}guide-2027-step7-not-doing.png" alt="A not doing list: three to five things to let go of, each with a replacement"></figure>
<p><strong>Hold new commitments up to your word.</strong> When you’re invited to something or tempted to take on a new project, ask the question from Step 2: does this fit my word? Does it support one of my themes? If not, it’s a no, or at least a “not right now.” Saying no isn’t selfish. It’s how you protect the things you actually said matter.</p>
<p>Add it to the spot where you keep your themes, your word, and your goals.</p>
<p>By the end of this step, you should have three to five things you’re letting go of in 2027, each with a replacement, and a simple filter for saying no to everything else.</p>

<h2 id="step-8">Step 8: My 2027, as an example</h2>
<p>A guidebook isn’t much help without a real example, right? So let’s go through all 7 steps together.</p>
<h3>Step 1: Look back</h3>
<p>There was a lot from 2026 that I can look back on proudly. I graduated from college, started my first full-time job, moved into my own apartment in my dream city, was financially independent, ran a marathon, signed up for another, deepened my relationship, got a cat, traveled…a lot, started VIRI, read for fun, and am almost done applying for grad school. What a year!</p>
<p>But there is still absolutely room for improvement. I wasn’t as financially responsible as I would have hoped, my routine ebbed and flowed, I frequently forgot to prioritize friends and family, and my nutrition was often a second thought.</p>
<h3>Step 2: Themes and 2027 word</h3>
<p>Based on where I am at now and where I hope to be by the end of 2027, my themes are going to be: health, money, and learning.</p>
<p><strong>Health:</strong> 2027 is going to be a huge year physically for me. I have highly ambitious marathon goals. And as you may have read in one of my previous articles, marathon training really does influence your entire lifestyle, and so there is a lot in the health category that needs my dedication and attention in 2027.</p>
<p><strong>Money:</strong> it’s time to finally prioritize saving. No more impulse buying. No more living above my means. If I want to accomplish my long-term goals, financial stability must be a priority.</p>
<p><strong>Learning:</strong> I’m currently in the process of applying to grad school. If I get accepted and decide to go, this will change a lot of my day-to-day life. And outside of grad school, reading has become highly important, but something I have not spent enough time on.</p>
<p>And that leads me to my 2027 word: <strong>INVEST.</strong></p>
<h3>Step 3: Goal setting</h3>
<ul>
<li><strong>Health:</strong> By prioritizing consistency and perseverance in my training, I will run a 3:20 marathon in April.</li>
<li><strong>Health:</strong> I will drink 64oz of water per day and eat vegetables with at least one meal per day.</li>
<li><strong>Money:</strong> I will invest at least $10,000 into my brokerage account in 2027.</li>
<li><strong>Money:</strong> I will wait at least one week before making purchases of over $50.</li>
<li><strong>Learning:</strong> I will read at least one book per month.</li>
<li><strong>Learning:</strong> I will complete my Wharton certificate and either enroll in grad school or find an alternative.</li>
</ul>
<h3>Step 4: Vision board</h3>
<p>Stay tuned for the finished product, but here are the pins currently on my 2027 vision board.</p>
<div class="pins"><figure><img src="${A}guide-2027-pins-1.png" alt="Pins from my 2027 Pinterest board: Boston Marathon gear, a morning run, ginger and lemon tea, a book and matcha, a productive morning desk, and a quote reading invest in yourself"></figure>
<figure><img src="${A}guide-2027-pins-2.jpg" alt="More pins from my 2027 board: a consistency poster, a gua sha with ice, a stack of books, a water bottle with cucumber and lemon, a face mask, and a mirror shot"></figure>
<figure><img src="${A}guide-2027-pins-3.jpg" alt="More pins from my 2027 board: reading, a Sunday mood, workout matching sets, lemon water, groceries, and the quotes movement is a privilege and you become what you repeat"></figure></div>
<h3>Step 5: Habits and systems</h3>
<p>Here are a few of the habits that I am setting for myself in order to accomplish my goals and stick to my 2027 themes.</p>
<p>I will read, even just 5 pages, before I go to bed each night.</p>
<p>I will get out the door within 45 minutes of waking up each morning, even if I don’t complete my full planned workout. It’s better to run any distance than to not have run at all.</p>
<p>I will create a physical log-book for my marathon training. Being able to record my progress in a physical book will keep me motivated, show me how far I’ve gone, and make me more likely to run on the days I don’t want to.</p>
<p>I will create a physical log of my savings progress. A budget tracker, a log of how much money I put aside each month. Right now I’m not tracking this in any metric, which creates a lack of accountability. I will spend 10 minutes each week filling out my financial log.</p>
<p>I will plan my meals around vegetables rather than the main course. When I go to the grocery store, I will pick up my vegetables first.</p>
<p>These are just a few of the systems and habits I would like to implement in the new year, as they relate to my goals and themes. I am sure they will change, but simply starting is the first step.</p>
<h3>Step 6: Your 2027 calendar</h3>
<p>I’m keeping my real calendar to myself, so here’s a mock January built from everything above: marathon training four days a week with long runs on Saturdays, strength training on Mondays, my budget check and meal prep on Sundays, and reading before bed every night.</p>
<figure class="wide"><a href="${A}guide-2027-january-calendar.png" target="_blank" rel="noopener"><img src="${A}guide-2027-january-calendar.png" alt="A mock January 2027 calendar: the word INVEST, four runs a week with long runs on Saturdays, strength on Mondays, a budget tracker and meal prep on Sundays, and a reading circle for every night"></a><figcaption>Click to enlarge</figcaption></figure>
<h3>Step 7: “Not doing”</h3>
<p>And finally, we have the “not doing” list. In 2026, while I ultimately accomplished many of my goals, travel and chaotic weeks threw a wrench in many of my plans. And so, in 2027, I am NOT allowing abnormal weeks to dictate my routines. Instead, by keeping a calendar and always planning for the future, I will account for when weeks are crazy and readjust my goals accordingly. I will continue to make progress rather than giving up my routines altogether.</p>
<p>In 2027, I am also NOT making heat-of-the-moment purchases. When I want to buy something, I will sit and think it over for a period of time before making the decision.</p>
<p>Want to fill out your own? Here’s a blank one-page version of this whole plan to print: your word, your themes, your goals, and your first habit. <a href="${A}guide-2027-my-2027-printable.png" download>Download the one-page plan.</a></p>
<figure><img src="${A}guide-2027-my-2027-printable.png" alt="A blank one-page 2027 plan to print: word, three themes with goals, quarterly milestones, not doing list, first habit, weekly reset and rest days"></figure>

<h2 id="step-9">Step 9: Start this week</h2>
<p>You now have a plan, but a plan only works once you act on it. Don’t wait for January 1st. The best time to start is while the idea still feels exciting, so here are four small things to do in the next seven days.</p>
<p><strong>Put your themes and your word where you’ll see them every day.</strong> Write them on a sticky note for your mirror, your desk, or the lock screen of your phone. Mine says INVEST, and I’ll be looking at it every morning.</p>
<p><strong>Pick your first habit and attach it to a trigger.</strong> Just one. Use the “After I…, I will…” format from Step 5, and start it this week instead of waiting for a perfect Monday.</p>
<p><strong>Put your weekly reset on your calendar.</strong> Make it a recurring event, so you never have to remember to schedule it. Fifteen minutes, same time every week.</p>
<p><strong>Start building your 2027 vision board.</strong> Even five pins is enough. You can keep adding to it all year.</p>
<figure><img src="${A}guide-2027-first-week.png" alt="Four small things for the first week: put your themes and word where you can see them, pick your first habit, schedule your weekly reset, start your vision board"></figure>
<p>That’s it. You’re not trying to build a perfect year. You’re building one with a foundation of consistency and progress. If the plan stops fitting, change it. That’s what your weekly resets and quarterly reviews are for.</p>
<p>I’d love to know your word for 2027. Tell me in the comments, or send it to me on Instagram.</p>
<p>Here’s to your best year yet.</p>`},
  {id:'nobody-tells-marathon',pull:'Literally all you need in order to run is a pair of shoes, right? Wrong.',category:'Fitness',title:'The Things Nobody Tells You About Training for Your First Marathon',titleLines:['The Things Nobody Tells You','About Training for','Your First Marathon'],img:'nobody-tells-marathon-cover.jpg',author:'Margaret Cole',date:'2026-11-20',desc:'Five things I wish I’d known before my first marathon.',body:`<p>I ran a marathon almost a month ago. If you know me personally, this is 100% old news because obviously training became my entire personality. If you’re not a runner, you probably have some vague idea of what this training may have looked like—perhaps you simply pictured me waking up at the crack of dawn and by some unknown supernatural force, enduring the pain of putting one foot in front of the other for hours on end before going about my normal day. And to an extent, this is somewhat accurate. But underneath the surface, there is so much more that goes into training for and successfully running your first marathon. If I were to do it all over again, these are the things I wish I would’ve known from the beginning:</p><h2>1. Running is actually quite expensive</h2><p>To many, running is perceived as the cheapest sport you could do. Literally all you need in order to run is a pair of shoes, right?</p><p>Wrong.</p><p>When you get to the marathon distance, or even the half marathon distance, there are so many additional costs that will creep up on you and before you know it, you’ve spent hundreds before your first race. In addition to a quality pair of shoes (check out <a href="#/read/run-essentials">this article</a> for my favorite pair), you will also need to sign up for your race. Running has become so popular since COVID-19 that race prices have also shot through the roof. I signed up for the Marine Corps Marathon over six months in advance and it still cost $267! And the longer you wait to sign up, the more expensive it will be.</p><p>There is also the cost of traveling to the marathon you decide to sign up for, if there isn’t one nearby that’s available. Thankfully, I did not have to travel to mine, but many people today do, especially if you’re eyeing a World Major (more on that in another article soon). If you have to travel, that means buying plane tickets or paying for gas and potentially having to stay in a hotel as well.</p><p>Race logistics aside, there are numerous additional expenses you will have to make throughout the course of your training that you may not have anticipated beforehand. Once you start getting closer to running double-digit mile runs, you’ll want to have some sort of device for carrying water, unless you’re one of the very few who can somehow survive on pure vibes and water fountains. I had to buy multiple different water carriers before I found the one that worked best for me. I started with a running vest before switching to a handheld water bottle, and so I probably spent close to $100 on just figuring out how to carry water while running.</p><p>When you begin running these longer distances, you will also need to start buying proper fuel to bring with you. There have been numerous studies on the impacts of gels on running performance, but putting it simply, on your longer runs, you need to fuel mid-run in order to properly perform and recover well, because running on empty makes both the run and the days after it harder.</p><p>When I started training for longer-distance running, I went as long as possible without buying gels but eventually, it got to a point where, as a result of just fueling on water, my vision would begin to go blurry and I could feel my energy drop massively towards the end of my runs. I would recommend buying a pack of energy gels before you run your first 9+ mile run. Once your long runs start to enter the 14+ mile range, you will likely feel the effects of having to buy gels so frequently since you’ll likely be consuming 3+ on each long run, but they are necessary, unless you find a healthy alternative.</p><p>The last expense you might not have anticipated when it comes to training for your first marathon is the cost of electrolytes. Electrolytes, similar to gels, are a highly necessary source of fuel while on long runs (and after long runs). Electrolytes come in many forms and some gels even have electrolytes in them, but electrolyte tablets, packets, or powder is something you will likely need to buy sooner or later during your marathon journey. At one point in the middle of my training, I ran out of electrolyte powder and I actually started making my own electrolyte mix to put in my water, since electrolyte powder is primarily just salt and sugar, and this worked for several of my long runs, before I decided to go back to buying electrolyte powder.</p><p>Many of these expenses are fairly cheap, however, they do add up over time, and so it is worth considering before you sign up for a marathon if you have the budget to sustain months of training.</p><h2>2. The season that your marathon takes place in will impact your entire training plan</h2><p>When I signed up for the Marine Corps Marathon, which occurred the last weekend of October, I completely overlooked the fact that the majority of my training would take place during the summer. Depending on where you live, this could make for an absolutely brutal 3-6 months, depending on how long you decide to train for. My training block was 26 weeks (6 months) starting in late April and so I literally only experienced roughly 3-4 weeks total of tolerable weather. The other 22 weeks were frankly the hardest physical challenge of my life, aside from the marathon itself. Despite running in the dark before the sun rose many mornings, the low temperature was often in the low 70s with 90+ percent humidity. This meant that on runs that lasted several hours, it was not uncommon for my run to end having hit close to 80 degrees.</p><p>Do not underestimate the impact of the heat and humidity on your training. Even as someone who has been running for the majority of her life, my performance was still massively affected by the weather in ways I couldn’t imagine beforehand. There were many days when I cut my runs short from near heat exhaustion and I could probably count the number of times on one hand that I didn’t come home completely dripping sweat even from a 3-mile run.</p><p>Now one important note to make here is that my brutal summer training absolutely paid off on race day when I ran a time faster than I could have ever anticipated; however, it is seriously worth evaluating if the payoff is worth it.</p><p>This is my perspective on training for a fall marathon, but you can come back in six months to hear my review of training for a spring marathon instead since I’m quickly approaching the start of my London Marathon training block.</p><h2>3. The clothes you wear to run matter more than you think</h2><p>Surprise surprise, one glamorous effect of running you might not have known is chafing. When your skin rubs against itself or against certain fabrics and material, especially when you run in the heat, it can cause severe skin irritation and even scabbing afterward. Thankfully, I was blessed to have experienced chafing very minimally during my training, but when I did, it was primarily the result of the build of the clothes I wore. An ill-fitting sports bra leads to increased chafing as your underarm rubs against the material. Loose-fitting running shorts (think of pretty much any average female athletic short) can also cause chafing on your legs, especially when you run in the heat and your clothes become sweaty.</p><p>Chafing often hurts for days afterward and can even make it uncomfortable to run until your skin has healed, and so figuring out the cause of your chafing and finding a solution as soon as possible into your running journey will save you from a lot of pain. Because mine was caused by the loose-fitting nature of my running clothes, I then switched to skin-tight running shorts and snug sports bras. After I did this, my chafing completely went away and even come marathon day, I experienced none at all.</p><h2>4. Your entire sleep schedule will change</h2><p>This may be one that you’ve seen memes about, but I promise you, they are not an exaggeration. When I got into the thick of my marathon training, I literally had to stop saying yes to plans that started after 7pm because it would impact my ability to wake up early enough the next morning to go run.</p><p>One important note here is that due to my training being in the summer, I had to wake up earlier to run in order to “beat the heat.” This phenomenon doesn’t really apply during the fall and winter, but personally, I still prefer to wake up early to run so that I can complete my workout before I have to work all day.</p><p>Finding your routine during marathon training will likely result in you having to change your sleep schedule. Sleep is something you absolutely have to prioritize in your training, not just for proper rest, but also for recovery. My body runs on a schedule of waking up at 5am and going to sleep at 8:30pm and this is primarily due to my running habits.</p><h2>5. Your caffeine consumption will likely go way up</h2><p>Whether it be a little bit of caffeine to wake you up before your run or a big cup of coffee after your run to keep you awake the rest of the day, you will likely find that caffeine runs your life, unless you’re one of the crazy ones that doesn’t drink caffeine. I will admit that I have always been a big caffeine consumer, but running absolutely solidified this for me. It felt like there was always an excuse to drink more coffee. To be fair, caffeine does actually improve running performance, but one thing you may find after you begin training for your first marathon is that the caffeine consumption culture within the running community is strong (and frankly I wouldn’t change it!).</p><p class="prose-break">None of this made me regret signing up for the marathon. I just wish someone had warned me, so consider this your warning, and go for it anyway.</p>`},
  {id:'type-a-confessions',pull:'My plan for success only worked on a perfect day.',category:'Wellness',title:'Confessions of a Type A Girl (Part 1)',titleLines:['Confessions of a','Type A Girl'],img:'type-a-cover.jpg',author:'Margaret Cole',date:'2026-11-17',desc:'Part 1: what happens when your plan only works on a perfect day.',body:`<p>As you can probably tell by now, I’d classify myself as fairly Type A. Just to make sure we’re all on the same page about what that means, here’s the textbook version:</p><div class="edit-card" data-img="type-a-traits.jpg" data-alt="The five traits of a Type A personality: driven and ambitious, time urgent, competitive, high control and multitasking, and stress risk."><p class="ec-eyebrow">A definition</p><p class="ec-title">The Type A personality</p><ol class="ec-traits"><li><span class="ec-name">Driven &amp; ambitious</span>Highly focused on goals, achievement and status.</li><li><span class="ec-name">Time urgent</span>Constantly rushed, impatient with delays, and dislikes wasting time.</li><li><span class="ec-name">Competitive</span>Views most situations as a challenge or contest to win.</li><li><span class="ec-name">High control &amp; multitasking</span>Prefers structure, micromanaging tasks and juggling multiple projects.</li><li><span class="ec-name">Stress risk</span>More prone to chronic stress, impatience, anger and physical tension.</li></ol><p class="ec-src">Source: Psych Central</p></div><!--/edit-card--><p>As someone who runs marathons, wakes up at 5 a.m. every day, has lists for everything and is chronically on time, I’d say this is a pretty accurate classification. I’ve always prided myself on being Type A. Who wouldn’t want to get things done, be reliable and always be the most productive version of themselves? But as much as I love casually dropping into conversation everything I managed to accomplish in a given day, my life can often feel like one massive wave: incredible highs when I actually manage to get it all done, and intense lows when the most trivial things trigger my stress.</p><p>Perhaps some context would help?</p><p>A few weeks ago, I posted <a href="#/read/winter-arc">How I’m Starting My Winter Arc</a>, where I laid out all the ways I wanted to elevate my life by the end of the year and the step-by-step approach I’d take to get there. In short, if I was actually going to accomplish it all, this is what an ordinary day would have to look like:</p><ul><li><strong>5:00 a.m.:</strong> wake up</li><li><strong>5:00–5:15 a.m.:</strong> drink water and put on workout clothes</li><li><strong>5:15–6:15 a.m.:</strong> work out (running, cycling or weight lifting)</li><li><strong>6:15–6:45 a.m.:</strong> stretch, shower and get ready for work</li><li><strong>6:45–7:00 a.m.:</strong> make breakfast and coffee</li><li><strong>7:00–8:00 a.m.:</strong> one hour of focused work on VIRI</li><li><strong>8:00–8:15 a.m.:</strong> wrap up, pack lunch and head out the door</li><li><strong>8:15–8:45 a.m.:</strong> walk to work and call a friend or family member</li><li><strong>8:45 a.m.–5:00 p.m.:</strong> work (and drink 50 oz of water)</li><li><strong>5:00–5:30 p.m.:</strong> walk home</li><li><strong>5:30–6:15 p.m.:</strong> make and eat dinner (if I’m not eating meal prep)</li><li><strong>6:15–7:15 p.m.:</strong> one hour of focused coursework (an online business foundations certificate)</li><li><strong>7:15–7:45 p.m.:</strong> read</li><li><strong>7:45–8:15 p.m.:</strong> wind down and get ready for bed</li><li><strong>8:30 p.m.:</strong> asleep</li></ul><p>As you can see, there’s quite a lot going on here. And this is a <em>typical</em> day.</p><p>Something to know about me: once I decide something is a priority, there’s no going back. So perhaps I was a bit ambitious when I decided what my winter arc would require, but being the overachiever that I am, it became my mission to prove I could do it all: work out, make consistent progress on VIRI, complete an online certificate and read. Every day. On top of my 9-to-5.</p><p>And the first few days went great! I actually managed to end each day with every item checked off the list. I woke up at 5, worked out, cranked out VIRI articles, worked my 9-to-5, cooked myself dinner, did over an hour of marketing coursework and read. I really was accomplishing everything I had put my mind to. Except… there was no breathing room. None. At all. Any wrench in the plan meant something had to give that day. And guess what? There are a surprising number of wrenches.</p><p>Travel, meetings, events, you name it. Within four days of starting my winter arc, they had all shown up, and they kept showing up almost every day, right up until today as I write this. So I had my four perfect days, and after that I became a duck: head calmly above the water, feet paddling for dear life underneath.</p><p class="prose-break">Take Sunday the 8th. I had an evening flight back to D.C. and wasn’t supposed to get home until around 9:30 p.m. That’s already about an hour after I usually go to bed, which meant that, even if nothing went wrong, I’d start the next day slightly sleep-deprived. But one hour isn’t too bad, right?</p><p>On the way to the airport, just for good measure, I refreshed the Delta app, and my cortisol immediately spiked. A yellow “delayed” warning told me my flight now wouldn’t land until 11 p.m. If I was lucky, I’d be in bed by midnight. I couldn’t even remember the last time I’d gone to bed at midnight.</p><p>My mind started to spiral.</p><blockquote class="prose-quote"><p>Five hours of sleep? This is a complete disaster. I definitely can’t run tomorrow morning. I guess I can maybe write one article for VIRI before work. Oh my gosh, I’m going to be totally exhausted at work. I’m so not going to want to do my coursework and read after work either. Wait, do I have something after work tomorrow? Let me check. You’ve got to be kidding me, it’s our annual team dinner and it doesn’t end until 8! And I still have to meal prep! When am I going to have time for any of this? Well, I guess I can meal prep tomorrow morning before work. There go all of my priorities.</p></blockquote><p>So yes, my flight was only delayed an hour and a half, but to my Type A brain, this was a national emergency.</p><p class="prose-break">That Sunday is perhaps an extreme example, but it shows how unpredictable life can blow holes in even the most ambitious plans. It became obvious that my plan for success only worked on a perfect day. And perfect days happen very, very rarely, if at all.</p><p>My ambitions haven’t gone anywhere, but my definition of success clearly needs some adjusting. As much as I’d love to check every one of my aspirations off a daily to-do list, most of the time that’s an unrealistic expectation, and meeting it takes a rigidity that leaves no room for real life. So going forward, here’s what I’m doing differently:</p><h2>1. Giving each day a range</h2><p>Instead of expecting myself to hit every priority every day, I need success to look much more holistic. On days when meetings or life events come up, success can mean finishing two of my four extra priorities instead of all of them. If I somehow find the time to do all four, amazing, but that shouldn’t be the expectation every day.</p><h2>2. Setting weekly goals instead of daily ones</h2><p>Daily time goals were a big part of the stress I was starting to feel, especially because whenever I missed one day’s goal, it felt like it had to be piled onto the next. Bigger weekly goals give me the flexibility to get things done in a more realistic way, one that accounts for day-to-day disruptions.</p><p>For instance, rather than making “work on VIRI for one hour” my daily goal, I can set a weekly goal to “write three VIRI articles” or “complete five hours of focused VIRI work.”</p><p>Here’s what that looks like side by side:</p><div class="edit-card is-wide" data-img="type-a-schedule.jpg" data-alt="My original winter arc schedule next to the revised one: wake between 5 and 6 a.m., move in the morning, VIRI if there’s time, one flex block in the evening, asleep between 8:30 and 9:30 p.m. A good day is two of four priorities. Weekly goals: 5 workouts, 3 VIRI articles or 5 hours, 5 hours of coursework, 4 nights of reading."><p class="ec-eyebrow">Confessions of a Type A Girl</p><p class="ec-title">My winter arc schedule</p><div class="ec-cols"><div class="ec-col is-old"><p class="ec-label">The original</p><p class="ec-kicker">Every item, every day</p><ul class="ec-rows"><li><span class="ec-time">5:00 a.m.</span><span>Wake up</span></li><li><span class="ec-time">5:15 a.m.</span><span>Work out, one hour</span></li><li><span class="ec-time">7:00 a.m.</span><span>VIRI, one hour</span></li><li><span class="ec-time">8:45 a.m.–5 p.m.</span><span>Work</span></li><li><span class="ec-time">6:15 p.m.</span><span>Coursework, one hour</span></li><li><span class="ec-time">7:15 p.m.</span><span>Read, 30 minutes</span></li><li><span class="ec-time">8:30 p.m.</span><span>Asleep</span></li></ul><p class="ec-bar"><span>A good day</span>All of it. Every single day.</p></div><div class="ec-col"><p class="ec-label">The revised</p><p class="ec-kicker">A range, not a rulebook</p><ul class="ec-rows"><li><span class="ec-time">5–6 a.m.</span><span>Wake up <em>(after a late night, sleep wins)</em></span></li><li><span class="ec-time">Morning</span><span>Move: run, ride, lift or walk</span></li><li><span class="ec-time">Before work</span><span>VIRI, if there’s time</span></li><li><span class="ec-time">8:45 a.m.–5 p.m.</span><span>Work</span></li><li><span class="ec-time">Evening</span><span>One flex block: coursework, VIRI <em>or</em> reading</span></li><li><span class="ec-time">8:30–9:30 p.m.</span><span>Asleep</span></li></ul><p class="ec-bar"><span>A good day</span>Two of my four priorities. All four is a bonus.</p></div></div><div class="ec-week"><p class="ec-label">The weekly goals</p><ul><li><span class="ec-n">5</span>workouts</li><li><span class="ec-n">3</span>VIRI articles <em>(or 5 hours)</em></li><li><span class="ec-n">5</span>hours of coursework</li><li><span class="ec-n">4</span>nights of reading</li></ul></div></div><!--/edit-card--><p class="prose-break">Revising my expectations wasn’t fun, and admitting that the plan I was so proud of only worked on a perfect day was even less fun. Humility has never been one of my greatest strengths. But I’ve realized that being Type A was never really the problem. A plan with no breathing room was.</p><p>So I’m still a proud Type A girly, just with “flexibility” newly added to my vocabulary. I’ll be living by the revised schedule for the next few weeks, and in Part 2, I’ll report back on whether a Type A girl can actually learn to go with the flow (or at least paddle a little less).</p><p>Until then, if you’re a fellow list-making, 5 a.m.-alarm-setting, chronically on-time overachiever, ask yourself: what’s one thing you could give a range instead of a rule this week? And if you want to build your own winter arc with the breathing room included from the start, <a href="#/read/winter-arc-planner">the free planner</a> takes about a minute.</p>`},
  {id:'loving-november',category:'Lifestyle',title:'The Things I’m Loving This November',titleLines:['The Things I’m Loving','This November'],img:'loving-november-cover.jpg',author:'Margaret Cole',date:'2026-11-11',desc:'Six things making my November.',body:`<p>It’s somehow already almost mid-November. My <a href="#/read/winter-arc">winter arc</a> is officially underway, Thanksgiving is around the corner, and I’m trying to restrain myself from buying all of Target’s holiday decor. As we look towards the rest of the month, here are the things I’ve been loving so far this November:</p><div class="faves"><section class="fave"><p class="fave-kicker"><span class="fave-num">01</span>A Workout/Class</p><h2>CycleBar’s 45-minute classic ride</h2><p>I usually do the 6am class and I leave dripping sweat every time! This class is an amazing blend of cardio and strength training and has become a regular part of my week.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">02</span>A Product</p><h2>Hatch Alarm Clock</h2><p>If you know me, you know I have a Hatch because I talk about it all the time. This alarm clock is especially useful in the colder months when the sun rises later and later.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">03</span>Something I Read</p><h2 class="fave-pair"><span>Yesteryear <em>by Caro Claire Burke</em></span><span>Lead Like You Were Meant To <em>by Rob McKinnon</em></span></h2><p>Full disclosure, I have not finished either of these books yet, but so far they are both great. Yesteryear is popular right now, and for good reason. Lead Like You Were Meant To is a self help book about unlocking your full leadership potential and thus far, the insights have been unlike any other self help book I’ve read. This book leaves you with a lot to reflect on when it comes to your own actions and the way you influence those around you.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">04</span>A Food/Drink</p><h2>Bagel with peanut butter and Himalayan sea salt on top</h2><p>This has been my go-to breakfast for the last several weeks and it still hits every morning, especially after a hard workout. The sea salt on top is absolutely essential.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">05</span>A DC Spot</p><h2>Perry’s</h2><p>This is hands down my favorite restaurant in DC. Perry’s is a Japanese fusion restaurant with all your traditional sushi rolls plus incredible appetizers like their Amazake Focaccia and their Karaage Fried Chicken. The next time you and your friends are deciding where to go for dinner, this should be at the top of your list.</p></section><section class="fave"><p class="fave-kicker"><span class="fave-num">06</span>One Small Habit</p><h2>Putting on my workout gear first thing after I wake up</h2><p>One thing I’ve noticed is that the later I wait to put on my workout gear in the morning, the more time I have to convince myself to skip the workout altogether (this has happened a number of times). However, if the first thing I do after I get out of bed is change into a cute set, then I never skip my workout. I didn’t fully commit to this habit until maybe a few weeks ago, but ever since I have, I’ve found that my motivation rarely falters.</p></section></div><p class="prose-break">I’d love to hear what some of your favorites have been so far this month and who knows, maybe they’ll show up in December’s edition.</p><div class="fave-reply" id="fave-reply" data-month="November"><p class="fave-kicker">Your turn</p><h2>What are you loving this month?</h2><form id="fave-form" novalidate><p class="fave-hint">Fill in as many or as few as you like.</p><div class="fave-fields"><div class="field"><label for="fv-workout">A Workout/Class</label><input id="fv-workout" name="workout" data-label="A Workout/Class" placeholder="A class, a routine, a run" maxlength="300"></div><div class="field"><label for="fv-product">A Product</label><input id="fv-product" name="product" data-label="A Product" placeholder="Something you use every day" maxlength="300"></div><div class="field"><label for="fv-read">Something You Read</label><input id="fv-read" name="read" data-label="Something You Read" placeholder="A book, an article, a newsletter" maxlength="300"></div><div class="field"><label for="fv-food">A Food/Drink</label><input id="fv-food" name="food" data-label="A Food/Drink" placeholder="Your go-to order or recipe" maxlength="300"></div><div class="field"><label for="fv-spot">A Local Spot</label><input id="fv-spot" name="spot" data-label="A Local Spot" placeholder="A restaurant, café or shop near you" maxlength="300"></div><div class="field"><label for="fv-habit">One Small Habit</label><input id="fv-habit" name="habit" data-label="One Small Habit" placeholder="Something that’s working for you" maxlength="300"></div></div><div class="field-pair"><div class="field"><label class="visually-hidden" for="fv-first">First name (optional)</label><input id="fv-first" name="first" placeholder="First name (optional)" autocomplete="given-name" maxlength="40"></div><div class="field"><label class="visually-hidden" for="fv-email">Email (optional)</label><input id="fv-email" name="email" type="email" placeholder="Email (optional)" autocomplete="email" maxlength="120"></div></div><label class="reply-quote"><input type="checkbox" name="quote" value="yes"> It’s okay to feature my pick (first name only) in a future edition</label><p id="fv-error" class="field-error" role="alert"></p><button class="button contact-send" type="submit">Send my favorites</button></form></div>`},
  {id:'winter-arc-planner',category:'Wellness',title:'Build Your Own VIRI Winter Arc',titleLines:['Build Your Own','VIRI Winter Arc'],img:'tool-planner-cover.jpg',leadImg:'tool-planner-lead.jpg',author:'Margaret Cole',date:'2026-11-10',desc:'A one-minute quiz for your own winter plan.',body:`<p>After sharing <a href="#/read/winter-arc">how I’m starting my winter arc</a>, I wanted to make it easier for you to build your own. So I made a planner for it.</p><p>Answer a few quick questions about what you want this winter to be about, and you’ll get a one-page plan: a weekly rhythm, three anchor habits, a goal for each month, and a closing ritual for the last day. Save it, print it, and come back to it whenever a week gets away from you.</p><div class="arc" id="arc-tool"><p class="arc-label">Loading the planner…</p></div><p>There will be weeks that don’t go to plan, and that’s okay. The goal is progress and consistency, not perfection.</p>`},
  {id:'side-project-full-time',pull:'The people were there; I just didn’t know how to reach them.',category:'Career',title:'How to Start a Side Project While Working Full-Time',titleLines:['How to Start a Side Project','While Working','Full-Time'],img:'side-project-cover.jpg',author:'Margaret Cole',date:'2026-11-06',desc:'What I’ve learned building VIRI around a 9-to-5.',body:`<p>Two months ago, the idea came to me while I was out grabbing coffee with a close friend: “I’ve got it, a social media platform that connects you to people in your workout classes.”</p><p class="prose-break">Graduating college and moving to a new city is a period of life filled with extreme change and many unanswered questions. Will I like my job? What if my apartment has problems? How do I choose the right health insurance plan? Why is everything so expensive? And on top of all that, how do I actually make long-lasting adult friendships?</p><p>This last question was one that I grappled with internally for months. Thankfully, I found a group very early on, and we hung out every week. That was, until I actually settled into the demands of my job and had to balance <a href="#/read/first-marathon-recap">marathon training</a> on top of it. While I was with my friends, my mind constantly wandered to thoughts like, <em>What time do I have to leave to get home early enough to wake up and run?</em> I had so many competing priorities that it was impossible to be present, even when I was physically in the same room as them. And so I slowly started drifting away from the group to prioritize my training.</p><p>There was, however, one way of hanging out with friends that worked with my schedule: going to workout classes together. Long story short, this worked for about a month, until our ClassPass trials ran out of classes that fit both of our schedules.</p><p>So I was back to square one. A few days later, the idea hit me. Even in the 5 a.m. and 6 a.m. classes I took, the room was always full, usually with women who looked to be about my age and who clearly had the motivation to get up early and work out, just like I did. The people were there; I just didn’t know how to reach them. Hence the social media platform, because in today’s age, that’s how we connect.</p><p>I knew my idea had potential; I just had to act on it. The only minor problems were that I had no idea how to build a website, and I had to work around my 9-to-5. Which brings me to step one.</p><h2>1. Find your hours</h2><p>I knew that if I was actually going to make my idea a reality, I had to dedicate a lot of time to it. It couldn’t just be something I worked on passively when I felt like it. It had to be a priority that I intentionally built into my schedule. So before anything else, I blocked the time on my calendar and held myself accountable to it: 60 hours a month, or roughly 2 hours a day. It might sound like a lot, but for any venture to really take shape, I think this is the bare minimum.</p><p>I didn’t just set a monthly goal; I also built a tracker that I’d go into every day to log how much time I’d spent on VIRI. If my hours were lagging at the end of a given week, I knew that something needed to change, or that I had to spend more time on it the next day.</p><h2>2. Start small: pick one goal for the first month</h2><p>Starting a side project can be very overwhelming at first. It seems like there are a million things to do, and they’re all pulling you in different directions. I experienced this quite often in the early stages of building VIRI. I could build the website, figure out the revenue plan, grow VIRI’s social media presence, write articles; the tasks were endless. Some days I would look back on three hours of work and realize I hadn’t made any actual progress, because I didn’t have a clear sense of direction.</p><p>I realized that if I wanted to make real progress, I had to pick one specific goal to work toward in the first month, which for me was launching the website. With a clear sense of direction, I was infinitely more productive with my time. Each day when I sat down to work on VIRI, I knew exactly what still needed to be done.</p><h2>3. Use tools that save time</h2><p>When I came up with the idea for VIRI, I didn’t know the first thing about building a website. I literally had no clue where to even start. I knew my boyfriend had built a simple website before, so I told him my idea and asked what the easiest way to build VIRI would be. I shouldn’t have been surprised, but the answer was AI tools. And so Claude quickly became my best friend.</p><p>Starting an independent venture takes an incredible amount of time, so finding tools that help you build more efficiently is crucial to your success.</p><h2>4. Protect your energy</h2><p>This has been absolutely key to my progress with VIRI. I could choose to work on VIRI for hours into the night, or swap out less important priorities for a little extra work, but setting boundaries is essential to long-term success. Without limits, you burn out, and then both the project and your job suffer. So I have intentionally held on to my healthy habits while building VIRI, which means that when the clock hits 8 p.m., I close my computer, and I never swap a workout for VIRI work. Because I’ve kept my other priorities and a healthy balance, I have never dreaded VIRI. It’s still something I’m excited to work on every morning.</p><p class="prose-break">Even when progress is slow, I still choose to build, to write, and to post. VIRI allows me to keep learning and growing, which, at the end of the day, is all you can really ask of a side project. So here are a few things to remember as you start your own:</p><ul><li><strong>Progress isn’t just measured in numbers.</strong> The skills you build, the confidence you gain and having something that’s yours count too.</li><li><strong>It changes how your workday feels.</strong> A side project can make a 9-to-5 feel less like your whole identity.</li><li><strong>Small steps add up.</strong> Sometimes you have to step back to realize how much progress you’ve made.</li></ul><p>So if there’s an idea sitting in your notes app right now, consider this your sign to block off the hours and start. Your first month doesn’t have to be perfect. It just has to happen.</p>`},
  {id:'books-changed-how-i-think',pull:'None of these books handed me a perfect plan for my 20s.',category:'Lifestyle',title:'Books That Changed How I Think',titleLines:['Books That Changed','How I Think'],img:'books-library-cover.jpg',author:'Margaret Cole',date:'2026-11-05',desc:'The books that changed how I see my 20s.',body:`<p>It almost seems like a canon event that at some point in your 20s, you’ll hit a phase where you become obsessed with self-help books. I went through this phase almost a year ago, but I’ve recently had a renewed appreciation for the genre, perhaps sparked by some of my <a href="#/read/winter-arc">winter arc</a> goals. So today, I’m sharing a few of my favorite books that changed how I think.</p><h2>1. The Defining Decade by Meg Jay</h2><figure class="prose-figure is-book"><img src="${A}book-decade.jpg" alt="The cover of The Defining Decade by Meg Jay." loading="lazy" width="560" height="839"></figure><p>If you read any book on this list, let it be this one. It was recommended to me by a connection I made during one of my internships. I put off reading it for several months, until it came time to start looking for jobs and I thought it might be a good strategic decision to read a few chapters before reaching back out. Once I picked it up, I literally could not stop reading. If you’re in your 20s, regardless of how successful or lost you are, this book is for you. My only regret is that I didn’t read it sooner.</p><p>Jay argues that 80% of life’s most defining moments happen by about age 35. The book is broken up into three sections (work, love, and the brain and the body), and throughout, she outlines some of the most crucial decisions you should be thinking about now, in your 20s. This book genuinely changed my life. It made me much more proactive in my decisions and forced me to seriously think about the future.</p><h2>2. Outliers by Malcolm Gladwell</h2><figure class="prose-figure is-book"><img src="${A}book-outliers.jpg" alt="The cover of Outliers by Malcolm Gladwell." loading="lazy" width="560" height="841"></figure><p>This book is less about what you can do to change your life and more about reframing how you view success and successful people. Gladwell argues that there is no such thing as being self-made, and that the world’s most successful people, teams, and businesses were the beneficiaries of hidden advantages. It’s also where I was introduced to the 10,000-hour rule, the idea that true expertise takes roughly 10,000 hours of practice, which has changed how I see my own growth.</p><h2>3. The Power of Habit by Charles Duhigg</h2><figure class="prose-figure is-book"><img src="${A}book-habit.jpg" alt="The cover of The Power of Habit by Charles Duhigg." loading="lazy" width="560" height="869"></figure><p>This book is about the science behind habit formation. Through case studies, Duhigg explores how we, as individuals, can change our habits, and how organizations can change their habits and culture as well. The examples are engaging and easy to follow, making for a great read. Beyond my own routines, it changed how I think about organizational culture and decision-making.</p><h2>4. Stolen Focus by Johann Hari</h2><figure class="prose-figure is-book"><img src="${A}book-focus.jpg" alt="The cover of Stolen Focus by Johann Hari." loading="lazy" width="560" height="851"></figure><p>This book is about the collapse of the human attention span and our inability to concentrate. Hari defines 12 factors impacting focus, such as the way algorithms are built, our diets, pollution, and stress. Each factor is relevant today and can be acted upon. It gave me a much deeper understanding of the social media algorithm and helped me break my scrolling habits.</p><h2>5. Change Your Environments by Eric Berg</h2><figure class="prose-figure is-book"><img src="${A}book-env.jpg" alt="The cover of Change Your Environments by Dr. Eric Berg." loading="lazy" width="560" height="837"></figure><p>This was a very recent read, but I’m already implementing changes from it in my own life. Berg writes about 9 factors in our modern environment that work against our health. The book is designed to be used as a tool based on your own areas for growth, so it’s meant to be read out of order. It’s short, succinct, and actionable, and it’s helped me make small habit changes that have improved my sleep, recovery, and overall health.</p><p>None of these books handed me a perfect plan for my 20s. What they gave me is a better way of thinking about the life I’m already living. If a book has changed how you think, I’d love to hear about it, because my reading list could always use another.</p>`},
  {id:'done-romanticizing',pull:'Why should living a balanced, fulfilling life have to feel like a trend to hop on?',category:'Wellness',title:'I’m Done Romanticizing and Optimizing My Life',titleLines:['I’m Done Romanticizing','and Optimizing My Life'],img:'romanticizing-cover.jpg',author:'Margaret Cole',date:'2026-11-01',desc:'Why I’m logging off the latest trend.',body:`<p>As we all know, social media is an echo chamber, and mine has been shouting from the rooftops for months:</p><blockquote class="prose-quote"><p>“A Day in My Life Romanticizing the Little Things”</p><p>“10 Ways to Optimize Your Morning Routine”</p><p>“Ways to Romanticize Your Life This Fall”</p><p>“Looksmaxxing as a Corporate Girl”</p><p>“Glow Up in 3 Months”</p></blockquote><p>And on and on and on. And these aren’t just Instagram trends. I tried to escape the noise by going to Substack instead, because surely the content there would feel more enriching. Somehow, it was almost worse. Almost every single article I came across was a step-by-step guide promising to fix your life in 90 days.</p><p>And don’t get me wrong: since I started writing for The VIRI Edit, I have absolutely fallen into the trap of giving quick life advice. But this morning, when I sat down to figure out what my next article would be, I scrolled through Instagram and Substack looking for inspiration and almost immediately logged off in frustration.</p><p>I’m officially done romanticizing and optimizing my life. Okay, now you might be thinking to yourself, <em>but aren’t these practices inherently good for you?</em> To which I would reply: to an extent, yes, they are.</p><p>I’m getting ahead of myself. Let’s first establish what these terms even mean. Romanticizing your life is choosing to treat ordinary moments with attention and appreciation. In practice, this often means making small rituals feel intentional. On social media, this can take the form of:</p><ul><li>Lighting a candle while you make dinner</li><li>Journaling and meditating first thing in the morning</li><li>Slicing lemons to put in your water</li><li>Doing a slow, multi-step skincare routine</li></ul><p>The whole idea is that you’re giving added attention to the little things that can make your life feel more pleasant. Sounds nice, right?</p><p>All right, now a quick rundown of optimization. Optimizing your life has become a trend that focuses on deliberately improving how you use your time, energy and resources to get more of what you value with less waste. Where romanticizing is about how you <em>experience</em> your days, optimizing is about how you <em>structure</em> them. In practice, optimizing may look like:</p><ul><li>Creating systems and routines</li><li>Tracking and measuring things like your sleep, your budget and how you spend your time</li><li>Cutting friction by saying no to commitments that drain you or by habit stacking</li></ul><p>On their own, romanticizing and optimizing parts of your day can add great value to your life. However, it’s the superficial, performative side of these trends that has frustrated me to no end. Why should living a balanced, fulfilling life have to feel like a trend to hop on? Instead of romanticizing your November, why can’t you just find routines that work for you and stay consistent with them?</p><p>Trends often lead us to take action for the wrong reasons. Most of the time, this is fairly harmless. Say polka dots start trending, and all of a sudden you subconsciously decide, “Hey, I think polka dots are cute,” so the next time you walk by Urban Outfitters, you buy that $25 polka dot top (definitely not based on a true story). Spending a few extra dollars here and there on an internet trend isn’t the end of the world, but to me, there’s a big difference between that kind of trend and the trend of romanticizing and optimizing your lifestyle.</p><p>These trends get at a much deeper issue: your fundamental values and priorities. If you’re really going to transform your lifestyle, perhaps by waking up early, exercising, reading and meditating, it should be because each of these practices ties to a greater goal or reason for being, <em>not</em> because @wellnessgirly123’s routine looks so aesthetic.</p><p>Your goals and values are sacred. They deserve far more time and reflection than a trend could ever give them. With trends, we often operate on autopilot, but our goals and routines should be intentional.</p><p>All of this is to say: yes, there are undoubtedly parts of my life that I romanticize and have worked to optimize, but that’s because they help me reach a bigger dream or goal. So yes, I do wake up at 5 a.m. and exercise. Yes, I do sit down to do deep work and read after lighting a candle and putting on eye patches. And yes, I do have systems and tracking for all of it. But each of these practices has taken months, if not years, to develop, and they all serve a greater purpose than following a trend.</p><p>So the next time you start reading a self-help article with 10 ways to romanticize your life this fall, really ask yourself: <em>Do these practices align with my larger goals and values?</em> If the answer is yes, light the candle. If it’s no, you have my full permission to log off and just live your life, no trend required.</p>`},
  {id:'dc-long-run-route',pull:'As beautiful as the National Mall is, running in a rectangle for hours on end is not fun.',category:'Fitness',title:'How to Run Your Way Through Washington, D.C.',titleLines:['How to Run Your Way','Through Washington, D.C.'],img:'dc-run-cover.jpg',author:'Margaret Cole',date:'2026-10-30',desc:'My favorite 21-mile tour of D.C.',body:`<p>Hey runners, if you live in Washington, D.C., or plan to visit, save this article and come back to it before your next long run. Over the past six months, I ran almost 1,000 miles in D.C. while training for the Marine Corps Marathon. Along the way, I had to get creative with my long runs because, as beautiful as the National Mall is, running in a rectangle for hours on end is not fun. So come with me as I take you on the best long run you’ll experience in D.C.</p><p>I used Trail Router to build the map below. The entire route is 21 miles, which you could use for your longest run if you’re marathon training, but feel free to adjust any part of it to your needs.</p><figure class="prose-figure is-wide"><img src="${A}dc-run-map.jpg" alt="A map of the 21.13-mile route, looping from the National Mall around Hains Point and the Tidal Basin, north through Georgetown to Rock Creek Park, and back across the river along the Mount Vernon Trail." loading="lazy" width="1200" height="1011"></figure><h2>The National Mall</h2><p>Start outside the Federal Triangle Metro stop and run up Madison Drive toward the Capitol. On the left side of the Capitol, you’ll climb a little hill, but once you’re in front of the building, the view is absolutely worth it.</p><figure class="prose-figure is-portrait"><img src="${A}dc-run-capitol.jpg" alt="The Capitol dome and its white marble steps against a clear blue sky." loading="lazy" width="999" height="1333"><figcaption>View from in front of the Capitol Building</figcaption></figure><p>After you’ve gotten your obligatory Capitol picture, run along 1st Street, where you’ll pass the Supreme Court and the Library of Congress, before looping back along Jefferson Drive toward the Washington Monument.</p><div class="prose-pair"><figure class="prose-figure"><img src="${A}dc-run-supreme-court.jpg" alt="The columned front of the Supreme Court under a cloudy sky, with white flowers in the foreground." loading="lazy" width="999" height="1333"><figcaption>The Supreme Court</figcaption></figure><figure class="prose-figure"><img src="${A}dc-run-library-of-congress.jpg" alt="The wide stone staircase and ornate facade of the Library of Congress." loading="lazy" width="999" height="1333"><figcaption>The Library of Congress</figcaption></figure></div><p>Once you reach the Washington Monument, which should be around mile 3, take a picture and then head left toward Hains Point.</p><figure class="prose-figure is-portrait"><img src="${A}dc-run-washington-monument.jpg" alt="The Washington Monument rising above green trees against a bright blue sky." loading="lazy" width="999" height="1333"><figcaption>The Washington Monument</figcaption></figure><h2>Hains Point</h2><p>This might just be the most blissful part of your whole run. Watch the golfers on your right and the water on your left as you jog past all the other serious runners in the city. The loop itself is roughly 3 miles, and I’ll often do multiple laps if I want to stay relatively close to my apartment.</p><figure class="prose-figure is-portrait"><img src="${A}dc-run-hains-point.jpg" alt="A tree-lined road and running path at Hains Point, with the water just visible on the left." loading="lazy" width="999" height="1333"><figcaption>Hains Point</figcaption></figure><h2>The Tidal Basin and the Lincoln Memorial</h2><p>When you reach the end of the loop, keep going straight under the bridge, and you’ll come out facing the Tidal Basin. The Tidal Basin is the body of water that’s home to the Jefferson Memorial, the Martin Luther King Jr. Memorial and the Franklin Delano Roosevelt Memorial. You’ll also spot the Washington Monument again across the water.</p><figure class="prose-figure is-portrait"><img src="${A}dc-run-tidal-basin.jpg" alt="Sunrise over the Tidal Basin, with the Washington Monument reflected in the still water." loading="lazy" width="999" height="1333"><figcaption>View from the Tidal Basin. Jefferson Memorial on your right, FDR and MLK Jr. Memorials on your left.</figcaption></figure><p>Now head up toward the Lincoln Memorial to finish your time on the National Mall. By now, you should be somewhere between 7 and 9 miles in.</p><figure class="prose-figure is-portrait"><img src="${A}dc-run-lincoln-memorial.jpg" alt="The Lincoln Memorial lit by early morning sun, seen from across the road." loading="lazy" width="999" height="1333"><figcaption>The Lincoln Memorial</figcaption></figure><h2>Georgetown and Rock Creek Park</h2><p>There are several ways to continue your run from here, and each one is scenic and a great way to add mileage. I have us running north through Georgetown toward Rock Creek Park (dots 8, 9 and 10 on the map). I had actually never run in Rock Creek Park until the Marine Corps Marathon, but it was absolutely beautiful, and I’ll be adding it to my future long runs, which is why it’s included here. The entire trail is lined with trees, and you feel like you’re running through a forest. Once you reach a point where you’d like to turn around, head south back toward the Mall. You’ll run through several fun areas on the way.</p><h2>Kalorama, Dupont Circle and Foggy Bottom</h2><p>You’ll first run through Kalorama, arguably the nicest neighborhood in D.C. and home to the Obamas, Jeff Bezos and many other political and business figures. Then you’ll run down through Dupont Circle. If you’re doing your long run on a Sunday, this is a great place to stop at the farmers market and grab a bagel or coffee before continuing. Next, you’ll head down through Foggy Bottom. By now, you’ll likely be somewhere between 12 and 15 miles into your run.</p><h2>The Mount Vernon Trail and Theodore Roosevelt Island</h2><p>You can stop here, since you’ll be close to the Mall again, or you can add one more stop: the Mount Vernon Trail. To get to the trail, cross the Arlington Memorial Bridge, turn left and take the little loop. If you go north, it’ll take you toward the Theodore Roosevelt Memorial. If you go south instead, you’ll be running toward Hains Point again.</p><figure class="prose-figure is-portrait"><img src="${A}dc-run-mount-vernon-trail.jpg" alt="A paved trail with a yellow center line running along the grass beside the Potomac." loading="lazy" width="758" height="1333"><figcaption>Mount Vernon Trail</figcaption></figure><p>Let’s say you go north. Continue along the trail past the Theodore Roosevelt Bridge, and you’ll see a footbridge on your right that takes you to Theodore Roosevelt Island. The island feels like something out of a fairy tale. Take a minute to explore, and when you’re ready to leave, head north until you reach the Key Bridge, which will take you back into D.C.</p><h2>The finish</h2><p>You’ll finally end your run along the Georgetown waterfront, which you can follow east until you get back to your starting point.</p><p>Congrats! You just explored most of D.C. and completed your longest run of marathon training!</p><p>Let me know what other stops you would add to this route, and I’ll try them out on my next long run.</p>`},
  {id:'winter-arc',pull:'The goal is progress and consistency, not perfection.',category:'Wellness',title:'How I’m Starting My Winter Arc',titleLines:['How I’m Starting','My Winter Arc'],img:'winter-arc.jpg',author:'Margaret Cole',date:'2026-10-28',desc:'My plan for staying consistent all winter.',body:`<p>As the days get shorter and the weather gets cooler, it gets harder to keep the habits we built during the warm summer months. This is where the winter arc comes in. A winter arc can take many forms, but at its core, it’s a commitment to staying consistent and accountable to your goals through the colder months. Some people embrace it by starting a fitness challenge like 75 Hard; others take a more holistic approach, simply redefining their priorities and committing to them.</p><p>Having finished my <a href="#/read/first-marathon-recap">first marathon</a> just a few days ago, I see my winter arc taking the holistic route: prioritizing recovery and maintaining my fitness before my London Marathon training block begins in mid-December. Here’s how I’m actually starting mine.</p><h2>Defining my priorities</h2><p>This is something I’ve spent the last several months reflecting on. Graduating from college and starting a 9-to-5 makes you hyper-aware of how little time there is outside of work. If you want to be happy, you pretty much have to define your priorities and intentionally set time aside for them. Mine fall into seven buckets:</p><ul><li>Fitness</li><li>Career</li><li>Nutrition</li><li>Rest and recovery</li><li>Reading and learning</li><li>Entrepreneurship</li><li>Relationships</li></ul><p>That might look like a lot of buckets, but ask yourself this: if there were more hours in the day, what would my perfect day look like? The question lets you think aspirationally. To keep it grounded in reality, picture your perfect <em>weekday</em>, and account for however much time you’d usually spend working.</p><p>For me, that day looks something like this:</p><ol><li>Wake up at 5 a.m.</li><li>Hydrate, have a little caffeine, and eat a pre-run snack</li><li>Go on a 5-mile run</li><li>Stretch, shower, do a full skincare routine with eye masks, and get ready for work</li><li>Spend an hour on entrepreneurial work (writing an article for VIRI, website planning, etc.)</li><li>Walk to work and call a loved one on the way</li><li>Work 9 to 5</li><li>Walk home</li><li>Make dinner</li><li>Read or take a class for about an hour</li><li>Go to sleep by 8:30 or 9 p.m.</li></ol><h2>Setting my intentions</h2><p>The funny thing is that this schedule isn’t much different from how I already spend my days. There are just a few pieces I need to be more intentional about, and figuring out what those pieces are is how I’ll build my winter arc. The ones I want to spend more focused time on are my entrepreneurial work, my relationships, cooking, and reading and learning.</p><p>Now it’s time to set an intention for each priority, with extra attention on the areas I want to improve:</p><h3>Fitness</h3><p>Run three days a week, take fitness classes two days a week, and start a weightlifting routine about once a week.</p><h3>Career</h3><p>Work proactively: spot potential problems and solve them before they take shape, and build systems that help the firm run better and grow. If I do all of this well, I should earn my bonus and a promotion.</p><h3>Nutrition</h3><p>Meal prep every week, balancing carbs, protein, and vegetables. Cook dinner for myself two to three times a week. Avoid processed food and too much caffeine. Drink about 50 ounces of water a day.</p><h3>Rest and recovery</h3><p>Get eight hours of sleep every night. Stretch after every workout, no matter how easy it felt.</p><h3>Reading and learning</h3><p>Read every day, including the news, and finish at least one book a month. Explore graduate programs and online classes, and make an enrollment plan before January.</p><h3>Entrepreneurship</h3><p>Publish two to three articles a week and post on social media weekly.</p><h3>Relationships</h3><p>Call loved ones every week and make plans with friends about once a week.</p><h2>Creating a structured action plan</h2><p>Defining your goals is fairly easy; putting them into practice is what takes work. You know yourself best, so ask yourself: when have I successfully changed a habit? Really think about it. How did you actually change your behavior? Was it because you made a verbal commitment and didn’t want to break your word? Was it because you wrote the goal down and checking it off kept you motivated? We’re all motivated differently. Over time, I’ve learned that external accountability and systems I can measure are what help me stick to my goals.</p><p>Knowing that, it’s time to decide how I’ll actually stay accountable. Here’s the plan, category by category:</p><h3>Fitness</h3><ul><li>Sign up for workout classes a week in advance.</li><li>Post my runs on Strava and track my weekly mileage.</li><li>Tell my boyfriend my weightlifting goal and have him check in on it once a week.</li></ul><h3>Career</h3><ul><li>Meet with my boss weekly and use his feedback to gauge my performance.</li></ul><h3>Nutrition</h3><ul><li>Block off two hours every weekend for meal prep.</li><li>Make a list before grocery shopping each week.</li><li>Refill my water bottle at work at least twice a day.</li></ul><h3>Rest and recovery</h3><ul><li>My alarm is always set for 5:15 a.m., so I have to be in bed by 8:30 p.m. (I already have this down pretty well, so I don’t need a super structured plan here.)</li></ul><h3>Reading and learning</h3><ul><li>Join a book club, a group commitment to reading one book each month.</li><li>Put one hour on my calendar each week to explore graduate programs and online classes.</li></ul><h3>Entrepreneurship</h3><ul><li>The weekly newsletter keeps me putting out content consistently.</li><li>An action-item spreadsheet with deadlines keeps me on top of my to-dos.</li></ul><h3>Relationships</h3><ul><li>Keep one social event on my calendar each week.</li><li>End every day with zero unread texts.</li><li>Set aside one morning a week to call loved ones on my walk to work.</li></ul><p>And with that, my winter arc is planned. There will be weeks that don’t go according to plan, and that’s okay! The goal is progress and consistency, not perfection. Happy goal setting!</p><p class="prose-break"><strong>Want to build your own?</strong> I made a one-minute <a href="#/read/winter-arc-planner">VIRI Winter Arc planner</a> that turns your goals into a one-page plan for the rest of the year.</p>`},
  {id:'first-marathon-recap',pull:'If I wanted to cross that finish line, I had to pick myself back up, endure the heat and run anyway.',category:'Fitness',title:'I Ran a Marathon. Here’s How It Went.',titleLines:['I Ran a Marathon.','Here’s How It Went.'],img:'first-marathon-shadow.webp',author:'Margaret Cole',date:'2026-10-26',desc:'Six months of training came down to one day.',body:`<p>I ran my first marathon on Sunday.</p><p>Even typing that feels strange. After six months of training and telling everyone my goal, the idea of running a marathon had started to feel almost ordinary. When you work toward something for that long, the excitement is bound to fade a little, and even if you’ve never run a marathon, I’m sure you know that feeling from something else in your life. So sitting here now, I have to remind myself that finishing a marathon is a remarkable thing, and one worth writing about.</p><h2>Where it started</h2><p>I’ve been a runner for most of my life. When I was little, my dad would take my brother and me to the park every Saturday morning, and the three of us would race around the perimeter: 5 kilometers, or 3.1 miles. At the time, I resented those Saturday mornings. Looking back, they were the first time I learned the value of discipline. Once we’d pushed through our chilly morning run, the rest of the weekend was ours.</p><p>Despite that love-hate relationship, I kept running competitively for the next ten years, right up until I graduated from high school. By then, the farthest I had ever run was 10 kilometers (6.2 miles), and I had no intention of ever going farther.</p><p>In college, running became an easy way to stay in shape, but I never had a real goal in mind. That changed in January 2026, the spring of my senior year. Over winter break, I’d been thinking about resolutions for the new year, and “go to the gym consistently” or “stay in shape” felt too vague to ever actually achieve. If I really wanted to better myself, I needed a lofty goal I could work toward every single day. So I decided to train for a half marathon.</p><p>Long story short, I finished it (and accidentally ran several more half marathons in training along the way), and in the process, I fell back in love with running in a way I hadn’t since I was a kid. Two days after the race, I signed up for a full marathon.</p><h2>The training</h2><p>I signed up for the Marine Corps Marathon on April 20, which gave me 27 weeks to train. Compared to most marathon plans, that was more than enough time to show up on race day fully prepared. What I didn’t account for was that most of that training would happen during a scorching summer in Washington, DC.</p><p>Runna’s custom marathon plan became my bible. For the first month and a half, I followed every workout to a T, speed sessions included, and I watched my VO2 max climb on my phone, along with my confidence. Then, in mid-June, I failed my first workout. As the summer got hotter and my pace got slower, I kept struggling. Run after run, I stopped early from exhaustion. My speed sessions turned into easy runs. Soon enough, five days of running a week became four.</p><p>By August, I finally realized the only way out was through. If I wanted to cross that finish line, I had to pick myself back up, endure the heat and run anyway. So I committed to fixing my routine (more on that <a href="#/read/september-reset">here</a>). I started saying no to evening plans, going to bed at 8:30pm and fueling properly before <em>and</em> after my runs. My runs didn’t get any easier, but I knew consistency was what would get me to race day. For the next two months, I woke up at 5:30am, put on my running clothes before I could talk myself back into bed, and did the hard work, even when it meant coming home dripping with sweat every morning.</p><p>There were still plenty of mornings when I fell short of the distance I was supposed to run, or swapped my run for a cycling class, but I knew I was still building something that would carry me on race day. A few weeks out, I completed two 20-mile long runs. Right after each one, I probably would have told you I’d just gotten lucky and had “no idea” how I finished. Looking back, it was the mental grit I’d built training through the summer heat that kept me going.</p><p>One of those 20-milers, three weeks before the race, was the defining moment of my training: the moment I finally believed I could run the full 26.2. I meant to take my usual long-run route, but about three miles in, I took a wrong turn. Instead of doubling back, I just kept going. The scenery was just as nice: trees on the cusp of turning for fall, a paved trail, and plenty of people who looked like they might be running the Marine Corps Marathon in three weeks, too. The route threw a series of never-ending rolling hills at me that I hadn’t seen on any other long run, but the novelty of somewhere new, and the podcasts I’d queued up to distract myself, carried me all the way to the end.</p><h2>Race day</h2><p>By race day, I had run roughly 800 miles in 27 weeks. For months, I had known exactly what I’d be wearing, which gel I’d take and when, the music and podcasts I’d listen to, where my family and friends would be standing, and which miles of the course, according to dozens of reviews, were the hardest. My training had its ups and downs, but I knew I was about as prepared as I could be.</p><figure class="prose-figure"><img src="${A}marathon-start-line-hq.jpg" alt="Looking down at my white running shoes and red shorts, with my race bib pinned on, among other runners at the start." loading="lazy" width="1300" height="1267"><figcaption>Moments before the start, in head-to-toe firecracker red</figcaption></figure><p>Since this was my first marathon, finishing was goal enough, but I had loosely set a time goal, too: on a perfect day, I’d be ecstatic with a 3:35 (about 8:10 per mile) and satisfied with a 3:45 (about 8:35 per mile).</p><p>I lined up near the 3:30 pacer, not because I planned to run a 3:30, but because I figured I wouldn’t have to weave around as many people. The gun went off at 7:20, and to my surprise, we started shuffling forward almost immediately. The ten-minute gap I’d expected between the first corral and mine turned out to be two. I nearly forgot to start my watch, and my music still wasn’t set up when I crossed the start line. But I was running with the crowd. The race had started, and it was time to put my training to the test.</p><p>On every long run, I had practiced taking the first several miles well below race pace, so I’d always have enough left in the tank for the final two-thirds. I knew I had to do the same on race day if I wanted to make it to the end.</p><p>So I started slow, letting it sink in that I was about to run nonstop for more than three hours. In the blink of an eye, I reached the first mile marker, and when I glanced at my watch, I was alarmed to see I was more than a minute per mile faster than I’d planned. After a moment of panic, I made myself slow down. If I could treat the first five or so miles as a proper warm-up, I knew I could fly in the second half.</p><p>The energy of the crowd was incredible. I had assumed most of the course would be quiet, since so much of the route is out of the way, but within minutes, thousands of people lined the streets with signs, cheering. My adrenaline was higher than I ever could have imagined, and I had to fight it to save my energy. Every mile marker seemed to arrive within seconds, and despite my best efforts to hold back, I kept speeding up. My head knew I couldn’t sustain that pace, but my body felt amazing. By mile 13, the halfway point, I was effortlessly clicking off 7:40 miles. I looked down at my watch and realized I had just beaten my half marathon PR by four minutes.</p><p>Not good.</p><p>It was time to take this “slowing down” thing seriously, because if it didn’t happen by choice, it would happen by force within the next few miles.</p><p>Sure enough, by mile 17, I was gassed. The crowds were still amazing, but it was clear the last nine miles would be a battle. Luckily, my family and friends were spread out between miles 17 and 19, which gave me just enough of a boost to push through the pain. After mile 19, though, I wouldn’t see a familiar face until the finish.</p><p>My dad handed me a water bottle right before the most notoriously difficult part of the course: the 14th Street Bridge, roughly two miles of highway in direct sun. No spectators are allowed, so all you have are your own thoughts and the sight of runners, one after another, slowing to a walk. Several minutes into that excruciating stretch, my watch buzzed: 10% battery remaining. My heart sank. I still had six miles to go, and there was no way my watch would make it to the finish.</p><p>Over and over, negative thoughts crept in, telling me the only way I’d make it was to walk. Fighting them felt nearly impossible, until I remembered I had planned for exactly this moment. Once my thoughts started to overwhelm me, I would switch my headphones from music to a podcast to drown out the noise. So I did. All I had to do was listen to the voices in my ears, and I’d be at the finish line in less than an hour. (Oh, and of course I started recording the rest of my run on Strava, because what was the point of any of this if I couldn’t post about it afterward? Kidding.)</p><p>The negative thoughts kept coming back every few minutes, but each time, I told myself to just listen to the podcast and run to the next water station. Somehow, I made it to mile 22. Only four to go. As the pain grew and my legs got heavier, the crowds started to come back.</p><p>Mile 23. I looked down to check my pace, and right on cue, my watch died. I had less than three miles left: somewhere between 20 and 30 more minutes of running. By then, 3:35 was out the window. All I hoped for was not to DNF.</p><p>Mile 24. Only two left. Everyone around me looked like they were in agony, but most of them were still running. If I could keep pushing a little longer, I’d be done. Mile 24 went on forever. At one point, I couldn’t remember whether I’d already passed mile 25 and somehow missed the marker. Then, out of the corner of my eye, I saw it: mile 25. I knew I would make it. There was no world in which I’d walk this close to the finish, so I kept running.</p><p>At mile 26, all that stood between me and the end was one short hill. When the sign came, it was time to empty the tank. I picked up the pace as much as my body would let me and braced myself for the climb. With the finish line in sight, I spotted the race clock, which, remember, was running two minutes ahead of my actual time. It read 3:34:20.</p><p>It took me a second to register. Unless I collapsed in the next two minutes, I was going to beat my goal, by some miracle. I watched the clock tick toward 3:35 and, with my last ounce of energy, crossed the finish line just as it hit 3:35:02. With my watch dead, I didn’t know my exact time, but I knew it was faster than my loftiest dreams for this race. Holding back tears, I took a water from the nearest Marine, and then a medal was placed around my neck.</p><h2>What’s next</h2><p>Just like everyone said it would be, the marathon was the hardest thing I’ve done in my 23 years. It was also the most fulfilling. Choosing to keep running when every voice in my head was telling me to stop is something I’ll remember for the rest of my life. The marathon showed me how strong I really am, and I get to carry that confidence into every hurdle that comes next.</p><p>Funnily enough, my fate was sealed before I ever ran Marine Corps: a few months ago, I signed up for the 2027 London Marathon through a charity spot. A risky decision? Perhaps. But this race proved it was the right one. As I start my next training block, my eyes are set on running a Boston qualifying time in London next April. Some might call that a lofty goal. I see it as a new chance to prove what more I’m capable of.</p>`},
  {id:'holiday-gift-guide',pull:'Gels get expensive and run out faster than you’d expect, which might make this the most underrated gift on the list.',category:'Lifestyle',title:'VIRI’s Holiday Gift Guide for the Fitness Girl in Your Life',titleLines:['VIRI’s Holiday Gift Guide','for the Fitness Girl','in Your Life'],img:'holiday-gifts.webp',author:'Margaret Cole',date:'2026-10-21',desc:'Gift ideas for every kind of fitness girl.',body:`<p>Premature? Perhaps. But before you know it, the holiday season will be upon us, and if you like to get ahead of the game like I do, now is the time to start thinking about gifts: for the people you love, and for yourself. Here is VIRI’s guide to the perfect gift for the fitness-focused friend, family member or significant other in your life.</p><div class="gift-index"><p class="gift-index-label">In this guide</p><ol><li><span>For the runner girly</span><em>4 ideas</em></li><li><span>For the gym girly</span><em>3 ideas</em></li><li><span>For the 10,000-steps-a-day queen</span><em>3 ideas</em></li></ol></div><h2>1. For the runner girly</h2><p>When I started long-distance running, I thought I’d picked the cheapest sport there was. To an outsider, all you need is a good pair of shoes. I quickly learned that wasn’t the case: the expenses pile up fast. If you want to make your runner girly’s year, here are a few things they’d probably love.</p><div class="gift-list"><div class="gift-item"><span class="gift-no">01</span><div><p class="gift-name">Electrolyte powder</p><p>Liquid I.V. works great, but there are plenty of cuter, more flavorful options, like LMNT, Nuun, Ultima and Skratch.</p></div></div><div class="gift-item"><span class="gift-no">02</span><div><p class="gift-name">Running gels</p><p>This one is a little tricky, because most runners have a favorite, but the two most popular brands are Honey Stinger and GU. If you can sneak a peek at their current stash or casually bring it up in conversation, take note and buy them a 5- or 10-pack. Gels get expensive and run out faster than you’d expect, which might make this the most underrated gift on the list.</p></div></div><div class="gift-item"><span class="gift-no">03</span><div><p class="gift-name">A running belt</p><p>Chances are they already have one, but a new one in their favorite color makes every run a little more fun.</p></div></div><div class="gift-item"><span class="gift-no">04</span><div><p class="gift-name">Their favorite form of caffeine</p><p>Coffee pods, beans, ground coffee, energy drinks or energy powder: everyone has their fix. For coffee beans, ground coffee, matcha and cold brew, try Chamberlain Coffee. For energy drinks and powder, Bloom is really popular right now (and delicious). I’ve also been loving UPDATE, co-founded by Kim Kardashian.</p></div></div></div><h2>2. For the gym girly</h2><p class="gift-dek">For the friend whose favorite room is the weight room.</p><div class="gift-list"><div class="gift-item"><span class="gift-no">01</span><div><p class="gift-name">Creatine and pre-workout</p><p>Any serious gym girly loves her supplements. Get them a fun flavor to try before their next session.</p></div></div><div class="gift-item"><span class="gift-no">02</span><div><p class="gift-name">A cute shaker bottle</p><p>The perfect partner for whatever supplement you choose. Most shaker bottles are designed for practicality rather than looks, so find a cute one to make their supplements (and water) more fun. Etsy is a great place to look.</p></div></div><div class="gift-item"><span class="gift-no">03</span><div><p class="gift-name">A new workout set</p><p>Every gym girly loves a matching set. Whenever I wear a cute one, my workout is instantly elevated. If you don’t know their colors or size, a gift card to their favorite activewear brand works too: think Lululemon, Vuori, Athleta, LSKD, Oner Active or Athluna.</p></div></div></div><h2>3. For the 10,000-steps-a-day queen</h2><p class="gift-dek">For the friend who never skips her morning walk.</p><div class="gift-list"><div class="gift-item"><span class="gift-no">01</span><div><p class="gift-name">Ankle or wrist weights</p><p>Amazon and Target have great options for relatively cheap. A pair in their favorite color instantly elevates a morning walk.</p></div></div><div class="gift-item"><span class="gift-no">02</span><div><p class="gift-name">Eye patches</p><p>Every aesthetic morning routine includes a good set of eye patches, and Sephora has plenty to choose from. Lately I’ve been loving the <a href="https://www.sephora.com/product/faded-eye-masks-P507518" target="_blank" rel="noopener">Topicals Faded Under Eye Brightening &amp; Clearing Eye Masks</a> and the <a href="https://www.sephora.com/product/the-depuff-eyespresso-P525806" target="_blank" rel="noopener">Yepoda Depuff Eyespresso caffeine eye patches</a>. The Yepoda patches come 60 to a single jar for $32, so they’re much less wasteful than the usual individually wrapped pairs.</p></div></div><div class="gift-item"><span class="gift-no">03</span><div><p class="gift-name">A hair mask</p><p>A long morning walk is the perfect time to wear a hair mask. Wash it out in the shower when you get home, and enjoy silky hair for the rest of the day.</p></div></div></div><div class="gift-recap"><p class="gift-index-label">The quick list</p><div class="gift-recap-cols"><div><p class="gift-recap-head">The runner girly</p><ul><li>Electrolyte powder</li><li>Running gels</li><li>A running belt</li><li>Their favorite caffeine</li></ul></div><div><p class="gift-recap-head">The gym girly</p><ul><li>Creatine and pre-workout</li><li>A cute shaker bottle</li><li>A new workout set</li></ul></div><div><p class="gift-recap-head">The steps queen</p><ul><li>Ankle or wrist weights</li><li>Eye patches</li><li>A hair mask</li></ul></div></div></div><p>Happy (early) gifting!</p>`},
  {id:'turning-23',pull:'Your friends are worth the 30-minute commute.',category:'Lifestyle',title:'On Turning 23: 23 Things I’ve Learned So Far',titleLines:['On Turning 23:','23 Things I’ve','Learned So Far'],img:'turning-23.webp',author:'Margaret Cole',date:'2026-10-18',desc:'What 23 years have taught me so far.',body:`<p>Birthdays are a time for celebration, but they’re also the perfect time for reflection. A few years ago, I used to joke that 23 would be the year I finally became an adult: my first year out of college, with no more training wheels attached to my life. It’s a strange age. To any high school or college student, you’re so old, but to the working world, you’re a baby. While I still have a lifetime of lessons ahead of me, I can look back and confidently say I’ve learned a lot in my 23 years. Here are 23 of them.</p><p><strong>1. You’ll never know the full story.</strong> Not of the best employee, the worst employee, the person sitting next to you, or the celebrity on the cover of the magazine. Every single one of us has context shaping where we are, how we perform and how we treat others. It’s pointless to compare yourself to anyone when you don’t know the full story.</p><p><strong>2. Stop waiting for the perfect time to start.</strong> There’s no such thing as the perfect time, whether it’s having the difficult conversation with your boss, committing to that fitness challenge or picking up that book. The best time to start was yesterday; the second best is now.</p><p><strong>3. Always try to find the positive.</strong> Negativity is draining, and it drives people away from you. Even in an objectively bad situation, be the light in the room.</p><p><strong>4. Be thankful.</strong> However hard you’ve worked to get where you are, there are always people who supported and helped you along the way. Acknowledge them, and accept that there’s no such thing as being “self-made.”</p><p><strong>5. Start investing earlier.</strong> I waited way too long to start investing my money. Even if you’re confused or worried, start the moment you begin making money.</p><p><strong>6. Prioritize your priorities.</strong> If you say something matters to you, make your actions reflect it. The way you actually spend your time shows what you’re truly prioritizing.</p><p><strong>7. Set ambitious goals.</strong> Turn your outrageous dreams into goals, and you’ll be shocked at how much you can actually achieve.</p><p><strong>8. Open your text messages.</strong> As cool as it may seem to be the person with 1,000 unread texts, people won’t wait around for you forever. Often the busiest, most successful people are the best communicators you’ll meet.</p><p><strong>9. Always have something to look forward to.</strong> Your next vacation, seeing a long-distance friend, or unwinding with your favorite show after work. Hope and optimism are incredibly powerful motivators.</p><p><strong>10. Do the workout.</strong> There are plenty of mornings when I wake up desperately wanting to skip my workout, but heading out the door and finishing it anyway always proves to be the right call. There are a million reasons to work out, but this lesson is about making disciplined decisions.</p><p><strong>11. Listen.</strong> It’s one of the simplest forms of respect you can give someone. Be the one person in the meeting with your laptop closed; it will take you so far.</p><p><strong>12. Stand up for yourself.</strong> I’ve learned this most in friendships. Recognize your self-worth, and stand your ground when the people you consider friends lower your confidence or resent your success and growth.</p><p><strong>13. Remember you don’t “have” to do anything.</strong> Our minds turn activities into obligations we feel we must fulfill. I used to think I “had” to go to every social event, until I realized nobody was forcing me to do anything. In the words of Harvey Specter on <em>Suits</em>, “You always have a choice.”</p><p><strong>14. Drink more water.</strong></p><p><strong>15. If you’re the smartest person in the room, you’re in the wrong room.</strong> Professionally and personally. Surround yourself with people you admire and can grow from. As Jim Rohn famously said, “You are the average of the five people you spend the most time with.”</p><p><strong>16. When one door closes, another opens.</strong> You’ll probably have a moment in your 20s that feels like the end of the world. Your resilience, and your ability to reflect and then move on for the better, will change your life.</p><p><strong>17. Stop making excuses.</strong> Learn to accept when you could have done better. Apologizing and then committing to do better is usually all your boss wants.</p><p><strong>18. Sleep more.</strong></p><p><strong>19. Read more.</strong></p><p><strong>20. The sooner you celebrate your body for what it can do rather than how it looks, the happier you’ll be.</strong> I finally made this breakthrough when I started training for my marathon.</p><p><strong>21. Your health is worth investing in.</strong> I’ve tried to be as responsible as possible with money going into adulthood, but what I spend on my health goals (which also make me happier) has almost always been worth it. That might mean saying yes to the gym membership if you know it will get you out the door every day.</p><p><strong>22. Adult friendships take sacrifice.</strong> We all have packed schedules and are trying to balance too much. After I graduated, I literally had to put time with friends on my calendar or it wouldn’t happen. Your friends are worth the 30-minute commute.</p><p><strong>23. If all else fails, get a kitten.</strong></p>`},
  {id:'first-marathon-guide',pull:'Marathon training is no joke, and it can often feel like a part-time job.',category:'Fitness',title:'VIRI’s Realistic Guide to Training for Your First Marathon',titleLines:['VIRI’s Realistic Guide','to Training for','Your First Marathon'],img:'first-marathon-guide-watch.jpg',author:'Margaret Cole',date:'2026-10-16',desc:'What I’d tell anyone training for their first 26.2.',body:`<p>Twenty-six weeks ago, I started training for my very first marathon, and I’m now only ten days away from race day. These past six months have completely transformed my life, but I didn’t just wake up one morning in April and decide to run a marathon. My training came out of months of research and plenty of trial and error. If you just signed up for your first marathon, or you’re thinking about it, here are a few practical tips to build into your training.</p><h2>1. Set a training timeline, and start earlier than you think you need to</h2><p>Most marathon training plans run 12 to 20 weeks. As a young person with plenty of life plans that were bound to disrupt my training, I decided to train for the full six months before my race. That flexibility has saved me many times. I’ve stayed on track despite multiple vacations, graduating from college, moving to a new city, and plain old off weeks when I didn’t feel like running.</p><p>One of the biggest mistakes first-time marathoners make is starting too close to race day. Then life gets in the way, and they show up underprepared. When you set your timeline, ask yourself: what might disrupt my training before the marathon? One thing many people don’t plan for is getting sick. Build in a one- to two-week cushion for moments like that, so one bad week doesn’t throw off your whole plan.</p><h2>2. Know the different types of runs</h2><p>Once your timeline is set, you can map out your week-by-week schedule. Most first-time marathoners can build their plan around three types of runs:</p><ul><li><strong>Easy runs</strong></li><li><strong>Tempo runs</strong></li><li><strong>Long runs</strong></li></ul><p><strong>Easy runs.</strong> Most experts suggest keeping about 80% of your weekly mileage easy. Easy runs help your body adapt to the higher mileage you’ll build up to over the course of your training, and they’re simply runs at a conversational pace. Some people track their heart rate and try to stay under a certain number; others aim for somewhere between 45 seconds and 2 minutes per mile slower than their race-day goal pace. In my experience, though, the best way to run easy is to truly listen to your body and adjust your pace to how you feel that day. If you start to feel fatigued, out of breath, or are sweating far more than usual, you’re not taking it easy. If you’re running four days a week, keep two or three of those runs easy. My easy runs ranged from 3 to 7.5 miles throughout my training. Yours might look a little different, but that’s a common range.</p><p><strong>Tempo runs.</strong> Tempo runs build speed. If you have a time goal for your marathon, like breaking four hours, they’re a great way to improve your fitness and pace over time. A classic tempo run is a stretch at a “comfortably hard” effort, with an easy warm-up and cool-down on either side; other speed workouts mix short, fast efforts with recovery in between. For many first-time marathoners, a beginner speed workout might be a run-walk pattern repeated a few times. These workouts are easiest on a track or an uninterrupted trail, so you don’t have to stop and start for traffic lights or cars. You can find plenty of tempo workouts online, and let me know if you’d like a VIRI tempo run guide. If you’re running four days a week, I’d include one tempo run. When that feels unsustainable, I keep the mileage I would have run in my tempo workout and turn it into an easy run instead.</p><p><strong>Long runs.</strong> This one is pretty self-explanatory: one run a week, often on the weekend, that’s longer than the rest and builds toward the 26.2 miles you’ll run on race day. Most plans add roughly a mile a week to your long run, depending on the length of the plan and your running background. Most first-time marathoners’ longest run lands somewhere between 17 and 22 miles, and it’s usually recommended about three weeks before the race. Most of your long runs will likely be at an easy pace, but you’ll benefit from running a few of them at your race-day pace. You can also build a tempo section into a long run: for example, run the first five miles easy, pick up the pace for a few faster miles, then cool down over the last few.</p><p>That’s a lot to take in at once, so here’s the short version: if you’re running four days a week, make two runs easy, one a tempo run, and your weekend run long, and slowly increase your weekly mileage over time. If you’d like a VIRI week-by-week marathon training plan, email me at <a href="mailto:info@vitalityritual.org">info@vitalityritual.org</a>.</p><h2>3. Protect yourself from injury</h2><p>Some studies have found that as many as half of runners get injured in a given year. Running is a high-impact sport, and while you can’t eliminate the risk completely, you can lower it significantly with a few habits:</p><ul><li>Warm up before every run and stretch after.</li><li>Buy shoes that properly fit you: the right size, enough room in the toe box, and support suited to your arches and the way your foot lands. A running store can watch you run and help.</li><li>Fuel enough.</li><li>Prioritize sleep.</li><li>Don’t increase your weekly mileage by more than about 10% at a time.</li><li>Listen to early warning signs. If you feel sick or something starts to hurt, don’t keep running on it; it will only get worse.</li></ul><h2>4. Accept that you’ll have to make sacrifices</h2><p>Marathon training is no joke, and it can often feel like a part-time job. Many people show up to race day unprepared because they weren’t willing to make the sacrifices full commitment takes. If you’re training through the summer heat for a fall race, or on top of a nine-to-five, that probably means waking up earlier than you’d like to get your run in. Weekend plans will sometimes collide with your Saturday long run, and you’ll have to decide for yourself where to compromise. You’ll also run into costs you didn’t see coming, like gels to fuel your long runs and simply more groceries, because your appetite will 100% increase. As I’m sure you’ve heard people say: if it were easy, everyone would do it.</p><p>This list could go on and on, but to keep it short: training for a marathon will likely be one of the hardest things you ever take on, and also one of the most fulfilling. Less than 1% of the world’s population will ever finish one, and the thought, time, effort and sacrifice it takes to get there are something you’ll look back on with pride for the rest of your life. If you or someone you know needs help getting started, email <a href="mailto:info@vitalityritual.org">info@vitalityritual.org</a>.</p>`},
  {id:'first-six-months-corporate',pull:'That isn’t being difficult; it’s respecting yourself.',category:'Career',title:'7 Things I Wish I’d Known in My First Six Months in Corporate',titleLines:['7 Things I Wish I’d Known','in My First Six Months','in Corporate'],img:'corporate-six-months.webp',author:'Margaret Cole',date:'2026-10-15',desc:'The lessons nobody tells you on day one.',body:`<p>Ask any twenty-something about their first real job after college and they’ll probably tell you it was a rollercoaster. I had the earliest start date of all my friends, one week after graduation, so I went into adulthood essentially blind. I’d be the first of us to find out what it was really like, and all I had to guide me was advice from my parents and professors and whatever I’d seen on social media. On top of that, I was the only new employee at my office. The only other 2026 graduate wouldn’t start until I’d been there two months.</p><p>Now that I’m almost six months in, here’s what I wish I’d known before I started.</p><h2>1. Set boundaries early</h2><p>The first thing I noticed was that nobody at my office kept the same hours. People came and went at different times, so it was hard to tell when a day’s work was actually done. In my first week or two, I was the first one in the office every day, but I was too scared to be the first to leave. Even when I finished my work at a reasonable hour, I’d quietly keep myself busy until people started trickling out between 5:30 and 6pm. Staying longer than I needed to was wasting time and energy I could have spent much better elsewhere. So I had a short conversation with my boss:</p><blockquote class="prose-quote"><p><em>“I’m a morning person. I like getting into the office early and having my evenings to myself. Would you be comfortable with me coming in around 8:30am and leaving around 5pm from now on, as long as my work for the day is done?”</em></p></blockquote><p>To my surprise, he said yes without hesitation. Setting boundaries early is quite possibly the best decision I’ve made on the job. Because I defined my hours early on, my coworkers learned my schedule and now work around it. That isn’t being difficult; it’s respecting yourself.</p><h2>2. Master the small details</h2><p>Every office has its quirks: the format memos are written in, how emails are signed off, how calendar invites are sent. These details may seem minor at first, but how well you master them shapes how your coworkers see you right away. When a whole company has the same habits built into its day-to-day work, any mistake stands out immediately.</p><p>How much the details matter varies by office. At a company like mine, where our memos and decks are often presented to senior executives at top American companies, they matter <em>a lot</em>. In my first few weeks, I saw my boss send documents back without reading them when they broke the company’s basic formatting rules. To get anything done, let alone make your mark, you <em>have</em> to master the small details.</p><h2>3. Create structures and systems for everything</h2><p>I consider myself Type A, but I didn’t set up systems at work early enough. Without an intentional system for everything, work slips through the cracks. Here are the systems that have saved me time and time again:</p><ul><li><strong>Outlook folders for <em>everything</em>:</strong> every client, operations, internal projects, newsletters. Once I’ve dealt with everything in an email, I file it in its folder.</li><li><strong>My inbox is my to-do list.</strong> If an email still needs something from me, it stays in my inbox, <em>unfiled</em>. I’ve done my job when my inbox is empty: not zero unread emails, but zero emails, period.</li><li><strong>A Stickies note that stays open all the time.</strong> Stickies is the free app already on every Mac. Any project bigger than a single email goes on a running list there. I glance at it 10 to 20 times a day, so it’s a constant reminder of what’s on my plate.</li></ul><figure class="prose-figure"><img src="${A}stickies-todo-clean.png" alt="A pink Stickies note titled To Do, listing three tasks with due dates: write weekly agenda by 10/19, write 1-page EU memo by 10/22, finish library filing system by 10/23." loading="lazy" width="568" height="262"><figcaption>An example of my running Stickies list</figcaption></figure><ul><li><strong>Meeting notes in a Teams chat with myself,</strong> so I can always look back on what was decided.</li><li><strong>Tracking my time on my Outlook calendar.</strong> I don’t plan my day in advance, but I log what I actually did as I go. If I spent 9 to 10am writing a memo, at 10am I add a 9–10am event called “X topic memo.” Looking back shows me where my time really went and what to adjust.</li></ul><h2>4. There’s a difference between complaining and addressing problems</h2><p>Like setting boundaries, being able to raise real problems that affect your work and your life is essential to succeeding long term. It takes courage, and it’s easy to talk yourself out of it because it feels like complaining. And just because someone else seems to work longer hours or take on more does <em>not</em> mean you have to follow suit.</p><p>About three months in, I realized I was stressed and stretched well past a reasonable workload. The cause was a project outside my job description whose workload had spiked. Instead of hunkering down and pushing through, I took the problem to my boss, along with a proposed solution. That’s the difference: a complaint names a problem, while addressing it brings a solution too. He listened, understood, and soon after, my hours on that project were cut back to something reasonable. Since then, my work-life balance has felt restored and my workload has stayed manageable.</p><h2>5. Be personable and invest in people’s lives</h2><p>One of the simplest ways to make work better is to remind your coworkers that you’re a person with a real life outside the office. It’s easy to see someone as just their job title when you know nothing else about them. Once you let people into your life outside work, they’re more likely to treat you with respect and keep their expectations reasonable. For example, everyone at my office knows I train for marathons and have a kitten. Those two details come up in conversation all the time and give people a sense of who I am beyond my work.</p><p>Remembering details about your coworkers’ lives matters just as much as sharing your own, if not more. It shows you’re caring and trustworthy, the kind of person people <em>want</em> to confide in and work with.</p><h2>6. Keep up with the news every day</h2><p>Working in Washington, DC makes this especially true, but it applies anywhere: never underestimate the importance of knowing what’s going on in the world. Subscribe to a few free newsletters, whether that’s one of the many from The New York Times, The Wall Street Journal, The Atlantic or the Financial Times. Even just reading the headlines is better than nothing. You can try to keep small talk on personal topics, but eventually someone will bring up a shocking headline, and you don’t want to be the one person in the room scratching your head. The same goes for any professional conversation. Being well-informed is a prerequisite for being a great employee.</p><h2>7. Always prioritize your sleep</h2><p>Simple, yet somehow always neglected. Sleep is the foundation of good health. If you take one thing from this article, let it be this: none of the tips above will matter if you don’t show up to work well rested.</p>`},
  {id:'fall-things-to-do',pull:'Trip planning can be so fun and as delusional as you want it to be.',category:'Lifestyle',title:'8 Actually Interesting Ways to Keep Yourself Busy This Fall',titleLines:['8 Actually Interesting','Ways to Keep Yourself','Busy This Fall'],img:'fall-busy.jpg',author:'Margaret Cole',date:'2026-10-05',desc:'Better ways to spend your evenings than scrolling.',body:`<p>Tired of scrolling or watching TV being your main pass-times?  Let’s talk about some alternatives to spice up your life this fall.</p><h2>1. Start a Fitness/Wellness Challenge</h2><p>It’s still the season of new beginnings (in my opinion), so commit to a fitness/wellness challenge, big or small.  Always wanted to try 75 Hard or a variation of this?  There’s still time left in the year.  Want to try waking up at 5am for a week?  It’s only a few days, test yourself to see if you can do it.  Been forgetting to drink enough water recently?  How about you try to drink 64 oz for 10 days straight.  The possibilities are endless, and testing yourself is such a fun way to occupy your mind—plus VIRI just built in a ‘goal setting’ feature, so we can help you track your progress along the way.</p><h2>2. Have AI Teach You Something</h2><p>I think most of us aren’t actually using AI to its full capacity.  I’ve found that AI can actually be fun when you learn to use it in the right ways.  Say you have a 30-minute commute to work each day.  Perhaps you put in your headphones, turn on the Claude voice feature, and then have it give you a 30-minute French lesson every morning on your way to work.  Want to take a personal finance class without spending thousands on registering through a college?  Have Claude create a one-semester curriculum with twice-weekly classes that you “attend.”  Want to create a business but don’t know where to start?  Have Claude walk you through every step.</p><h2>3. Start a Substack</h2><p>I know everyone has one nowadays but maybe it’s because typing out your thoughts, opinions, stories, and knowledge is incredibly healthy and beneficial for you.  Substack is free to join and you can design your page exactly how you like, write whatever you want, and decide who your target audience is.  Maybe your target audience is just you—that is completely okay!  Maybe your family and friends have all been asking how you’re doing and instead of writing the same text over and over again you decide it’s more fun to write a little blog, accompanied with pictures, and then send it out in a weekly newsletter to them.</p><h2>4. Create Better Organizational Systems</h2><p>Impossible to go through your email inbox because there are tens of thousands of messages in it?  Create folders and sort your emails into them over the course of a few weeks.  Unsubscribe from the annoying newsletters that keep clouding everything up.  Same goes for the files on your computer.</p><p>Hard to find things in your kitchen cabinets?  Spend an afternoon rearranging and re-shelving everything.  Messy closet?  First, go through all your clothes.  Next, you can restructure your shelf/cabinet labeling if it currently doesn’t make sense.  Decide the order in which you want to hang your hangers if everything seems too random right now.</p><h2>5. Learn How to Do a Beauty Service Yourself</h2><p>In my <a href="#/read/saving-money">money saving</a> article, one hack I listed was learning how to do your hair or nails yourself instead of paying for these services.  Teach yourself how to trim your dead ends in a few minutes with a Youtube tutorial.  Practice doing your own nails and once you’ve gotten the basics down learn more complicated designs like french tips, nail art, etc.  Maybe you can even make some money out of it by offering your services to others once you’ve gotten good enough.</p><h2>6. Plan Your Next Trip</h2><p>This can be real or fictional, take place in three months or three years.  Trip planning can be so fun and as delusional as you want it to be.  Have a week of PTO that you don’t know what to do with next year yet?  Why not brainstorm a few ideas, write out an itinerary for yourself, and spend some time researching a new place.</p><h2>7. Fall-Themed Cooking/Baking</h2><p>The vast majority of us already need to cook multiple times a week in order to get by as adults, but let’s bring back the fun in cooking/baking this season.  What are some ways that you can make your meals more fall?  Bored on a rainy Saturday?  Make some banana bread.  Try out a good pumpkin soup recipe.  The other day I saw chai chocolate chip cookies on a menu—if you try this one you have to let me know.  Plus coming back to your home smelling like fresh baked goods or soup is so underrated.</p><h2>8. Start a Book Club</h2><p>I often find myself saying that I want to read more, but without a built-in accountability structure, this often falls apart.  While it may take some effort to coordinate, find a book you’ve been wanting to read and ask a few friends if they want to get together to read it too.  This doesn’t have to be as daunting as reading an entire book each month—if work is super busy, you could set a goal of having read a few chapters a month and talking about it over coffee.  You can also do the same thing with a TV show or movie series you’ve been wanting to watch!</p>`},
 {id:'busy-personality-trait',pull:'Not once has he said to me “I’m so busy.”',category:'Career',title:'It’s Time to Stop Acting Like Being Busy is a Personality Trait',titleLines:['It’s Time to Stop','Acting Like Being Busy','is a Personality Trait'],img:'busy-desk.webp',author:'Margaret Cole',date:'2026-10-02',desc:'What changed when I stopped calling myself busy.',body:`<p>I will admit, when I started my first full time job back in May, I probably said the words “I’m so busy” at least five times a day.  And to an extent, this was true—I was training for a marathon, cooking for myself, spending most of my day working, trying to manage my social life, and attempting to get 8 hours of sleep a night.  Objectively, at least 90% of my time awake was spent doing things, but back then, I didn’t actually understand what being busy meant.  In my mind, as you went up in the corporate ladder, you’d get paid more to do less, but boy was I wrong.</p><p>During my very first full team meeting roughly a week into starting my job, one of the firm’s top executives commended a director for having stayed at the office until 3 a.m. the previous night to finish a deck.  I was shocked, first at the fact that he had worked until 3 a.m. the night before, but more so that you would have never known unless this executive had pointed it out.  One thing I began to notice after this meeting was that I was actually the least busy person at my firm.  Objectively, every other analyst or director who had been at the firm longer than me had more work on their plate, but they just never actually said so.</p><p>Take my boss, as an example.  He is arguably the most busy person at my firm aside from the CEO.  Not only does he oversee almost every client portfolio that the firm has, but he also writes reports (something an analyst should be doing but that he simply enjoys), is in meetings all day long, takes international work trips multiple times a year, makes client pitches, and on top of all this he lives an hour commute from the office, has a wife and four children, and trains for Ironman triathlons every year.  Not once has he said to me “I’m so busy.”</p><p>After that first team meeting, I stopped saying I was busy at work.  Breaking the habit around friends was more difficult, although I have gotten better at this.  I noticed though whenever I would hang out with friends or try to get in touch with people, the phrase “work has been so busy” was constantly circulating through the air.  And whenever it did, I would get so frustrated and think to myself <em>I can’t believe they’re complaining about being busy when I do so much more than them.</em>  Imagine how my coworkers, imagine how that director felt hearing me say this during my very first week of work.</p><p>And now, almost five months into my job, I have gotten significantly busier than I was at the beginning, both professionally and personally—think about the fact that I am writing this article right now.  But the peculiar thing is that my life feels way more under control now than it did back then because I finally stopped thinking about myself as being busy.</p><p class="prose-break">Aside from the mindset shift of understanding the “busyness” of everyone else around you, defining your priorities is the most important next step here.  Now I simply see myself as fulfilling everything that I choose to prioritize on a day-to-day basis.</p><p>So, if I were starting this shift over again, I would define 3-5 key priorities that I currently want to dedicate my time towards.  A few ideas might be receiving a promotion, getting enough sleep, exercising, saving money, or developing a hobby.  Once you’ve defined your priorities, take a look at your calendar and ask yourself, <em>if someone were to look at my calendar, would they be able to identify what my priorities are?</em>  This is key.  Physically build your priorities into your schedule.  This doesn’t mean you have to put everything you do into an actual calendar, but ask yourself a few times a week, <em>did my time this week actually reflect my defined priorities?</em>  And if it didn’t, that’s a sign that you need to readjust something.</p><p>After learning these lessons, I can confidently say that I am not “so busy” anymore.  So the next time you sit down to catch up with your friend over coffee, I want you to ask yourself before you say the words, <em>would my boss, my CEO, or the humble director define themselves as “so busy” if I asked them how they were doing?</em></p>`},
 {id:'saving-money',pull:'If I don’t have the hanger or closet space, I certainly don’t need the new item.',category:'Money',title:'13 Ways I Save Money as a Post-Grad Girl Living on My Own',titleLines:['13 Ways I Save Money','as a Post-Grad Girl','Living on My Own'],img:'money-autumn.jpg',author:'Margaret Cole',date:'2026-10-01',desc:'The small habits that add up.',body:`<p>I graduated from college four months ago and was able to immediately start renting my own studio apartment in Washington, DC with no financial assistance.  A high-paying job is not what made this possible — in fact, by the most recent metrics, I am considered lower-middle class.  The way I was able to do it was by making conscious decisions to save money both before I moved here and after I started working full time.  Here are 13 small ways I save money as a post-grad girl living on my own.</p><p>Let’s start with the basics.</p><h2>1. High-yield savings account (emergency fund)</h2><p>If your savings aren’t currently in a high-yield savings account (HYSA), it is time for you to immediately find a new bank and transfer them.  HYSAs give you roughly 10 times the annual interest rate a traditional bank does, and most of these accounts are completely free to open and incur no annual fee.  If you have $1,000 in your account, your bank will give you an additional $30 to $35 a year just for keeping your money there.  And while $30 isn’t very much, let’s say you have $20,000 in your account — that’s an additional $600 to $700 a year.  My HYSA also functions as my “emergency fund.”  An emergency fund is exactly what it sounds like: money set aside for unanticipated emergencies such as unexpected medical bills, car repair expenses, family travel, getting laid off from a job, etc.  Generally, your emergency fund should cover 3 to 6 months of your essential living expenses and it is recommended that you do not touch this money.  If you start building an emergency fund, specifically in a HYSA, you’re setting yourself up for success later down the line and giving yourself free money through annual interest rates.</p><h2>2. Brokerage account &amp; Roth IRA / 401(k)</h2><p>Once you’ve gotten #1 under your belt, investments are how you grow your additional money and prevent yourself from overspending.  Many banks have a built-in investing feature, so you can invest your money in the stock market within seconds, just by transferring it from your savings to a brokerage account.  If you are just getting into investing for the first time, the most low-risk way to grow your money is by investing it into mutual funds, such as the S&amp;P 500 (sometimes traded as VOO).  If you are looking for detailed instructions on how to invest in the S&amp;P and what the S&amp;P 500 is, let me know and I’ll write up an article for you.</p><p>Along these same lines, either enrolling in your company’s 401(k) program or opening a separate Roth IRA is another great way to accumulate wealth over a long period of time.  I would recommend having both a brokerage account and a Roth IRA/401(k), as they have different benefits to your long-term wealth.  There are many ways you can choose to invest your money, but my general preference is that every month, any money that exceeds my emergency fund cap gets split 50/50 and goes directly into my two investment accounts.</p><h2>3. Paying off your credit card in full every month</h2><p>This one is short and sweet.  You should not be spending money that you don’t have, and so if you don’t feel comfortable paying off your full credit card bill in a given month, that’s a sign that you’re spending too much money.</p><h2>4. Consider getting a roommate if you can’t afford your lifestyle</h2><p>Most of the young 20-somethings at my corporate office live with roommates, and honestly, I believe this is an incredibly lucrative financial decision.  Before you decide to live on your own, you need to ask yourself how much living alone is really worth to you.  While it is certainly inconvenient at times to accommodate your living conditions with someone else’s, you will literally save tens of thousands of dollars per year by splitting the cost of rent with someone else.  My rent, which I pay on my own, consumes over 40% of my salary, a percentage I frankly do not recommend for anyone trying to save money in their early 20s, so this is a tip I would think about deeply before you tie yourself down to a lease.</p><h2>5. Meal prepping</h2><p>I meal prep all of my lunches and dinners.  In a given week, I might go out to eat once, but most normal weeks I try to cook every meal on my own.  Depending on ingredient costs, by choosing to meal prep instead of buying your lunch out, you could be saving $15+ per meal.  Another expense to consider when trying to save money by meal prepping is how expensive your protein of choice is.  In terms of meat, your cheapest options are likely chicken and ground beef, followed by red meat and then various types of fish.</p><h2>6. Avoiding meal and grocery delivery services</h2><p>I have completely deleted these apps off my phone, because when they are on my phone I become too tempted to use them.  Delivery fees and taxes sometimes make a given meal on a delivery service app double what it would have been before, so instead of spending $10 on a coffee and pastry you might be spending $20.  While this might seem like a negligible amount one time, the reality is that it’s rarely ever just one time once you start using these services.</p><h2>7. Consider using public transit if the time is similar to Ubering</h2><p>Again, choosing convenience over your wallet is a slippery slope, so before I choose to Uber anywhere, I always check the time it would take to get to the given location by both car and public transit — and if the difference is negligible, I opt for public transit.</p><h2>8. Take your cards off Apple Pay</h2><p>This is one I struggle with, but using Apple Pay 100% makes me spend money more easily.  The act of physically taking out your card to pay for something forces you to actually think about a purchase you are about to make before you simply tap your phone.  Even though the difference is only seconds, I saved thousands on credit card bills last year by removing my card from Apple Pay.</p><h2>9. Turn on your banking notifications</h2><p>If your banking app sends you alerts when you spend money, turn on your notifications.  Although it may be annoying to constantly be alerted any time you spend a few bucks on coffee, groceries, etc., physically seeing the number in your account go down is often enough to prompt you to reconsider spending more.</p><h2>10. Don’t buy new clothes before you’ve gone through your wardrobe first</h2><p>I make it a priority to go through my closet roughly once every two months to evaluate the necessity of each piece of clothing I own.  I also force myself to be strict with buying new clothes by only having a set number of hangers and never buying more.  If I don’t have the hanger or closet space, I certainly don’t need the new item.</p><h2>11. Before buying a new item of clothing, ask how many outfits you can make with it</h2><p>If an item can only be worn logically with one specific pair of pants or one shirt, you likely wouldn’t benefit very much from buying it.  I always try to make sure I have at least 3 to 4 different items of clothing that I can wear a given top or bottom with before I consider buying it.</p><h2>12. Learn how to do cosmetic expenses yourself</h2><p>Beauty expenses such as getting your nails done or dyeing and cutting your hair add up massively over time.  I used to get my nails done once every three weeks and I ended up spending over $1,000 in a year on nails alone.  I eventually taught myself how to do my nails myself.  While this may take you a few weeks to learn, it’s a skill you can pick up quickly and it will save you thousands.  The same goes for your hair.  I used to get my hair professionally cut and dyed at a salon and it would often cost well over $200 per visit.  However, roughly a year ago, I decided to learn how to cut my hair myself from a simple 10-minute YouTube video and I have been trimming my hair for free ever since.  The same goes with a basic dye job, however, this can be a little more risky.  If you do your research and are very careful, you can turn this into another very cheap expense.</p><h2>13. Take advantage of free trials</h2><p>This one is specifically related to fitness class free trials.  Often, studios will have a first visit free or one-week free promotion in order to convince people to sign up for their service.  ClassPass also has an incredible offer where you can get your first month completely for free and trial up to 10 different workout classes during the month.  Before you choose to start paying for a workout service regularly, check if they have any promotions and take advantage of them.  In the past three months, I have not paid for a single workout class I have taken, all because of this hack.</p>`},
 {id:'run-essentials',pull:'I have run hundreds of miles in this vest, and that is not an exaggeration.',category:'Fitness',title:'Starting Your Running Journey? Here Are Our Top Essentials to Get You Started',titleLines:['Starting Your','Running Journey?','Here Are Our Top','Essentials to Get','You Started'],img:'run-essentials.jpg',author:'Margaret Cole',date:'2026-09-30',desc:'The gear that has carried me through every mile.',body:`<p>As someone who has been running for the majority of my life, I’m excited to bring you VIRI’s list of top running essentials.  Whether you are training for your first 5k or a marathon, these are the items that are sure to elevate your experience.</p><h2>1. Water carrier</h2><p>While it’s technically possible to survive your runs without bringing water, I certainly wouldn’t advise it.  Instead of viewing needing water as a weakness, water should be your aid, even if you’re only out for a 30-minute jog.  I’ve tried both a running vest and a handheld water bottle.  There are pros and cons to each, but here are my biggest takeaways that you might consider when deciding how to carry water on your runs.</p><h3><a href="https://www.amazon.com/SWIFTVEST-Waterproof-Reflective-Lightweight-Accessories/dp/B0CR8LKMVH/" target="_blank" rel="noopener">Amazon running vest</a> &middot; $37.99</h3><p>I have run hundreds of miles in this vest, and that is not an exaggeration.  The water pouch is 17 oz and is very spill proof.  17 oz of water will likely be enough for anyone running up to the half marathon distance, but if you’re training for a full marathon, in my experience, this is simply not enough water for your weekend long run.  Another thing to keep in mind is that this running vest has a pretty tight phone pocket, so it’s pretty challenging to take your phone in and out — I resort to holding my phone the majority of the time when using this vest.  The vest has adjustable straps and doesn’t move around when you wear it, but be prepared for your torso to feel damp based on how much you tend to sweat while running.  Overall, if you’re just beginning your running journey or are running on a budget, I’d say this vest is likely the best option you will find for its price.  If you’re willing to bring out the big bucks and upgrade to a more highly functional vest, I’d recommend the <a href="https://www.rei.com/product/230699/salomon-active-skin-4-hydration-vest" target="_blank" rel="noopener">Salomon Active Skin 4 hydration vest</a>, which retails for $100, but frankly, 99% of runners can do perfectly well with a basic Amazon vest.</p><h3><a href="https://www.amazon.com/Nathan-SpeedDraw-Insulated-Handheld-Metallic/dp/B08SJHK5LV/" target="_blank" rel="noopener">Handheld water bottle</a> &middot; $34.99</h3><p>About a month ago, I switched from a running vest to a handheld water bottle.  This bottle holds 18 oz of water and you’d think that this would cause unnecessary strain on your arm while running, but that has not been my experience at all.  The bottle is easy to carry, has an adjustable strap so you can loosen or tighten it, and has a zipper pocket big enough to hold at least 6 running gels (which would get you through an entire marathon).  My only two warnings about this handheld water bottle are that the zipper pocket is not big enough to hold a phone, and your hand will likely get very sweaty depending on the intensity of your workout.  The sweatiness doesn’t make the water bottle any less functional and my hand doesn’t slip when it gets sweaty, but you may experience a mild discomfort from the feeling.</p><p>After having tried both, I prefer the water bottle simply because it is small and holds slightly more water.  Both are great options, but ultimately up to your personal preference.</p><h2>2. A high quality running shoe</h2><p>I have tried several different brands of running shoes, but my go-to for the past four years have been the <a href="https://www.hoka.com/en/us/womens-everyday-running-gear/clifton-10/1162031.html" target="_blank" rel="noopener">Hoka Clifton 10</a>, which tends to retail from $125 to $155.</p><p>The shoe you pick is incredibly important and should be tailored to the structure of your foot.  Before you pick a shoe, determine if you need a shoe more suited to someone with flat or arched feet, because this will make a huge difference in injury prevention.  If you are more prone to injury, you may also want to consider a shoe with more cushioning on the bottom, which the Clifton 10 has.  Another thing to take into consideration is the size of the toe box — some shoes have a widened toe box, which, if you like more breathing room in your shoe, could be beneficial.  As someone with high arches, narrow feet, and leg sensitivity to switching running surfaces (e.g. going from gravel to pavement), the Clifton 10 is the best shoe for me.  Do your research before making the investment!</p><h2>3. <a href="https://shokz.com/products/openrunpro2?variant=45134507868360" target="_blank" rel="noopener">Shokz OpenRun 2 headphones</a> &middot; $179.95</h2><p>Yes, these headphones are quite an investment, but I swear by them.  I have run with AirPods, Beats, etc. and these are by far the best headphones I have found.  If you’re doing an intense running workout, I would 90% count on your AirPod falling out at some point, and if you’re wearing over-the-ear Beats, be ready for your ears (and headphones) to become sweaty and to not hear anything going on around you.  The Shokz OpenRun headphones (specifically the mini size) work perfectly for me because they stay in place while I run, the sound is high-quality, they don’t cause additional sweat, and they are built for you to be able to hear what’s going on around you while still listening to your music.  When I got these, I was skeptical that the sounds around me would make it difficult for me to hear my music at the volume I wanted (which is loud), but somehow they work perfectly.</p><p class="prose-break">And if you’re getting into longer distance running, such as half or full marathons, here are some additional product recommendations I would give you that have aided me in my training.</p><h2>4. <a href="https://www.amazon.com/Honey-Stinger-Exercise-Performance-Nutrition/dp/B0GWSDN2CR/" target="_blank" rel="noopener">Honey Stinger energy gels</a> &middot; price varies by quantity</h2><p>When I started training for my first official half marathon, I was very suspicious of integrating running gels into my nutrition, and frankly, I avoided them for as long as possible.  However, once I started reaching 9+ mile long runs, I had to give in and try mid-run fueling.  Fueling while you’re in the middle of a long run is critical to your performance because your body’s stored carbohydrates (glycogen) run low after about 90 minutes, and taking in extra carbs prevents severe fatigue and keeps your energy steady.  There are tons of different types of energy gels, but my favorite has to be the Honey Stinger variety pack.  These gels have a similar consistency to honey, as opposed to Gu gels, which are much thicker.  They sit well in my stomach, are easy to open, quick to consume, and have several different delicious flavors to choose from.</p><h2>5. Electrolyte powder &middot; price varies by quantity</h2><p>I have tried several different types of electrolyte powders over the years, but my favorite has to be the classic <a href="https://liquid-iv.com" target="_blank" rel="noopener">Liquid I.V.</a>  While I do not recommend casually drinking electrolyte powder due to its high sodium concentration, replenishing with electrolytes during a high-intensity, heavily sweat-inducing, or long-distance run is crucial to runners’ health.  My rule of thumb for taking electrolytes is very similar to when I take gels.  I only consume electrolytes in my water when I am completing a run generally over 9 miles or if I’m planning on my run being high intensity.  You may also consider buying electrolyte tablets as opposed to powder, which I have done before.  The pro of an electrolyte tablet is it’s small and you just drop it in your water before you head out the door.  The primary con is that they’re hard to take with you if you plan on putting it in your water partway through your run, because you’d have to either bring one in a bag or bring the entire tube.</p><p class="prose-break">There are so many more running products I could talk to you about, but these are the basics that have carried me through my journey.  And now that it’s officially fall, you can enjoy each of these items in the perfectly crisp weather!</p>`},
 {id:'corporate-burnout',pull:'Your office survived before you were hired, and they will continue to survive after you find your next job.',category:'Career',title:'Dealing With Corporate Burnout? Here’s How I Avoid it',titleLines:['Dealing With','Corporate Burnout?','Here’s How I Avoid it'],img:'coat-journal.jpg',author:'Margaret Cole',date:'2026-09-28',desc:'How I stopped letting work define me.',body:`<p>For all my post-grad gals currently working a 9-5, I promise that you can get through this, and for those worried about joining the 9-5 grind in the future, perhaps you can avoid the burnout entirely.</p><p>I’m not sure about you, but before I started my first official big-girl job, I romanticized the heck out of it.  I was finally going to be a consultant—a title that nobody really understood, but that held a certain prestige that you wanted to possess regardless.  I would now be able to throw around corporate jargon about shareholder value, market cap, and optimizing for efficiency, and I’d look like a girlboss while I did it. And truth be told, the beginning was great.  I was living on my own, financially independent, and shaping every aspect of my life (outside of the 8 hours a day, minimum, that I had to spend at a desk).  But the romanticization ended quickly.  I became more worried about office politics and delivering results than my own personal happiness.  And once you enter this mindset, it’s extremely difficult to stop thinking this way and instead shift your focus onto the things that should actually matter in your life.</p><p>Here are some of the ways that I’ve been able to manage my corporate burnout that do not involve simply pivoting careers.</p><h2>1. Find a passion completely unrelated to work.</h2><p>This is, above all else, the best piece of advice I will offer you today.  If you wake up every day and don’t have anything consistent to look forward to outside of work, your life is going to revolve around your job.  The fact of the matter is that when you work in corporate, at least 60% of your day is spent working, and that percentage becomes much higher when you account for the time it takes to get ready, commute, and unwind from work every day.  So, if you aren’t being incredibly intentional with the few hours that you have outside of the office, you’re going to find that work is the only thing on your mind.</p><p>For me, I can confidently tell you that my main passion at the moment is running.  Roughly half a year ago, I signed up for a marathon (which I will be running in October!), and what they don’t tell you before you sign up for a marathon is that this kind of goal requires you to alter most of your lifestyle.  Not only will you average about an hour of running every day, but you will also have to change your sleep schedule, what you eat, how often you eat, how you cross-train, etc.  While my passion for running has ebbed and flowed as I’ve gone through the grueling summer training months, running has kept me focused on living a life for myself, completely separate from work.  And because I’ve found a passion that I’ve fully invested myself in, one that has to exist outside of the 9-5 hours, I am able to shift my mind (and lifestyle) away from work and wake up every morning with a sense of purpose and actions to go alongside it.</p><p>If you are currently struggling to figure out what that passion might be, check out this article for some potential ideas.</p><h2>2. Build a morning routine.</h2><p>One thing I noticed was that when my corporate burnout was at its worst, I had simultaneously let go of my morning routine.  I would set my alarm so I had just enough time to get ready for work, and I did nothing in the morning for my own enjoyment.  The (perhaps unfortunate) reality is that when I started waking up earlier, I finally regained much of the happiness I had lost to work.  As I’ve mentioned in “<a href="#/read/september-reset">The Truth About the September Wellness Reset</a>,” shifting your morning routine sustainably has to happen gradually, but once you’ve successfully made this shift, I guarantee your life will become so much more fulfilling.</p><p>Now, I’m not saying that you have to wake up and walk 10,000 steps, do red light therapy as you stand on your vibration plate, and then write in your journal for 30 minutes.  Instead, experiment with some different morning routine action items and decide for yourself what makes sense to keep and get rid of.  In my experience, roughly 2 to 2.5 hours is the perfect amount of time that I need in the mornings to get my day started on the right track.  This number is completely individual to your needs, but for reference, my morning routine looks something along the lines of:</p><ul><li>Wake up at 5:30am</li><li>Morning run or workout class (~1 hour)</li><li>Shower, stretch, and get ready for work</li><li>Breakfast and hydration</li><li>~1 hour of deep work, unrelated to my 9-5 (recently this has been building VIRI, but in the past this time may have been occupied by reading, skincare, playing with my kitten, or simply taking my sweet time when getting ready for the day).</li></ul><p>And because I have built a routine that brings me joy and allows me to focus on myself for several hours before working all day, I am able to wake up refreshed and actually excited to start the day.</p><h2>3. Adjust your Ego</h2><p>As hard as it may be to admit, your office survived before you were hired, and they will continue to survive after you find your next job.  And yes, your presence may be making a real impact on how your office and the people around you operate, but I promise the workplace will not burn down if you take a vacation, leave at 5 instead of 7, or tell a coworker that you don’t have the bandwidth to take on another task.  This mindset reframing walks a very careful line—you should absolutely continue to show up from 9-5 and produce excellent work, but you will reach a breaking point sooner or later if you don’t set boundaries with your work and you see yourself as an indispensable machine.</p><p>Ironically, my boss taught me this lesson.  Aside from my company’s CEO, he is arguably the most indispensable person at my firm.  While grabbing lunch, he said, “Margaret, even if I were to take a month-long vacation, the firm would be completely fine and everything would stay afloat.”  Hearing that from him specifically really put into perspective the importance of adjusting one’s ego in the workplace.  So, the last piece of advice I would give you in order to avoid corporate burnout is to do your job well, but within the confines of realistic work-life boundaries.</p><p>There are so many other factors I could tell you about that have helped make a difference in my recovery from corporate burnout, but these three steps have made the biggest difference in my transition from seeing myself as a product of my office work to seeing myself as a person defined by my passions and personal happiness.</p>`},
 {id:'september-reset',pull:'My Monday morning wasn’t inherently different from any other Monday. What made it different was that I decided it was a fresh start.',category:'Wellness',title:'The Truth About the September Wellness Reset',titleLines:['The Truth About the','September Wellness Reset'],img:'reading.jpg',author:'Margaret Cole',date:'2026-09-19',desc:'Why you don’t need to wait for a fresh start.',body:`<p>If you’ve been on social media in the last three weeks, you’ve likely seen dozens of videos framing September as the new January.  And in some ways, it can be.  We are two-thirds of the way through the year, which may seem daunting, but this leaves four whole months to start the habit or work toward the goal you’ve been telling your friends you were going to begin but just didn’t have the time or motivation to.  But if we’re being honest, there isn’t much about September that makes it the perfect month to turn your life around—the timing is fairly arbitrary.  It’s still summer for the first three weeks of the month, and most high schools and colleges have already started their academic years.</p><p>The real appeal of September that influencers have been pushing is the idea of having a new beginning.  The concept of new beginnings has been studied extensively by some of the world’s top academics, such as Dr. Katy Milkman, a professor of behavioral economics at the Wharton School at the University of Pennsylvania.  Dr. Milkman’s 2021 book <em>How to Change: The Science of Getting from Where You Are to Where You Want to Be</em>, discusses the concept of “the fresh start effect,” which she coined back in a <a href="https://static1.squarespace.com/static/5353b838e4b0e68461b517cf/t/53b17c1be4b09fe9f6e12f32/1404140571261/the-fresh-start-effect.pdf" target="_blank" rel="noopener">2014 study</a>.  I had the privilege of not only reading Dr. Milkman’s book but also speaking to her in February about the fresh start effect.  Simply put, her theory is that landmark moments—such as New Year’s, your birthday, the first day of a new month, or even a Monday—make us feel mentally separate from our past failures and give us a temporary boost in motivation to change.</p><p>This theory isn’t necessarily groundbreaking because we actually implement the fresh start effect in our own lives all the time.  When was the last time that you told yourself that Monday was going to be the day you finally started waking up early, going to the gym more consistently, etc.?  In my opinion, the key implication of Dr. Milkman’s research is not the finding itself, but what we can do with an awareness of our psychological tendencies.  By knowing that we are more likely, at least temporarily, to experience a boost in motivation during landmark moments, we can construct our own fresh starts to strategically accomplish our goals.</p><p>Here is an example of how I have implemented this concept in my own life. On Monday, August 24th, I made a commitment to myself to start becoming a morning person.  Throughout June and July, I had fallen into a habit of giving myself just enough time to do the bare essentials before working my 9-to-5.  As a result, I was left trying to squeeze everything non-work-related into the few hours I had after getting home each day.  And, surprise, it wasn’t working—I was living reactively, not proactively.</p><p>What finally sparked my desire to change was something completely unexpected.  On Saturday, August 22nd, my mom sent me a link to wellness influencer Michaela Allocca’s podcast, which primarily deals with becoming a productive, independent woman in your 20s.  Two days later, while on a run, I listened to her episode titled “<a href="https://podcasts.apple.com/us/podcast/dont-depend-on-daddy/id1473703898?l=zh-Hans-CN" target="_blank" rel="noopener">How to Become a Morning Person | 6 Tips to Make Your Mornings Better That Actually Stick</a>.”  During the episode, Michaela talked about how we often try to jump from 1 to 100 when making big life changes, and how unrealistic this is when trying to build sustainable habits.  Instead, she recommended starting small and gradually adjusting your routine.</p><p>I realized that I had been doing exactly the opposite.  There had been several mornings in the previous months when I had told myself, tomorrow is it—I’m waking up at 5 a.m. and going on a 10-mile run. But when my alarm went off in the morning, I would immediately snooze it and go back to sleep.  This time, I decided to take a more reasonable approach: I would start small, make Monday my fresh start, and gradually work toward the morning routine I actually wanted.</p><p>And it worked.  It’s now been almost a month, and I have successfully conditioned myself to naturally wake up at 5:30 a.m.  With three hours of time for myself before work, I’ve found a renewed sense of motivation to accomplish my personal goals and prioritize my wellness.  More importantly, though, I put Dr. Milkman’s research into practice.  I chose a landmark moment—a Monday—to separate myself from the routine that wasn’t working, paired it with a goal that felt attainable, and gave myself the motivation to finally make a change.</p><p>My Monday morning wasn’t inherently different from any other Monday.  What made it different was that I decided it was a fresh start.</p><p>This is exactly what the September reset has become: an artificially constructed new beginning that we can use to harness motivation and change for the better.  Here’s the good news: if you didn’t start your end-of-year lock-in on September 1st, that’s okay!  There are so many landmark moments in your day-to-day life just waiting for you to capitalize on.  Now, this doesn’t mean that you should wait until October 1st, the start of the next quarter, your birthday, etc., to finally commit to making a change.  You have the capability (and should absolutely use it) to construct your own fresh start right now, and once you have, you’ll be able to look back and see just how much you were able to accomplish by simply choosing to begin.</p>`},
];
/* Reading time at about 230 words a minute, rounded up. */
const readMinutes=a=>Math.max(1,Math.ceil(String(a.body||'').replace(/<[^>]+>/g,' ').split(/\s+/).filter(Boolean).length/230));
/* The pull quote is a line from the piece itself (a.pull), set large about halfway
   down: before the middle heading, or after the middle paragraph when there are no
   headings. Change the words in the article's pull field; leave it out for none. */
function withPull(a){
  const body=a.body||'';
  if(!a.pull)return body;
  const q=`<blockquote class="pull-quote"><p>${escapeHTML(a.pull)}</p></blockquote>`;
  const heads=[...body.matchAll(/<h2[\s>]/g)].map(m=>m.index);
  if(heads.length>=3){const at=heads[Math.floor(heads.length/2)];return body.slice(0,at)+q+body.slice(at);}
  const ends=[...body.matchAll(/<\/p>/g)].map(m=>m.index+4);
  if(ends.length<4)return body;
  const at=ends[Math.floor(ends.length/2)-1];
  return body.slice(0,at)+q+body.slice(at);
}
/* The thin line under the header that fills as you read: 0 while the text starts
   below the header, full when its last line reaches the bottom of the screen. */
let readProgressQueued=false;
function updateReadProgress(){
  readProgressQueued=false;
  const bar=document.querySelector('.read-progress span'),prose=document.querySelector('.article-prose');
  if(!bar||!prose)return;
  const r=prose.getBoundingClientRect();
  const top=parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header"))||0;
  const p=Math.min(1,Math.max(0,(top-r.top)/Math.max(1,r.height-innerHeight+top)));
  bar.style.transform=`scaleX(${p})`;
}
window.addEventListener('scroll',()=>{if(!readProgressQueued){readProgressQueued=true;requestAnimationFrame(updateReadProgress);}},{passive:true});
window.addEventListener('resize',updateReadProgress);
/* drafts used to be merged in ahead of the published articles here; see
   archive/story-composer.md. state.drafts is still in the saved state shape. */
/* An article dated in the future stays hidden until that day (local date), so a post can be built and deployed ahead of time.
   Add ?preview=1 to the address to see it early. */
const LIVE_TODAY=(()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;})();
const PREVIEW_ALL=/[?&]preview=1(&|$)/.test(location.search);
const allArticles=()=>[...articles].filter(a=>PREVIEW_ALL||!a.date||a.date<=LIVE_TODAY)
  .sort((x,y)=>(artDate(y.date)?.getTime()||0)-(artDate(x.date)?.getTime()||0));
/* Issue number: allArticles() runs newest-first, so the oldest is No. 01 and the
   newest is highest. Home slices the first three, which keeps these indices. */
const artNo=(a,i)=>{const n=stories();return String(n.length-(i??n.indexOf(a))).padStart(2,'0');};
function articleCard(a,i){return `<article class="tile" data-reveal><a href="#/read/${a.id}"><div class="tile-media">${a.img?`<img src="${A+a.img}" alt="${escapeHTML(a.desc)}" loading="lazy"><span class="tile-ex">${escapeHTML(brandExcerpt(a))}</span>`:`<span class="card-ph" role="img" aria-label="Photograph to come"><span class="ph-mark">${phMark()}</span><span class="ph-cap">Photo<br>to come</span></span>`}</div><p class="tile-meta"><span class="tile-index"><span class="tile-no">No. ${artNo(a,i)}</span>${a.date?`<time class="tile-date" datetime="${a.date}">${fmtShort(a.date)}</time>`:''}</span></p><h3>${escapeHTML(a.title)}</h3><p>${escapeHTML(a.desc)}</p></a></article>`;}
function readNext(current){
  const others=stories().filter(x=>x.id!==current).slice(0,3);
  if(!others.length)return '';
  return `<nav class="read-next" aria-label="Read next">
    <p class="rail-label">Read next</p>
    ${others.map(x=>`<a class="rn-item" href="#/read/${x.id}">
      <span class="rn-cat">${escapeHTML(x.category)}</span>
      <span class="rn-title">${escapeHTML(x.title)}</span>
      ${x.date?`<time class="rn-date" datetime="${x.date}">${fmtShort(x.date)}</time>`:''}
    </a>`).join('')}
  </nav>`;
}
const subscribeBox=()=>`<form class="subscribe js-sub" data-place="article-rail">
  <p class="rail-label">The VIRI edit</p>
  <p class="subscribe-copy">Every Sunday: first looks at new articles and one thing worth trying.</p>
  <label class="sr-only" for="sub-email-rail">Email address</label>
  <input id="sub-email-rail" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
  <button class="button small" type="submit">Subscribe</button>
  <p class="subscribe-note">One email a week.</p>
</form>`;
/* The VIRI Edit's sign-up, at the top of the edit's index: one line, no box, so
   it reads as part of the masthead. This page is also where vitalityritual.org/#/subscribe
   lands (the link for bios, texts and QR codes), so there is one place to subscribe. */
const editSignup=(place='read-page',idn='sub-email')=>`<form class="edit-sub js-sub" data-place="${place}">
  <p class="edit-sub-kicker">New stories in your inbox, every Sunday</p>
  <div class="edit-sub-row">
    <label class="sr-only" for="${idn}">Email address</label>
    <input id="${idn}" name="email" type="email" placeholder="you@example.com" autocomplete="email" required>
    <button class="button" type="submit">Subscribe</button>
  </div>
  <p class="edit-sub-note">First looks at new articles and one thing worth trying. One email a week.</p>
</form>`;
/* The box at the end of every article (Phase 1, 12 Nov 2026). On a phone the
   rail's box would sit right under it, so styles.css hides that one there. */
const articleEndSub=()=>`<section class="end-sub" aria-label="Subscribe to the VIRI Edit">
  <p class="end-sub-kicker">The VIRI Edit</p>
  <h2>Liked this one? The next story arrives on Sunday.</h2>
  ${editSignup('article-end','sub-email-end')}
</section>`;
/* The Winter Arc planner as the headline offer: a text band, so no photo credit needed. */
/* Tools live only under Free Tools: they keep their addresses but never appear among stories. */
const TOOL_IDS=['vision-board','pick-a-card','winter-arc-planner','december-checklist'];
const stories=()=>allArticles().filter(a=>!TOOL_IDS.includes(a.id));
const backLink=a=>TOOL_IDS.includes(a.id)?`<a href="#/tools" class="text-link">${arrowLeft} All tools</a>`:`<a href="#/read" class="text-link">${arrowLeft} All stories</a>`;
const freeShelf=()=>{const t=(href,face,kicker,title,cta)=>`<a class="shelf-item" href="${href}"><div class="shelf-face">${face}</div><p class="shelf-kicker">${kicker}</p><h3>${title}</h3><span class="shelf-cta">${cta} ${arrow}</span></a>`;
  return `<section class="shelf"><div class="wrap">
  <header class="shelf-head"><p class="shelf-script">free,</p><h2>from VIRI to you</h2><p>Little things to plan, tick off and keep.</p></header>
  <div class="shelf-row">
  ${t('#/read/december-checklist',toolFace('checklist'),'Checklist','The December Checklist','Open it')}
  ${t('#/read/vision-board',toolFace('vision'),'Interactive','The Vision Board Maker','Make yours')}
  ${t('#/read/pick-a-card',toolFace('card'),'Reflection','Pick a Card','Draw one')}
  ${t('#/read/winter-arc-planner',toolFace('planner'),'Planner','The Winter Arc Planner','Build it')}
  </div><div class="shelf-all">${button('View all free tools','#/tools','small outline')}</div></div></section>`;};
const BEATS=[['Fitness','Marathon training, long runs and the gear I actually use.'],['Wellness','Routines, resets and being a Type A girl about it.'],['Career','First jobs, recruiting and building something on the side.'],['Money','Saving as a post-grad living on my own.'],['Lifestyle','D.C., books and what I’m loving this month.']];
let editQuery='';
const plain=s=>String(s||'').replace(/<[^>]+>/g,' ').toLowerCase().replace(/[’‘]/g,"'");
function readIndex(){
  const list=stories().filter(a=>editTopic==='All'||a.category===editTopic);
  return `<section class="page-head edit-head read-top"><div class="wrap"><p class="eyebrow">The VIRI edit</p><h1>A little inspiration<br>for your everyday.</h1><p>Honest, practical stories about fitness, wellness, career, money and lifestyle, from someone figuring it out in real time. A new story arrives every week, and every Sunday the VIRI Edit newsletter brings the newest ones to your inbox.</p><div class="ed-actions read-sub">${button('Subscribe','#/subscribe','small')}</div></div></section>
<section class="wrap"><div class="read-who">
  <div class="who-me"><p class="who-kicker">Who’s writing</p><h2>I’m Margaret.</h2><p>I work a full-time corporate job, I just ran my first marathon, and I’m building VIRI on the side. I write the posts I wish someone had handed me after graduation.</p><p class="who-sign">Margaret</p>${button('More about VIRI','#/about','small outline')}</div>
  <div class="who-topics"><p class="who-kicker">What I write about</p>${BEATS.map(([t,d])=>`<button type="button" class="who-topic" data-beat="${t}"><b>${t}</b><span>${d}</span><i>${arrow}</i></button>`).join('')}</div></div>
</section>
<section class="wrap read-all" id="read-all">
  <div class="read-search"><label for="read-q">Search the stories</label><input id="read-q" type="search" placeholder="Try “marathon” or “saving money”" autocomplete="off" value="${escapeHTML(editQuery)}"></div>
  ${editTopics()}<p class="read-tools" hidden></p><div class="cards-three">${list.map(a=>articleCard(a)).join('')}</div><p class="read-none" hidden>Nothing matches that yet. Try another word.</p>
</section><section class="ed-sub-band"><div class="wrap">${editSignup('read','sub-email-read')}</div></section>`;
}
function runReadSearch(){
  const box=document.getElementById('read-q');if(!box)return;editQuery=box.value;
  const words=plain(editQuery).split(/\s+/).filter(Boolean);
  const hit=text=>words.every(w=>text.includes(w));
  let shown=0;
  document.querySelectorAll('#read-all .tile').forEach(card=>{const id=card.querySelector('a').getAttribute('href').split('/').pop(),a=allArticles().find(x=>x.id===id);const ok=!words.length||hit(plain(a.title+' '+a.desc+' '+a.category+' '+a.body));card.hidden=!ok;if(ok){shown++;card.classList.add('is-visible');card.style.opacity=1;card.style.transform='none';}});
  const tools=words.length?allArticles().filter(a=>TOOL_IDS.includes(a.id)&&hit(plain(a.title+' '+a.desc))):[];
  const line=document.querySelector('.read-tools');line.hidden=!tools.length;
  line.innerHTML=tools.length?'In Free Tools: '+tools.map(a=>`<a href="#/read/${a.id}">${escapeHTML(a.title)}</a>`).join(' &middot; '):'';
  document.querySelector('.read-none').hidden=shown>0||tools.length>0;
}
document.addEventListener('input',e=>{if(e.target.id==='read-q')runReadSearch();});
document.addEventListener('click',e=>{const t=e.target.closest('[data-beat]');if(!t)return;editTopic=t.dataset.beat;editQuery='';render(false);document.getElementById('read-all').scrollIntoView({behavior:'smooth'});});
/* The brand home page: who, what, why, for whom, and proof. Every number is counted from the site itself. */
const VIRI_SVG='<svg class="run" viewBox="0 0 1280 220" role="img" aria-label="viri"><path class="pen s1" pathLength="100" d="M-10 168 C 130 128, 300 196, 408 140 C 432 126, 440 82, 466 76 C 492 72, 494 96, 490 120 C 486 142, 484 162, 502 162 C 530 160, 560 112, 560 80 C 558 98, 568 108, 590 100 C 606 92, 618 82, 628 72 C 620 100, 604 132, 606 148 C 608 170, 640 164, 664 134 C 678 116, 688 96, 692 74 C 692 90, 708 88, 728 86 C 748 84, 750 96, 740 112 C 728 132, 714 152, 730 160 C 748 168, 774 140, 790 112 C 798 98, 806 84, 812 72 C 804 100, 788 132, 790 148 C 792 170, 826 164, 854 140"/><path class="pen s4" pathLength="100" d="M 854 140 C 940 76, 1100 196, 1290 132"/></svg>';
const brandMast=()=>`<section class="ed-mast br-mast"><div class="wrap">
  <h1>Life outside the inbox.</h1>
  <p class="br-line">VIRI is a journal and free tools for post-grad girls with a full-time job and a life they don’t want to lose to it.</p>
  <div class="ed-actions">${button('Get the Sunday email','#/subscribe','small')}</div>
</div><div class="br-run">${VIRI_SVG}</div></section>`;
const DOORS=[['#/read','boring-saturday-cover.jpg','Honest stories','Fitness, wellness, career, money and lifestyle, from someone figuring it out in real time.'],
  ['#/tools','type-a-cover.jpg','Free tools','Planners, checklists and quizzes to help you plan, track and actually keep going.'],
  ['#/subscribe','marathon-2-training-cover.jpg','The Sunday email','The newest stories and one thing worth trying, once a week.']];
const brandDoors=()=>`<section class="br-explore"><h2>Explore</h2><p class="br-explore-sub">Everything VIRI offers: stories to read, tools to use, and an email to look forward to every Sunday.</p><div class="br-doors">${DOORS.map(([to,img,t,d])=>`<a href="${to}"><img src="${A+img}" alt=""><span><b>${t}</b><em>${d}</em></span></a>`).join('')}</div><p class="br-credit">Images courtesy of Pinterest</p></section>`;
const brandWhy=()=>`<section class="br-why"><div class="wrap">
  <p class="br-kicker">Why VIRI exists</p>
  <p class="br-big">Your job is one part of your life. VIRI is for the rest.</p>
  <p class="br-copy">I started VIRI in my first full-time job, halfway through training for my first marathon, when I realized no one hands you a guide for fitting a whole life around work. So I started writing down what I was figuring out, and I built the tools I kept wishing I had.</p>
  <div class="br-me"><p>I’m Margaret. I’m 23, living in D.C., in my first full-time job and trying to keep up my workouts and wellness routines, figuring it all out right alongside you.</p></div>
  <ul class="br-diff">
    <li><b>Lived, not lectured</b><span>Everything here comes from my own weeks, mistakes included.</span></li>
    <li><b>Made for a real week</b><span>Short reads and simple tools for the hours after work.</span></li>
    <li><b>Free to use</b><span>The stories, the tools and the Sunday email cost nothing.</span></li>
  </ul>
</div></section>`;
function brandStats(){const venues=(window.VIRI&&VIRI.venues||[]).length,cities=(window.VIRI&&VIRI.cities||[]).length;
  return [
    [stories().length,'stories published','Real ones, on training, first jobs, money and the rest of it.','Read them','#/read'],
    [TOOLS.length,'free tools','Make a vision board, pick a reflection card, build a winter arc.','Try one','#/tools'],
    [new Set(stories().map(a=>a.category)).size,'topics covered','Fitness, wellness, career, money and lifestyle, all in one place.','Browse the stories','#/read'],
    [1,'email every Sunday','One short email each Sunday morning, with the stories worth your week.','Get the Sunday email','#/subscribe'],
  ];}
const brandNumbers=()=>{const s=brandStats(),fmt=n=>n.toLocaleString('en-US');
  return `<section class="wrap br-numbers"><p class="br-kicker">VIRI by the numbers</p>
  <div class="br-stats" role="tablist">${s.map((x,i)=>`<button type="button" role="tab" class="br-stat" data-stat="${i}" aria-selected="${i===0}"><b data-count="${x[0]}">${fmt(x[0])}</b><span>${x[1]}</span></button>`).join('')}</div>
  <div class="br-detail" aria-live="polite">${s.map((x,i)=>`<div data-detail="${i}"${i?' hidden':''}><p>${x[2]}</p><a href="${x[4]}">${x[3]} ${arrow}</a></div>`).join('')}</div></section>`;};
const WHO=[['I just started my first job','corporate-job-january,first-six-months-corporate,job-application-advice'],['I’m training for my first race','first-marathon-guide,nobody-tells-marathon,marathon-2-training'],['I want to save more money','saving-money,ultimate-guide-2027,turning-23'],['I’m already burned out','corporate-burnout,busy-personality-trait,done-romanticizing'],['I want something of my own','side-project-full-time,books-changed-how-i-think,winter-arc']];
const brandWho=()=>`<section class="wrap br-who"><p class="br-kicker">Who it’s for</p><h2>If this sounds like you, start here.</h2>
  <div class="br-chips">${WHO.map(([t,id],i)=>`<button type="button" class="br-chip" data-who="${id}" aria-pressed="${i===0}">${t}</button>`).join('')}</div>
  <div class="br-pick">${brandPick(WHO[0][1])}</div></section>`;
function brandExcerpt(a){if(a.pull)return '“'+a.pull.replace(/^[“"]|[”"]$/g,'')+'”';const t=String(a.body||'').replace(/<[^>]*>/g,' ').replace(/\s+/g,' ').trim();const m=t.match(/^.*?[.!?](?=\s|$)/);return m?m[0]:(a.desc||'');}
function brandPick(ids){const list=String(ids).split(',').map(id=>allArticles().find(x=>x.id===id)).filter(Boolean);
  return list.map(a=>`<a class="br-pick-link" href="#/read/${a.id}"><span class="br-pick-img"><img src="${A+a.img}" alt=""><span class="br-pick-ex">${escapeHTML(brandExcerpt(a))}</span></span><span class="br-pick-text"><i>${escapeHTML(a.category)}</i><b>${escapeHTML(a.title)}</b><em>${escapeHTML(a.desc)}</em><u>Read this one ${arrow}</u></span></a>`).join('');}
document.addEventListener('click',e=>{
  const s=e.target.closest('[data-stat]');
  if(s){document.querySelectorAll('[data-stat]').forEach(b=>b.setAttribute('aria-selected',b===s));document.querySelectorAll('[data-detail]').forEach(d=>d.hidden=d.dataset.detail!==s.dataset.stat);}
  const w=e.target.closest('[data-who]');
  if(w){document.querySelectorAll('[data-who]').forEach(b=>b.setAttribute('aria-pressed',b===w));document.querySelector('.br-pick').innerHTML=brandPick(w.dataset.who);}
});
/* count up once, when the numbers scroll into view; the real figure is already in the page */
const countSeen=new IntersectionObserver(es=>es.forEach(en=>{if(!en.isIntersecting)return;countSeen.unobserve(en.target);
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  en.target.querySelectorAll('[data-count]').forEach(el=>{const to=+el.dataset.count,dec=to%1?1:0,t0=performance.now();
    const step=t=>{const k=Math.min(1,(t-t0)/1100),v=to*(1-Math.pow(1-k,3));el.textContent=v.toLocaleString('en-US',{minimumFractionDigits:dec,maximumFractionDigits:dec});if(k<1)requestAnimationFrame(step);};requestAnimationFrame(step);});}),{threshold:.4});
new MutationObserver(()=>{const n=document.querySelector('.br-stats');if(n&&!n.dataset.watched){n.dataset.watched=1;countSeen.observe(n);}}).observe(document.body,{childList:true,subtree:true});
const arcPromo=(print=true)=>`<section class="arc-promo"><div class="arc-promo-inner">
  <p class="arc-promo-kicker">Free &middot; The Winter Arc Planner</p>
  <h2>Build your winter arc, free.</h2>
  <p>Answer five quick questions and get a one-page plan for the months ahead: a weekly rhythm, three anchor habits and a goal for each month.</p>
  ${button('Build my plan','#/read/winter-arc-planner','small light')}
  ${print?`<a class="arc-promo-print" href="#/printable">Or get the free Winter Arc printable ${arrow}</a>`:''}
</div></section>`;
/* vitalityritual.org/#/subscribe (and /subscribe/, which forwards here): the one
   sign-up link for bios, pins and Substack. */
function subscribePage(){return `<section class="page-head edit-head sub-page"><div class="wrap">
  <p class="eyebrow">The VIRI Edit</p>
  <h1>Life outside the inbox,<br>every Sunday.</h1>
  <p>One email a week: the newest stories on fitness, wellness, career, money and lifestyle, plus one thing worth trying that week.</p>
  ${editSignup('subscribe-page')}
</div></section>
<section class="wrap sub-page-more">
  <div class="ed-row-head"><p class="eyebrow">Recent stories</p><a class="ed-all" href="#/read">All stories ${arrow}</a></div>
  <div class="cards-three">${stories().slice(0,3).map(a=>articleCard(a)).join('')}</div>
</section>`;}
/* #/tools (13 Nov 2026): every free, interactive VIRI tool in one place. Add new ones to TOOLS.
   Every tool tile is a GRAPHIC made for VIRI (img: an original cover, or tile: a typographic block), never a photograph
   (Margaret, 1 Dec 2026). tools/check.rb fails on a photo: entry. Generators live in substack/covers/. */
function toolFace(k){
  const faces={
    vision:'<div class="tf tf-blue"><i>your</i><b>2027</b><span>vision board</span><div class="tf-grid"><u></u><u></u><u></u><u></u></div></div>',
    checklist:'<div class="tf tf-pale"><div class="tf-card"><em>December</em><strong>Checklist</strong><ol><li></li><li></li><li></li><li></li></ol></div></div>',
    card:'<div class="tf tf-mist"><div class="tf-fan"><div class="tf-c tf-c1"></div><div class="tf-c tf-c3"></div><div class="tf-c tf-c2"><em>Pick a</em><strong>Card</strong><small>24 questions</small></div></div></div>',
    workout:'<div class="tf tf-blue"><small>the viri quiz</small><i class="tf-sc">Which workout</i><b class="tf-it">matches you?</b><div class="tf-dots"><u></u><u></u><u></u><u></u></div></div>',
    arcquiz:'<div class="tf tf-pale"><small>the viri quiz</small><b class="tf-it">Which winter arc</b><i class="tf-sc">are you?</i><svg class="tf-arc" viewBox="0 0 200 60" aria-hidden="true"><path d="M5 55C50 55 70 6 100 6s50 49 95 49"/></svg></div>',
    planner:'<div class="tf tf-blue"><i>your</i><b>winter arc</b><span>five questions, one plan</span><svg class="tf-arc" viewBox="0 0 200 60" aria-hidden="true"><path d="M5 50C40 50 50 30 80 30s40 20 60 8 40-28 55-30"/></svg></div>',
    printable:'<div class="tf tf-pale"><div class="tf-pages"><div class="tf-pg"></div><div class="tf-pg"></div><div class="tf-pg tf-pg-front"><em>30 days</em><div class="tf-hab"><u></u><u></u><u></u><u></u><u></u><u></u><u></u><u></u><u></u><u></u><u></u><u></u></div></div></div></div>'
  ,
    route:'<div class="tf tf-mist"><i>draw your</i><b>route</b><svg class="tf-route" viewBox="0 0 200 90" aria-hidden="true"><path d="M40 70C10 50 30 14 70 22s40-20 80-6 30 52-6 56-40-14-62-2-28 12-42 0Z"/><circle cx="40" cy="70" r="6"/></svg></div>'
  };return faces[k]||'';}
const TOOLS=[
  {href:'/draw-your-route/',kicker:'New · Game',title:'Draw Your Route',
   text:'Draw a running loop from memory and feel, watch it run, and see how close you got. A new challenge every day.',
   cta:'Play it',tile:toolFace('route')},
  {href:'#/read/vision-board',kicker:'Interactive',title:'The 2027 Vision Board Maker',
   text:'Add your photos and your words, and save a phone wallpaper, a laptop wallpaper or a board to print.',
   cta:'Make my board',tile:toolFace('vision')},
  {from:'2026-11-29',href:'#/read/december-checklist',kicker:'Checklist · 4 weeks',title:'The December Checklist',
   text:'Sixteen small activities, spread across the month. Do the ones you like, skip the ones you don’t, and tick them off as you go.',
   cta:'Open the checklist',tile:toolFace('checklist')},
  {href:'#/read/pick-a-card',kicker:'Reflection · 1 minute',title:'Pick a Card: 24 Questions to Reflect On Before the New Year',
   text:'Five cards, face down. Pick the one you’re drawn to, answer it however you like, and keep the ones you want to write about. Twenty-four questions for the end of the year.',
   cta:'Pick a card',tile:toolFace('card')},
  {href:'#/workout-quiz',kicker:'Quiz · 1 minute',title:'Which Workout Matches Your Personality?',
   text:'Six quick questions to find the kind of workout you’ll actually stick with, plus three ways to start this week and a result to share to your story.',
   cta:'Take the quiz',tile:toolFace('workout')},
  {href:'#/quiz',kicker:'Quiz · 1 minute',title:'Which Winter Arc Are You?',
   text:'Six quick questions to find out what this winter is really about for you, with three habits to start and a result to share to your story.',
   cta:'Take the quiz',tile:toolFace('arcquiz')},
  {href:'#/read/winter-arc-planner',kicker:'Interactive · 1 minute',title:'The Winter Arc Planner',
   text:'Answer five quick questions and get a one-page plan for the months ahead: a weekly rhythm, three anchor habits and a goal for each month. Save it as a PDF or share it to your story.',
   cta:'Build my plan',tile:toolFace('planner')},
  {href:'#/printable',kicker:'Printable · 3 pages',title:'The Winter Arc Printable',
   text:'A 30-day habit tracker, thirty days of small habits and a simple plan for December, January and February. Print it or fill it in on your tablet.',
   cta:'Get the printable',tile:toolFace('printable')},
];
function toolsPage(){return `<section class="page-head edit-head"><div class="wrap">
  <p class="eyebrow">Free tools</p>
  <h1>Tools for life outside the inbox.</h1>
  <p>Free things we made to help you plan, track and actually keep going. More are on the way.</p>
</div></section>
<section class="wrap tools-grid">${TOOLS.filter(t=>PREVIEW_ALL||!t.from||t.from<=LIVE_TODAY).map(t=>`<a class="tool-card" href="${t.href}">
  <div class="tool-tile">${t.img?`<img src="${t.img}" alt="" loading="lazy">`:t.tile}</div>
  <div class="tool-body"><p class="tool-kicker">${t.kicker}</p><h2>${t.title}</h2><p>${t.text}</p><span class="tool-cta">${t.cta} ${arrow}</span></div>
</a>`).join('')}</section>`;}
/* The 2027 Vision Board Maker (4 Dec 2026), mounted into the vision-board article. The maker itself is
   vision-board.js. It is built once and kept, so a reader who looks at another page and comes back still
   has their photos. Photos never leave the browser; saving asks for an email, which joins the list.
   An article with tool:'<id>' keeps a plain link in that div (what Substack imports); on the site the
   maker takes its place at full width, between the opening and the rest of the piece. */
function toolArticle(a){
  const [before,after='']=a.body.split(new RegExp(`<div class="[^"]*" id="${a.tool}">[\\s\\S]*?</div>`));
  return `<article class="article tool-article">
    <div class="wrap">
      ${backLink(a)}
      <header class="article-head${a.titleLines?' is-split':''}">
        <p class="eyebrow">${escapeHTML(a.category)} &middot; The VIRI edit</p>
        <h1>${a.titleLines?a.titleLines.map(escapeHTML).join(' <br>'):escapeHTML(a.title)}</h1>
        <div class="article-titles">
          <p class="standfirst">${escapeHTML(a.desc)}</p>
          <p class="byline"><time datetime="${a.date}">${fmtLong(a.date)}</time><span class="byline-dot" aria-hidden="true">&middot;</span><span>By ${escapeHTML(a.author)}</span></p>
        </div>
        ${PIN_CREDIT.has(a.id)?`<figure class="article-figure has-credit"><div class="figure-frame"><picture>${a.leadImg?`<source media="(max-width:900px)" srcset="${A+a.leadImg}">`:""}<img src="${A+a.img}" alt="${escapeHTML(a.desc)}"></picture></div><figcaption class="figure-credit">Image courtesy of Pinterest</figcaption></figure>`:`<figure class="article-figure"><img src="${A+a.img}" alt="${escapeHTML(a.desc)}"></figure>`}
      </header>
      <div class="article-prose tool-intro">${before}</div>
      <div id="vb-root"></div>
      <div class="article-body">
        <aside class="article-rail">${subscribeBox()}${readNext(a.id)}</aside>
        <div class="article-prose tool-after">${after}${articleEndSub()}<div class="article-foot">${button('Find your next ritual','#/explore')}</div></div>
      </div>
    </div>
  </article>`;
}
const VB_FONTS='https://fonts.googleapis.com/css2?family=Bodoni+Moda:ital,opsz,wght@0,6..96,400;0,6..96,500;0,6..96,600;1,6..96,400&family=Playfair+Display:wght@500&family=Cormorant+Garamond:ital,wght@1,500&family=EB+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=Courier+Prime&family=Jost:wght@600&display=swap';
/* the photos shown on the looks until a reader adds their own; they are never part of a download */
const vbExamples=()=>Object.fromEntries([6,8,12,14,20,21,22,23,27,29,30,34,36,38,40,46,50,51,52,53,55,58,59,70].map(n=>[n,`${A}vision-board/ex-${n}.jpg`]));
let vbKept=null;
const vbCount=(path,title)=>{try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path,title,event:true});}catch(e){}};
function vbMount(){
  const slot=$('#vb-root');if(!slot)return;
  if(vbKept){slot.replaceWith(vbKept);return;}
  if(typeof VBOARD==='undefined'){slot.textContent='The maker didn’t load. Refresh the page to try again.';return;}
  vbKept=slot;
  /* the card fonts are only fetched on this page, and the maker waits for them so the first drawing is right */
  new Promise(ok=>{const l=document.createElement('link');l.rel='stylesheet';l.href=VB_FONTS;l.onload=l.onerror=ok;document.head.appendChild(l);setTimeout(ok,3000);})
    .then(()=>VBOARD.mount(slot,{examples:vbExamples(),save:vbSave,subscribe:vbSubscribe}));
}
async function vbSubscribe(email){
  if(typeof dbSubscribe!=='function')return {error:{message:'Signing up is unavailable right now. Please try again in a moment.'}};
  const r=await dbSubscribe(email,subSource('vision-board'));
  if(!r.error)vbCount('vision-board-signup','Signed up from the vision board maker');
  return r;
}
/* on a phone the share sheet is what offers "Save Image" into Photos; elsewhere it is a normal download */
async function vbSave(blob,filename){
  vbCount('vision-board-download','Downloaded a vision board');
  if(matchMedia('(pointer:coarse)').matches&&navigator.canShare){
    const file=new File([blob],filename,{type:'image/jpeg'});
    if(navigator.canShare({files:[file]})){
      try{await navigator.share({files:[file]});return 'Done. If you chose Save Image, it’s in your photos.';}
      catch(e){if(e&&e.name==='AbortError')return 'Not saved yet. Press Download to try again, or press and hold the small picture.';}
    }
  }
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=filename;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},4000);
  return 'Saved. Check your downloads.';
}
/* #/quiz and vitalityritual.org/quiz (13 Nov 2026): "Which winter arc are you?"
   Six questions, four results, a story image to share, and the sign-up box
   (which hands over the printable). Each answer points at one result. */
const QUIZ_Q=[
  ['It’s Sunday night. You’re…',['In bed by nine with a book','Laying out tomorrow’s workout clothes','Planning the week in your notes app','Clean sheets, face mask, everything in its place']],
  ['Pick a winter morning.',['No alarm, slow coffee, phone in the other room','A 6 a.m. run in the cold','An hour on your own project before work','The same routine as always: bed made, matcha, out the door']],
  ['What’s been missing lately?',['Rest','Energy','Momentum','Structure']],
  ['Your ideal Saturday?',['A bookstore and a long walk','A long run or a class you’ve never tried','A coffee shop and your laptop','Farmers market, meal prep, reset the apartment']],
  ['Pick a winter outfit.',['An oversized knit and wool socks','A matching set and a puffer','A long coat and loafers','Ivory, head to toe']],
  ['By March, you want to…',['Feel rested and like yourself again','Be stronger than you were in the fall','Have finally started the thing you keep talking about','Have routines that run on their own']],
];
const QUIZ_R=[
  {id:'quiet-reset',name:'The Quiet Reset',line:'Your winter arc is about rest, not more.',
   text:'You don’t need a new personality this winter. You need sleep, slower mornings and a phone that lives in another room. This is the season you come back to yourself.',
   habits:['Charge your phone outside the bedroom','A 20-minute walk without your phone','One slow morning every week'],rule:'Rest is part of the plan.',read:'done-romanticizing'},
  {id:'comeback',name:'The Comeback Arc',line:'Your winter arc is about getting back to it.',
   text:'You know how good it feels to be consistent, and you miss it. This winter is about showing up again, a little more each week, until it feels like you again.',
   habits:['Workout clothes on the minute you wake up','Never miss twice in a row','Try one new class a month'],rule:'A short workout beats a skipped one.',read:'run-essentials'},
  {id:'builder',name:'The Builder',line:'Your winter arc is about the idea in your notes app.',
   text:'There’s something you keep talking about starting. This is the winter you give it real hours, starting small enough that you actually begin.',
   habits:['Protect one hour a week for your thing','One goal per month, not ten','Close the laptop at a set time'],rule:'Start small, start now.',read:'side-project-full-time'},
  {id:'soft-discipline',name:'The Soft Discipline',line:'Your winter arc is about routines that hold you.',
   text:'You feel best when life has a shape. This winter is about calm, repeatable routines: the kind that carry you on the days motivation doesn’t show up.',
   habits:['A weekly reset every Sunday','Make your bed the minute you get up','The same wake-up time, even on weekends'],rule:'Consistency over intensity.',read:'september-reset'},
];
/* #/workout-quiz and vitalityritual.org/workout-quiz (18 Nov 2026): "Which workout matches your
   personality?" Same engine as the winter arc quiz; answer k always points at result k. */
const WQ_Q=[
  ['Pick a Saturday morning.',['A long run, then a big breakfast','A 9 a.m. class with a friend','The gym before it gets busy','A reformer class and a matcha']],
  ['What gets you out the door?',['Time alone with my thoughts','Seeing the same faces every week','Beating last week’s numbers','Feeling better in my body after']],
  ['What’s playing in your ears?',['A podcast, or nothing at all','Whatever the instructor picked, loud','The same hype playlist I’ve had for years','Something slow and calm']],
  ['Your workout pet peeve?',['Being stuck inside','Working out alone','Showing up without a plan','Being yelled at to go harder']],
  ['How do you want to feel after?',['Clear-headed','Part of something','Strong','Calm and stretched out']],
  ['Pick a goal for next year.',['Run my first race, or my next one','Find a class I never miss','Lift heavier than I ever have','Feel good in my body every day']],
];
const WQ_R=[
  {id:'runner',name:'The Runner',line:'Your workout is the one that clears your head.',
   text:'You want a workout you can do anywhere, on your own schedule, with nothing but your shoes and a route. For you, the miles are as much about headspace as fitness, and running gives you both.',
   habits:['Two easy runs at a pace where you could still talk','One longer run on the weekend','Pick a 5K or 10K this spring and sign up'],rule:'Easy miles still count.',read:'first-marathon-guide'},
  {id:'class-regular',name:'The Class Regular',line:'Your workout comes with a crew.',
   text:'You show up for the people as much as the workout. An instructor who knows your name and a regular spot in the room keep you coming back. Spin, barre, HIIT or a run club: your best workout has a group attached.',
   habits:['Book the same class at the same time every week','Try one new studio this month','Bring a friend, or make one there'],rule:'The people are the habit.',read:'turning-23'},
  {id:'strength-builder',name:'The Strength Builder',line:'Your workout has a plan and a log.',
   text:'You like knowing exactly what you’re doing and seeing proof that it’s working. Strength training gives you a plan to follow, numbers to beat and progress you can actually write down.',
   habits:['Three strength sessions a week: upper, lower, full body','Write down every set and add a little each week','One rest day you actually take'],rule:'Progress over perfection.',read:'type-a-confessions'},
  {id:'slow-burn',name:'The Slow Burn',line:'Your workout should feel good, not punishing.',
   text:'You want to leave a workout feeling better than when you walked in, not wrecked. Pilates, yoga and long walks build real strength without the burnout, and they’re the workouts you’ll still love in ten years.',
   habits:['Two Pilates or yoga classes a week','A 30-minute walk on your off days','Ten minutes of stretching before bed'],rule:'Gentle still counts.',read:'done-romanticizing'},
];
const QUIZZES={
  arc:{route:'quiz',q:QUIZ_Q,r:QUIZ_R,eyebrow:'Free quiz &middot; 1 minute',h1:'Which winter arc are you?',
    intro:'Six quick questions. Find out what this winter is really about for you, and get three habits to start with.',
    is:'Your winter arc is',habits:'Three anchor habits',alt:['#/read/winter-arc-planner','Build your full plan'],src:'quiz-',
    storyIs:'MY WINTER ARC IS',storyHabits:'THREE ANCHOR HABITS',ask:'Which winter arc are you?',url:'vitalityritual.org/quiz/',shareIs:'My winter arc is',file:'my-winter-arc.png',shareEv:'quiz-share'},
  workout:{route:'workout-quiz',q:WQ_Q,r:WQ_R,eyebrow:'Free quiz &middot; 1 minute',h1:'Which workout matches your personality?',
    intro:'Six quick questions. Find the kind of workout you’ll actually stick with, and get three ways to start this week.',
    is:'Your workout match is',habits:'Start this week',alt:['#/quiz','Which winter arc are you?'],src:'wquiz-',
    storyIs:'MY WORKOUT MATCH IS',storyHabits:'START THIS WEEK',ask:'Which workout matches you?',url:'vitalityritual.org/workout-quiz/',shareIs:'My workout match is',file:'my-workout-match.png',shareEv:'wquiz-share'},
};
let quiz={k:'arc',i:0,a:[]};
const quizCfg=()=>QUIZZES[quiz.k];
const quizResult=()=>{const n=[0,0,0,0];quiz.a.forEach(k=>n[k]++);let best=0;n.forEach((v,k)=>{if(v>n[best]||(v===n[best]&&k===quiz.a[quiz.a.length-1]))best=k;});return quizCfg().r[best];};
function quizView(){
  const C=quizCfg(),QQ=C.q;
  if(quiz.i<QQ.length){const [q,opts]=QQ[quiz.i];
    return `<div class="quiz-card"><p class="quiz-step">Question ${quiz.i+1} of ${QQ.length}</p>
      <div class="quiz-bar"><span style="width:${Math.round(quiz.i/QQ.length*100)}%"></span></div>
      <h2>${q}</h2><div class="quiz-opts">${opts.map((o,k)=>`<button type="button" class="quiz-opt" data-quiz-ans="${k}">${o}</button>`).join('')}</div>
      ${quiz.i?'<button type="button" class="quiz-back" data-quiz="back">Back</button>':''}</div>`;}
  const r=quizResult(), a=allArticles().find(x=>x.id===r.read);
  return `<div class="quiz-card quiz-result"><p class="quiz-step">${C.is}</p><h2 class="quiz-name">${r.name}</h2>
    <p class="quiz-line">${r.line}</p><p>${r.text}</p>
    <p class="quiz-step">${C.habits}</p><ol class="quiz-habits">${r.habits.map(h=>`<li>${h}</li>`).join('')}</ol>
    <p class="quiz-rule">“${r.rule}”</p>
    <div class="quiz-actions"><button type="button" class="button" data-quiz="share">Share to your story</button>
      <a class="button quiz-alt" href="${C.alt[0]}">${C.alt[1]}</a></div>
    <button type="button" class="quiz-back" data-quiz="again">Take it again</button>
    ${a?`<p class="quiz-read">Made for ${r.name.replace(/^The /,'the ')}: <a href="#/read/${a.id}">${a.title}</a></p>`:''}</div>
    <div class="quiz-sub"><p class="eyebrow">Free with the Sunday email</p><h3>Get the Winter Arc printable</h3>
    ${editSignup(C.src+r.id,'sub-email-quiz')}</div>`;
}
function quizPage(k='arc'){if(quiz.k!==k)quiz={k,i:0,a:[]};const C=quizCfg();return `<section class="page-head edit-head quiz-head"><div class="wrap">
  <p class="eyebrow">${C.eyebrow}</p>
  <h1>${C.h1}</h1>
  <p>${C.intro}</p>
</div></section><section class="wrap quiz-wrap" id="quiz-root">${quizView()}</section>`;}
function quizDraw(){const r=$('#quiz-root');if(!r)return;r.innerHTML=quizView();
  r.querySelectorAll('form.js-sub').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();
    const input=f.querySelector('input[type=email]'),btn=f.querySelector('button[type=submit]');if(btn)btn.disabled=true;
    const res=await dbSubscribe(input.value,subSource(f.dataset.place||quizCfg().route));if(btn)btn.disabled=false;
    if(res.error){toast(res.error.message);return;}signupThanks(f,true);}));
  r.scrollIntoView({block:'start',behavior:'smooth'});}
document.addEventListener('click',e=>{
  const ans=e.target.closest('[data-quiz-ans]');
  if(ans){quiz.a[quiz.i]=+ans.dataset.quizAns;quiz.i++;
    if(quiz.i===quizCfg().q.length){try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:quizCfg().src+quizResult().id,title:'Quiz result',event:true});}catch(_){}}
    quizDraw();return;}
  const b=e.target.closest('[data-quiz]');if(!b)return;
  if(b.dataset.quiz==='back'){quiz.i=Math.max(0,quiz.i-1);quizDraw();}
  else if(b.dataset.quiz==='again'){quiz={i:0,a:[]};quizDraw();}
  else if(b.dataset.quiz==='share'){b.disabled=true;quizStory(quizResult()).catch(()=>{}).finally(()=>{b.disabled=false;});}
});
async function quizStory(r){const C=quizCfg();
  try{await Promise.all(['400 60px "Bodoni Moda"','italic 400 60px "Bodoni Moda"','400 120px Italianno','400 30px Jost'].map(f=>document.fonts.load(f)));}catch(e){}
  const W=1080,H=1920,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
  const BG='#efe9e1',INK='#3b322a',COCOA='#5a4433',MUTED='#7d6d60',RULE='#cdbfb0';
  x.fillStyle=BG;x.fillRect(0,0,W,H);x.strokeStyle=RULE;x.lineWidth=2;x.strokeRect(54,54,W-108,H-108);
  x.textAlign='center';x.textBaseline='alphabetic';
  const spaced=(t,y,px,col,gap)=>{x.font=`400 ${px}px Jost, sans-serif`;x.fillStyle=col;const ch=[...t];const ws=ch.map(k=>x.measureText(k).width);const tot=ws.reduce((a,b)=>a+b,0)+gap*(ch.length-1);let cx=W/2-tot/2;x.textAlign='left';ch.forEach((k,i)=>{x.fillText(k,cx,y);cx+=ws[i]+gap;});x.textAlign='center';};
  const wrap=(t,font,max)=>{x.font=font;const out=[];let cur='';t.split(/\s+/).forEach(w=>{const n=cur?cur+' '+w:w;if(x.measureText(n).width>max&&cur){out.push(cur);cur=w;}else cur=n;});if(cur)out.push(cur);return out;};
  spaced('THE VIRI EDIT',300,28,MUTED,9);
  spaced(C.storyIs,420,26,MUTED,7);
  let size=150,nl;do{nl=wrap(r.name,`400 ${size}px Italianno, cursive`,900);if(nl.length<=2)break;size-=10;}while(size>90);
  let y=560;x.fillStyle=COCOA;nl.forEach(l=>{x.font=`400 ${size}px Italianno, cursive`;x.fillText(l,W/2,y);y+=size*0.95;});
  y+=20;x.fillStyle=INK;wrap(r.line,'400 56px "Bodoni Moda", Georgia, serif',820).forEach(l=>{x.font='400 56px "Bodoni Moda", Georgia, serif';x.fillText(l,W/2,y);y+=56*1.3;});
  y+=30;x.fillStyle=RULE;x.fillRect(W/2-40,y,80,2);y+=90;
  spaced(C.storyHabits,y,24,MUTED,7);y+=78;
  r.habits.forEach(h=>{wrap(h,'400 46px "Bodoni Moda", Georgia, serif',820).forEach(l=>{x.font='400 46px "Bodoni Moda", Georgia, serif';x.fillStyle=INK;x.fillText(l,W/2,y);y+=46*1.25;});y+=34;});
  x.font='italic 400 50px "Bodoni Moda", Georgia, serif';x.fillStyle=COCOA;x.fillText(C.ask,W/2,Math.min(Math.max(y+40,1580),1610));
  spaced(C.url.replace(/\/$/,'').toUpperCase(),Math.min(Math.max(y+115,1655),1685),28,INK,9);
  const blob=await new Promise(res=>c.toBlob(res,'image/png'));if(!blob)return;
  try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:C.shareEv,title:'Shared quiz result',event:true});}catch(e){}
  const file=new File([blob],C.file,{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:r.name,text:`${C.shareIs} ${r.name}. Which one are you? ${C.url}`});return;}
    catch(e){if(e&&e.name==='AbortError')return;}}
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=C.file;document.body.appendChild(a);a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},1000);
}
/* vitalityritual.org/printable (13 Nov 2026): the free Winter Arc printable,
   unlocked by joining the VIRI Edit. Sign-ups here are tagged "printable:<from>". */
const PRINTABLE_PDF='/free/winter-arc-printable.pdf';
function printablePage(){return `<section class="page-head edit-head sub-page print-page"><div class="wrap">
  <p class="eyebrow">Free printable</p>
  <h1>The Winter Arc printable.</h1>
  <p>Three pages to print or fill in on your tablet: a 30-day habit tracker, thirty days of small habits, and a simple plan for December, January and February.</p>
  <div id="print-get">${editSignup('printable','sub-email-print').replace('>Subscribe<','>Get the printable<').replace('First looks at new articles and one thing worth trying. One email a week.','Join the VIRI Edit, a free Sunday email, and your download opens right here. Unsubscribe anytime.')}</div>
</div></section>
<section class="wrap print-more"><img class="print-preview" src="assets/printable-preview.jpg" alt="The three pages of the VIRI Winter Arc printable: a habit tracker, thirty days of small habits, and the season ahead" width="1600" height="680">
</section>`;}
/* Every other sign-up box: a short thank-you in the box's place. Only the Winter Arc quiz,
   whose box offers the printable, passes printable=true to hand it over. */
function signupThanks(form,printable){const d=document.createElement('div');d.className='sub-thanks';
  d.innerHTML=`<p class="sub-thanks-head">You’re on the list. The VIRI Edit arrives on Sundays.</p>${printable?`
    <a class="button small" href="${PRINTABLE_PDF}" download="VIRI-Winter-Arc-Printable.pdf">Download your free printable</a>
    <p class="sub-thanks-note">A 30-day habit tracker, thirty days of small habits and a plan for the season ahead.</p>`:''}`;
  form.replaceWith(d);
  if(printable)try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'printable-thanks',title:'Printable after sign-up',event:true});}catch(e){}}
function unlockPrintable(){const box=$('#print-get');if(!box)return;
  box.innerHTML=`<div class="print-done"><p class="edit-sub-kicker">You’re on the list</p>
    <a class="button" href="${PRINTABLE_PDF}" download="VIRI-Winter-Arc-Printable.pdf">Download the printable</a>
    <p class="edit-sub-note">The VIRI Edit arrives on Sundays. Print it, or open it in any notes app that lets you write on PDFs.</p></div>`;
  try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'printable-unlock',title:'Unlocked the printable',event:true});}catch(e){}}
/* The 2026 performance review (26 Dec): the box under the article hands over the
   printable after joining the VIRI Edit, and the review form jumps to each step. */
const REVIEW_PDF='/free/viri-2026-performance-review.pdf';
const reviewSignup=()=>editSignup('perfreview','sub-email-review').replace('>Subscribe<','>Get the PDF<').replace('New stories in your inbox, every Sunday','All six steps, ready to print and fill in').replace('First looks at new articles and one thing worth trying. One email a week.','Enter your email to get the PDF. You’ll also join The VIRI Edit, a free email every Sunday, and you can unsubscribe anytime.');
function unlockReview(form){const d=document.createElement('div');d.className='sub-thanks';
  d.innerHTML=`<p class="sub-thanks-head">You’re on the list. The VIRI Edit arrives on Sundays.</p><a class="button small" href="${REVIEW_PDF}" download="VIRI-2026-Performance-Review.pdf">Download the PDF</a>`;
  form.replaceWith(d);
  try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'review-unlock',title:'Unlocked the performance review',event:true});}catch(e){}}
document.addEventListener('click',e=>{const a=e.target.closest('.pr a[data-step]');if(!a)return;e.preventDefault();document.getElementById(a.dataset.step)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});});
/* Where a reader came from, saved with their sign-up as "<place>:<from>" in
   subscribers.source (40 characters). A link can say it with ?from=instagram;
   otherwise the referring site is used, and a visit with neither is "direct".
   It is worked out once per visit, so later pages keep it. */
function fromHost(h){h=String(h||'').toLowerCase().replace(/^www\./,'');if(!h)return '';
  if(/(^|\.)pinterest\.|(^|\.)pin\.it$/.test(h))return 'pinterest';
  if(/(^|\.)instagram\.com$/.test(h))return 'instagram';
  if(/(^|\.)substack\.com$|substackcdn/.test(h))return 'substack';
  if(/(^|\.)google\./.test(h))return 'google';
  if(/(^|\.)(facebook|fb)\.com$/.test(h))return 'facebook';
  if(/(^|\.)tiktok\.com$/.test(h))return 'tiktok';
  if(/(^|\.)(bing|duckduckgo)\.com$/.test(h))return 'search';
  return h.slice(0,24);}
const VISIT_FROM=(()=>{let saved='';try{saved=sessionStorage.getItem('viri-from')||'';}catch(e){}
  let q;try{q=new URLSearchParams(location.search);}catch(e){q=new URLSearchParams();}
  const tag=(q.get('from')||'').toLowerCase().replace(/[^a-z0-9-]/g,'').slice(0,24);
  let ref='';try{const r=new URL(document.referrer);if(r.hostname!==location.hostname)ref=fromHost(r.hostname);}catch(e){}
  if(!ref&&q.get('ref'))ref=fromHost(q.get('ref'));   /* /subscribe/ passes its referrer on */
  const f=(saved&&saved!=='direct'?saved:'')||tag||ref||saved||'direct';   /* a tagged link beats an earlier untagged page */
  try{sessionStorage.setItem('viri-from',f);}catch(e){}
  /* take the tag out of the address bar, so a link copied from here is not counted as Instagram again */
  if(q.has('from')||q.has('ref')){q.delete('from');q.delete('ref');const rest=q.toString();try{history.replaceState(null,'',location.pathname+(rest?'?'+rest:'')+location.hash);}catch(e){}}
  return f;})();
const subSource=place=>`${place}:${VISIT_FROM}`.slice(0,40);
/* Visitor counts with GoatCounter (no cookies, nothing personal kept). Off until
   GC_SITE holds the site code Margaret picks at goatcounter.com. Every article
   lives behind a #, so each page is counted by hand with its # path. */
const GC_SITE='vitalityritual';
/* Which page is showing. Normally that is the part after "#". An article page
   (/read/<id>/) keeps its real address, so Google can list it, and its path names it. */
const routeStr=()=>{if(location.hash)return location.hash.replace(/^#\/?/,'');const m=location.pathname.match(/^\/read\/([a-z0-9-]+)\/?$/i);return m?'read/'+m[1]:'';};
/* moving on from an article page drops its path, so addresses stay /#/... */
window.addEventListener('hashchange',()=>{if(location.hash&&/^\/read\//.test(location.pathname))history.replaceState(null,'','/'+location.search+location.hash);});
/* Back and Forward between an article's own address and a /#/ page may not fire hashchange,
   so redraw if what is on screen no longer matches the address. */
/* pages carry <base href="/">, so on an article's own address a "#/..." link would reload the
   whole site; move there without loading instead */
document.addEventListener('click',e=>{if(e.defaultPrevented||e.button||e.metaKey||e.ctrlKey||e.shiftKey||!/^\/read\//.test(location.pathname))return;
  const l=e.target.closest&&e.target.closest('a[href^="#"]');if(!l||l.target)return;e.preventDefault();location.hash=l.getAttribute('href');});
let shownRoute=null;
window.addEventListener('popstate',()=>setTimeout(()=>{if(shownRoute!==null&&routeStr()!==shownRoute)render();},0));
let gcLast='';
function countView(){if(!GC_SITE)return;
  const path='/'+routeStr();
  if(path===gcLast)return;
  const send=()=>{const first=!gcLast;const prev=gcLast;gcLast=path;
    try{window.goatcounter.count({path,title:document.title,referrer:first?(document.referrer||(VISIT_FROM!=='direct'?VISIT_FROM:'')):location.origin+prev});}catch(e){}};
  if(window.goatcounter&&window.goatcounter.count){send();return;}
  if(!document.getElementById('gc-script')){window.goatcounter={no_onload:true};const sc=document.createElement('script');sc.id='gc-script';sc.async=true;
    sc.dataset.goatcounter=`https://${GC_SITE}.goatcounter.com/count`;sc.src='https://gc.zgo.at/count.js';
    sc.addEventListener('load',()=>countView());document.head.appendChild(sc);}
}
/* Topic filters on the edit's index (15 Oct 2026): a thin "Stories" bar over the grid,
   words rather than buttons, like the top menu. Only topics that have articles show,
   in this order; a new topic on an article appears at the end. */
let editTopic='All';
const TOPIC_ORDER=['Fitness','Wellness','Career','Money','Lifestyle'];
function editTopics(){
  const have=[...new Set(stories().map(a=>a.category))];
  const topics=['All',...TOPIC_ORDER.filter(t=>have.includes(t)),...have.filter(t=>!TOPIC_ORDER.includes(t)).sort()];
  return `<nav class="edit-topics" aria-label="Filter stories by topic"><span class="edit-topics-label">Stories</span><div class="edit-topics-list">${topics.map(t=>`<button class="edit-topic" data-action="edit-topic" data-id="${escapeHTML(t)}" aria-pressed="${editTopic===t}">${escapeHTML(t)}</button>`).join('')}</div></nav>`;
}
function readPage(id){if(id&&id.startsWith('topic-')){const t=TOPIC_ORDER.find(x=>x.toLowerCase()===id.slice(6));if(t)editTopic=t;id=null;}if(id){const a=allArticles().find(x=>x.id===id);if(!a)return notFound();if(a.tool)return toolArticle(a);
  return `<article class="article">
    <div class="read-progress" aria-hidden="true"><span></span></div>
    <div class="wrap">
      ${backLink(a)}
      <header class="article-head${a.titleLines?' is-split':''}">
        <p class="eyebrow">${escapeHTML(a.category)} &middot; The VIRI edit</p>
        <h1>${a.titleLines?a.titleLines.map(escapeHTML).join(' <br>'):escapeHTML(a.title)}</h1>
        <div class="article-titles">
          <p class="standfirst">${escapeHTML(a.desc)}</p>
          <p class="byline">${a.date?`<time datetime="${a.date}">${fmtLong(a.date)}</time><span class="byline-dot" aria-hidden="true">&middot;</span>`:''}<span>${readMinutes(a)} min read</span>${a.author?`<span class="byline-dot" aria-hidden="true">&middot;</span><span>By ${escapeHTML(a.author)}</span>`:''}</p>
        </div>
        ${a.img&&PIN_CREDIT.has(a.id)?`<figure class="article-figure has-credit"><div class="figure-frame"><img src="${A+a.img}" alt="${escapeHTML(a.desc)}"></div><figcaption class="figure-credit">Image courtesy of Pinterest</figcaption></figure>`:`<figure class="article-figure">${a.img?`<img src="${A+a.img}" alt="${escapeHTML(a.desc)}">`:`<span class="card-ph" role="img" aria-label="Photograph to come"><span class="ph-mark">${phMark()}</span><span class="ph-cap">Photo<br>to come</span></span>`}</figure>`}
      </header>
      <div class="article-body">
        <aside class="article-rail">${subscribeBox()}${readNext(a.id)}</aside>
        <div class="article-prose">
          ${withPull(a).replace('<!--pr-signup-->',reviewSignup)}
          ${a.id==='winter-arc-planner'?'':articleEndSub()}
          <div class="article-foot">${button('Find your next ritual','#/explore')}</div>
        </div>
      </div>
    </div>
  </article>`;}
  return readIndex();}
/* ===================== Explore: map, classes, rosters ===================== */
/* No day, no time of day, no class: Explore lists studios now, and when
   somebody trains is something they tell us, not something we invent. */
let ex={city:'dc',cat:'All',members:false,query:'',venue:null};
let exView='studios';
document.addEventListener('change',e=>{if(e.target&&e.target.id==='ex-city-select'){ex={...ex,city:e.target.value,venue:null};render(false);}});   /* 'studios' or 'passes': the two tabs under the city row */
const exCity=()=>VIRI.cities.find(c=>c.id===ex.city)||VIRI.cities[0];
const exVenue=id=>VIRI.venues.find(v=>v.id===id);
const exPerson=id=>VIRI.people.find(p=>p.id===id);
/* Real members live in state.people, the sample roster in VIRI.people.
   Pages should not have to know which they are holding. */
const personById=id=>(state.people&&state.people[id])||exPerson(id)||null;
let exAll=null;
/* buildClasses is gone. Studios are real; their timetables were not. */
const exVenues=()=>((window.VIRI&&VIRI.venues)||[]);


function exMatch(v){
  if(v.city!==ex.city)return false;
  if(ex.cat!=='All'&&v.cat!==ex.cat)return false;
  if(ex.members&&!((state.venueCounts||{})[v.id]))return false;
  if(ex.query){const q=ex.query.toLowerCase();
    if(!((v.brand+' '+v.area+' '+v.cat).toLowerCase().includes(q)))return false;}
  return true;
}
const exFiltered=()=>exVenues().filter(exMatch);

/* ---- map geometry ---- */
function exBox(city){
  /* frame on the studios and neighborhoods only — water and parks may run off the edge */
  const pts=[];
  VIRI.venues.forEach(v=>{if(v.city===city.id)pts.push([v.lon,v.lat]);});
  city.areas.forEach(a=>pts.push([a.lon,a.lat]));
  let w=Math.min(...pts.map(p=>p[0])),e=Math.max(...pts.map(p=>p[0]));
  let s=Math.min(...pts.map(p=>p[1])),n=Math.max(...pts.map(p=>p[1]));
  const px=(e-w)*0.14||0.01, py=(n-s)*0.14||0.01;
  w-=px;e+=px;s-=py;n+=py;
  const k=Math.cos((s+n)/2*Math.PI/180), target=640/1000;
  const dw=(e-w)*k, dh=n-s;
  if(dh/dw<target){const add=(dw*target-dh)/2;s-=add;n+=add;}
  else{const add=(dh/target/k-(e-w))/2;w-=add;e+=add;}
  return {w,e,s,n};
}
function exXY(b,lon,lat){return [(lon-b.w)/(b.e-b.w)*1000,(1-(lat-b.s)/(b.n-b.s))*640];}
const exPath=(b,line)=>line.map((p,i)=>(i?'L':'M')+exXY(b,p[0],p[1]).map(v=>v.toFixed(1)).join(' ')).join(' ');

function exSchematic(){
  const city=exCity(), b=exBox(city), list=exFiltered();
  const counts={}; list.forEach(c=>{counts[c.venue]=(counts[c.venue]||0)+1;});
  const venues=VIRI.venues.filter(v=>v.city===city.id);
  const water=city.water.map(l=>`<path d="${exPath(b,l)}" fill="none" stroke="var(--map-water)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>`).join('');
  const green=city.green.map(l=>`<path d="${exPath(b,l)+(l.length>2?' Z':'')}" fill="${l.length>2?'var(--map-green)':'none'}" stroke="var(--map-green)" stroke-width="${l.length>2?0:9}" stroke-linecap="round"/>`).join('');
  const pinPts=venues.map(v=>exXY(b,v.lon,v.lat));
  const placed=[];
  const labels=city.areas.map(a=>{
    const[x,y]=exXY(b,a.lon,a.lat);
    const half=a.n.length*5.2+12;
    let ly=y-20, tries=0;
    while(tries<3&&pinPts.some(p=>Math.abs(p[0]-x)<half+16&&p[1]>ly-16&&p[1]<ly+10)){ly-=24;tries++;}
    if(x-half<8||x+half>992||ly<24||ly>622)return '';
    if(pinPts.some(p=>Math.abs(p[0]-x)<half+16&&p[1]>ly-16&&p[1]<ly+10))return '';
    if(placed.some(p=>Math.abs(p[0]-x)<p[2]+half+18&&Math.abs(p[1]-ly)<24))return '';
    placed.push([x,ly,half]);
    return `<text class="map-area" x="${x.toFixed(1)}" y="${ly.toFixed(1)}" text-anchor="middle">${escapeHTML(a.n.toUpperCase())}</text>`;}).join('');
  const pins=venues.map(v=>{
    const[x,y]=exXY(b,v.lon,v.lat), n=counts[v.id]||0, on=ex.venue===v.id;
    const r=n?9+Math.min(n,6)*1.5:6.5;
    return `<g class="map-pin ${on?'is-on':''} ${n?'':'is-empty'}" data-action="ex-venue" data-id="${v.id}" tabindex="0" role="button"
      aria-label="${escapeHTML(v.brand)}, ${escapeHTML(v.area)} — ${n} class${n===1?'':'es'}">
      <circle class="pin-halo" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(r+9).toFixed(1)}"/>
      <circle class="pin-dot" cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}"/>
      ${n?`<text class="pin-n" x="${x.toFixed(1)}" y="${(y+4.2).toFixed(1)}" text-anchor="middle">${n}</text>`:''}
      <title>${escapeHTML(v.brand)} · ${escapeHTML(v.area)}</title></g>`;}).join('');
  return `<svg class="map-svg" id="ex-map" viewBox="0 0 1000 640" role="img" aria-label="${escapeHTML(city.name)} studio map">
      <rect x="0" y="0" width="1000" height="640" fill="var(--map-ground)"/>
      <g id="ex-mapg">${green}${water}${labels}${pins}</g>
    </svg>`;
}


/* ---- slippy tile map (no library: web-mercator tiles + markers) ---- */
const TILE=256, TILE_URL=(z,x,y)=>`https://tile.openstreetmap.org/${z}/${x}/${y}.png`;
const lon2x=(lon,z)=>(lon+180)/360*Math.pow(2,z);
const lat2y=(lat,z)=>{const r=lat*Math.PI/180;return (1-Math.log(Math.tan(r)+1/Math.cos(r))/Math.PI)/2*Math.pow(2,z);};
const x2lon=(x,z)=>x/Math.pow(2,z)*360-180;
const y2lat=(y,z)=>{const n=Math.PI-2*Math.PI*y/Math.pow(2,z);return 180/Math.PI*Math.atan(.5*(Math.exp(n)-Math.exp(-n)));};
let mapS={z:13,cx:0,cy:0,pan:null,fail:0,ok:0,dead:false,city:null};

function exMap(){
  const city=exCity();
  return `<div class="map-shell">
    <div class="map-frame" id="ex-mapframe">
      <div class="map-world" id="ex-world" aria-hidden="true"></div>
      <div class="map-markers" id="ex-markers"></div>
      <div class="map-fallback" id="ex-fallback" hidden><div class="map-fallback-in">${exSchematic()}</div>
        <p class="map-fallback-note">Map tiles cannot load in this published preview &mdash; its security policy blocks outside images. Open the files locally and the real map appears here. This is the fallback.</p></div>
      <div class="map-tools">
        <button class="circle-button" data-action="ex-zoom" data-dir="in" aria-label="Zoom in">+</button>
        <button class="circle-button" data-action="ex-zoom" data-dir="out" aria-label="Zoom out">&minus;</button>
        <button class="circle-button" data-action="ex-zoom" data-dir="reset" aria-label="Fit all studios">&#8634;</button>
      </div>
      <p class="map-credit">&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors</p>
    </div>
    <p class="map-foot">${VIRI.venues.filter(v=>v.city===city.id).length} places to train in ${escapeHTML(city.name)} &middot; drag to move &middot; locations approximate</p>
    <p class="map-note">Locations are approximate, and listing a studio or gym does not imply a partnership. Check schedules and prices with them directly.</p>
  </div>`;
}
function exFitCity(){
  const city=exCity(), vs=VIRI.venues.filter(v=>v.city===city.id);
  const el=$('#ex-mapframe'); if(!el||!vs.length)return;
  const w=el.clientWidth||900, h=el.clientHeight||560;
  let z=17;
  for(;z>9;z--){
    const xs=vs.map(v=>lon2x(v.lon,z)*TILE), ys=vs.map(v=>lat2y(v.lat,z)*TILE);
    if(Math.max(...xs)-Math.min(...xs)<w-120&&Math.max(...ys)-Math.min(...ys)<h-120)break;
  }
  mapS.z=z; mapS.city=city.id;
  mapS.cx=vs.reduce((s,v)=>s+lon2x(v.lon,z),0)/vs.length;
  mapS.cy=vs.reduce((s,v)=>s+lat2y(v.lat,z),0)/vs.length;
}
function exDraw(){
  const frame=$('#ex-mapframe'), world=$('#ex-world'), marks=$('#ex-markers');
  if(!frame||!world)return;
  const w=frame.clientWidth, h=frame.clientHeight, z=mapS.z, n=Math.pow(2,z);
  const px=mapS.cx*TILE-w/2, py=mapS.cy*TILE-h/2;      /* world px of top-left */
  const x0=Math.floor(px/TILE)-1, y0=Math.floor(py/TILE)-1;
  const cols=Math.ceil(w/TILE)+3, rows=Math.ceil(h/TILE)+3;
  let html='';
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){
    const tx=x0+c, ty=y0+r; if(ty<0||ty>=n)continue;
    const wx=((tx%n)+n)%n;
    html+=`<img class="map-tile" src="${TILE_URL(z,wx,ty)}" alt="" loading="eager" draggable="false"
      style="left:${Math.round(tx*TILE-px)}px;top:${Math.round(ty*TILE-py)}px">`;
  }
  world.innerHTML=html;
  world.querySelectorAll('.map-tile').forEach(t=>{
    t.addEventListener('error',()=>{if(++mapS.fail>=4&&!mapS.ok)exFallback(true);});
    t.addEventListener('load',()=>{mapS.ok++;});
  });
  if(marks){
    const counts={}; exFiltered().forEach(c=>{counts[c.venue]=(counts[c.venue]||0)+1;});
    marks.innerHTML=VIRI.venues.filter(v=>v.city===exCity().id).map(v=>{
      const mx=lon2x(v.lon,z)*TILE-px, my=lat2y(v.lat,z)*TILE-py, k=counts[v.id]||0;
      return `<button class="map-mark ${ex.venue===v.id?'is-on':''} ${k?'':'is-empty'}"
        style="left:${mx.toFixed(1)}px;top:${my.toFixed(1)}px" data-action="ex-venue" data-id="${v.id}"
        title="${escapeHTML(v.brand)} · ${escapeHTML(v.area)}"
        aria-label="${escapeHTML(v.brand)}, ${escapeHTML(v.area)} — ${k} class${k===1?'':'es'}">${k||''}</button>`;
    }).join('');
  }
}
function exFallback(on){
  mapS.dead=on;
  const f=$('#ex-fallback'), w=$('#ex-world'), m=$('#ex-markers'), c=$('#ex-credit');
  if(f)f.hidden=!on;
  if(w)w.style.visibility=on?'hidden':'visible';
  if(m)m.style.visibility=on?'hidden':'visible';
  $('#ex-mapframe')?.classList.toggle('is-fallback',on);
}
function exBindMap(){
  const frame=$('#ex-mapframe'); if(!frame)return;
  if(mapS.city!==exCity().id||!mapS.cx)exFitCity();
  mapS.fail=0;mapS.ok=0;
  exDraw();
  if(mapS.dead)exFallback(true);
  frame.addEventListener('mousedown',mapDown);frame.addEventListener('touchstart',mapDown,{passive:true});
  frame.addEventListener('touchmove',mapMove,{passive:false});
  frame.addEventListener('touchend',mapUp);frame.addEventListener('touchcancel',mapUp);
  /* the window ones once only: they used to be added again on every redraw of
     the map, so a single drag on a computer ran the redraw several times over */
  if(!mapWindowBound){mapWindowBound=true;window.addEventListener('mousemove',mapMove);window.addEventListener('mouseup',mapUp);}
}
/* Dragging slides the tiles and dots already drawn (a GPU transform, once per
   frame) instead of rebuilding every tile and dot on every finger movement,
   which is what made it lag on phones. exDraw draws a spare ring of tiles, so
   it only has to redraw when the drag passes ~200px, and once on release. */
let mapWindowBound=false, mapOff={x:0,y:0}, mapRaf=0;
const mapPt=e=>{const t=e.touches?e.touches[0]:e;return {x:t.clientX,y:t.clientY};};
const mapLayers=()=>[$('#ex-world'),$('#ex-markers')];
function mapShift(x,y){mapLayers().forEach(l=>{if(l)l.style.transform=x||y?`translate3d(${x}px,${y}px,0)`:'';});}
function mapDown(e){
  if(e.target.closest('.map-mark')||e.target.closest('.map-tools'))return;
  const p=mapPt(e);mapS.pan={x:p.x,y:p.y,cx:mapS.cx,cy:mapS.cy};mapOff={x:0,y:0};
  $('#ex-mapframe')?.classList.add('is-dragging');
}
function mapPaint(){
  mapRaf=0; if(!mapS.pan)return;
  if(Math.abs(mapOff.x)>200||Math.abs(mapOff.y)>200){
    mapS.cx=mapS.pan.cx-mapOff.x/TILE; mapS.cy=mapS.pan.cy-mapOff.y/TILE;
    mapS.pan={x:mapS.pan.x+mapOff.x,y:mapS.pan.y+mapOff.y,cx:mapS.cx,cy:mapS.cy};
    mapOff={x:0,y:0}; mapShift(0,0); exDraw(); return;
  }
  mapShift(mapOff.x,mapOff.y);
}
function mapMove(e){
  if(!mapS.pan)return;
  const p=mapPt(e); mapOff={x:p.x-mapS.pan.x,y:p.y-mapS.pan.y};
  if(!mapRaf)mapRaf=requestAnimationFrame(mapPaint);
  if(e.cancelable)e.preventDefault();
}
function mapUp(){
  if(!mapS.pan)return;
  if(mapRaf){cancelAnimationFrame(mapRaf);mapRaf=0;}
  const moved=mapOff.x||mapOff.y;
  mapS.cx=mapS.pan.cx-mapOff.x/TILE; mapS.cy=mapS.pan.cy-mapOff.y/TILE;
  mapS.pan=null; mapOff={x:0,y:0};
  $('#ex-mapframe')?.classList.remove('is-dragging');
  if(moved){mapShift(0,0);exDraw();}
}
function exZoom(dir){
  if(dir==='reset'){exFitCity();exDraw();return;}
  const z=Math.min(18,Math.max(10,mapS.z+(dir==='in'?1:-1)));
  if(z===mapS.z)return;
  const k=Math.pow(2,z-mapS.z);
  mapS.cx*=k;mapS.cy*=k;mapS.z=z;
  mapS.fail=0;
  exDraw();
}

/* ---- people ---- */
function exAvatars(ids,max){
  const shown=ids.slice(0,max||4);
  return `<span class="av-stack">${shown.map(id=>{const p=personById(id);
    return `<span class="av" title="${escapeHTML(p?p.name:'')}">${escapeHTML(initials(p?p.name:'V'))}</span>`;}).join('')}${
    ids.length>shown.length?`<span class="av av-more">+${ids.length-shown.length}</span>`:''}</span>`;
}
const exLinked=id=>state.connections.includes(id)?'connected'
  :(state.incoming||[]).includes(id)?'incoming'
  :(state.requests||[]).includes(id)?'requested':'none';
function exConnectBtn(p){
  const s=exLinked(p.id);
  return `<button class="button small ${s==='none'?'':'outline'}" data-action="ex-connect" data-id="${p.id}"
    aria-pressed="${s!=='none'}" ${s==='connected'?'disabled':''}>${
    s==='connected'?'Connected &#10003;':s==='requested'?'Requested':'Connect'}</button>`;
}
function exPersonCard(p,cls){
  return `<article class="person">
    <button class="person-av" data-action="ex-person" data-id="${p.id}" aria-label="View ${escapeHTML(p.name)}'s profile">${escapeHTML(initials(p.name))}</button>
    <div class="person-body">
      <h4>${escapeHTML(p.name)}</h4>
      <p class="person-meta">${escapeHTML(p.area)} &middot; ${p.months} month${p.months===1?'':'s'} on VIRI &middot; ${p.classes} classes</p>
      <p class="person-line">${escapeHTML(p.line)}</p>
      <p class="person-cats">${p.cats.map(c=>`<span class="tag">${escapeHTML(c)}</span>`).join('')}</p>
    </div>
    <div class="person-act">${exConnectBtn(p)}</div>
  </article>`;
}

/* ---- class detail ---- */

function studiosPage(id){if(id){const s=studios.find(s=>s.id===id);if(!s)return notFound();return `<section class="page-head"><div class="wrap"><a class="text-link" href="#/studios">${arrowLeft} All studios &amp; gyms</a><p class="eyebrow" style="margin-top:28px">${s.category}</p><h1>${s.name}</h1></div></section><div class="wrap studio-detail">${studioPhoto(s)?`<img src="${A+studioPhoto(s)}" alt="A studio space of the kind ${s.name} runs">`:`<div class="studio-detail-ph" aria-hidden="true"><span>${s.name}</span><small>${s.category}</small></div>`}<div class="studio-description"><h2>${s.intro}</h2><p>${s.description}</p><div class="studio-facts"><div><span class="small">The movement</span><br>${s.focus}</div></div><p class="small"><strong>Before you go</strong><br>${s.bring} Locations, formats, and amenities vary; confirm with them directly.</p><div style="display:flex;gap:12px;flex-wrap:wrap;margin-top:20px"><a class="button" href="${s.url}" target="_blank" rel="noopener">Visit website ${arrow}</a><button class="button outline" data-action="save-studio" data-id="${s.id}" aria-pressed="${state.saved.includes(s.id)}">${state.saved.includes(s.id)?'Saved ✓':'Save'}</button></div></div></div><div class="wrap">${info('Listings are for discovery. VIRI has no booking integration or confirmed partnership with these brands.')}<div class="community-banner"><div><h3>Find someone to go with.</h3><p>Explore the people who train ${s.category==='Gym'?'at the gym':'in '+s.category.toLowerCase()} near you.</p></div><a href="#/explore" class="button" data-action="studio-explore" data-category="${s.category}">Explore ${s.category==='Gym'?'gyms':s.category.toLowerCase()} ${arrow}</a></div></div>`;}return `<section class="page-head"><div class="wrap"><p class="eyebrow">Discover a new ritual</p><h1>A studio or gym for every kind of you.</h1><p>Add your favorite places to move, then find your people.</p></div></section><section class="wrap" style="padding-bottom:80px"><div class="explore-grid">${studios.map(studioCard).join('')}</div></section>`;}
const phMark=()=>`<svg viewBox="0 0 48 40" aria-hidden="true"><rect x="1" y="1" width="46" height="38" rx="1"/><circle cx="16" cy="14" r="4.2"/><path d="M4 33l12-11 8 7 7-6 13 11"/></svg>`;
function aboutPage(){return `<section class="about-hero about-hero--week">
  <img class="about-vr" src="${A}about-vr.svg" alt="" aria-hidden="true">
  <div class="wrap about-hero-grid">
    <div class="about-hero-copy">
      <p class="eyebrow">Vitality Ritual</p>
      <h1>Build Community<br>Around What<br>Moves You.</h1>
      <p class="about-hero-sub">You already have a routine. VIRI shows you the women who share it.</p>
      ${button('join now','#/signup','light')}
    </div>
    <div class="week-stack" role="img" aria-label="Examples of what VIRI shows: a weekly Pilates class with others who go, a guest pass offered, a monthly running goal at 26 of 40 miles, a long run logged with likes, and a friend adding your run to her week">
      <div class="wk-col">
        <article class="wk-card"><p class="wk-tag">Your week</p><p class="wk-what">Reformer Pilates</p><p class="wk-where">Tuesday &middot; 5&ndash;7am &middot; Dupont Circle</p><p class="wk-who"><span class="wk-av">AG</span><span class="wk-av">MR</span><span class="wk-av">+2</span><span class="wk-also">also go</span></p></article>
        <article class="wk-card"><p class="wk-tag">Goals</p><p class="wk-what">Run 40 miles</p><p class="wk-where">This month &middot; 26 of 40</p><span class="wk-bar" aria-hidden="true"><span style="width:65%"></span></span></article>
        <article class="wk-card"><p class="wk-tag">Friends</p><p class="wk-what wk-what-sm">Sam added your Thursday run to her week</p><p class="wk-where">Join them next time</p></article>
      </div>
      <div class="wk-col wk-col-2">
        <article class="wk-card"><p class="wk-tag">Guest pass</p><p class="wk-what">Spin class</p><p class="wk-where">Thursday &middot; 5&ndash;7pm &middot; Navy Yard</p><p class="wk-pill">Ask for this pass</p></article>
        <article class="wk-card"><p class="wk-tag">Sessions</p><p class="wk-what">Saturday long run</p><p class="wk-where">8.2 mi &middot; 1h 14m &middot; with SI</p><p class="wk-who wk-likes"><span aria-hidden="true">&#9825;</span> 3 &nbsp;&middot;&nbsp; 2 comments</p></article>
      </div>
      <p class="wk-note">An example of what you&rsquo;ll see</p>
    </div>
  </div></div></section><section class="section"><div class="wrap about-story"><h2>Make a big city<br>feel a little smaller.</h2><div class="prose"><p>VIRI is a social network for people who want to live actively and connect locally. Build your own circle by discovering people in your area who share your interests, attend the same studios, take similar classes, follow similar routines, or have similar schedules.</p><p>Whether it’s finding a Pilates or yoga class, a new weight lifting buddy, or a partner to train for your next marathon with, VIRI helps you connect with people outside your existing network from across your city. Meet new people, build your community, and create your own corner of the city.</p></div></div></section>
<section class="section feat-section" data-reveal><div class="wrap">
  <p class="eyebrow">What&rsquo;s inside</p>
  <h2 class="feat-title">Built around the way you already train.</h2>
  <ol class="feat-grid">
    <li><span class="feat-no">01</span><h3>Your week</h3><p>Tell VIRI where you train and roughly when. It shows you the women who are in the same room at the same time.</p></li>
    <li><span class="feat-no">02</span><h3>Explore</h3><p>More than ${(Math.floor(VIRI.venues.length/100)*100).toLocaleString('en-US')} studios and gyms across ${VIRI.cities.length} US cities, from ${escapeHTML(VIRI.cities[0].name)} to ${escapeHTML(VIRI.cities[VIRI.cities.length-1].name)}, on a map you can search.</p></li>
    <li><span class="feat-no">03</span><h3>Guest passes</h3><p>Got a guest pass you won&rsquo;t use? Offer it. Want to try a studio or gym? Ask a member for one. VIRI doesn&rsquo;t hand out passes; you arrange it between you.</p></li>
    <li><span class="feat-no">04</span><h3>Sessions</h3><p>Log a run, a class or a long walk with the time, the distance, a photo and who you went with.</p></li>
    <li><span class="feat-no">05</span><h3>Goals</h3><p>Set a weekly or monthly goal, check in on the days you choose, and keep a record of every goal you finish.</p></li>
    <li><span class="feat-no">06</span><h3>Friends</h3><p>Friends can like and comment on your sessions. See something you&rsquo;d go to? Tap &ldquo;Join them next time&rdquo; and it joins your week.</p></li>
    <li><span class="feat-no">07</span><h3>Quiet notifications</h3><p>You see them inside VIRI. If you want email, it&rsquo;s one summary a day, and only on days something happened.</p></li>
    <li><span class="feat-no">08</span><h3>Yours to control</h3><p>Women only. Your age stays hidden unless you show it, everything beyond your name and city is optional, and you can block, report or delete your account any time.</p></li>
  </ol>
  <div class="feat-cta">${button('Join VIRI','#/signup')}<a class="button outline" href="#/connect">Contact us ${arrow}</a></div>
</div></section>
<section class="philosophy" data-reveal><div class="philosophy-band">
  <figure class="philosophy-media"><img src="${A}studio-sculpt.jpg" alt="Women working out together in a bright studio" loading="lazy"></figure>
  <div class="philosophy-copy">
    <p class="eyebrow">Our philosophy</p>
    <h2>The workout was never the hard part.</h2>
    <p>Most people in a new city already know what they want to do. They know the class, the route, the hour that works. What is currently lacking is the consistency of having other people to do it with, and that is the part no fitness app has tried to solve. Studios sell you a spot in a room. They do not introduce you to the person on the next mat.</p>
    <p>So VIRI starts from the other end. You tell us what you already do and when, and we show you the people nearby doing the same thing at the same time \u2014 not strangers to be matched with, but people you were going to stand beside anyway.</p>
    <p>The <a href="https://www.sciencedirect.com/science/article/pii/S0091743516300147" target="_blank" rel="noopener">research</a> here is unglamorous and consistent: people who train alongside others, in groups that feel like groups rather than rooms full of individuals, stay with it markedly longer than people training alone. Belonging is one of the strongest predictors of whether someone is still showing up months later. The social part is not a nice extra on top of the habit. It is what makes the habit hold.</p>
    <p class="philosophy-note">Our founder Margaret holds a BA in sociology, where course after course came back to the same finding \u2014 that community and connection sit underneath physical and mental wellbeing rather than beside them. VIRI is that idea, built for the hour of the day when people are already together and not yet talking.</p>
  </div>
</div></section>
${joinSection()}`;}
/* Where the contact form and the report notifications deliver. FormSubmit
   relays them without a backend, which this static site has no way to
   provide. The address is activated and sending; see relayDelivered in db.js
   for why a 200 from this service does not mean a message went anywhere. */
const CONTACT_EMAIL='info@vitalityritual.org';
const contactEndpoint=()=>CONTACT_EMAIL?`https://formsubmit.co/ajax/${encodeURIComponent(CONTACT_EMAIL)}`:'';
function contactPage(){return `<section class="page-head"><div class="wrap"><p class="eyebrow">Contact us</p><h1>Good things start<br>with a conversation.</h1><p>Questions, press, partnerships, or a studio or gym that belongs on VIRI — write to us here.</p></div></section>
<div class="wrap contact-wrap">
  ${CONTACT_EMAIL?'':note('The VIRI inbox is not live yet, so notes sent from this preview are not delivered.')}
  <form id="contact-form" class="contact-form" novalidate>
    <div class="field-pair">
      <div class="field"><label class="visually-hidden" for="ct-first">First name</label>
        <input id="ct-first" name="first" placeholder="First name" autocomplete="given-name" maxlength="40"></div>
      <div class="field"><label class="visually-hidden" for="ct-last">Last name</label>
        <input id="ct-last" name="last" placeholder="Last name" autocomplete="family-name" maxlength="40"></div>
    </div>
    <div class="field"><label class="visually-hidden" for="ct-email">Email address</label>
      <input id="ct-email" name="email" type="email" placeholder="Email address" autocomplete="email" maxlength="120"></div>
    <div class="field"><label class="visually-hidden" for="ct-message">How can we help?</label>
      <textarea id="ct-message" name="message" placeholder="How can we help?" maxlength="2000"></textarea></div>
    <p id="ct-error" class="field-error" role="alert"></p>
    <button class="button contact-send" type="submit">Send ${arrow}</button>
  </form>
</div>`;}
function thanksPage(){return `<div class="wrap handoff"><div class="handoff-card thanks-card">
  <p class="eyebrow">Thank you</p>
  <h1>Your note has been sent.</h1>
  <p>We have it, and we will get back to you at our earliest convenience.</p>
  ${CONTACT_EMAIL?"":note("The VIRI inbox is not live yet, so this note was not delivered.")}
  <div class="thanks-actions">${button('Back to home','#/','small outline')}${button('Explore VIRI','#/explore','small')}</div>
</div></div>`;}
/* Replies to The VIRI Edit. Each issue's "reply" button links to #/reply/<issue>,
   where the reader answers that week's question; it goes to the VIRI inbox the
   same way the contact form does. Add each new issue's question, and the line
   under it, here. */
const EDIT_QUESTIONS={
  '1':'What’s one habit you’re trying to build right now?',
  '2':'What’s something you’ve always said you’d do “someday”?',
  '3':'What’s one lesson you had to learn the hard way?',
  '4':'What’s your current go-to breakfast?',
  '5':'What’s the first thing you cut when your day falls apart?',
  '6':'What word do you want to define your December?',
  '7':'What do you want to be different in 2027?',
  '8':'What have you been putting off?',
  '9':'What would you build if it only took a week?',
  '10':'What rating are you giving yourself for 2026?'
};
const EDIT_QUESTION_NOTES={
  '1':'Morning runs, less scrolling, an actual budget, anything goes.',
  '2':'A race, a solo trip, a book. Tell me yours.',
  '3':'At work, in a friendship, with money. Tell me yours.',
  '4':'Sweet or savory, tell me yours.',
  '5':'Your workout, your sleep, the to-do list. Tell me yours.',
  '6':'Consistency, discipline, calm, investment. Tell me yours.',
  '7':'A job, a habit, a trip, a finish line. Tell me yours.',
  '8':'A book, an email, an appointment, a hobby. Tell me yours.',
  '9':'A website, a newsletter, a side project. Tell me yours.',
  '10':'Exceeds, meets or needs work. Tell me yours.'
};
let replySent=null;
function replyPage(issue){
  const n=EDIT_QUESTIONS[issue]?issue:Object.keys(EDIT_QUESTIONS).pop();
  const q=EDIT_QUESTIONS[n];
  if(replySent===n)return `<section class="page-head edit-head reply-head"><div class="wrap"><p class="eyebrow">The VIRI Edit &middot; Issue ${escapeHTML(n)}</p><h1>Thank you.</h1><p>Your answer is in. I read every one, and some may show up, first name only, in a future issue if you said that was okay.</p><div class="thanks-actions">${button('Read the VIRI Edit','#/read','small')}</div></div></section>`;
  return `<section class="page-head edit-head reply-head"><div class="wrap"><p class="eyebrow">The VIRI Edit &middot; Issue ${escapeHTML(n)}</p><h1>${escapeHTML(q)}</h1><p>${escapeHTML(EDIT_QUESTION_NOTES[n]||'Tell me as much or as little as you like.')} I read every answer.</p></div></section>
<div class="wrap contact-wrap reply-wrap">
  <form id="reply-form" class="contact-form" novalidate data-issue="${escapeHTML(n)}">
    <div class="field"><label class="visually-hidden" for="rp-answer">Your answer</label>
      <textarea id="rp-answer" name="answer" placeholder="Your answer" maxlength="2000"></textarea></div>
    <div class="field-pair">
      <div class="field"><label class="visually-hidden" for="rp-first">First name (optional)</label>
        <input id="rp-first" name="first" placeholder="First name (optional)" autocomplete="given-name" maxlength="40"></div>
      <div class="field"><label class="visually-hidden" for="rp-email">Email, if you'd like a reply (optional)</label>
        <input id="rp-email" name="email" type="email" placeholder="Email (optional)" autocomplete="email" maxlength="120"></div>
    </div>
    <label class="reply-quote"><input type="checkbox" name="quote" value="yes"> It's okay to quote my answer (first name only) in a future issue</label>
    <p id="rp-error" class="field-error" role="alert"></p>
    <button class="button contact-send" type="submit">Submit ${arrow}</button>
  </form>
</div>`;
}
function bindReply(){
  const f=$('#reply-form');if(!f)return;
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const err=$('#rp-error'), btn=f.querySelector('button[type=submit]'), fd=new FormData(f), issue=f.dataset.issue;
    const answer=String(fd.get('answer')||'').trim(), first=String(fd.get('first')||'').trim(), email=String(fd.get('email')||'').trim();
    if(!answer){err.textContent='Please write your answer first.';return;}
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err.textContent='That email address does not look right. You can also leave it empty.';return;}
    err.textContent='';
    const url=contactEndpoint();
    if(url){
      const label=btn.innerHTML; btn.disabled=true; btn.textContent='Sending…';
      try{
        const res=await fetch(url,{method:'POST',
          headers:{'Content-Type':'application/json',Accept:'application/json'},
          body:JSON.stringify({issue:`Issue ${issue}`,question:EDIT_QUESTIONS[issue],answer,name:first||'(not given)',
            email:email||'(not given)',ok_to_quote:fd.get('quote')?'yes':'no',
            _subject:`VIRI Edit reply, Issue ${issue}`,_captcha:'false',_template:'table'})});
        await relayDelivered(res);
      }catch(_){
        btn.disabled=false; btn.innerHTML=label;
        err.textContent='That did not send. Please try again in a moment.';
        return;
      }
    }
    replySent=issue; render(false); window.scrollTo({top:0,behavior:'instant'});
  });
}
/* "What are you loving this month?" at the end of a monthly favorites article.
   Same relay as the newsletter reply form; the thank-you replaces the form in place. */
function bindFaves(){
  const f=$('#fave-form');if(!f)return;
  const box=$('#fave-reply'), month=box?.dataset.month||'';
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const err=$('#fv-error'), btn=f.querySelector('button[type=submit]'), fd=new FormData(f);
    const picks=[...f.querySelectorAll('.fave-fields input')].map(x=>[x.dataset.label,x.value.trim()]).filter(([,v])=>v), first=String(fd.get('first')||'').trim(), email=String(fd.get('email')||'').trim();
    if(!picks.length){err.textContent='Please fill in at least one favorite first.';return;}
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err.textContent='That email address does not look right. You can also leave it empty.';return;}
    err.textContent='';
    const url=contactEndpoint();
    if(url){
      const label=btn.innerHTML; btn.disabled=true; btn.textContent='Sending…';
      try{
        const res=await fetch(url,{method:'POST',
          headers:{'Content-Type':'application/json',Accept:'application/json'},
          body:JSON.stringify({article:`The Things I’m Loving This ${month}`,...Object.fromEntries(picks),name:first||'(not given)',
            email:email||'(not given)',ok_to_feature:fd.get('quote')?'yes':'no',
            _subject:`VIRI favorites, ${month}`,_captcha:'false',_template:'table'})});
        await relayDelivered(res);
      }catch(_){
        btn.disabled=false; btn.innerHTML=label;
        err.textContent='That did not send. Please try again in a moment.';
        return;
      }
    }
    box.innerHTML=`<p class="fave-kicker">Your turn</p><h2>Thank you.</h2><p>Your favorites are in. I read every one, and yours might show up in next month’s edition if you said that was okay.</p>`;
  });
}
function bindContact(){
  const f=$('#contact-form');if(!f)return;
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const err=$('#ct-error'), btn=f.querySelector('button[type=submit]'), fd=new FormData(f);
    const first=String(fd.get('first')||'').trim(), last=String(fd.get('last')||'').trim();
    const email=String(fd.get('email')||'').trim(), message=String(fd.get('message')||'').trim();
    if(!first||!last){err.textContent='Please enter your first and last name.';return;}
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){err.textContent='Please enter an email address we can reply to.';return;}
    if(!message){err.textContent='Please tell us what your inquiry is about.';return;}
    err.textContent='';
    const url=contactEndpoint();
    if(url){
      const label=btn.innerHTML; btn.disabled=true; btn.textContent='Sending…';
      try{
        const res=await fetch(url,{method:'POST',
          headers:{'Content-Type':'application/json',Accept:'application/json'},
          body:JSON.stringify({name:`${first} ${last}`,email,message,
            _subject:'New inquiry from vitalityritual.org',_captcha:'false',_template:'table'})});
        await relayDelivered(res);
      }catch(_){
        btn.disabled=false; btn.innerHTML=label;
        err.textContent='That did not send. Please try again in a moment.';
        return;
      }
    }
    location.hash='#/thanks';
  });
}
/* the sign-up screen takes the name only; the rest is asked one question at a
   time on #/join, which starts on the email step because the name is in hand */
function exPanel(){return exMap();}

/* ---- class list ---- */
/* A studio, what it is, and how many members say they train there. The count
   is the only thing VIRI knows that a map would not tell you. */
function exRow(v){
  const n=(state.venueCounts||{})[v.id]||0;
  const saved=(state.saved||[]).includes(v.id);
  const mine=(state.routines||[]).filter(r=>r.venueId===v.id);
  return `<article class="cls-row ex-venue">
    <div class="cls-main">
      <h3>${escapeHTML(v.brand)}</h3>
      <p class="small">${escapeHTML(v.area)} &middot; ${escapeHTML(v.cat)}</p>
      ${n?`<p class="cls-going">${n} member${n===1?'':'s'} train${n===1?'s':''} here</p>`:''}
      ${mine.length?`<p class="cls-going">In your week: ${mine.map(r=>escapeHTML(WEEKDAYS[r.weekday]+', '+r.band)).join('; ')}</p>`:''}
    </div>
    <div class="cls-actions">
      <button class="button small" data-action="add-routine" data-id="${escapeHTML(v.id)}">Add to my week</button>
      <button class="button small outline" data-action="save-studio" data-id="${escapeHTML(v.id)}">${saved?'Saved':'Save'}</button>
    </div>
  </article>`;
}
function exList(){
  const sel=ex.venue?VIRI.venues.find(v=>v.id===ex.venue&&v.city===exCity().id):null;
  const list=exFiltered().filter(v=>!sel||v.id!==sel.id);
  /* a studio picked on the map comes first, so tapping a dot visibly does something */
  const picked=sel?`<div class="ex-picked" id="ex-picked"><p class="rail-label">On the map <button class="plain-link" data-action="ex-venue" data-id="">Clear</button></p>${exRow(sel)}</div>`:'';
  const head=`<p class="small ex-count" role="status">${list.length+(sel?1:0)} place${list.length+(sel?1:0)===1?'':'s'} to train</p>`+picked;
  if(!list.length&&!sel)return head+`<div class="empty-state">
    <h3>Nothing here yet.</h3><p>Try another activity, or clear the filters.</p>
    <button class="button small outline" data-action="ex-reset" style="margin-top:18px">Clear filters</button></div>`;
  return head+`<div class="cls-list">${list.map(exRow).join('')}</div>`;
}

/* ---- page ---- */
function exHead(){return `<section class="page-head"><div class="wrap"><div class="page-head-row">
    <div>
    <h1>Every studio and gym near you.<br>And who trains there.</h1>
    <p>Add the ones you go to, and VIRI finds the women who are in the room with you.</p></div>
  </div></div></section>`;}
function exCityTabs(){return `<div class="ex-cities" role="tablist" aria-label="City">${VIRI.cities.map(c=>
      `<button role="tab" class="city-tab ${c.id===ex.city?'active':''}" data-action="ex-city" data-id="${c.id}"
        aria-selected="${c.id===ex.city}">${escapeHTML(c.name)}</button>`).join('')}</div>
    <label class="ex-city-pick"><span class="visually-hidden">City</span><select id="ex-city-select">${VIRI.cities.map(c=>`<option value="${c.id}"${c.id===ex.city?' selected':''}>${escapeHTML(c.name)}</option>`).join('')}</select></label>
    <div class="ex-views" role="tablist" aria-label="What to look at">
      <button role="tab" class="view-tab ${exView==='studios'?'active':''}" data-action="ex-view" data-view="studios" aria-selected="${exView==='studios'}">Studios &amp; gyms</button>
      <button role="tab" class="view-tab ${exView==='passes'?'active':''}" data-action="ex-view" data-view="passes" aria-selected="${exView==='passes'}">Available guest passes</button>
    </div>`;}
function explorePage(){
  if(exView==='passes')return `${exHead()}<div class="wrap">${exCityTabs()}${passesView()}</div>`;
  return `${exHead()}
  <div class="wrap">
    ${exCityTabs()}
    <div class="toolbar">
      <label class="search-field"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
        <input type="search" id="ex-search" aria-label="Search studios and gyms" placeholder="A studio, a gym or a neighbourhood" value="${escapeHTML(ex.query)}"></label>
      <button class="chip ${ex.members?'active':''}" data-action="ex-members" aria-pressed="${ex.members}">Where members train</button>
    </div>
    <div class="chips" aria-label="Activity">${['All'].concat(VIRI.categories).map(c=>
      `<button class="chip ${ex.cat===c?'active':''}" data-action="ex-cat" data-cat="${c}" aria-pressed="${ex.cat===c}">${c}</button>`).join('')}</div>
    <div class="ex-layout">
      <div class="ex-panel" id="ex-panel">${exPanel()}</div>
      <div class="ex-side" id="ex-side">${exList()}</div>
    </div>
  </div>`;
}
function exRefresh(both){
  const p=$('#ex-panel'), s=$('#ex-side');
  if(s)s.innerHTML=exList();
  if(p&&both!==false){p.innerHTML=exPanel();exBindMap();}
}
function exPersonModal(id){
  const p=personById(id); if(!p)return;
  /* What she said her week looks like, rather than classes we invented for her. */
  const upcoming=((personById(id)||{}).routines||[]).slice(0,4);
  openModal(escapeHTML(p.name),`<p class="modal-meta">${escapeHTML(p.area)} &middot; ${escapeHTML((VIRI.cities.find(c=>c.id===p.city)||{}).name||'')}</p>
    <p>${escapeHTML(p.line)}</p>
    <p class="person-cats">${p.cats.map(c=>`<span class="tag">${escapeHTML(c)}</span>`).join('')}</p>
    <p class="small">${p.months} month${p.months===1?'':'s'} on VIRI &middot; ${p.classes} classes logged &middot; illustrative profile</p>
    ${upcoming.length?`<h3 class="modal-sub">Also going to</h3><ul class="modal-list">${upcoming.map(c=>{
      const v=exVenue(c.venue);return `<li>${escapeHTML(c.title)} &middot; ${escapeHTML(v.brand)} &middot; ${prettyDate(c.start)} ${prettyTime(c.start)}</li>`;}).join('')}</ul>`:''}
    <div class="dialog-actions">${exConnectBtn(p)}
      <button class="button small outline" data-action="close-modal">Close</button></div>`);
}
async function exConnect(id){
  if(!signedIn()){toast('Create your profile first so they know who is reaching out.');location.hash='#/signup';return;}
  const p=personById(id);
  /* The sample roster has no accounts behind it, so a request would have
     nowhere to go. Say so rather than pretending it was sent. */
  if(!isRealAccount(id)){toast('This is a sample member, so there is no one to send a request to.');return;}
  const linked=exLinked(id);
  if(linked==='connected')return;
  if(linked==='incoming'){
    const r=await dbAcceptConnection(id);
    if(r.error){toast(r.error.message);return;}
    toast(`You and ${p?p.name:'they'} are now friends.`);
  }else if(linked==='requested'){
    const r=await dbRemoveConnection(id);
    if(r.error){toast(r.error.message);return;}
    toast('Request withdrawn.');
  }else{
    const r=await dbRequestConnection(id);
    if(r.error){toast(r.error.message);return;}
    toast(`Request sent to ${p?p.name:'them'}.`);
  }
  save();render(false);if($('#modal').open)requestsModal();
}


function eventDetails(id){const e=allEvents().find(x=>x.id===id);if(!e)return;const s=studios.find(s=>s.id===e.studio);openModal(escapeHTML(e.title),`<p class="eyebrow">${escapeHTML(e.category)} · ${e.type==='club'?'Community club':'Group activity'}</p><p class="dialog-copy">${prettyDate(e.date)} at ${prettyTime(e.date)}<br>${e.duration} minutes · ${escapeHTML(e.place)}</p>${e.description?`<p style="margin-top:20px">${escapeHTML(e.description)}</p>`:''}<div class="notice-box small">${e.custom?'This activity was created in your local preview. It has not been posted to a live network.':'Example activity and approximate location. This is not a real class schedule or a confirmed booking.'}</div>${s?`<p>Interested in ${s.name}? Check its official site for actual locations, schedules, and booking.</p><p style="margin-top:10px"><a class="text-link" href="${s.url}" target="_blank" rel="noopener">Visit ${s.name} ${arrow}</a></p>`:''}<div class="dialog-actions"><button class="button outline small" data-action="show-map" data-id="${e.id}">Show on map</button><button class="button small" data-action="join-event" data-id="${e.id}">${state.joined.includes(e.id)?'Leave activity':'Join activity'}</button></div>`);}
/* Joining applied to a class VIRI had invented. Studios are added to your
   week instead, which is a statement you make rather than a booking. */
function toggleJoin(id){ routineModal(id); }
/* the sign-up screen takes the name only; the rest is asked one question at a
   time on #/join, which starts on the email step because the name is in hand */
function polaroidPage(){return `<section class="pola-page"><div class="pola-field" aria-hidden="true"><span class="pola" style="--l:0%;--t:2%;--r:-8deg;--d:1.0s"><span class="pola-shot"></span></span><span class="pola" style="--l:17%;--t:22%;--r:6deg;--d:3.0s"><span class="pola-shot"></span></span><span class="pola" style="--l:34%;--t:0%;--r:-5deg;--d:0.0s"><span class="pola-shot"></span></span><span class="pola" style="--l:52%;--t:20%;--r:7deg;--d:2.33s"><span class="pola-shot"></span></span><span class="pola" style="--l:70%;--t:2%;--r:-6deg;--d:1.67s"><span class="pola-shot"></span></span><span class="pola" style="--l:78%;--t:46%;--r:5deg;--d:0.67s"><span class="pola-shot"></span></span><span class="pola" style="--l:56%;--t:54%;--r:-7deg;--d:1.33s"><span class="pola-shot"></span></span><span class="pola" style="--l:34%;--t:44%;--r:6deg;--d:2.67s"><span class="pola-shot"></span></span><span class="pola" style="--l:13%;--t:56%;--r:-4deg;--d:0.33s"><span class="pola-shot"></span></span><span class="pola" style="--l:-3%;--t:38%;--r:8deg;--d:2.0s"><span class="pola-shot"></span></span></div><a class="pola-join" href="#/signup" aria-label="Join now"><span class="pola-word" aria-hidden="true"><span style="--i:0">J</span><span style="--i:1">O</span><span style="--i:2">I</span><span style="--i:3">N</span><span class="pola-sp"> </span><span style="--i:4">N</span><span style="--i:5">O</span><span style="--i:6">W</span></span></a><p class="pola-foot">Already have a profile? <a href="#/login">Log in</a></p></section>`;}
function signupPage(){return `<section class="signup-split">
  <figure class="signup-split-shot">
    <img src="${A}signup-viri.webp" alt="A woman in a standing bow pose against a warm wall, with the VIRI wordmark across the picture">
  </figure>
  <div class="signup-split-form">
    <div class="signup-split-inner">
      <h1>Sign up now</h1>
      <form id="signup-form" novalidate>
        <div class="field"><label class="visually-hidden" for="su-first">First name</label>
          <input id="su-first" name="first" placeholder="First name" autocomplete="given-name" maxlength="40"></div>
        <div class="field"><label class="visually-hidden" for="su-last">Last name</label>
          <input id="su-last" name="last" placeholder="Last name" autocomplete="family-name" maxlength="40"></div>
        <p id="su-error" class="field-error" role="alert"></p>
        <button class="button" type="submit">Go ${arrow}</button>
      </form>
      <p class="signup-foot">Already have a profile? <a href="#/login">Log in</a></p>
    </div>
  </div>
</section>`;}
function bindSignup(){
  const f=$('#signup-form');if(!f)return;
  $('#su-first')?.focus({preventScroll:true});
  f.addEventListener('submit',e=>{
    e.preventDefault();
    const fd=new FormData(f), err=$('#su-error');
    const first=String(fd.get('first')||'').trim(), last=String(fd.get('last')||'').trim();
    if(!first||!last){err.textContent='Please enter your first and last name.';return;}
    joinData.name=`${first} ${last}`;
    joinStep=1;
    goTo('#/join');
  });
}
/* Sign-up asks five things. The first - first and last name - is the sign-up
   page itself, so #/join opens on 02 and the counter still reads out of 05. */
/* alphabetical, with the two catch-all answers held at the end rather than
   sorted into the middle of the activities */
const JOIN_FORMS=['Barre','Bootcamp','Dance','Golf','HIIT','Hiking','Indoor cycling','Outdoor cycling','Pilates','Rowing','Running','Skiing','Snowboarding','Strength training','Swimming','Tennis','Walking','Yoga','Other','No preference'];
const JOIN_TIMES=['Before 5am','5–7am','8–10am','10–12pm','12–3pm','3–5pm','5–7pm','8pm Onward'];
const JOIN_STUDIOS=studios.map(s=>s.name).concat('I’m flexible');
/* the two opt-out answers clear every other box in their group, and any other
   box clears them - holding both at once says nothing */
const JOIN_ANY={forms:'No preference',studios:'I’m flexible'};
const US_STATES=['Alabama','Alaska','Arizona','Arkansas','California','Colorado','Connecticut','Delaware','District of Columbia','Florida','Georgia','Hawaii','Idaho','Illinois','Indiana','Iowa','Kansas','Kentucky','Louisiana','Maine','Maryland','Massachusetts','Michigan','Minnesota','Mississippi','Missouri','Montana','Nebraska','Nevada','New Hampshire','New Jersey','New Mexico','New York','North Carolina','North Dakota','Ohio','Oklahoma','Oregon','Pennsylvania','Rhode Island','South Carolina','South Dakota','Tennessee','Texas','Utah','Vermont','Virginia','Washington','West Virginia','Wisconsin','Wyoming','American Samoa','Guam','Northern Mariana Islands','Puerto Rico','U.S. Virgin Islands'];
/* the placeholder sits in the box, so the list underneath offers different ones */
const BIO_PLACEHOLDER='Corporate girl training for a marathon and looking for a running buddy.';
const BIO_EXAMPLES=[
  'Just moved to DC and looking for a pilates and cycling partner.',
  'Early riser. 6am classes, coffee after, always up for a new studio.',
  'Training for my first half and would love company on long runs.',
  'Lifting four days a week and looking for someone to keep me honest.'
];
/* The placeholder is deliberately not one of these: five suggestions plus a
   sixth already in the box reads as a closed list, and this field takes
   anything somebody wants to type. */
const INDUSTRY_EXAMPLES=['Marketing','Startup','Graduate studies','Finance','Tech'];
const JOIN_STEPS=[
  {key:'name',type:'text',q:'What should we call you?',hint:'However you introduce yourself in class.',placeholder:'First and last name',autocomplete:'name',required:true},
  {key:'email',type:'account',q:'Where can we reach you?',hint:'Your email is how you sign back in. It is never shown to other members.',required:true},
  {type:'training',q:'How you train.',hint:'All three are optional, and nothing here is locked in.'},
  {type:'location',q:'Where do you train most?',hint:'This is how we show you the people, studios and gyms nearby.'},
  {type:'personal',q:'A little more about you.',hint:'All optional, and all of it helps us put you next to people you would actually get on with.'}
];
/* VIRI is 18+. Not only because the form introduces strangers who then meet
   alone, but because a minor can generally disaffirm a contract — including
   the liability waiver in the terms, which is the only thing standing behind
   this product. A waiver that a 16-year-old can walk away from protects
   nobody, so the form cannot express an age that could rely on it. */
const YEAR_NOW=new Date().getFullYear();
const BIRTH_YEARS=Array.from({length:75},(_,i)=>YEAR_NOW-18-i);
const GRAD_YEARS=Array.from({length:77},(_,i)=>YEAR_NOW+6-i);
/* A year gives an age that is wrong for anyone whose birthday has not come
   round yet, which is about half of people at any moment. Count from the
   date when there is one. */
function ageOf(v){
  if(!v)return null;
  const s=String(v);
  if(/^\d{4}-\d{2}-\d{2}$/.test(s)){
    const b=new Date(s+'T00:00:00'), n=new Date();
    let age=n.getFullYear()-b.getFullYear();
    const m=n.getMonth()-b.getMonth();
    if(m<0||(m===0&&n.getDate()<b.getDate()))age--;
    return age;
  }
  return YEAR_NOW-Number(s);   /* older profiles that only stored a year */
}
/* The latest date of birth that is already 18 today. */
const OLDEST_MINOR=()=>{const d=new Date();d.setFullYear(d.getFullYear()-18);return d.toISOString().slice(0,10);};
let joinStep=0, joinData={name:'',email:'',password:'',forms:[],times:[],studios:[],region:'',city:'',
  birthYear:'',college:'',collegeYear:'',industry:'',photo:'',bio:''};
const checkGrid=(name,options,chosen,cols='')=>`<div class="check-grid${cols}">${options.map(o=>
  `<label class="check-box"><input type="checkbox" name="${name}" value="${escapeHTML(o)}"${chosen.includes(o)?' checked':''}><span>${escapeHTML(o)}</span></label>`).join('')}</div>`;
function joinControl(s){
  if(s.type==='training')return `
    <fieldset class="join-set"><legend>What are your primary forms of exercise?</legend>
      ${checkGrid('forms',JOIN_FORMS,joinData.forms,' is-down')}</fieldset>
    <fieldset class="join-set"><legend>What are the primary times you exercise?</legend>
      ${checkGrid('times',JOIN_TIMES,joinData.times)}</fieldset>
    <fieldset class="join-set"><legend>Attend any of these regularly? Add them to your favorites:</legend>
      ${checkGrid('studios',JOIN_STUDIOS,joinData.studios,' is-wide')}</fieldset>`;
  if(s.type==='location')return `
    <div class="field"><label for="join-region">State or territory</label>
      <select id="join-region" name="region"><option value="">Select one</option>${US_STATES.map(r=>
        `<option${joinData.region===r?' selected':''}>${escapeHTML(r)}</option>`).join('')}</select></div>
    <div class="field"><label for="join-city">Your primary city <span class="field-optional">Optional</span></label>
      <input id="join-city" name="city" placeholder="Washington" autocomplete="address-level2" maxlength="60" value="${escapeHTML(joinData.city||'')}"></div>`;
if(s.type==='account')return `
    <div class="field"><label for="join-input">Email address</label>
      <input id="join-input" name="email" type="email" autocomplete="email" placeholder="you@example.com" value="${escapeHTML(joinData.email||'')}"></div>
    <div class="field"><label for="join-pass">Choose a password</label>
      <input id="join-pass" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" value="${escapeHTML(joinData.password||'')}">
      <p class="field-eg">Eight characters or more. You can also sign in with Google once that is switched on.</p></div>
    <label class="check-box join-women"><input type="checkbox" id="join-woman" name="woman"${joinData.woman?' checked':''}><span>VIRI is for women. I confirm I am a woman.</span></label>
    <label class="check-box join-agree"><input type="checkbox" id="join-agree" name="agree"${joinData.agree?' checked':''}><span>I agree to the <a href="#/terms" target="_blank" rel="noopener">Terms</a> and <a href="#/privacy" target="_blank" rel="noopener">Privacy Policy</a>.</span></label>`;
  if(s.type==='personal')return `
    <div class="field"><label for="join-born">Date of birth</label>
      <input id="join-born" name="birthDate" type="date" required max="${OLDEST_MINOR()}" value="${escapeHTML(joinData.birthDate||'')}">
      <label class="check-box show-age"><input type="checkbox" id="join-showage" name="showAge"${joinData.showAge?' checked':''}><span>Show my age on my profile</span></label>
      <p class="field-eg">We ask because VIRI is for over-18s. Whether anyone else sees it is up to you, and you can change this in Settings later.</p></div>
    <fieldset class="join-set college-block">
      <legend>Did you go to college?</legend>
      <label class="check-box"><input type="checkbox" id="join-went" name="went"${joinData.college||joinData.collegeYear?' checked':''}><span>Yes, I went to college</span></label>
      <div class="college-more">
        <div class="field"><label for="join-college">Where</label>
          <input id="join-college" name="college" maxlength="70" placeholder="Georgetown University" value="${escapeHTML(joinData.college||'')}"></div>
        <div class="field"><label for="join-grad">Graduated</label>
          <select id="join-grad" name="collegeYear"><option value="">Prefer not to say</option>${GRAD_YEARS.map(y=>
            `<option value="${y}"${joinData.collegeYear==String(y)?' selected':''}>${y}</option>`).join('')}</select></div>
      </div>
    </fieldset>
    <div class="field"><label for="join-industry">What industry do you work in? <span class="field-optional">Optional</span></label>
      <input id="join-industry" name="industry" maxlength="50" placeholder="Consulting" value="${escapeHTML(joinData.industry||'')}">
      <div class="field-eg"><p>For example:</p><ul>${INDUSTRY_EXAMPLES.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></div></div>`;
  return `<input id="join-input" name="${s.key}" type="${s.type}" placeholder="${s.placeholder}" autocomplete="${s.autocomplete}" value="${escapeHTML(joinData[s.key]||'')}" maxlength="80">`;
}
/* the header icon and the menu's "Your circle" group send you to sign-up
   until a profile exists on this device, and to the profile once it does */
/* A real session decides this now, not a local flag: authUser comes from
   Supabase and state.profile is only filled once that exists. */
const signedIn=()=>!!(typeof authUser!=='undefined'&&authUser)&&!!state.profile;
/* assigning the hash it already holds fires no hashchange, so a route that
   sends you where you already are has to re-render by hand */
const goTo=h=>{if(location.hash===h)render();else location.hash=h;};
/* The header has two shapes. Signed out it is the marketing site: Explore,
   Studios, Read, About. Signed in it is the product: Feed, Explore, Messages,
   My profile, with the marketing links folded into the burger and the account
   behind the avatar. The signed-out markup is captured once at load so there is
   one source of truth to restore to. */
const HEADER_OUT={
  left:$('.nav-left')?.innerHTML||'',
  right:$('.nav-right')?.innerHTML||'',
  icon:$('#account-button')?.innerHTML||'',
  menu:$('#menu-panel')?.innerHTML||''
};
const CHEV='<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg>';
const navItem=(href,label,here,count)=>`<a href="${href}"${here?' aria-current="page"':''}>${label}` +
  `${count?`<span class="nav-dot" aria-label="${count} unread">${count}</span>`:''}</a>`;
/* Nothing here was ever checked again after the page loaded, so a message or a
   request only appeared if you happened to reload. This looks every half
   minute, and only redraws when something actually changed — redrawing on a
   timer would fight with whatever you were typing. */
let pollTimer=null, lastSignature='';
function signatureOf(){
  return JSON.stringify([
    (state.incoming||[]).slice().sort(),
    (state.connections||[]).slice().sort(),
    (state.unread||[]).slice().sort(),
    Object.entries(state.threads||{}).map(([k,v])=>[k,v.length]).sort(),
    (state.notifications||[]).map(n=>n.id+(n.read?'r':''))
  ]);
}
async function pollForNews(){
  if(!signedIn()||document.hidden)return;
  try{
    await dbLoadConnections();
    await dbLoadMessages();
    if(typeof dbLoadNotifications==='function')await dbLoadNotifications();
  }catch(e){return;}
  const now=signatureOf();
  if(now===lastSignature)return;
  lastSignature=now;
  /* Leave a half-written message alone. */
  const typing=document.activeElement;
  const guard=typing&&/^(INPUT|TEXTAREA)$/.test(typing.tagName)&&typing.value;
  if(guard){syncAccountLinks();return;}
  render(false);
}
function startPolling(){
  if(pollTimer)return;
  lastSignature=signatureOf();
  pollTimer=setInterval(pollForNews,30000);
  setTimeout(pollForNews,1200);   /* first look straight away, not in thirty seconds */
  document.addEventListener('visibilitychange',()=>{if(!document.hidden)pollForNews();});
}

function syncAccountLinks(){
  const on=signedIn();
  if(on)startPolling();
  if(on&&typeof askAboutYesterday==='function')setTimeout(askAboutYesterday,900);
  const here=routeStr().split('/')[0];
  const left=$('.nav-left'), right=$('.nav-right'),
        icon=$('#account-button'), panel=$('#account-panel'),
        card=$('#account-card'), menu=$('#menu-panel');
  /* signed in the brand moves to the left and becomes the way back to the
     feed, so Feed stops being a separate word; what is left beside it is
     the two places you go, with the account and the burger on the right */
  const brand=$('.wordmark');
  if(brand){brand.setAttribute('href',on?'#/feed':'#/');
    brand.setAttribute('aria-label',on?'VIRI \u2014 your feed':'VIRI \u2014 Vitality Ritual, home');}
  $('.site-header')?.classList.toggle('is-in',on);
  /* Search is for finding members, so it appears with the rest of the
     signed-in tools rather than to visitors who have nobody to find. */
  /* The count is the point of the button: a request nobody notices is a
     request nobody answers. */
  const req=$('#requests-button');
  const waitingOn=on?(state.incoming||[]).length:0;
  if(req){req.hidden=!on;req.dataset.badge=waitingOn||'';
    req.setAttribute('aria-label',waitingOn?`Requests, ${waitingOn} waiting for you`:'Requests');}
  const seek=$('#search-button');
  if(seek){seek.hidden=!on;seek.classList.toggle('is-here',here==='find');}
  const bell=$('#notes-button');
  if(bell){const n=on?(state.unseenNotes||0):0;bell.hidden=!on;bell.dataset.badge=n?(n>9?'9+':String(n)):'';
    bell.setAttribute('aria-label',n?`Notifications, ${n} new`:'Notifications');bell.classList.toggle('is-here',here==='notifications');}
  const make=$('#create-button');
  const waiting=on?pendingPlans().length:0;
  if(make){make.hidden=!on;
    make.dataset.badge=waiting||'';
    make.setAttribute('aria-label',waiting?`Log a session \u2014 ${waiting} class${waiting===1?'':'es'} to confirm`:'Log a session');}
  if(left)left.innerHTML=on
    ? navItem('#/explore','Explore',here==='explore')
      +navItem('#/messages','Messages',here==='messages',(state.unread||[]).length)
      +navItem('#/read','Read',here==='read')
    : HEADER_OUT.left;
  /* About is in the burger once signed in, so the lone right-hand link goes */
  if(right){right.innerHTML=on?'':HEADER_OUT.right;right.hidden=on;}
  if(menu)menu.innerHTML=on
    ? '<p class="menu-label">Discover</p><a href="#/explore">Explore</a><a href="#/studios">Studios &amp; gyms</a>'
      +'<a href="#/read">Read</a><a href="#/tools">Free tools</a><a href="#/about">About</a>'
      +`<p class="menu-label">${escapeHTML(state.profile.name)}</p>`
      +'<a href="#/profile">My profile</a><a href="#/settings">Settings</a>'
      +'<button class="plain-link" data-action="log-out">Log out</button>'
    : HEADER_OUT.menu;
  if(icon){
    icon.innerHTML=on?`<span class="acc-av">${avatarFor(state.profile)}</span>${CHEV}`:HEADER_OUT.icon;
    icon.classList.toggle('account-button',on);
    icon.classList.toggle('icon-button',!on);
    icon.setAttribute('aria-label',on?(onPhone()?'Your account':'Your profile'):'Sign up or log in');
  }
  if(card)card.innerHTML=on
    ? `<p class="menu-label">${escapeHTML(state.profile.name)}</p><a href="#/profile">My profile</a><a href="#/settings">Settings</a><button class="plain-link" data-action="log-out">Log out</button>`
    : '';
  if(icon){const menu=on&&onPhone();icon.setAttribute('aria-haspopup',menu?'true':'false');if(!menu)icon.removeAttribute('aria-expanded');else if(!icon.hasAttribute('aria-expanded'))icon.setAttribute('aria-expanded','false');}
  if(panel&&!on){panel.hidden=true;icon?.setAttribute('aria-expanded','false');}
  /* the phone carries the same four destinations as the signed-in top nav */
  const bar=$('#tabbar');
  if(bar){
    bar.hidden=!on;
    if(on){
      const ic={feed:'<path d="M3 10.5 12 3l9 7.5V21H3V10.5Z"/>',
        explore:'<circle cx="11" cy="11" r="7"/><path d="m16 16 5 5"/>',
        messages:'<path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/>',
        create:'<rect x="3" y="3" width="18" height="18"/><path d="M12 8v8M8 12h8"/>'};
      const tab=(href,key,label)=>`<a href="${href}" aria-label="${label}"${here===key?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true">${ic[key]}</svg></a>`;
      bar.innerHTML=tab('#/feed','feed','Feed')+tab('#/explore','explore','Explore')
        +tab('#/messages','messages','Messages')
        +`<button class="tab-make" data-action="post-activity" data-badge="${waiting||''}" aria-label="${waiting?`Log a session, ${waiting} to confirm`:'Log a session'}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic.create}</svg></button>`
        +`<a href="#/profile" aria-label="My profile"${here==='profile'?' aria-current="page"':''}><span class="tab-av">${avatarFor(state.profile)}</span></a>`;
    } else bar.innerHTML='';
  }
}
/* Hover opens it on a pointer, tap and keyboard open it everywhere else. The
   panel's own box reaches up to the button so the pointer never crosses a gap. */
/* The avatar does two jobs, by screen. On a computer it is a link: pressing your
   own face takes you to your own profile (Settings and Log out are in the
   burger). On a phone the bottom bar already has your profile, so pressing it
   there looked like it did nothing; there it opens a small menu instead. The
   phone width is the one at which the bottom bar appears. */
const onPhone=()=>window.matchMedia('(max-width:760px)').matches;
function bindAccountMenu(){
  const btn=$('#account-button'), panel=$('#account-panel');
  if(panel)panel.hidden=true;
  if(!btn||btn.dataset.bound)return;
  btn.dataset.bound='1';
  btn.addEventListener('click',e=>{
    e.preventDefault();
    if(!signedIn()){goTo('#/login');return;}
    if(!onPhone()){goTo('#/profile');return;}
    const open=panel.hidden;
    panel.hidden=!open; btn.setAttribute('aria-expanded',String(open));
    $('#menu-panel').hidden=true; $('#menu-button')?.setAttribute('aria-expanded','false');
  });
}
function joinPage(){
  const s=JOIN_STEPS[joinStep], n=JOIN_STEPS.length, last=joinStep===n-1;
  return `<section class="join-flow"><div class="join-card">
    <p class="join-count">${String(joinStep+1).padStart(2,'0')} &nbsp;/&nbsp; ${String(n).padStart(2,'0')}</p>
    <h1>${s.q}</h1>
    <p class="join-hint">${s.hint}</p>
    <form id="join-form" class="join-field">${joinControl(s)}
      <p id="join-error" class="field-error" role="alert"></p>
      ${last?'<p class="join-later">None of this is final. You can add or change any of it later from your profile.</p>':''}
      <div class="join-actions">
        ${joinStep>0?'<button type="button" class="button outline" data-action="join-back">Back</button>':'<a class="button outline" href="#/signup">Back</a>'}
        <button class="button" type="submit">${last?'Create my account':`Continue ${arrow}`}</button>
      </div>
    </form>
    <div class="join-progress" aria-hidden="true">${JOIN_STEPS.map((_,i)=>`<span class="${i<=joinStep?'is-on':''}"></span>`).join('')}</div>
  </div></section>`;}
/* The crop is done here rather than taken as given: a 320px square is what gets
   stored (a picture off a phone is several megabytes of data URL against a ~5MB
   localStorage quota), and the canvas IS the preview, so what is on screen is
   exactly the file. photoEdit lives at module scope so stepping back and
   forward keeps the full-resolution original rather than re-cropping a crop. */
const PHOTO_OUT=320;
let photoEdit=null;
const photoCover=()=>{const im=photoEdit.img;return Math.max(PHOTO_OUT/im.width,PHOTO_OUT/im.height);};
function photoCentre(){const k=photoCover()*photoEdit.scale;
  photoEdit.x=(PHOTO_OUT-photoEdit.img.width*k)/2;photoEdit.y=(PHOTO_OUT-photoEdit.img.height*k)/2;}
function photoDraw(){
  const c=$('#join-canvas'); if(!c||!photoEdit)return;
  const im=photoEdit.img, k=photoCover()*photoEdit.scale, w=im.width*k, h=im.height*k;
  /* the square must stay covered, so panning stops at the edges */
  photoEdit.x=Math.min(0,Math.max(PHOTO_OUT-w,photoEdit.x));
  photoEdit.y=Math.min(0,Math.max(PHOTO_OUT-h,photoEdit.y));
  const g=c.getContext('2d');
  g.fillStyle='#F1EDE6'; g.fillRect(0,0,PHOTO_OUT,PHOTO_OUT);
  g.drawImage(im,photoEdit.x,photoEdit.y,w,h);
}
/* toDataURL on every pointermove would be wasteful, so the export happens when
   a gesture ends and once more at submit */
function photoCommit(){const c=$('#join-canvas');
  if(c&&photoEdit)joinData.photo=c.toDataURL('image/jpeg',.86);}
function photoLoad(src){return new Promise(res=>{
  const img=new Image();
  img.onload=()=>{photoEdit={img,scale:1,x:0,y:0};photoCentre();res(true);};
  img.onerror=()=>res(false); img.src=src;});}
function photoFromFile(file){return new Promise(res=>{
  if(!file||!/^image\//.test(file.type))return res(false);
  const fr=new FileReader();
  fr.onload=()=>photoLoad(fr.result).then(res);
  fr.onerror=()=>res(false); fr.readAsDataURL(file);});}
function bindPhoto(){
  const drop=$('#join-drop'); if(!drop)return;
  const file=$('#join-photo'), zoom=$('#join-zoom'), canvas=$('#join-canvas');
  const show=on=>{drop.dataset.has=on?'1':'0';};
  const fail=msg=>{$('#join-error').textContent=msg;};
  const ready=()=>{show(true);zoom.value=photoEdit.scale;photoDraw();photoCommit();fail('');};
  /* a re-render loses the canvas but not photoEdit, so the original is redrawn
     rather than re-cropped; after a reload only the stored square survives */
  if(photoEdit)ready();
  else if(joinData.photo)photoLoad(joinData.photo).then(ok=>{if(ok)ready();});
  const take=async src=>{
    const ok=await(src instanceof File?photoFromFile(src):photoLoad(src));
    if(!ok)return fail('That file could not be read as an image.');
    ready();
  };
  $('#join-pick')?.addEventListener('click',()=>file.click());
  $('#join-replace')?.addEventListener('click',()=>file.click());
  $('#join-remove')?.addEventListener('click',()=>{
    photoEdit=null;joinData.photo='';file.value='';show(false);fail('');});
  file.addEventListener('change',()=>{if(file.files?.[0])take(file.files[0]);});
  ['dragenter','dragover'].forEach(t=>drop.addEventListener(t,e=>{
    e.preventDefault();drop.classList.add('is-over');}));
  ['dragleave','dragend'].forEach(t=>drop.addEventListener(t,e=>{
    if(t==='dragleave'&&drop.contains(e.relatedTarget))return;
    drop.classList.remove('is-over');}));
  drop.addEventListener('drop',e=>{
    e.preventDefault();drop.classList.remove('is-over');
    const dropped=e.dataTransfer?.files?.[0];
    if(dropped)take(dropped);});
  /* zoom around the middle of the frame, so the face you centred stays centred */
  zoom.addEventListener('input',()=>{
    if(!photoEdit)return;
    const base=photoCover(), im=photoEdit.img, was=photoEdit.scale, now=+zoom.value;
    const fx=(PHOTO_OUT/2-photoEdit.x)/(im.width*base*was);
    const fy=(PHOTO_OUT/2-photoEdit.y)/(im.height*base*was);
    photoEdit.scale=now;
    photoEdit.x=PHOTO_OUT/2-fx*im.width*base*now;
    photoEdit.y=PHOTO_OUT/2-fy*im.height*base*now;
    photoDraw();});
  zoom.addEventListener('change',photoCommit);
  let from=null;
  canvas.addEventListener('pointerdown',e=>{
    if(!photoEdit)return;
    canvas.setPointerCapture(e.pointerId);
    /* the canvas is drawn at 320 but displayed smaller, so pointer pixels have
       to be scaled into canvas pixels or the photo lags behind the cursor */
    const r=canvas.getBoundingClientRect();
    from={px:e.clientX,py:e.clientY,x:photoEdit.x,y:photoEdit.y,k:PHOTO_OUT/r.width};
    canvas.classList.add('is-dragging');});
  canvas.addEventListener('pointermove',e=>{
    if(!from)return;
    photoEdit.x=from.x+(e.clientX-from.px)*from.k;
    photoEdit.y=from.y+(e.clientY-from.py)*from.k;
    photoDraw();});
  ['pointerup','pointercancel'].forEach(t=>canvas.addEventListener(t,()=>{
    if(!from)return;from=null;canvas.classList.remove('is-dragging');photoCommit();}));
}

function bindJoin(){
  const f=$('#join-form');if(!f)return;
  $('#join-input')?.focus();
  /* "No preference" and "I'm flexible" are answers about the whole group */
  Object.entries(JOIN_ANY).forEach(([group,any])=>{
    $$(`input[name="${group}"]`,f).forEach(box=>box.addEventListener('change',()=>{
      if(!box.checked)return;
      $$(`input[name="${group}"]`,f).forEach(o=>{
        if(o!==box && (box.value===any || o.value===any))o.checked=false;});
    }));
  });
bindPhoto();
  f.addEventListener('submit',async e=>{
    e.preventDefault();
    const s=JOIN_STEPS[joinStep], err=$('#join-error'), fd=new FormData(f);
    const picked=g=>[...f.querySelectorAll(`input[name="${g}"]:checked`)].map(i=>i.value);
    if(s.type==='training'){joinData.forms=picked('forms');joinData.times=picked('times');joinData.studios=picked('studios');}
    else if(s.type==='location'){joinData.region=String(fd.get('region')||'');joinData.city=String(fd.get('city')||'').trim();}
    else if(s.type==='personal'){joinData.birthDate=String(fd.get('birthDate')||'');
      joinData.birthYear=joinData.birthDate?joinData.birthDate.slice(0,4):'';
      joinData.showAge=!!fd.get('showAge');
      if(!joinData.birthDate){err.textContent='Please give your date of birth.';return;}
      if(ageOf(joinData.birthDate)<18){err.textContent='VIRI is for women aged 18 and over.';return;}
      const went=!!fd.get('went');
      joinData.college=went?String(fd.get('college')||'').trim():'';
      joinData.collegeYear=went?String(fd.get('collegeYear')||''):'';
      joinData.industry=String(fd.get('industry')||'').trim();}
    else if(s.type==='account'){joinData.email=String(fd.get('email')||'').trim();
      joinData.password=String(fd.get('password')||'');joinData.agree=!!fd.get('agree');
      joinData.woman=!!fd.get('woman');}
    else joinData[s.key]=String(fd.get(s.key)||'').trim();
    if(s.required&&!joinData[s.key]){err.textContent=s.key==='email'?'Please enter an email address.':'Please enter your name.';return;}
    if(s.type==='account'){
      if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(joinData.email)){err.textContent='Please enter a valid email address.';return;}
      if(joinData.password.length<8){err.textContent='Please choose a password of at least 8 characters.';return;}
      if(!joinData.woman){err.textContent='VIRI is for women. Please confirm before continuing.';return;}
      if(!joinData.agree){err.textContent='Please accept the terms to continue.';return;}
    }
    err.textContent='';
    if(joinStep<JOIN_STEPS.length-1){joinStep++;render(false);return;}
    const btn=f.querySelector('button[type=submit]'), label=btn.innerHTML;
    btn.disabled=true; btn.textContent='Creating\u2026';
    const res=await dbSignUp(joinData.email,joinData.password,dbProfileFields(joinData));
    btn.disabled=false; btn.innerHTML=label;
    if(res.error){err.textContent=res.error.message;return;}
    /* the studios picked at sign-up are saved once the address is confirmed */
    pendingStudios=studios.filter(x=>joinData.studios.includes(x.name)).map(x=>x.id);
    try{localStorage.setItem('viri-pending-studios',JSON.stringify(pendingStudios));
      if(joinData.photo)localStorage.setItem('viri-pending-photo',joinData.photo);
      localStorage.setItem('viri-pending-showage',joinData.showAge?'1':'0');
      if(joinData.woman)localStorage.setItem('viri-pending-eligibility','1');}catch(e){}
    joinStep=0; goTo('#/check-email'); return;
    const forms=joinData.forms.filter(x=>x!==JOIN_ANY.forms);
    state.profile={name:joinData.name,email:joinData.email.toLowerCase(),
      area:joinData.city||joinData.region||'Washington, DC',region:joinData.region,city:joinData.city,
      interests:forms,times:joinData.times,
      studios:joinData.studios.filter(x=>x!==JOIN_ANY.studios),
      photo:joinData.photo,bio:joinData.bio,
      birthYear:joinData.birthYear,college:joinData.college,
      collegeYear:joinData.collegeYear,industry:joinData.industry};
    /* the studios chosen here are the saved ones the profile already lists */
    state.saved=[...new Set([...state.saved,...studios.filter(x=>joinData.studios.includes(x.name)).map(x=>x.id)])];
    state.loggedOut=false;save();joinStep=0;toast('Account created. Welcome to your circle.');goTo('#/profile');
  });
}
/* Requests sent was its own stat, which made a number nobody needed into a
   quarter of the panel. Friends now opens both lists instead. */
async function respondToRequest(id,what){
  const name=personById(id)?.name||'They';
  const r=await dbRemoveConnection(id);
  if(r.error){toast(r.error.message);return;}
  save();render(false);if($('#modal').open)friendsModal();
  toast(what==='declined'?'Request declined.':what==='withdrawn'?'Request withdrawn.':`${name} is no longer a friend.`);
}

/* Requests on their own, away from the friends list: two buttons, yes or no,
   nothing else to read. Both directions are here because "did she ever answer
   me?" is the other half of the question. */
/* A name alone is not enough to decide whether to accept somebody. The face
   and the line they wrote about themselves are the whole basis for it. */
function personRow(id, actions){
  const p = personById(id) || { name:'A member' };
  const meta = [p.area, (p.interests||[]).slice(0,2).join(', ')].filter(Boolean).join(' · ');
  return `<li>
    <span class="av-md">${p.photo?`<img src="${escapeHTML(p.photo)}" alt="">`:escapeHTML(initials(p.name))}</span>
    <div class="req-who">
      <strong><a class="person-link" href="#/member/${escapeHTML(id)}">${escapeHTML(p.name)}</a></strong>
      ${meta?`<span class="small">${escapeHTML(meta)}</span>`:''}
      ${p.bio?`<span class="req-bio">${escapeHTML(p.bio)}</span>`:''}
    </div>${actions||''}</li>`;
}

function requestsModal(){
  const waiting=state.incoming||[], sent=state.requests||[];
  const line=id=>{const p=personById(id);
    return p?[p.area,(p.interests||[]).slice(0,2).join(', ')].filter(Boolean).join(' · '):'';};
  const row=(id,actions)=>personRow(id,actions);
  openModal('Requests',
    `<h3 class="modal-sub">Waiting for you</h3>`+
    (waiting.length
      ? `<ul class="req-list">${waiting.map(id=>row(id,
          `<span class="req-acts">
             <button class="req-yes" data-action="accept-request" data-id="${escapeHTML(id)}" aria-label="Accept ${escapeHTML(personById(id)?.name||'request')}">&#10003;</button>
             <button class="req-no" data-action="decline-request" data-id="${escapeHTML(id)}" aria-label="Decline ${escapeHTML(personById(id)?.name||'request')}">&#10005;</button>
           </span>`)).join('')}</ul>`
      : '<p class="small">Nobody is waiting on you.</p>')+
    `<h3 class="modal-sub">You asked</h3>`+
    (sent.length
      ? `<ul class="req-list">${sent.map(id=>row(id,
          `<span class="req-acts"><button class="button small outline" data-action="withdraw-request" data-id="${escapeHTML(id)}">Withdraw</button></span>`)).join('')}</ul>`
      : '<p class="small">You have not asked anybody yet.</p>'));
}

function friendsModal(){
  const mine=state.connections||[], sent=state.requests||[], waiting=state.incoming||[];
  const nameOf=id=>personById(id)?.name||'A member';
  const lineOf=id=>{const p=personById(id);return p?[p.area,(p.interests||[]).slice(0,2).join(', ')].filter(Boolean).join(' · '):'';};
  const row=(id,actions='')=>personRow(id,actions);
  const list=(ids,actions=()=>'')=>`<ul class="friend-list">${ids.map(id=>row(id,actions(id))).join('')}</ul>`;
  openModal('Your friends',
    `<h3 class="modal-sub">Waiting for you</h3>`+
    (waiting.length
      ? list(waiting,id=>`<span class="friend-acts">`+
          `<button class="button small" data-action="accept-request" data-id="${escapeHTML(id)}">Accept</button>`+
          `<button class="button small outline" data-action="decline-request" data-id="${escapeHTML(id)}">Decline</button></span>`)
      : '<p class="small">No one is waiting on you.</p>')+
    `<h3 class="modal-sub">Friends</h3>`+
    (mine.length
      ? list(mine,id=>`<span class="friend-acts">`+
          `<a class="button small outline" href="#/messages">Message</a>`+
          `<button class="button small outline" data-action="remove-friend" data-id="${escapeHTML(id)}">Remove</button></span>`)
      : '<p class="dialog-copy">No one yet. Find someone in Search and they will show up here.</p>')+
    `<h3 class="modal-sub">Requests you have sent</h3>`+
    (sent.length
      ? list(sent,id=>`<button class="button small outline" data-action="withdraw-request" data-id="${escapeHTML(id)}">Withdraw</button>`)
      : '<p class="small">Nothing waiting. Requests you send sit here until they are answered.</p>'));
}

let profileTab='sessions';
/* ===================== sessions, feed and finding people =====================
   A session leads with the activity, not a picture: date and place, then the
   title, then a strip of figures, and only then the note and any photograph.
   That is what lets a session with no photo sit in the list without looking
   like a hole, which a grid of squares could never do. */
const SAMPLE_SESSIONS=[
  {sample:true,title:'Reformer, slowly',cat:'Pilates',place:'Club Pilates Dupont',
   dur:50,went:6,met:2,ago:'Wednesday · 7:00am',img:'connect-kerb.jpg',
   note:'Fifty minutes on the reformer and I can confirm my legs are furious. Same slot next week if anyone wants to come.',
   withIds:['dc-p0','dc-p3','dc-p7'],withLine:'Naomi, Amara and 4 others',comments:2},
  {sample:true,title:'Easy five before work',cat:'Running',place:'Rock Creek Park',
   dur:48,dist:'5.0 mi',went:2,ago:'Tuesday · 6:00am',
   note:'Met at the Dupont fountain at six. No photo, it was still dark.',
   withIds:['dc-p3'],withLine:'Amara',comments:1},
  {sample:true,title:'Front row, finally',cat:'Indoor cycling',place:'CycleBar Georgetown',
   dur:45,went:9,met:3,ago:'Monday · 6:00am',
   note:'Naomi saved me a bike. Still the fastest forty-five minutes of the week.',
   withIds:['dc-p0'],withLine:'Naomi and 8 others',comments:0}
];
/* your own posts first; the samples stand in only while you have none, so the
   shape of the page is visible before you have logged anything */
const mySessions=()=>state.posts.length
  ? state.posts.slice().reverse().map(sessionView)
  : SAMPLE_SESSIONS;
const avatarFor=p=>p&&p.photo
  ? `<img src="${p.photo}" alt="">`
  : escapeHTML(initials((p&&p.name)||'VIRI'));
/* faces of the people who were there, overlapped the way a roster reads */
const whoStack=ids=>!ids||!ids.length?'':`<span class="who-stack">${ids.slice(0,3).map(id=>{
  const p=personById(id);
  return `<span>${escapeHTML(initials(p?p.name:'VIRI'))}</span>`;}).join('')}</span>`;
/* Activities measured in miles. Indoor cycling is a class, not a distance. */
const isDistanceActivity=a=>!!a&&/run|jog|walk|hik|cycl|bik|ride|ruck/i.test(a)&&!/indoor|spin|class/i.test(a);
const isOnFoot=a=>!!a&&/run|jog|walk|hik|ruck/i.test(a);
function fmtDuration(min){
  min=Math.round(Number(min)||0); if(!min)return '';
  const h=Math.floor(min/60), m=min%60;
  return h?(m?`${h} hr ${m} min`:`${h} hr`):`${m} min`;
}
/* minutes a mile on foot, miles an hour on a bike */
function sessionPace(s){
  const miles=parseFloat(s.dist), min=Number(s.dur);
  if(!(miles>0)||!(min>0))return null;
  if(isOnFoot(s.cat)){const per=min/miles, mm=Math.floor(per), ss=Math.round((per-mm)*60);
    return ['Pace',`${ss===60?mm+1:mm}:${String(ss===60?0:ss).padStart(2,'0')} /mi`];}
  if(isDistanceActivity(s.cat))return ['Speed',`${(miles/(min/60)).toFixed(1)} mph`];
  return null;
}
/* Sessions exist in two shapes: as logged and stored (activity, duration,
   distance, description, photo, date) and as a card shows them (cat, dur,
   dist, note, img, ago). Everything goes through this one translation.
   Friends' sessions in the feed used to reach the card untranslated and
   showed nothing but "Went 1 person". */
function sessionView(p){
  const tags=(p.withIds||[]).map(id=>personById(id)).filter(Boolean);
  return {id:p.id,title:p.title,cat:p.activity||'',place:p.place||'',
    dur:Number(p.duration)||0,dist:p.distance||'',went:p.went||1+tags.length,
    ago:prettyDate(p.date),note:p.description||'',img:p.photo||'',
    withIds:tags.map(x=>x.id),
    withLine:tags.map(x=>x.name.split(' ')[0]).join(', '),
    ownerId:p.ownerId,comments:((state.comments||{})[p.id]||[]).length};
}
function sessionStats(s){
  const cells=[];
  if(s.dist)cells.push(['Distance',s.dist]);
  if(s.dur)cells.push(['Length',fmtDuration(s.dur)]);
  const pace=sessionPace(s); if(pace)cells.push(pace);
  if(s.cat)cells.push(['Activity',s.cat]);
  if(s.went)cells.push(['Went',`${s.went} ${s.went===1?'person':'people'}`]);
  if(s.met)cells.push(['Of those',`${s.met} new`]);
  if(!cells.length)return '';
  return `<div class="session-stats">${cells.map(([k,v])=>
    `<span><span class="session-k">${escapeHTML(k)}</span><span class="session-v">${escapeHTML(v)}</span></span>`).join('')}</div>`;
}
/* ===================== comments and joining =====================
   Comments sit under a session, seen and written by the people who can see the
   session at all: whoever logged it and her friends. The author can delete a
   comment; so can the session's owner, which is how an unwelcome one goes. */
let openThreads=new Set(), replyingTo=null;
/* Likes on a comment (025): a heart and a count. Your own comment shows its count
   but cannot be liked by you, the same rule as sessions. Nobody is notified. */
function commentLike(c,sid){
  const who=(state.commentLikes||{})[c.id]||[], me=authUser&&authUser.id, liked=!!me&&who.includes(me), n=who.length;
  if(c.authorId===me)return n?`<span class="comment-like is-mine" aria-label="${n} ${n===1?'like':'likes'}">${HEART}${n}</span>`:'';
  if(!signedIn())return '';
  return `<button class="plain-link comment-like${liked?' is-on':''}" data-action="comment-like" data-id="${escapeHTML(c.id)}" data-session="${escapeHTML(sid)}" aria-pressed="${liked}" aria-label="${liked?'Unlike':'Like'} this comment, ${n} ${n===1?'like':'likes'}">${HEART}${n||''}</button>`;
}
function commentItem(c,s,mine,me,replies){
  const sid=String(s.id);
  const who=c.authorId===me?((state.profile&&state.profile.name)||'You'):((personById(c.authorId)||{}).name||'A member');
  const drop=c.authorId===me||mine;
  /* replying to a reply joins the same thread, under the top comment */
  const top=c.parentId||c.id;
  return `<div class="comment${c.parentId?' is-reply':''}">
    <p class="comment-head"><b>${escapeHTML(who)}</b> <span class="small">${escapeHTML(prettyDate(c.at))}</span></p>
    <p class="comment-body">${escapeHTML(c.body)}</p>
    <p class="comment-acts">${commentLike(c,sid)}${signedIn()?`<button class="plain-link" data-action="comment-reply" data-id="${escapeHTML(top)}" data-session="${escapeHTML(sid)}" data-name="${escapeHTML(String(who).split(' ')[0])}">Reply</button>`:''}${drop?`<button class="plain-link comment-x" data-action="comment-delete" data-id="${escapeHTML(c.id)}" data-session="${escapeHTML(sid)}" data-replies="${replies||0}">Delete</button>`:''}</p>
  </div>`;
}
function commentThread(s,by){
  const list=(state.comments||{})[s.id]||[];
  const mine=sessionIsMine(s,by), me=authUser&&authUser.id, sid=String(s.id);
  const ids=new Set(list.map(c=>c.id));
  const tops=list.filter(c=>!c.parentId||!ids.has(c.parentId));
  return `<div class="session-thread">
    ${tops.length?tops.map(t=>{
      const reps=list.filter(r=>r.parentId===t.id);
      const first=String(t.authorId===me?'yourself':((personById(t.authorId)||{}).name||'her')).split(' ')[0];
      return commentItem(t,s,mine,me,reps.length)+reps.map(r=>commentItem(r,s,mine,me,0)).join('')
        +(replyingTo===t.id&&signedIn()?`<form class="comment-form is-reply" data-session="${escapeHTML(sid)}" data-parent="${escapeHTML(t.id)}"><input name="body" maxlength="500" required placeholder="Reply to ${escapeHTML(first)}" aria-label="Reply to ${escapeHTML(first)}"><button class="button small" type="submit">Reply</button><button class="plain-link" type="button" data-action="comment-reply-cancel">Cancel</button></form>`:'');
    }).join('')
      :'<p class="small">No comments yet.</p>'}
    ${signedIn()?`<form class="comment-form" data-session="${escapeHTML(sid)}"><input name="body" maxlength="500" required placeholder="Add a comment" aria-label="Add a comment"><button class="button small" type="submit">Post</button></form>`:''}
  </div>`;
}
document.addEventListener('submit',async e=>{
  const f=e.target&&e.target.closest&&e.target.closest('.comment-form'); if(!f)return;
  e.preventDefault();
  const input=f.querySelector('input[name=body]'), btn=f.querySelector('button[type=submit]');
  btn.disabled=true;
  const r=await dbAddComment(f.dataset.session,input.value,f.dataset.parent||null);
  btn.disabled=false;
  if(r.error){toast(r.error.message);return;}
  if(f.dataset.parent)replyingTo=null;
  render(false);
});
/* Deleting a comment takes its replies with it, so that asks twice. */
async function deleteComment(id,sessionId,btn){
  const n=Number(btn&&btn.dataset.replies)||0;
  if(n&&btn.dataset.armed!=='1'){btn.dataset.armed='1';btn.textContent=`Tap again: this also deletes ${n} ${n===1?'reply':'replies'}`;return;}
  const r=await dbDeleteComment(id,sessionId);
  if(r.error){toast(r.error.message);return;}
  render(false); toast('Comment removed.');
}
function startReply(id,sessionId){
  replyingTo=id; openThreads.add(String(sessionId)); render(false);
  const f=document.querySelector(`.comment-form[data-parent="${CSS.escape(id)}"] input`); if(f)f.focus();
}
/* the heart changes at once; if the server says no, it changes back */
async function toggleCommentLike(id){
  if(!signedIn())return;
  const me=authUser.id; state.commentLikes=state.commentLikes||{};
  const before=[...(state.commentLikes[id]||[])], on=!before.includes(me);
  state.commentLikes[id]=on?[...before,me]:before.filter(x=>x!==me); render(false);
  const r=await dbSetCommentLike(id,on);
  if(r.error){state.commentLikes[id]=before;render(false);toast(r.error.message);}
}
/* "Join them next time" puts a friend's session into your own week. If they
   have a routine for it, it takes that routine's days and time; otherwise the
   day the session was logged. Either way the usual form opens first. */
const bandFor=d=>{const h=d.getHours();
  return h<5?'Before 5am':h<8?'5–7am':h<10?'8–10am':h<12?'10–12pm':h<15?'12–3pm':h<17?'3–5pm':h<20?'5–7pm':'8pm Onward';};
async function joinSession(id){
  if(!signedIn()){toast('Create your profile first.');location.hash='#/signup';return;}
  const s=(state.feed||[]).find(x=>String(x.id)===String(id));
  if(!s){toast('That session could not be found. Refresh and try again.');return;}
  const ownerId=s.ownerId||(s.by&&s.by.id);
  const first=((personById(ownerId)||s.by||{}).name||'Your friend').split(' ')[0];
  const theirs=ownerId&&typeof dbLoadRoutines==='function'?((await dbLoadRoutines(ownerId))||[]):[];
  const act=String(s.activity||'').trim().toLowerCase(), where=String(s.place||'').trim().toLowerCase();
  const same=theirs.filter(r=>String(r.activity||'').trim().toLowerCase()===act
    &&(!where||!r.venue||String(r.venue).toLowerCase().includes(where)||where.includes(String(r.venue).toLowerCase().split(' — ')[0])));
  if(same.length){
    const band=same[0].band;
    routineModal(null,{activity:s.activity,venueLabel:same[0].venue||s.place||'',venueId:same[0].venueId||'',
      days:[...new Set(same.filter(r=>r.band===band).map(r=>r.weekday))],band,
      note:`This is in ${first}'s week. Add it to yours and you will be there together.`,joinedFrom:ownerId});
  }else{
    const when=new Date(s.date);
    routineModal(null,{activity:s.activity,venueLabel:s.place||'',venueId:'',days:[when.getDay()],band:bandFor(when),
      note:`${first} logged this on a ${WEEKDAYS[when.getDay()]}. Change the day or time if you like.`,joinedFrom:ownerId});
  }
}
/* A heart and a count. Your own sessions show the count (and who, on hover)
   but cannot be liked by you; samples have nobody behind them. */
const HEART='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5s-7.5-4.6-9.3-9.2C1.4 7.9 3.6 4.5 7.1 4.5c2 0 3.5 1.1 4.9 2.9 1.4-1.8 2.9-2.9 4.9-2.9 3.5 0 5.7 3.4 4.4 6.8-1.8 4.6-9.3 9.2-9.3 9.2Z"/></svg>';
function likeButton(s,by){
  if(!s.id)return '';
  const who=(state.likes||{})[s.id]||[], me=authUser&&authUser.id, liked=!!me&&who.includes(me), n=who.length;
  if(sessionIsMine(s,by)){
    const names=who.map(id=>((personById(id)||{}).name||'A member').split(' ')[0]).join(', ');
    return `<span class="session-like is-mine"${names?` title="Liked by ${escapeHTML(names)}"`:''} aria-label="${n} ${n===1?'like':'likes'}">${HEART}${n}</span>`;
  }
  return `<button class="plain-link session-like${liked?' is-on':''}" data-action="session-like" data-id="${escapeHTML(String(s.id))}" aria-pressed="${liked}" aria-label="${liked?'Unlike':'Like'} this session, ${n} ${n===1?'like':'likes'}">${HEART}${n}</button>`;
}
/* the heart changes at once; if the server says no, it changes back */
async function toggleLike(id){
  if(!signedIn()){toast('Sign in to like a session.');return;}
  const me=authUser.id; state.likes=state.likes||{};
  const before=[...(state.likes[id]||[])], on=!before.includes(me);
  state.likes[id]=on?[...before,me]:before.filter(x=>x!==me); render(false);
  const r=await dbSetLike(id,on);
  if(r.error){state.likes[id]=before;render(false);toast(r.error.message);}
}
/* Your own sessions, and the samples shown on your own empty profile.
 Someone
   else's session always arrives with an id that is not in your posts. */
const sessionIsMine=(s,by)=>!by&&(!s.id||(state.posts||[]).some(x=>x.id===s.id));
function sessionCard(s,by,opts={}){
  if(s.ago===undefined)s=sessionView(s);
  const full=!!opts.full, link=s.id&&!full&&signedIn()?`#/post/${encodeURIComponent(String(s.id))}`:'';
  return `<article class="session${full?' is-full':''}">
    ${by?`<div class="session-by"><span class="av-sm">${avatarFor(by)}</span>
      <span><b>${by.id&&isRealAccount(by.id)?`<a class="person-link" href="#/member/${escapeHTML(by.id)}">${escapeHTML(by.name)}</a>`:escapeHTML(by.name)}</b><span class="small">${escapeHTML(s.ago)} &middot; ${escapeHTML(s.place)}</span></span>
      ${by.id&&!state.connections.includes(by.id)
        ?`<button class="button small outline" data-action="ex-connect" data-id="${escapeHTML(by.id)}">Add friend</button>`
        :'<span class="tag">Friend</span>'}${safetyButton(by.id,by.name)}</div>`
     :`<p class="session-meta">${escapeHTML(s.ago)}${s.place?` &middot; ${escapeHTML(s.place)}`:''}${s.id&&(state.posts||[]).some(x=>x.id===s.id)?` <button class="plain-link session-edit" data-action="edit-session" data-id="${escapeHTML(String(s.id))}">Edit</button>`:''}</p>`}
    <h3 class="session-title">${link?`<a href="${link}">${escapeHTML(s.title)}</a>`:escapeHTML(s.title)}</h3>
    ${sessionStats(s)}
    ${s.note?`<p class="session-note">${escapeHTML(s.note)}</p>`:''}
    ${s.img?`<figure class="session-shot">${link?`<a href="${link}" aria-label="Open this post">`:''}<img src="${/^(data:|https?:|blob:)/.test(s.img)?s.img:A+s.img}" alt="" loading="lazy">${link?'</a>':''}</figure>`:''}
    <div class="session-foot">
      ${s.withLine?`${whoStack(s.withIds)}<span class="small">with ${escapeHTML(s.withLine)}</span>`:''}
      ${sessionIsMine(s,by)?'':`<button class="button small" data-action="session-join" data-id="${escapeHTML(String(s.id||''))}">Join them next time</button>`}
      ${likeButton(s,by)}
      <button class="plain-link session-talk" data-action="session-talk" data-id="${escapeHTML(String(s.id||''))}" aria-expanded="${!!(s.id&&openThreads.has(String(s.id)))}" aria-label="Comments">
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 12a8 8 0 0 1-8 8H5l-2 2V12a8 8 0 0 1 8-8h2a8 8 0 0 1 8 8Z"/></svg>${s.comments||0}</button>
    </div>
    ${full?likedBy(s):''}
    ${s.id&&(full||openThreads.has(String(s.id)))?commentThread(s,by):''}
  </article>`;
}
/* ===================== one post on its own =====================
   Opened from a post's title or photo, or from a notification. The session may
   be in the feed, among your own, or neither (a link from a notification), in
   which case it is fetched; row-level security decides whether it can be seen. */
const postCache={}; let postLoading=null; const postAsked=new Set();
function likedBy(s){
  const who=((state.likes||{})[s.id]||[]).map(id=>id===(authUser&&authUser.id)?'You':((personById(id)||{}).name||'A member').split(' ')[0]);
  return who.length?`<p class="post-liked">Liked by ${escapeHTML(who.slice(0,6).join(', '))}${who.length>6?` and ${who.length-6} more`:''}</p>`:'';
}
function findSession(id){
  const f=(state.feed||[]).find(x=>String(x.id)===id); if(f)return {s:f,by:f.by};
  const p=(state.posts||[]).find(x=>String(x.id)===id); if(p)return {s:p,by:null};
  const c=postCache[id]; if(c)return {s:c,by:c.by||null};
  return null;
}
function postPage(id){
  if(!signedIn())return authPage();
  id=decodeURIComponent(String(id||''));
  const back=`<button class="plain-link post-back" data-action="post-back">${arrowLeft} Back</button>`;
  const hit=findSession(id);
  if(!hit){
    if(postCache[id]===null)return `<div class="wrap post-wrap">${back}<p class="post-missing">This post isn&rsquo;t available. It may have been deleted, or it&rsquo;s only visible to her friends.</p></div>`;
    if(postLoading!==id){postLoading=id;dbLoadSession(id).then(x=>{postCache[id]=x||null;postLoading=null;if(location.hash==='#/post/'+encodeURIComponent(id))render(false);});}
    return `<div class="wrap post-wrap">${back}<p class="small">Loading the post&hellip;</p></div>`;
  }
  /* your own sessions may not have their comments loaded yet */
  if(!(state.comments||{})[id]&&!postAsked.has(id)){postAsked.add(id);
    Promise.all([dbLoadComments([id]),dbLoadLikes([id])]).then(()=>{if(location.hash==='#/post/'+encodeURIComponent(id))render(false);});}
  return `<div class="wrap post-wrap">${back}${sessionCard(hit.s,hit.by,{full:true})}</div>`;
}
/* ===================== invites =====================
   Your link brings a friend in already asking to be your friend; you accept with one
   tap. The box appears where an empty screen would otherwise be a dead end. */
let myInviteCode=null, inviteAsked=false;
const inviteLink=()=>myInviteCode?`${location.origin}${location.pathname}#/i/${myInviteCode}`:'';
function inviteBox(compact){
  if(!signedIn())return '';
  if(!myInviteCode&&!inviteAsked&&typeof dbMyInviteCode==='function'){inviteAsked=true;
    dbMyInviteCode().then(c=>{if(c){myInviteCode=c;render(false);}});}
  if(!myInviteCode)return '';
  return `<div class="invite-box${compact?' is-compact':''}">
    <p class="rail-label">Invite a friend</p>
    <p class="invite-copy">Send her your link. When she joins through it, she sends you a friend request straight away.</p>
    <div class="invite-row"><input class="invite-link" readonly value="${escapeHTML(inviteLink())}" aria-label="Your invite link" onclick="this.select()">
      <button class="button small" data-action="invite-copy">Copy</button>${navigator.share?'<button class="button small outline" data-action="invite-share">Share</button>':''}</div>
  </div>`;
}
async function inviteCopy(){
  try{await navigator.clipboard.writeText(inviteLink());toast('Invite link copied.');}
  catch(e){const i=$('.invite-link');if(i){i.select();toast('Press Cmd+C (or Ctrl+C) to copy the link.');}}
}
async function inviteShare(){
  try{await navigator.share({title:'VIRI',text:'Join me on VIRI, so we can see who trains where we do.',url:inviteLink()});}catch(e){}
}
let invitePreview={code:null,name:undefined};
function invitePage(code){
  code=String(code||'').replace(/[^a-z0-9]/gi,'').slice(0,16);
  if(!code)return notFound();
  try{localStorage.setItem('viri-invite',code);}catch(e){}
  if(invitePreview.code!==code){invitePreview={code,name:undefined};
    dbInvitePreview(code).then(n=>{invitePreview.name=n||null;try{if(n)localStorage.setItem('viri-invite-name',n);}catch(e){}if(location.hash.startsWith('#/i/'))render(false);});}
  const who=invitePreview.name;
  if(signedIn()){
    /* already a member: send the request now rather than after a sign-in that is not coming */
    if(typeof dbClaimPendingInvite==='function')dbClaimPendingInvite().then(()=>{if(typeof dbLoadConnections==='function')dbLoadConnections();});
    return `<div class="wrap handoff"><div class="handoff-card thanks-card"><p class="eyebrow">Invite</p>
      <h1>${who?`You and ${escapeHTML(who)}`:'You and your friend'}.</h1>
      <p>${who?escapeHTML(who):'She'} will see a friend request from you, and you will be connected as soon as she accepts.</p>
      <div class="thanks-actions">${button('Go to your feed','#/feed','small')}</div></div></div>`;
  }
  return `<div class="wrap handoff"><div class="handoff-card thanks-card"><p class="eyebrow">You&rsquo;re invited</p>
    <h1>${who?`${escapeHTML(who)} invited you to VIRI.`:who===null?'You&rsquo;re invited to VIRI.':'&nbsp;'}</h1>
    <p>VIRI shows you the women who already train where and when you do, at your studio, your gym or your running route, so the people next to you stop being strangers.</p>
    <p class="small" style="margin-top:14px">When you join, ${who?escapeHTML(who):'your friend'} gets a friend request from you, so the two of you are connected from the start.</p>
    <div class="thanks-actions">${button('Join VIRI','#/signup','small')}${button('I already have an account','#/login','small outline')}</div></div></div>`;
}

/* ===================== numbers (admins) =====================
   Counts only, worked out in the database (027's admin_stats): how many, never who. */
let numbersData;
function numbersPanel(){
  if(numbersData===undefined){numbersData=null;dbAdminStats().then(d=>{numbersData=d||{error:'Nothing came back.'};if(location.hash==='#/profile')render(false);});}
  if(!numbersData)return '<p class="small">Counting&hellip;</p>';
  if(numbersData.error)return `<p class="small">${escapeHTML(numbersData.error)}</p>`;
  const d=numbersData, m=d.members||0, pct=n=>m?` <span class="num-pct">${Math.round(n*100/m)}%</span>`:'';
  const tile=(label,n,extra)=>`<div class="num-tile"><p class="num-label">${escapeHTML(label)}</p><p class="num-value">${Number(n||0).toLocaleString('en-US')}${extra||''}</p></div>`;
  const weeks=d.signups_by_week||[], wmax=Math.max(1,...weeks.map(w=>w.n));
  /* city is typed freely, so "Washington", "DC" and "Washington, DC" are folded into
     VIRI's own city name using the same spellings member search knows */
  const folded={}; (d.top_cities||[]).forEach(c=>{const id=cityIdFromText(c.city);const nm=id?((VIRI.cities.find(x=>x.id===id)||{}).name||c.city):c.city;folded[nm]=(folded[nm]||0)+c.n;});
  const cities=Object.entries(folded).map(([city,n])=>({city,n})).sort((a,b)=>b.n-a.n), cmax=Math.max(1,...cities.map(c=>c.n));
  const wk=w=>new Date(w+'T00:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
  return `<div class="numbers">
    <p class="small num-note">Totals only. Nothing here identifies anyone.${d.excluded?` Your own account${d.excluded>1?' and the other admin accounts are':' is'} left out, so these are members only.`:''} <button class="plain-link" data-action="numbers-refresh">Refresh</button></p>
    <div class="num-grid">
      ${tile('Members',m,` <span class="num-pct">+${d.members_7d||0} this week</span>`)}
      ${tile('Added their week',d.with_week,pct(d.with_week))}
      ${tile('Have a friend',d.with_friend,pct(d.with_friend))}
      ${tile('Ever logged a session',d.logged_ever,pct(d.logged_ever))}
      ${tile('Active this week',d.active_7d,pct(d.active_7d))}
      ${tile('Sessions this week',d.sessions_7d)}
      ${tile('Messages this week',d.messages_7d)}
      ${tile('New friendships this week',d.friendships_7d)}
      ${tile('Joined through an invite',d.invites_total,` <span class="num-pct">+${d.invites_7d||0} this week</span>`)}
      ${tile('Open guest passes',d.passes_open)}
    </div>
    <h3 class="num-h">New members, week by week</h3>
    <div class="num-bars" role="img" aria-label="New members per week for the last eight weeks: ${weeks.map(w=>`${wk(w.week)} ${w.n}`).join(', ')}">
      ${weeks.map((w,i)=>`<div class="num-bar-col" title="Week of ${wk(w.week)}: ${w.n}">${i===weeks.length-1?`<span class="num-bar-v">${w.n}</span>`:''}<span class="num-bar" style="height:${Math.max(2,Math.round(w.n/wmax*85))}%"></span><span class="num-bar-x">${i===weeks.length-1?'This week':wk(w.week)}</span></div>`).join('')}
    </div>
    <h3 class="num-h">Where members say they are</h3>
    ${cities.length?`<ul class="num-cities">${cities.map(c=>`<li title="${escapeHTML(c.city)}: ${c.n}"><span class="num-city">${escapeHTML(c.city)}</span><span class="num-track"><span style="width:${Math.max(2,Math.round(c.n/cmax*100))}%"></span></span><span class="num-n">${c.n}</span></li>`).join('')}</ul>`:'<p class="small">No cities yet.</p>'}
    <p class="small num-note">&ldquo;Active&rdquo; means logged a session, sent a message, commented, liked, or added to their week in the last seven days. Cities are what members typed, so spellings can split one city in two.</p>
  </div>`;
}
/* Local state updates at once so the page stays quick; the server write
   follows. If it fails, say so rather than letting someone believe something
   was saved that was not. */
function dbPush(p,what){
  Promise.resolve(p).then(r=>{if(r&&r.error)toast(`Saved on this device, but ${what} did not reach the server.`);})
    .catch(()=>toast(`Saved on this device, but ${what} did not reach the server.`));
}
let pendingStudios=[];
/* Sign-up no longer ends on the profile: with email confirmation on, the
   account does not exist as a usable thing until the link is clicked. Saying
   so plainly beats dropping someone on an empty profile that does not work. */
function checkEmailPage(){return `<div class="wrap handoff"><div class="handoff-card thanks-card">
  <p class="eyebrow">Almost there</p>
  <h1>Check your email.</h1>
  <p>We have sent a link to ${escapeHTML(joinData.email||'your address')}. Open it and your profile is ready.</p>
  <p class="small" style="margin-top:16px">${joinData.password
    ?'You can open it on your phone: leave this page open and it carries on by itself once you have confirmed.'
    :'Once you have confirmed, log in to continue.'} If it has not arrived in a few minutes, look in spam.</p>
  <p id="confirm-note" class="small confirm-note" aria-live="polite"></p>
  <div class="thanks-actions">${joinData.password
    ?'<button class="button small" data-action="confirm-check">I&rsquo;ve confirmed</button>'
    :button('Log in','#/login','small')}${button('Back to VIRI','#/','small outline')}</div>
</div></div>`;}
/* The link is often opened on a phone while this page waits on a computer, and
   nothing tells this tab. So it asks: it tries the sign-in the person has just
   chosen, which the server refuses with "email not confirmed" until the link is
   opened. Every 20 seconds while the page is in view, at once when it comes back
   into view, for up to 45 minutes. The password stays in memory only, as it
   already was, and is cleared once it has been used. */
let confirmWatch=null;
function startConfirmWatch(){
  if(confirmWatch||!joinData.email||!joinData.password)return;
  const w=confirmWatch={started:Date.now(),last:0,busy:false,every:20000};
  w.tick=async force=>{
    if(confirmWatch!==w)return;
    if(location.hash!=='#/check-email'){stopConfirmWatch();return;}
    if(document.hidden&&!force)return;
    if(w.busy||Date.now()-w.last<(force?4000:w.every-500))return;
    if(Date.now()-w.started>45*60*1000){stopConfirmWatch();setConfirmNote('Still here? Once you have confirmed, log in to continue.');return;}
    w.busy=true;w.last=Date.now();
    const r=await dbSignIn(joinData.email,joinData.password);
    w.busy=false;
    if(confirmWatch!==w)return;
    if(!r.error){stopConfirmWatch();joinData.password='';toast('Email confirmed. Welcome to VIRI.');goTo('#/profile');return;}
    const m=String(r.error.message||'');
    if(r.error.status===429||/rate limit|too many/i.test(m)){w.every=Math.min(w.every*2,120000);return;}
    if(!/not confirmed/i.test(m)&&r.error.code!=='email_not_confirmed'){stopConfirmWatch();setConfirmNote('Once you have confirmed, log in to continue.');return;}
    if(force)setConfirmNote('Not confirmed yet. Open the link in the email, then come back here.');
  };
  w.timer=setInterval(()=>w.tick(false),5000);
  w.onVis=()=>w.tick(true);
  document.addEventListener('visibilitychange',w.onVis);
  window.addEventListener('focus',w.onVis);
}
function stopConfirmWatch(){
  const w=confirmWatch; if(!w)return;
  clearInterval(w.timer);
  document.removeEventListener('visibilitychange',w.onVis);
  window.removeEventListener('focus',w.onVis);
  confirmWatch=null;
}
function setConfirmNote(t){const n=$('#confirm-note');if(n)n.textContent=t;}
function confirmCheckNow(){
  if(!joinData.password){goTo('#/login');return;}
  if(!confirmWatch)startConfirmWatch();
  if(!confirmWatch)return;
  /* a second press within a few seconds does not ask the server again */
  if(Date.now()-confirmWatch.last<4000){setConfirmNote('Not confirmed yet. Open the link in the email, then come back here.');return;}
  setConfirmNote('Checking…');confirmWatch.last=0;confirmWatch.tick(true);
}
let msgThread=null;
/* ---- messages ----
   No message is ever sent from here; the threads are drawn from the people you
   have actually connected to, so the page is yours rather than a mock-up, and
   the composer says plainly that it does not send. */
/* Initials are the fallback, not the default. The messages list and its
   header were rendering them unconditionally and dropping the photograph. */
const faceOf=p=>p&&p.photo
  ? `<img src="${escapeHTML(p.photo)}" alt="">`
  : escapeHTML(initials((p&&p.name)||'?'));

function messagesPage(){
  if(!signedIn())return authPage();
  /* Friends only. The commonest way a social product hurts women is letting a
     stranger write to them, so the connection has to come first. */
  const ids=(state.connections||[]).filter(id=>!isBlocked(id));
  const open=msgThread&&ids.includes(msgThread)?msgThread:ids[0];
  const who=open?personById(open):null;
  const thread=(state.threads||{})[open]||[];
  const preview=id=>{const t=(state.threads||{})[id]||[];const last=t[t.length-1];
    return last?`${last.mine?'You: ':''}${last.body}`:'No messages yet';};
  return `<section class="page-head is-tight"><div class="wrap"><h1>Messages</h1></div></section>
  <div class="wrap msg">
    ${ids.length?`<div class="msg-grid">
      <aside class="msg-list">
        ${ids.map(id=>{const p=personById(id)||{name:'A member'};
          return `<button class="msg-row${id===open?' is-on':''}${(state.unread||[]).includes(id)?' is-unread':''}" data-action="msg-open" data-id="${escapeHTML(id)}">
            <span class="av-md">${faceOf(p)}</span>
            <span class="msg-who"><b>${escapeHTML(p.name)}</b>
              <span class="small">${escapeHTML(preview(id).slice(0,60))}</span></span>
          </button>`;}).join('')}
      </aside>
      <section class="msg-thread">
        <header class="msg-head">
          <a class="av-md msg-face" href="#/member/${escapeHTML(open)}" aria-label="${escapeHTML(who.name)}&rsquo;s profile">${faceOf(who)}</a>
          <span class="msg-who"><b><a class="person-link" href="#/member/${escapeHTML(open)}">${escapeHTML(who.name)}</a></b><span class="small">${escapeHTML([who.area,(who.interests||[]).slice(0,2).join(', ')].filter(Boolean).join(' · '))}</span></span></header>
        <div class="msg-body" id="msg-body">
          ${thread.length?thread.map(m=>
            `<p class="msg-bubble ${m.mine?'me':'them'}">${escapeHTML(m.body)}</p>`).join('')
            :`<p class="small msg-empty">Nothing yet. Say hello &mdash; you are both going to the same places.</p>`}
        </div>
        <form class="msg-send" id="msg-form" data-id="${escapeHTML(open)}">
          <label class="visually-hidden" for="msg-input">Message ${escapeHTML(who.name)}</label>
          <input id="msg-input" name="msg" placeholder="Write a message" maxlength="2000" autocomplete="off">
          <button class="button small" type="submit">Send</button>
        </form>
      </section>
    </div>`
    :`<div class="msg-none">
       <p class="dialog-copy">You can message people once you are friends. It stops strangers writing to you.</p>
       <a class="button small" href="#/find">Find people ${arrow}</a>
     </div>`}
  </div>`;}

async function sendMessage(form){
  const to=form.dataset.id, input=form.querySelector('#msg-input');
  const text=input.value.trim(); if(!text)return;
  const btn=form.querySelector('button[type=submit]');
  btn.disabled=true; input.value='';
  const r=await dbSendMessage(to,text);
  btn.disabled=false;
  if(r.error){input.value=text;toast(r.error.message);return;}
  render(false);
  const body=$('#msg-body'); if(body)body.scrollTop=body.scrollHeight;
  $('#msg-input')?.focus();
}

async function exportMyData(btn){
  const label=btn?btn.innerHTML:'';
  if(btn){btn.disabled=true;btn.textContent='Gathering…';}
  const {data,error}=await dbExportData();
  if(btn){btn.disabled=false;btn.innerHTML=label;}
  if(error||!data){toast(error?error.message:'Your data could not be gathered.');return;}
  const blob=new Blob([JSON.stringify(data,null,2)],{type:'application/json'});
  const url=URL.createObjectURL(blob),a=document.createElement('a');
  a.href=url;a.download=`viri-my-data-${new Date().toISOString().slice(0,10)}.json`;
  document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),1000);
  const n=(data.sessions||[]).length,ph=(data.photos||[]).length;
  toast(`Downloaded. ${n} session${n===1?'':'s'}, ${ph} photo${ph===1?'':'s'}, and everything on your profile.`);
}

function deleteAccountModal(){
  openModal('Delete your account',`<p class="dialog-copy">This removes your profile, your sessions, your plans, your saved studios and your photographs. It cannot be undone, and we will not be able to bring any of it back.</p><p class="dialog-copy">If you want a copy first, close this and choose <b>Download my data</b>.</p><form id="del-form"><div class="field"><label for="del-confirm">Type DELETE to confirm</label><input id="del-confirm" name="confirm" autocomplete="off" autocapitalize="characters" required></div><p id="del-error" class="field-error" role="alert"></p><div class="dialog-actions"><button class="button outline small" type="button" data-action="close-modal">Keep my account</button><button class="button small is-grave" type="submit" id="del-go" disabled>Delete everything</button></div></form>`,()=>{
    const input=$('#del-confirm'),go=$('#del-go');
    input.addEventListener('input',()=>{go.disabled=input.value.trim()!=='DELETE';});
    $('#del-form').addEventListener('submit',async ev=>{
      ev.preventDefault();
      if(input.value.trim()!=='DELETE')return;
      go.disabled=true;go.textContent='Deleting…';
      const {error}=await dbDeleteAccount();
      if(error){go.disabled=false;go.textContent='Delete everything';$('#del-error').textContent=error.message;return;}
      try{localStorage.clear();}catch(e){}
      state={profile:null,loggedOut:true,plans:[],logged:[],joined:[],saved:[],created:[],posts:[],connections:[]};
      closeModal();location.hash='#/';render(false);
      toast('Your account and everything in it has been deleted.');
    });
  });
}

/* Real accounts carry a uuid; the sample members in the preview carry names
   like 'alex'. Reporting one of those would write a row pointing at nobody. */
const isRealAccount=id=>/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(id||''));
const isBlocked=id=>(state.blocked||[]).includes(id);

/* Every face in the product gets the same quiet control in the same corner, so
   nobody has to hunt for it at the moment they most need it. */
function safetyButton(id,name){
  if(!id||!signedIn()||id===(state.profile&&state.profile.id))return '';
  return `<button class="icon-more" data-action="person-menu" data-id="${escapeHTML(id)}" data-name="${escapeHTML(name||'')}" aria-label="Report or block ${escapeHTML(name||'this person')}" title="More">&#8943;</button>`;
}

function personMenu(id,name){
  openModal(escapeHTML(name||'This person'),
    `<p class="dialog-copy">If this person is making VIRI worse for you, you can tell us, or stop them reaching you entirely.</p>
     <div class="safety-menu">
       <button class="button small outline" data-action="report-person" data-id="${escapeHTML(id)}" data-name="${escapeHTML(name||'')}">Report this person</button>
       ${isBlocked(id)
         ?`<button class="button small outline" data-action="unblock-person" data-id="${escapeHTML(id)}" data-name="${escapeHTML(name||'')}">Unblock</button>`
         :`<button class="button small outline is-grave" data-action="block-person" data-id="${escapeHTML(id)}" data-name="${escapeHTML(name||'')}">Block</button>`}
     </div>`);
}

function reportModal(id,name){
  const who=name||'this person';
  openModal('Report '+escapeHTML(who),
    `<p class="dialog-copy">This goes to the VIRI team. We read every one. ${escapeHTML(who)} is not told that you reported them.</p>
     <form id="report-form">
       <div class="field"><label for="rp-reason">What happened?</label>
         <select id="rp-reason" name="reason" required>
           ${REPORT_REASONS.map(([v,l])=>`<option value="${v}">${escapeHTML(l)}</option>`).join('')}
         </select></div>
       <div class="field"><label for="rp-detail">Anything you want to add <span class="field-optional">Optional</span></label>
         <textarea id="rp-detail" name="detail" maxlength="2000" placeholder="You do not have to explain. Anything you tell us helps."></textarea></div>
       <p id="rp-error" class="field-error" role="alert"></p>
       <div class="dialog-actions">
         <button class="button outline small" type="button" data-action="close-modal">Cancel</button>
         <button class="button small" type="submit">Send report</button>
       </div>
     </form>`,()=>{
    $('#report-form').addEventListener('submit',async ev=>{
      ev.preventDefault();
      if(!isRealAccount(id)){$('#rp-error').textContent='This is a sample member in the preview, so there is no account to report.';return;}
      const btn=ev.target.querySelector('button[type=submit]'),label=btn.innerHTML;
      btn.disabled=true;btn.textContent='Sending…';
      const fd=Object.fromEntries(new FormData(ev.target));
      const {error}=await dbReport(id,fd.reason,String(fd.detail||'').trim());
      if(error){btn.disabled=false;btn.innerHTML=label;$('#rp-error').textContent=error.message;return;}
      closeModal();
      toast('Thank you. We have your report and we will look at it.');
    });
  });
}

function blockConfirm(id,name){
  const who=name||'this person';
  openModal('Block '+escapeHTML(who),
    `<p class="dialog-copy">${escapeHTML(who)} will not be able to message you or send you a friend request, and you will not see each other. They are not told.</p>
     <p class="dialog-copy">You can undo this in Settings whenever you like.</p>
     <div class="dialog-actions">
       <button class="button outline small" data-action="close-modal">Cancel</button>
       <button class="button small is-grave" data-action="block-confirm" data-id="${escapeHTML(id)}" data-name="${escapeHTML(who)}">Block ${escapeHTML(who)}</button>
     </div>`);
}

async function doBlock(id,name){
  if(!isRealAccount(id)){closeModal();toast('This is a sample member in the preview, so there is nobody to block.');return;}
  const {error}=await dbBlock(id);
  closeModal();
  if(error){toast(error.message);return;}
  render(false);
  toast((name||'They')+' can no longer reach you.');
}

async function doUnblock(id,name){
  const {error}=await dbUnblock(id);
  closeModal();
  if(error){toast(error.message);return;}
  render(false);
  toast((name||'They')+' is unblocked.');
}

/* The photograph and the bio used to be a sixth sign-up step. Asking for them
   before somebody has seen the product is asking early; both are now offered
   from the profile, where there is a reason to bother. The cropper is the same
   one, moved rather than rewritten — the ids are unchanged so bindPhoto() works
   on it untouched. */
function photoModal(){
  openModal('Your photo', `<form id="pm-form">
  <div class="field"><label for="join-photo">Profile photo <span class="field-optional">Optional</span></label>
    <div class="photo-drop" id="join-drop" data-has="${joinData.photo?'1':'0'}">
      <input id="join-photo" name="photo" type="file" accept="image/*" class="visually-hidden">
      <div class="photo-empty">
        <p class="photo-lede">Drag a photo here, or <button type="button" class="plain-link" id="join-pick">choose a file</button>.</p>
      </div>
      <div class="photo-editor">
        <div class="photo-stage"><canvas id="join-canvas" width="320" height="320"></canvas><span class="photo-ring" aria-hidden="true"></span></div>
        <div class="photo-tools">
          <label for="join-zoom">Zoom</label>
          <input id="join-zoom" type="range" min="1" max="4" step="0.01" value="1">
          <p class="photo-hint">Drag the photo to move it inside the circle.</p>
          <p class="photo-swap"><button type="button" class="plain-link" id="join-replace">Choose another</button>
            <button type="button" class="plain-link" id="join-remove">Remove</button></p>
        </div>
      </div>
    </div></div>
    <p id="pm-error" class="field-error" role="alert"></p>
    <div class="dialog-actions">
      <button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">Save photo</button>
    </div>
  </form>`, () => {
    joinData.photo = joinData.photo || '';
    bindPhoto();
    $('#pm-form').addEventListener('submit', async ev => {
      ev.preventDefault();
      if (typeof photoCommit === 'function') photoCommit();
      const btn = ev.target.querySelector('button[type=submit]'), label = btn.innerHTML;
      if (!joinData.photo) { $('#pm-error').textContent = 'Choose a photo first.'; return; }
      btn.disabled = true; btn.textContent = 'Saving\u2026';
      const r = await dbSetAvatar(joinData.photo);
      if (r.error) { btn.disabled = false; btn.innerHTML = label; $('#pm-error').textContent = r.error.message; return; }
      save(); closeModal(); render(false); toast('Your photo is up.');
    });
  });
}

function bioModal(){
  const current = (state.profile && state.profile.bio) || '';
  openModal(current ? 'Your bio' : 'Add a bio', `<form id="bio-form">
    <div class="field">
      <label class="visually-hidden" for="bio-text">A short bio</label>
      <textarea id="bio-text" name="bio" maxlength="160" rows="3" placeholder="${escapeHTML(BIO_PLACEHOLDER)}">${escapeHTML(current)}</textarea>
      <div class="field-eg"><p>For example:</p><ul>${BIO_EXAMPLES.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></div>
    </div>
    <p id="bio-error" class="field-error" role="alert"></p>
    <div class="dialog-actions">
      <button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">Save</button>
    </div>
  </form>`, () => {
    $('#bio-form').addEventListener('submit', async ev => {
      ev.preventDefault();
      const text = $('#bio-text').value.trim();
      const btn = ev.target.querySelector('button[type=submit]'), label = btn.innerHTML;
      btn.disabled = true; btn.textContent = 'Saving\u2026';
      state.profile = { ...state.profile, bio: text };
      const r = await dbSaveProfileEdits({ bio: text });
      if (r && r.error) { btn.disabled = false; btn.innerHTML = label; $('#bio-error').textContent = r.error.message; return; }
      save(); closeModal(); render(false);
      toast(text ? 'Your bio is saved.' : 'Bio cleared.');
    });
  });
}

/* Somebody else's profile. Everything on it is what they chose to put on a
   profile, except their sessions, which only friends see — the same line the
   feed draws, for the same reason. */
function memberPage(id){
  if(!signedIn())return authPage();
  if(id===authUser.id){location.replace('#/profile');return '';}
  const p=personById(id);
  if(!p)return `<div class="wrap pf"><p class="small">Loading…</p></div>`;
  if(p.gone)return `<div class="wrap pf"><h1>No longer here</h1><p class="dialog-copy">This member has left VIRI.</p><a class="button small outline" href="#/find">Find people ${arrow}</a></div>`;
  const st=exLinked(id), friends=st==='connected';
  const theirs=friends?(state.feed||[]).filter(s=>s.by&&s.by.id===id):[];
  return `<div class="wrap pf">
    <header class="pf-head">
      <span class="pf-avatar">${p.photo?`<img src="${escapeHTML(p.photo)}" alt="">`:`<span class="av-xl">${escapeHTML(initials(p.name))}</span>`}</span>
      <div class="pf-id">
        <div class="pf-name-row">
          <h1>${escapeHTML(p.name)}</h1>
          ${friends
            ? `<a class="button small" href="#/messages" data-action="msg-open" data-id="${escapeHTML(id)}">Message</a>`
            : st==='incoming'
              ? `<button class="button small" data-action="ex-connect" data-id="${escapeHTML(id)}">Accept request</button>`
              : st==='requested'
                ? `<span class="tag">Requested</span>`
                : `<button class="button small" data-action="ex-connect" data-id="${escapeHTML(id)}">Connect</button>`}
          ${safetyButton(id,p.name)}
        </div>
        <div class="pf-bio">
          ${p.bio?`<p class="pf-bio-text">${escapeHTML(p.bio)}</p>`:''}
          <p class="small">${escapeHTML([p.area,p.age?String(p.age):''].filter(Boolean).join(' · '))}</p>
          ${(p.interests||[]).length?`<div class="pf-tags">${p.interests.map(c=>`<span>${escapeHTML(c)}</span>`).join('')}</div>`:''}
          ${(p.times||[]).length?`<p class="small">Usually trains ${escapeHTML(p.times.join(', ').toLowerCase())}</p>`:''}
        </div>
      </div>
      ${goalsPanel(p.goals)}
    </header>
    ${(p.routines||[]).length?`<section class="pf-week"><p class="rail-label">Her week <span class="period-dates">${weekRangeLabel()}</span></p>${weekList(p.routines)}</section>`:''}
    ${galleryStrip(p.gallery)}
    <div class="pf-main">
      ${friends
        ? (theirs.length
            ? `<div class="sessions">${theirs.map(s=>sessionCard(s,null)).join('')}</div>`
            : '<p class="small">Nothing logged yet.</p>')
        : '<p class="small">Sessions are shared between friends. Connect to see what she has been doing.</p>'}
    </div>
  </div>`;}

/* The registry is filled on demand, so a profile reached directly needs
   fetching before it can be drawn. */
let memberFetching='';
async function ensureMember(id){
  if(!id||(state.people&&state.people[id])||memberFetching===id)return;
  memberFetching=id;
  await dbPeople([id]);
  if(typeof dbLoadGallery==='function')await dbLoadGallery(id);
  if(typeof dbLoadRoutines==='function')await dbLoadRoutines(id);
  if(typeof dbLoadGoals==='function')await dbLoadGoals(id);
  memberFetching='';
  if((location.hash||'').includes(id))render(false);
}

/* A few photographs you can click through, which is how somebody decides
   whether they would get on with you — more use than a single square. */
let lightboxAt=0, lightboxOf=[];
function galleryStrip(photos,{own=false}={}){
  if(!photos||!photos.length)return own
    ? `<p class="small gallery-empty">Add a few photos so people get a sense of you. <button class="plain-link" data-action="add-gallery">Add photos</button></p>`
    : '';
  return `<div class="gallery">
    ${photos.map((p,i)=>`<figure class="gallery-cell">
      <button class="gallery-open" data-action="open-photo" data-index="${i}" aria-label="Photo ${i+1} of ${photos.length}">
        <img src="${escapeHTML(p.url||'')}" alt="" loading="lazy"></button>
      ${own?`<button class="gallery-x" data-action="remove-photo" data-id="${escapeHTML(p.id)}" aria-label="Remove photo ${i+1}">&#10005;</button>`:''}
    </figure>`).join('')}
    ${own&&photos.length<GALLERY_MAX?`<button class="gallery-add" data-action="add-gallery" aria-label="Add a photo">+</button>`:''}
  </div>`;}

function openLightbox(photos,index){
  lightboxOf=photos; lightboxAt=index;
  const draw=()=>{
    const p=lightboxOf[lightboxAt];
    openModal('', `<div class="lightbox">
      <img src="${escapeHTML(p.url||'')}" alt="">
      ${lightboxOf.length>1?`<div class="lightbox-nav">
        <button class="plain-link" data-action="photo-prev">&#8249; Back</button>
        <span class="small">${lightboxAt+1} of ${lightboxOf.length}</span>
        <button class="plain-link" data-action="photo-next">Next &#8250;</button>
      </div>`:''}
    </div>`);
  };
  draw();
}

async function removeGalleryPhoto(id){
  const r=await dbRemoveGalleryPhoto(id);
  if(r.error){toast(r.error.message);return;}
  render(false); toast('Photo removed.');
}

async function addGalleryPhoto(){
  const input=document.createElement('input');
  input.type='file'; input.accept='image/*';
  input.addEventListener('change', async ()=>{
    const file=input.files&&input.files[0]; if(!file)return;
    const data=await shrinkImage(file,1200);
    if(!data){toast('That file could not be read as an image.');return;}
    toast('Uploading…');
    const r=await dbAddGalleryPhoto(data);
    if(r.error){toast(r.error.message);return;}
    render(false); toast('Added.');
  });
  input.click();
}

/* Everything sign-up asked for, in one place. The old version offered a name
   and a neighbourhood, which left the answers that actually decide who you are
   matched with unreachable once you had given them. The photograph is not here
   because it has its own control on the avatar. */
function editProfileModal(){
  const p=state.profile||{};
  const box=(group,value,checked)=>`<label class="check-box"><input type="checkbox" name="${group}" value="${escapeHTML(value)}"${checked?' checked':''}><span>${escapeHTML(value)}</span></label>`;
  openModal('Edit your profile', `<form id="ep-form" class="ep-form">
    <div class="field"><label for="ep-name">Your name</label>
      <input id="ep-name" name="name" maxlength="60" required value="${escapeHTML(p.name||'')}"></div>

    <div class="field"><label for="ep-region">State or territory</label>
      <select id="ep-region" name="region"><option value="">Select one</option>${US_STATES.map(r=>
        `<option${p.region===r?' selected':''}>${escapeHTML(r)}</option>`).join('')}</select></div>
    <div class="field"><label for="ep-city">Your primary city</label>
      <input id="ep-city" name="city" maxlength="60" placeholder="Washington" value="${escapeHTML(p.city||'')}"></div>
    <div class="field"><label for="ep-area">Your neighbourhood</label>
      <input id="ep-area" name="area" maxlength="70" placeholder="Logan Circle" value="${escapeHTML(p.area||'')}"></div>

    <div class="field"><label for="ep-bio">A short bio <span class="field-optional">Optional</span></label>
      <textarea id="ep-bio" name="bio" maxlength="160" rows="3" placeholder="${escapeHTML(BIO_PLACEHOLDER)}">${escapeHTML(p.bio||'')}</textarea></div>

    <fieldset class="join-set"><legend>What are your primary forms of exercise?</legend>
      <div class="check-grid is-down">${JOIN_FORMS.map(x=>box('interests',x,(p.interests||[]).includes(x))).join('')}</div></fieldset>

    <fieldset class="join-set"><legend>When do you usually train?</legend>
      <div class="check-grid">${JOIN_TIMES.map(x=>box('times',x,(p.times||[]).includes(x))).join('')}</div></fieldset>

    <div class="field"><label for="ep-born">Date of birth</label>
      <input id="ep-born" name="birthDate" type="date" max="${OLDEST_MINOR()}" value="${escapeHTML(p.birthDate||'')}">
      <label class="check-box show-age"><input type="checkbox" name="showAge"${p.showAge?' checked':''}><span>Show my age on my profile</span></label></div>

    <fieldset class="join-set college-block"><legend>Did you go to college?</legend>
      <label class="check-box"><input type="checkbox" id="ep-went" name="went"${p.college||p.collegeYear?' checked':''}><span>Yes, I went to college</span></label>
      <div class="college-more">
        <div class="field"><label for="ep-college">Where</label>
          <input id="ep-college" name="college" maxlength="70" placeholder="Georgetown University" value="${escapeHTML(p.college||'')}"></div>
        <div class="field"><label for="ep-grad">Graduated</label>
          <select id="ep-grad" name="collegeYear"><option value="">Prefer not to say</option>${GRAD_YEARS.map(y=>
            `<option${String(p.collegeYear)===String(y)?' selected':''}>${y}</option>`).join('')}</select></div>
      </div></fieldset>

    <div class="field"><label for="ep-industry">What industry do you work in? <span class="field-optional">Optional</span></label>
      <input id="ep-industry" name="industry" maxlength="50" placeholder="Consulting" value="${escapeHTML(p.industry||'')}">
      <div class="field-eg"><p>For example:</p><ul>${INDUSTRY_EXAMPLES.map(x=>`<li>${escapeHTML(x)}</li>`).join('')}</ul></div></div>

    <p id="ep-error" class="field-error" role="alert"></p>
    <div class="dialog-actions">
      <button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">Save changes</button>
    </div>
  </form>`, () => {
    $('#ep-form').addEventListener('submit', async ev => {
      ev.preventDefault();
      const form=ev.target, fd=new FormData(form);
      const picked=g=>[...form.querySelectorAll(`input[name="${g}"]:checked`)].map(i=>i.value);
      const name=String(fd.get('name')||'').trim();
      if(!name){$('#ep-error').textContent='Please give a name.';return;}
      const birthDate=String(fd.get('birthDate')||'');
      if(birthDate&&ageOf(birthDate)<18){$('#ep-error').textContent='VIRI is for women aged 18 and over.';return;}
      const went=!!fd.get('went');
      const patch={
        name, region:String(fd.get('region')||''), city:String(fd.get('city')||'').trim(),
        area:String(fd.get('area')||'').trim(), bio:String(fd.get('bio')||'').trim(),
        interests:picked('interests'), times:picked('times'),
        birthDate:birthDate||null, showAge:!!fd.get('showAge'),
        college:went?String(fd.get('college')||'').trim():'',
        collegeYear:went?String(fd.get('collegeYear')||''):'',
        industry:String(fd.get('industry')||'').trim()
      };
      const btn=form.querySelector('button[type=submit]'), label=btn.innerHTML;
      btn.disabled=true; btn.textContent='Saving…';
      const r=await dbSaveProfileEdits(patch);
      if(r.error){btn.disabled=false;btn.innerHTML=label;$('#ep-error').textContent=r.error.message;return;}
      state.profile={...state.profile,...patch};
      save(); closeModal(); render(false); toast('Profile updated.');
    });
  });
}

/* Your week, in your own words. This is what replaces the generated class
   schedule: rather than VIRI inventing a 6am Tuesday at Logan Circle and
   hoping it matches reality, you say that is when you go. Everything built on
   it is then true, and two people who say the same thing are in the same room. */
/* Which week "this week" means. Sunday to Saturday, matching periodStart() in
   db.js, so the range printed on the page is the same week the goal bars count. */
function weekRangeLabel(when){
  const d=new Date(when||Date.now()); d.setHours(0,0,0,0);
  const start=new Date(d); start.setDate(d.getDate()-d.getDay());
  const end=new Date(start); end.setDate(start.getDate()+6);
  const md=x=>x.toLocaleDateString('en-US',{month:'short',day:'numeric'});
  return start.getMonth()===end.getMonth()
    ? `${md(start)} &ndash; ${end.getDate()}`
    : `${md(start)} &ndash; ${md(end)}`;
}
const monthLabel=()=>new Date().toLocaleDateString('en-US',{month:'long',year:'numeric'});

function weekList(routines,{own=false}={}){
  const rs=[...(routines||[])].sort((a,b)=>a.weekday-b.weekday||a.band.localeCompare(b.band));
  if(!rs.length)return own
    ? `<p class="small week-empty">Tell VIRI where you train and roughly when. That is how it finds the people who are there with you. <button class="plain-link" data-action="add-routine">Add to my week</button></p>`
    : '<p class="small">Nothing shared yet.</p>';
  return `<ul class="week-list">${rs.map(r=>`<li>
    <div><strong>${escapeHTML(r.activity||r.venue||'Training')}</strong>
      <span class="small">${escapeHTML(WEEKDAYS[r.weekday])} &middot; ${escapeHTML(r.band)}${r.venue?' · '+escapeHTML(r.venue):''}</span></div>
    ${own?`<span class="week-acts"><button class="plain-link" data-action="edit-routine" data-id="${escapeHTML(r.id)}">Edit</button><button class="plain-link" data-action="remove-routine" data-id="${escapeHTML(r.id)}">Remove</button><button class="plain-link" data-action="offer-pass" data-id="${escapeHTML(r.id)}">Guest pass</button></span>`:''}
  </li>`).join('')}</ul>
  ${own?`<button class="button small outline" data-action="add-routine">Add another</button>`:''}`;}

/* Activity first, place second and optional. A week of runs is a complete
   answer; so is a week of runs with one barre class in it. Requiring a studio
   made the whole feature useless to anyone who mostly trains outdoors. */
/* At the start of each week, once: plan it. Your week empties every Sunday (029)
   and weekly goals start again, so the first visit of a week asks for both.
   Remembered per device; a member who joined this week is not asked, since
   she has just done all of it.
   It only counts as seen once she has done something with it: pressed one of
   its buttons, closed it, or pressed Escape. The first version marked it seen
   the moment it opened, and the "How did yesterday go?" question, which opens
   a second after the page loads, replaced it before anyone could use it, so
   it was gone for the week. If anything else takes its place now, it comes
   back when that closes. */
let weekPromptOpenedAt=0, lastUserInput=0;
['pointerdown','keydown'].forEach(ev=>document.addEventListener(ev,()=>{lastUserInput=Date.now();},true));
/* v2: the first version marked itself seen when it opened, so it is asked again */
const weekPromptKey=()=>'viri-week-prompt-v2:'+(authUser&&authUser.id);
function weekPromptSeen(){
  const wk=periodStart('week');
  try{return localStorage.getItem(weekPromptKey())===wk||weekPromptDone===wk;}catch(e){return weekPromptDone===wk;}
}
let weekPromptDone=null;
function markWeekPromptDone(){
  const wk=periodStart('week'); weekPromptDone=wk;
  try{localStorage.setItem(weekPromptKey(),wk);}catch(e){}
}
function maybeWeekPrompt(path){
  if(!signedIn()||!state.profile||!state.weekLoaded||typeof authUser==='undefined'||!authUser)return;
  if(!['feed','profile','explore','find','studios','read'].includes(path))return;
  if($('#modal').open||weekPromptSeen())return;
  const wk=periodStart('week');
  const joined=authUser.created_at?new Date(authUser.created_at).getTime():0;
  if(joined>=new Date(wk+'T00:00:00').getTime()){markWeekPromptDone();return;}
  weekPrompt();
}
/* a press inside the prompt, or closing it by hand, is her answer */
$('#modal').addEventListener('click',e=>{if($('#modal [data-week-prompt]')&&e.target.closest('[data-action]'))markWeekPromptDone();},true);
function weekPromptClosed(){
  if($('#modal [data-week-prompt]')&&lastUserInput>weekPromptOpenedAt)markWeekPromptDone();
  /* closed by something else, or something else is finishing: offer it again */
  setTimeout(()=>{if(!weekPromptSeen())maybeWeekPrompt(routeStr().split('/')[0]);},300);
}
function weekPrompt(){
  const now=state.routines||[], last=state.lastWeekRoutines||[];
  const goals=(state.goals||[]).filter(g=>g.period==='week');
  const plural=(n,w)=>`${n} ${w}${n===1?'':'s'}`;
  const week=now.length
    ? `<p class="dialog-copy">${plural(now.length,'workout')} planned so far.</p><div class="dialog-actions week-plan-actions"><button class="button small outline" data-action="add-routine">Add another</button></div>`
    : `<p class="dialog-copy">Where are you training this week, and roughly when? That is how VIRI finds the people who are there with you.</p><div class="dialog-actions week-plan-actions"><button class="button small" data-action="add-routine">Plan this week</button>${last.length?`<button class="button small outline" data-action="copy-last-week">Same as last week (${plural(last.length,'workout')})</button>`:''}</div>`;
  const goal=goals.length
    ? `<p class="dialog-copy">${plural(goals.length,'goal')} set for this week.</p>`
    : `<p class="dialog-copy">Pick something to work on this week. You can set up to three.</p><div class="dialog-actions week-plan-actions"><button class="button small${now.length?'':' outline'}" data-action="add-goal" data-id="week">Set a weekly goal</button></div>`;
  weekPromptOpenedAt=Date.now();
  openModal('A new week',`<p class="modal-meta" data-week-prompt>${weekRangeLabel()}</p>
    <p class="modal-sub">Your workouts</p>${week}
    <p class="modal-sub">Your weekly goal</p>${goal}
    <div class="dialog-actions week-prompt-foot"><button class="plain-link" data-action="close-modal">Not now</button></div>`);
}
async function copyLastWeek(btn){
  if(btn)btn.disabled=true;
  const r=await dbCopyLastWeek();
  if(r.error){if(btn)btn.disabled=false;toast(r.error.message);return;}
  if(typeof dbRoutineMatches==='function')await dbRoutineMatches();
  closeModal(); render(false);
  toast(r.data.added?`Your week is planned: ${r.data.added} workout${r.data.added===1?'':'s'}, same as last week.`:'That was already in your week.');
}
/* A tab left open over the weekend: when it comes back in a new week, reload
   the week and the goals, and ask. */
let loadedWeek=null;
async function checkNewWeek(){
  if(!signedIn()||typeof periodStart!=='function')return;
  const wk=periodStart('week');
  if(loadedWeek===null){loadedWeek=wk;return;}
  if(wk===loadedWeek)return;
  loadedWeek=wk;
  if(typeof dbLoadRoutines==='function')await dbLoadRoutines();
  if(typeof dbLoadGoals==='function')await dbLoadGoals();
  render(false);
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkNewWeek();});
function routineModal(presetVenue,extra){
  const join=extra||{};
  const editing=join.editId?(state.routines||[]).find(r=>r.id===join.editId):null;
  const venues=(window.VIRI&&VIRI.venues)||[];
  const cityName=(state.profile&&state.profile.city)||'';
  const near=venues.filter(v=>{
    const c=(VIRI.cities||[]).find(x=>x.id===v.city);
    return !cityName||(c&&cityName.toLowerCase().includes(c.name.split(',')[0].toLowerCase()));
  });
  const list=(near.length?near:venues);
  const preset=presetVenue?venues.find(v=>v.id===presetVenue):null;
  /* a venue's category is not always one of the activities on offer: a gym is
     strength training, a cycling studio is indoor cycling */
  const presetForm=preset?({Gym:'Strength training',Strength:'Strength training',Cycling:'Indoor cycling'}[preset.cat]||preset.cat):'';
  const formWant=join.activity?(JOIN_FORMS.find(f=>f.toLowerCase()===String(join.activity).trim().toLowerCase())||'Other'):presetForm;
  openModal(editing?'Edit this routine':'Add to your week', `<form id="rt-form">${join.note?`<p class="dialog-copy">${escapeHTML(join.note)}</p>`:''}
    <div class="field"><label for="rt-act">What do you do?</label>
      <select id="rt-act" name="activity" required>
        ${JOIN_FORMS.filter(x=>x!=='No preference').map(x=>
          `<option${formWant===x?' selected':''}>${escapeHTML(x)}</option>`).join('')}
      </select></div>

    <div class="field"><label for="rt-place">Where? <span class="field-optional">Optional</span></label>
      <input id="rt-place" name="venueLabel" list="rt-venues" maxlength="80"
        placeholder="A studio, a gym, a park &mdash; or leave it blank"
        value="${preset?escapeHTML(preset.brand+' — '+preset.area):escapeHTML(join.venueLabel||'')}">
      <input type="hidden" name="venueId" id="rt-vid" value="${preset?escapeHTML(preset.id):escapeHTML(join.venueId||'')}">
      <datalist id="rt-venues">${list.map(v=>
        `<option data-id="${escapeHTML(v.id)}" value="${escapeHTML(v.brand+' — '+v.area)}"></option>`).join('')}</datalist>
      <p class="field-eg">Leave it blank for a run, a walk, or anything without a fixed place. If your gym is not in the list, just type it.</p></div>

    <fieldset class="interest-fieldset"><legend>Which days?</legend>
      <div class="day-picker">${WEEKDAYS.map((d,i)=>`<label class="check-box"><input type="checkbox" name="weekday" value="${i}"${(join.days?join.days.includes(i):i===new Date().getDay())?' checked':''}><span>${escapeHTML(d.slice(0,3))}</span></label>`).join('')}</div>
      <p class="field-eg">Pick every day it happens &mdash; a run on four mornings is four entries, added in one go. This repeats every week; this week is <strong>${weekRangeLabel()}</strong>.</p></fieldset>
    <div class="field"><label for="rt-band">Roughly when?</label>
      <select id="rt-band" name="band" required>${JOIN_TIMES.map(t=>`<option${join.band===t?' selected':''}>${escapeHTML(t)}</option>`).join('')}</select>
      <p class="field-eg">A rough window, not a clock time &mdash; enough to find the people who are there with you.</p></div>
    <p id="rt-error" class="field-error" role="alert"></p>
    <div class="dialog-actions">
      <button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">${editing?'Save changes':'Add it'}</button>
    </div>
  </form>`, () => {
    const place=$('#rt-place'), vid=$('#rt-vid');
    /* if what they typed matches a studio we know, keep its id so matching is
       exact rather than by spelling */
    place.addEventListener('input',()=>{
      const hit=list.find(v=>(v.brand+' — '+v.area)===place.value);
      vid.value=hit?hit.id:'';
    });
    $('#rt-form').addEventListener('submit', async ev => {
      ev.preventDefault();
      const fd=new FormData(ev.target);
      const btn=ev.target.querySelector('button[type=submit]'), label=btn.innerHTML;
      /* a checkbox group cannot carry `required`, so the empty case is ours to catch */
      const days=fd.getAll('weekday').map(Number).filter(n=>n>=0&&n<=6);
      if(!days.length){$('#rt-error').textContent='Pick at least one day.';return;}
      $('#rt-error').textContent='';
      if(editing){
        btn.disabled=true; btn.textContent='Saving…';
        const fields={venueId:String(fd.get('venueId')||''),venueLabel:String(fd.get('venueLabel')||''),
          activity:String(fd.get('activity')||''),band:String(fd.get('band'))};
        /* this routine keeps its own day if it is still ticked; any other ticked day is added */
        const ordered=days.includes(editing.weekday)?[editing.weekday,...days.filter(d=>d!==editing.weekday)]:days;
        const r=await dbUpdateRoutine(editing.id,{...fields,weekday:ordered[0]});
        if(r.error){btn.disabled=false;btn.innerHTML=label;$('#rt-error').textContent=r.error.message;return;}
        const rest=ordered.slice(1);
        if(rest.length){const r2=await dbAddRoutineDays({...fields,days:rest});if(r2.error)toast(r2.error.message);}
        if(typeof dbRoutineMatches==='function')await dbRoutineMatches();
        save(); closeModal(); render(false);
        toast(rest.length?`Updated, and added ${rest.length} more ${rest.length===1?'day':'days'}.`:'Updated.');
        return;
      }
      /* Nothing is saved yet: the next step shows how it will look, and is where
         a guest pass can be offered. */
      routinePreview({ venueId:String(fd.get('venueId')||''), venueLabel:String(fd.get('venueLabel')||''),
        activity:String(fd.get('activity')||''), days, band:String(fd.get('band')) }, join);
    });
  });
}

async function removeRoutine(id){
  const r=await dbRemoveRoutine(id);
  if(r.error){toast(r.error.message);return;}
  if(typeof dbRoutineMatches==='function')await dbRoutineMatches();
  save(); render(false); toast('Removed.');
}

/* ===================== guest passes =====================
   A member who has a guest pass she will not use lists it; another member asks
   for it; the owner says yes or no; they arrange the rest between themselves.
   VIRI does not hold, check or sell passes, and says so wherever one is offered.
   For now every pass is visible to every signed-in member. */
const PASS_TERMS='VIRI does not provide, check or sell guest passes, and the studio’s own rules apply. Arrange it directly with the member, and please never charge for a pass.';
const passDateObj=iso=>{const [y,m,d]=String(iso).split('-').map(Number);return new Date(y,(m||1)-1,d||1);};
const passWhen=p=>`${prettyDate(passDateObj(p.date))} &middot; ${escapeHTML(p.band)}`;
/* the next four weeks' dates for the given weekdays, today included */
function nextDates(weekdays){
  const out=[], d0=new Date(); d0.setHours(0,0,0,0);
  for(let i=0;i<28;i++){
    const d=new Date(d0); d.setDate(d0.getDate()+i);
    if(weekdays.includes(d.getDay()))out.push({iso:localDay(d),label:prettyDate(d)});
  }
  return out;
}
/* same rule routineModal uses to decide which studios are "near" her */
function passCityId(venueId){
  const v=((window.VIRI&&VIRI.venues)||[]).find(x=>x.id===venueId);
  if(v)return v.city;
  const cn=((state.profile&&state.profile.city)||'').toLowerCase();
  const c=(VIRI.cities||[]).find(x=>cn&&cn.includes(x.name.split(',')[0].toLowerCase()));
  return c?c.id:'';
}
function passFields(dates){
  return `<fieldset class="interest-fieldset pass-box"><legend>Your guest pass</legend>
    <p class="field-eg pass-lead">Which dates will you have it for? These are the next four weeks.</p>
    <div class="pass-dates">${dates.map((d,i)=>`<label class="check-box"><input type="checkbox" name="passDate" value="${escapeHTML(d.iso)}"${i===0?' checked':''}><span>${escapeHTML(d.label)}</span></label>`).join('')}</div>
    <div class="field"><label for="pass-spots">How many passes can you share?</label>
      <select id="pass-spots" name="spots">${[1,2,3,4,5].map(n=>`<option>${n}</option>`).join('')}</select></div>
    <div class="field"><label for="pass-note">A note <span class="field-optional">Optional</span></label>
      <input id="pass-note" name="passNote" maxlength="200" placeholder="e.g. Works for any class that morning"></div>
    <p class="field-eg">Every member signed in to VIRI can see this and ask you for it, and you decide who gets it. ${PASS_TERMS}</p></fieldset>`;
}
const readPassFields=form=>{const fd=new FormData(form);
  return {dates:fd.getAll('passDate').map(String),spots:Number(fd.get('spots'))||1,note:String(fd.get('passNote')||'')};};

/* Step two of adding to your week: how it will look, and the chance to offer a
   guest pass. Nothing has been saved until the last button. */
function routinePreview(v,join){
  const hasPlace=!!String(v.venueLabel||'').trim();
  const days=[...v.days].sort((a,b)=>a-b);
  const dates=nextDates(days);
  openModal('Here is how it will look',`<form id="rt-confirm">
    <p class="dialog-copy">This is what goes into your week. Check it, then add it.</p>
    <div class="rail-box pass-preview"><p class="rail-label">Your week <span class="period-dates">${weekRangeLabel()}</span></p>
      ${days.map(d=>`<div class="rail-line"><b>${escapeHTML(WEEKDAYS[d])}</b> &middot; ${escapeHTML(v.band)}<br>${escapeHTML(v.activity||'Training')}${hasPlace?`<br><span class="small">${escapeHTML(v.venueLabel)}</span>`:''}</div>`).join('')}</div>
    <p class="field-eg">This repeats every week.</p>
    <div id="pass-offer" hidden>${passFields(dates)}</div>
    ${hasPlace?'':'<p class="field-eg">To offer a guest pass, go back and say which studio or gym it is for.</p>'}
    <p id="rt-error" class="field-error" role="alert"></p>
    <div class="dialog-actions">
      <button class="button outline small" type="button" id="rt-back">Back</button>
      <button class="button outline small" type="button" id="pass-toggle" aria-expanded="false"${hasPlace?'':' disabled'}>I have a guest pass</button>
      <button class="button small" type="submit" id="rt-go">Add to my week</button>
    </div></form>`,()=>{
    let offering=false;
    $('#rt-back').addEventListener('click',()=>routineModal(null,{activity:v.activity,venueLabel:v.venueLabel,venueId:v.venueId,
      days:v.days,band:v.band,joinedFrom:join.joinedFrom||'',note:join.note||''}));
    $('#pass-toggle').addEventListener('click',()=>{
      offering=!offering;
      $('#pass-offer').hidden=!offering;
      $('#pass-toggle').textContent=offering?'No guest pass':'I have a guest pass';
      $('#pass-toggle').setAttribute('aria-expanded',String(offering));
      $('#rt-go').textContent=offering?'Add and list the pass':'Add to my week';
    });
    $('#rt-confirm').addEventListener('submit',async ev=>{
      ev.preventDefault();
      const btn=$('#rt-go'), label=btn.textContent, err=$('#rt-error');
      const pass=offering?readPassFields(ev.target):null;
      if(pass&&!pass.dates.length){err.textContent='Pick at least one date for the pass.';return;}
      err.textContent=''; btn.disabled=true; btn.textContent='Adding…';
      const r=await dbAddRoutineDays({venueId:v.venueId,venueLabel:v.venueLabel,activity:v.activity,days:v.days,band:v.band,joinedFrom:join.joinedFrom||''});
      const already=!!r.error&&/already in your week/i.test(r.error.message);
      if(r.error&&!(pass&&already)){btn.disabled=false;btn.textContent=label;err.textContent=r.error.message;return;}
      if(!r.error&&typeof dbRoutineMatches==='function')await dbRoutineMatches();
      let note='';
      if(pass){
        const pr=await dbCreateGuestPasses({venueId:v.venueId,venueLabel:v.venueLabel,cityId:passCityId(v.venueId),
          activity:v.activity,band:v.band,...pass});
        note=pr.error?` The guest pass was not listed: ${pr.error.message}`
          :` Your guest pass is listed under Explore, Available guest passes.${pr.data.failure?` Some dates were not listed: ${pr.data.failure.message}`:''}`;
      }
      save(); closeModal(); render(false);
      const added=r.error?0:r.data.added, dup=r.error?0:r.data.duplicates;
      toast((r.error?'That was already in your week.'
        :added===1&&!dup?'Added to your week.'
        :`Added ${added} ${added===1?'day':'days'} to your week.${dup?` ${dup} ${dup===1?'was':'were'} already there.`:''}`)+note);
    });
  });
}

/* From a routine already in your week */
function offerPassModal(id){
  const r=(state.routines||[]).find(x=>x.id===id); if(!r)return;
  if(!String(r.venue||'').trim()){toast('A guest pass needs a studio or gym. Use Edit to say where this one is.');return;}
  openModal('Offer a guest pass',`<form id="pass-form">
    <p class="dialog-copy"><b>${escapeHTML(r.activity||'Training')}</b> &middot; ${escapeHTML(r.venue)}<br>${escapeHTML(WEEKDAYS[r.weekday])} &middot; ${escapeHTML(r.band)}</p>
    ${passFields(nextDates([r.weekday]))}
    <p id="pass-error" class="field-error" role="alert"></p>
    <div class="dialog-actions"><button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">List the pass</button></div></form>`,()=>{
    $('#pass-form').addEventListener('submit',async ev=>{
      ev.preventDefault();
      const pass=readPassFields(ev.target), err=$('#pass-error');
      if(!pass.dates.length){err.textContent='Pick at least one date.';return;}
      const btn=ev.target.querySelector('button[type=submit]'), label=btn.textContent;
      err.textContent=''; btn.disabled=true; btn.textContent='Listing…';
      const pr=await dbCreateGuestPasses({venueId:r.venueId,venueLabel:r.venue,cityId:passCityId(r.venueId),
        activity:r.activity||'Training',band:r.band,...pass});
      if(pr.error){btn.disabled=false;btn.textContent=label;err.textContent=pr.error.message;return;}
      closeModal(); render(false);
      toast((pr.data.duplicates?`Listed. ${pr.data.duplicates} ${pr.data.duplicates===1?'date was':'dates were'} already listed.`
        :'Listed under Explore, Available guest passes.')+(pr.data.failure?` Some dates were not listed: ${pr.data.failure.message}`:''));
    });
  });
}

/* ---- the Explore tab ---- */
const passOwnerLink=p=>{
  const o=personById(p.ownerId)||{name:'A member'};
  return `<a class="pass-who" href="#/member/${escapeHTML(p.ownerId)}"><span class="av-sm">${avatarFor(o)}</span><span><b>${escapeHTML(o.name)}</b>${o.area?`<br><span class="small">${escapeHTML(o.area)}</span>`:''}</span></a>`;
};
function passCard(p){
  const ask=passBoard.asks[p.id], o=personById(p.ownerId)||{name:'A member'}, first=String(o.name||'her').split(' ')[0];
  const act=!ask?`<button class="button small" data-action="pass-ask" data-id="${escapeHTML(p.id)}">Ask for this pass</button>`
    :ask.status==='accepted'?`<span class="pass-status ok">She said yes</span> <a class="button small" href="#/messages" data-action="msg-open" data-id="${escapeHTML(p.ownerId)}">Message ${escapeHTML(first)}</a>`
    :ask.status==='declined'?'<span class="pass-status">Not this time</span>'
    :`<span class="pass-status">Requested</span> <button class="plain-link" data-action="pass-withdraw" data-id="${escapeHTML(ask.id)}">Withdraw</button>`;
  return `<article class="pass-card">${passOwnerLink(p)}
    <p class="pass-what"><b>${escapeHTML(p.venue)}</b><br>${escapeHTML(p.activity)} &middot; ${passWhen(p)}</p>
    <p class="small">${p.left} ${p.left===1?'pass':'passes'} available</p>
    ${p.note?`<p class="pass-note-text">&ldquo;${escapeHTML(p.note)}&rdquo;</p>`:''}
    <div class="pass-act">${act}</div></article>`;
}
function myPassCard(p){
  const reqs=passBoard.incoming.filter(q=>q.passId===p.id);
  return `<article class="pass-card mine">
    <p class="pass-what"><b>${escapeHTML(p.venue)}</b><br>${escapeHTML(p.activity)} &middot; ${passWhen(p)}</p>
    <p class="small">${p.left} of ${p.spots} ${p.spots===1?'pass':'passes'} still available${p.note?` &middot; &ldquo;${escapeHTML(p.note)}&rdquo;`:''}</p>
    ${reqs.length?`<ul class="pass-reqs">${reqs.map(q=>{
      const who=personById(q.requesterId)||{name:'A member'};
      return `<li><div><a href="#/member/${escapeHTML(q.requesterId)}"><b>${escapeHTML(who.name)}</b></a> asked for it${q.note?`<br><span class="small">&ldquo;${escapeHTML(q.note)}&rdquo;</span>`:''}</div>
        <div class="pass-act">${q.status==='pending'
          ?`<button class="button small" data-action="pass-answer" data-id="${escapeHTML(q.id)}" data-accept="1"${p.left<1?' disabled':''}>Say yes</button><button class="button small outline" data-action="pass-answer" data-id="${escapeHTML(q.id)}" data-accept="0">Not this time</button>`
          :q.status==='accepted'?`<span class="pass-status ok">You said yes</span><a class="button small outline" href="#/messages" data-action="msg-open" data-id="${escapeHTML(q.requesterId)}">Message</a>`
          :'<span class="pass-status">You said no</span>'}</div></li>`;}).join('')}</ul>`
      :'<p class="small">Nobody has asked yet.</p>'}
    <div class="pass-act"><button class="plain-link" data-action="pass-remove" data-id="${escapeHTML(p.id)}">Remove this pass</button></div></article>`;
}
function passesView(){
  const city=exCity();
  if(!signedIn())return `<section class="pass-view"><p class="pass-lead">Members share guest passes they will not use. Create your profile to see what is available near you.</p>${button('Create your profile','#/signup','small')}</section>`;
  const b=passBoard;
  if(!b.loaded)return '<section class="pass-view"><p class="small">Loading guest passes&hellip;</p></section>';
  if(!b.ready)return '<section class="pass-view"><p class="small">Guest passes are not switched on yet.</p></section>';
  const me=authUser&&authUser.id;
  const mine=b.list.filter(p=>p.ownerId===me);
  const open=b.list.filter(p=>p.ownerId!==me&&(!p.cityId||p.cityId===city.id)&&(p.left>0||b.asks[p.id]));
  return `<section class="pass-view">
    <p class="pass-lead">Members share the guest passes they will not use. Ask for one and the owner decides; the two of you arrange the rest. ${PASS_TERMS}</p>
    ${mine.length?`<h2 class="pass-h">Yours</h2><div class="pass-grid">${mine.map(myPassCard).join('')}</div>`:''}
    <h2 class="pass-h">Available in ${escapeHTML(city.name)}</h2>
    ${open.length?`<div class="pass-grid">${open.map(passCard).join('')}</div>`
      :`<p class="small pass-empty">No guest passes in ${escapeHTML(city.name)} right now. Got one you will not use? <button class="plain-link" data-action="add-routine">Add it to your week</button> and tap &ldquo;I have a guest pass&rdquo;.</p>`}
  </section>`;
}
async function openPasses(passId){
  exView='passes';
  if(passId){const p=passBoard.list.find(x=>x.id===passId); if(p&&p.cityId)ex={...ex,city:p.cityId};}
  if(location.hash.replace(/^#\/?/,'').split('/')[0]!=='explore'){location.hash='#/explore';}
  passBoard.loaded=false; render(false);
  await dbLoadGuestPasses();
  if(exView==='passes'&&location.hash.replace(/^#\/?/,'').split('/')[0]==='explore')render(false);
}
function setExView(v){
  if(v==='passes'){openPasses();return;}
  exView='studios'; render(false);
}
function passAskModal(id){
  const p=passBoard.list.find(x=>x.id===id); if(!p)return;
  const o=personById(p.ownerId)||{name:'her'}, first=String(o.name).split(' ')[0];
  openModal('Ask for this guest pass',`<form id="ask-form">
    <p class="dialog-copy"><b>${escapeHTML(p.venue)}</b><br>${escapeHTML(p.activity)} &middot; ${passWhen(p)}</p>
    <div class="field"><label for="ask-note">A note to ${escapeHTML(first)} <span class="field-optional">Optional</span></label>
      <textarea id="ask-note" name="note" rows="3" maxlength="300" placeholder="Say hi, and anything she should know"></textarea></div>
    <p class="field-eg">${escapeHTML(first)} decides, and nothing is promised until she says yes. Then you will see a Message button here to sort out the details. ${PASS_TERMS}</p>
    <p id="ask-error" class="field-error" role="alert"></p>
    <div class="dialog-actions"><button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">Send request</button></div></form>`,()=>{
    $('#ask-form').addEventListener('submit',async ev=>{
      ev.preventDefault();
      const btn=ev.target.querySelector('button[type=submit]'), label=btn.textContent;
      btn.disabled=true; btn.textContent='Sending…';
      const r=await dbRequestPass(id,String(new FormData(ev.target).get('note')||''));
      if(r.error){btn.disabled=false;btn.textContent=label;$('#ask-error').textContent=r.error.message;return;}
      closeModal(); render(false); toast(`Request sent to ${first}.`);
    });
  });
}
async function withdrawPass(requestId){
  const r=await dbWithdrawPassRequest(requestId);
  if(r.error){toast(r.error.message);return;}
  render(false); toast('Request withdrawn.');
}
async function answerPass(requestId,accept){
  const r=await dbAnswerPassRequest(requestId,accept);
  if(r.error){toast(r.error.message);return;}
  render(false); toast(accept?'Said yes. Message her to sort out the details.':'Answered.');
}
async function removePass(btn,id){
  if(btn.dataset.armed!=='1'){btn.dataset.armed='1';btn.textContent='Tap again to remove it';return;}
  const r=await dbDeleteGuestPass(id);
  if(r.error){toast(r.error.message);return;}
  render(false); toast('Guest pass removed.');
}

/* Goals sit beside the details at the top of a profile, where somebody else
   can see them. That visibility is the feature: a bar that only you can see
   is a note to self, and a note to self is what people stop keeping. */
function goalsPanel(goals,{own=false}={}){
  const gs=goals||[];
  const group=period=>{
    const rows=gs.filter(g=>g.period===period);
    const label=period==='week'
      ? `This week <span class="period-dates">${weekRangeLabel()}</span>`
      : `This month <span class="period-dates">${monthLabel()}</span>`;
    if(!rows.length)return own
      ? `<p class="goal-none">${label} &mdash; <button class="plain-link" data-action="add-goal" data-id="${period}">set a goal</button></p>`
      : '';
    return `<div class="goal-group"><p class="goal-label">${label}</p>
      ${rows.map(g=>`<div class="goal">
        <div class="goal-top">
          <span class="goal-name">${escapeHTML(g.title)}</span>
          <span class="goal-count">${g.done} of ${g.target}</span>
        </div>
        <div class="goal-bar" role="img" aria-label="${g.done} of ${g.target} done">
          <span style="width:${g.pct}%"></span></div>
        ${goalScheduleLine(g)?`<p class="goal-when">${escapeHTML(goalScheduleLine(g))}</p>`:''}
        ${own?`<span class="goal-acts"><button class="plain-link goal-x" data-action="edit-goal" data-id="${escapeHTML(g.id)}">Edit</button><button class="plain-link goal-x" data-action="remove-goal" data-id="${escapeHTML(g.id)}">Remove</button></span>`:''}
      </div>`).join('')}
      ${own&&rows.length<GOALS_PER_PERIOD?`<button class="plain-link" data-action="add-goal" data-id="${period}">Add another</button>`:''}
    </div>`;};
  const body=group('week')+group('month');
  if(!body)return own?`<aside class="goals-panel"><p class="rail-label">Goals</p><p class="goal-none">Three a week, three a month, and a question each morning about yesterday. <button class="plain-link" data-action="add-goal" data-id="week">Set your first</button></p></aside>`:'';
  return `<aside class="goals-panel"><p class="rail-label">Goals</p>${body}</aside>`;}

/* Goals whose week or month is over, newest first, on your own profile. */
let goalHistoryLoaded=false, goalHistoryOpen=false;
/* two taps, like deleting a session */
async function deleteHistoryGoal(btn){
  if(btn.dataset.armed!=='1'){btn.dataset.armed='1';btn.textContent='Tap again to delete';return;}
  btn.disabled=true;
  const r=await dbRemoveGoal(btn.dataset.id);
  if(r.error){btn.disabled=false;btn.dataset.armed='';btn.textContent='Delete';toast(r.error.message);return;}
  goalHistoryOpen=true; render(false); toast('Goal deleted.');
}
function goalHistory(){
  const gs=state.goalHistory;
  if(!goalHistoryLoaded||gs===undefined)return '';
  const head='<div class="pf-section-head"><h2>Past goals</h2></div>';
  if(gs===null)return `<section class="pf-section goal-history">${head}<p class="small">Past goals could not be loaded. Refresh to try again.</p></section>`;
  if(!gs.length)return `<section class="pf-section goal-history">${head}<p class="small">When a week or month ends, its goals are kept here.</p></section>`;
  const groups=[];
  for(const g of gs){
    const key=g.period+'|'+g.periodStart;
    let grp=groups.find(x=>x.key===key);
    if(!grp){grp={key,period:g.period,start:g.periodStart,rows:[]};groups.push(grp);}
    grp.rows.push(g);
  }
  const label=grp=>grp.period==='week'
    ? `Week of ${weekRangeLabel(grp.start+'T12:00:00')}`
    : new Date(grp.start+'T12:00:00').toLocaleDateString('en-US',{month:'long',year:'numeric'});
  return `<section class="pf-section goal-history"><details${goalHistoryOpen?' open':''}>
    <summary class="pf-section-head"><h2>Past goals</h2><span class="period-dates">${gs.length}</span></summary>
    ${groups.map(grp=>`<div class="goal-group"><p class="goal-label">${label(grp)}</p>
      ${grp.rows.map(g=>`<div class="goal${g.done>=g.target?' is-met':''}">
        <div class="goal-top">
          <span class="goal-name">${escapeHTML(g.title)}</span>
          <span class="goal-count">${g.done} of ${g.target}${g.done>=g.target?' &#10003;':''}</span>
        </div>
        <div class="goal-bar" role="img" aria-label="${g.done} of ${g.target} done"><span style="width:${g.pct}%"></span></div>
        <button class="plain-link goal-x" data-action="history-goal-delete" data-id="${escapeHTML(g.id)}">Delete</button>
      </div>`).join('')}</div>`).join('')}
  </details></section>`;
}

/* "Asks after Mon, Wed, Fri" / "Asks after Oct 4, Oct 11, Oct 18" — nothing for every day */
function goalScheduleLine(g){
  const md=d=>new Date(d+'T12:00:00').toLocaleDateString('en-US',{month:'short',day:'numeric'});
  if(g.checkDates&&g.checkDates.length)return `Asks after ${g.checkDates.map(md).join(', ')}`;
  if(g.checkDays&&g.checkDays.length)return `Asks after ${[...g.checkDays].sort((a,b)=>a-b).map(i=>WEEKDAYS[i].slice(0,3)).join(', ')}`;
  return '';
}

/* Setting or editing a goal. A goal is still for this week or this month —
   that is what brings people back — but it can say when it should be asked
   about: every day, on chosen weekdays, or only after chosen dates. Three
   long runs on known dates is three questions, not thirty. */
function goalModal(period,editId){
  const g=editId?(state.goals||[]).find(x=>x.id===editId):null;
  if(editId&&!g){toast('That goal could not be found. Refresh and try again.');return;}
  if(g)period=g.period;
  const start=new Date(periodStart(period)+'T00:00:00');
  const end=period==='week'?new Date(start.getFullYear(),start.getMonth(),start.getDate()+6):new Date(start.getFullYear(),start.getMonth()+1,0);
  const ymd=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
  const lo=ymd(start), hi=ymd(end), span=period==='week'?'this week':'this month';
  const mode0=g&&g.checkDates&&g.checkDates.length?'dates':g&&g.checkDays&&g.checkDays.length?'days':'daily';
  const days0=(g&&g.checkDays)||[];
  const dates0=g&&g.checkDates&&g.checkDates.length?g.checkDates:[''];
  const dateRow=v=>`<input type="date" name="dates" min="${lo}" max="${hi}" value="${escapeHTML(v||'')}" aria-label="Date">`;
  openModal(g?'Edit this goal':period==='month'?'A goal for this month':'A goal for this week', `<form id="goal-form">
    <div class="field"><label for="goal-title">What are you aiming at?</label>
      <input id="goal-title" name="title" maxlength="80" required value="${escapeHTML(g?g.title:'')}" placeholder="${period==='month'?'Three long runs before the marathon':'Up at 6am, Monday to Friday'}">
    </div>
    <fieldset class="interest-fieldset"><legend>When should VIRI ask?</legend>
      <div class="goal-modes">${[['daily','Every day'],['days','On certain days'],['dates','On specific dates']].map(([v,l])=>
        `<label class="check-box"><input type="radio" name="mode" value="${v}"${mode0===v?' checked':''}><span>${l}</span></label>`).join('')}</div>
      <div class="goal-mode-panel" data-mode="days"${mode0==='days'?'':' hidden'}>
        <div class="day-picker">${WEEKDAYS.map((d,i)=>`<label class="check-box"><input type="checkbox" name="days" value="${i}"${days0.includes(i)?' checked':''}><span>${escapeHTML(d.slice(0,3))}</span></label>`).join('')}</div>
      </div>
      <div class="goal-mode-panel" data-mode="dates"${mode0==='dates'?'':' hidden'}>
        <div class="goal-dates" id="goal-dates">${dates0.map(dateRow).join('')}</div>
        <button type="button" class="plain-link" id="goal-add-date">Add another date</button>
      </div>
      <p class="field-eg" id="goal-mode-eg"></p>
    </fieldset>
    <div class="field" id="goal-target-field"${mode0==='dates'?' hidden':''}><label for="goal-target">How many times?</label>
      <input id="goal-target" name="target" type="number" min="1" max="31" value="${g?g.target:(period==='month'?12:5)}">
    </div>
    <p id="goal-error" class="field-error" role="alert"></p>
    <div class="dialog-actions">
      <button class="button outline small" type="button" data-action="close-modal">Cancel</button>
      <button class="button small" type="submit">${g?'Save changes':'Set it'}</button>
    </div>
  </form>`, () => {
    const form=$('#goal-form'), eg=$('#goal-mode-eg'), targetField=$('#goal-target-field');
    const md=d=>d.toLocaleDateString('en-US',{month:'short',day:'numeric'});
    const explain={
      daily:'Each morning VIRI asks whether you did it the day before, and the bar fills from your answers.',
      days:'VIRI asks the morning after each day you pick.',
      dates:`VIRI asks only the morning after each date, and the goal is every one of them. Dates fall ${span}, ${md(start)} – ${md(end)}.`};
    const mode=()=>form.querySelector('input[name=mode]:checked').value;
    const sync=()=>{const m=mode();
      form.querySelectorAll('.goal-mode-panel').forEach(p=>{p.hidden=p.dataset.mode!==m;});
      targetField.hidden=m==='dates'; eg.textContent=explain[m];};
    form.querySelectorAll('input[name=mode]').forEach(r=>r.addEventListener('change',sync)); sync();
    /* a stale message next to the browser's own date check is worse than none */
    form.addEventListener('input',()=>{$('#goal-error').textContent='';});
    $('#goal-add-date').addEventListener('click',()=>{const box=$('#goal-dates');
      if(box.children.length>=31)return; box.insertAdjacentHTML('beforeend',dateRow('')); box.lastElementChild.focus();});
    form.addEventListener('submit', async ev => {
      ev.preventDefault();
      const fd=new FormData(form), m=mode(), err=$('#goal-error'); err.textContent='';
      let checkDays=null, checkDates=null, target=Number(fd.get('target'))||0;
      if(m==='days'){
        checkDays=fd.getAll('days').map(Number).filter(n=>n>=0&&n<=6);
        if(!checkDays.length){err.textContent='Pick at least one day.';return;}
      }
      if(m==='dates'){
        checkDates=[...new Set(fd.getAll('dates').map(String).filter(Boolean))].sort();
        if(!checkDates.length){err.textContent='Add at least one date.';return;}
        if(checkDates.some(d=>d<lo||d>hi)){err.textContent=`Every date has to fall ${span}, ${md(start)} – ${md(end)}.`;return;}
        target=checkDates.length;
      }
      if(!(target>=1&&target<=31)){err.textContent='How many times? Between 1 and 31.';return;}
      const btn=form.querySelector('button[type=submit]'), label=btn.innerHTML;
      btn.disabled=true; btn.textContent='Saving…';
      const r=g?await dbUpdateGoal(g.id,{title:fd.get('title'),target,checkDays,checkDates})
               :await dbAddGoal({period,title:fd.get('title'),target,checkDays,checkDates});
      if(r.error){btn.disabled=false;btn.innerHTML=label;err.textContent=r.error.message;return;}
      save(); closeModal(); render(false); toast(g?'Goal updated.':'Goal set.');
    });
  });
}

async function removeGoal(id){
  const r=await dbRemoveGoal(id);
  if(r.error){toast(r.error.message);return;}
  save(); render(false); toast('Goal removed.');
}

/* The morning question. One day at a time, oldest unanswered first, so a
   missed Tuesday can still be filled in on Thursday. */
let askedThisVisit=false;
/* Asked on its own at most once a day. It used to come back on every page
   load, because the only memory of having asked was this variable, and a
   refresh wipes it. Answering one day moves straight on to the next. */
const goalsAskKey='viri-goals-asked';
let askWaiting=false;
function askAboutYesterday(continuing){
  if(askedThisVisit||!signedIn())return;
  /* never on top of another box (the new-week prompt, a form half filled in):
     wait until it closes, then ask */
  if(continuing!==true&&$('#modal').open){if(!askWaiting){askWaiting=true;whenModalCloses(()=>{askWaiting=false;setTimeout(askAboutYesterday,450);});}return;}
  const today=new Date().toDateString();
  if(continuing!==true){
    try{if(localStorage.getItem(goalsAskKey)===today)return;}catch(e){}
  }
  const waiting=(typeof goalsAwaitingAnswer==='function'?goalsAwaitingAnswer():[]);
  if(!waiting.length)return;
  askedThisVisit=true;
  try{localStorage.setItem(goalsAskKey,today);}catch(e){}
  const day=waiting[0].day;
  const sameDay=waiting.filter(w=>w.day===day);
  const pretty=new Date(day+'T00:00:00').toLocaleDateString('en-US',{weekday:'long',month:'short',day:'numeric'});
  openModal(`How did ${pretty} go?`, `<p class="dialog-copy">Answer honestly &mdash; the bar is only worth something if it is true.</p>
    <ul class="ask-list">${sameDay.map(w=>`<li>
      <span>${escapeHTML(w.goal.title)}</span>
      <span class="req-acts">
        <button class="req-yes" data-action="goal-yes" data-id="${escapeHTML(w.goal.id)}" data-day="${day}" aria-label="Yes">&#10003;</button>
        <button class="req-no" data-action="goal-no" data-id="${escapeHTML(w.goal.id)}" data-day="${day}" aria-label="No">&#10005;</button>
      </span></li>`).join('')}</ul>
    <div class="dialog-actions"><button class="button outline small" data-action="close-modal">Not now</button></div>`);
}

async function answerGoal(id,day,done){
  const r=await dbCheckIn(id,day,done);
  if(r.error){toast(r.error.message);return;}
  const left=(typeof goalsAwaitingAnswer==='function'?goalsAwaitingAnswer():[]).filter(w=>w.day===day);
  save(); render(false);
  if(left.length){askedThisVisit=false;askAboutYesterday(true);}
  else{closeModal();toast(done?'Logged. Nice.':'Logged.');}
}

function settingsPage(){
  if(!signedIn())return authPage();
  const p=state.profile;
  const row=(k,v)=>`<div class="set-row"><span class="set-k">${escapeHTML(k)}</span><span class="set-v">${v}</span></div>`;
  return `<section class="page-head is-tight"><div class="wrap"><h1>Settings</h1></div></section>
  <div class="wrap set">
    ${info('Your profile is stored in your VIRI account. This browser keeps a copy so pages open quickly.')}
    <section class="set-block">
      <h2>Your details</h2>
      ${row('Name',escapeHTML(p.name))}
      ${row('Email',escapeHTML(p.email||'—'))}
      ${row('Password','<a class="plain-link" href="#/reset-password">Change your password</a>')}
      ${row('Where you train',escapeHTML([p.city,p.region].filter(Boolean).join(', ')||p.area||'—'))}
      ${row('Age',ageOf(p.birthDate||p.birthYear)
        ? `${ageOf(p.birthDate||p.birthYear)} &middot; <span class="small">${p.showAge?'shown on your profile':'hidden from your profile'}</span>`
        : '<span class="small">Not set</span>')}
      <label class="check-box set-toggle"><input type="checkbox" data-action="toggle-show-age"${p.showAge?' checked':''}><span>Show my age on my profile</span></label>
      <label class="check-box set-toggle"><input type="checkbox" data-action="toggle-digest"${p.emailDigest!==false?' checked':''}><span>Email me once a day when something new happens</span></label>
      ${row('College',p.college?escapeHTML(p.college)+(p.collegeYear?', '+escapeHTML(p.collegeYear):''):'<span class="small">Not shared</span>')}
      ${row('Industry',p.industry?escapeHTML(p.industry):'<span class="small">Not shared</span>')}
      <button class="button small outline" data-action="edit-profile">Edit these</button>
    </section>
    <section class="set-block">
      <h2>What you are matched on</h2>
      <p class="set-note">Search only shows you people whose week overlaps yours. These are the answers it uses.</p>
      ${row('Activities',(p.interests||[]).length?p.interests.map(c=>`<span class="tag">${escapeHTML(c)}</span>`).join(''):'<span class="small">None chosen</span>')}
      ${row('Times',(p.times||[]).length?p.times.map(c=>`<span class="tag">${escapeHTML(c)}</span>`).join(''):'<span class="small">None chosen</span>')}
      ${row('Places saved',String((state.saved||[]).length))}
      <a class="button small outline" href="#/find">See who that matches</a>
    </section>
    <section class="set-block">
      <h2>This device</h2>
      <p class="set-note">Logging out keeps your profile on your account, so everything is here when you come back.</p>
      <div class="set-actions">
        <button class="button small outline" data-action="log-out">Log out</button>
      </div>
    </section>
    <section class="set-block">
      <h2>People you have blocked</h2>
      <p class="set-note">They cannot message you or send you a friend request, and you do not appear to each other. They were never told.</p>
      ${(state.blocked||[]).length
        ? (state.blocked||[]).map(id=>{const who=(typeof exPerson==='function'&&personById(id))||null;
            return `<div class="set-row"><span class="set-k">${escapeHTML(who?who.name:id)}</span><span class="set-v"><button class="button small outline" data-action="unblock-person" data-id="${escapeHTML(id)}" data-name="${escapeHTML(who?who.name:'')}">Unblock</button></span></div>`;}).join('')
        : '<p class="small">You have not blocked anyone.</p>'}
    </section>
    <section class="set-block">
      <h2>Your data</h2>
      <p class="set-note">Everything VIRI holds about you, in one file: your profile, your sessions, your plans, your saved studios and your photographs. The pictures are inside the file, so it still opens years from now.</p>
      <div class="set-actions">
        <button class="button small outline" data-action="export-data">Download my data</button>
      </div>
    </section>
    <section class="set-block">
      <h2>Delete your account</h2>
      <p class="set-note">This removes your profile and everything in it, for good. If you want a copy, download your data first.</p>
      <div class="set-actions">
        <button class="button small outline is-grave" data-action="delete-account">Delete my account</button>
      </div>
    </section>
  </div>`;}

function profilePage(){
  const p=state.profile;
  if(!signedIn())return authPage();
  /* Saving works on a brand page and on any studio or gym in Explore; this listed
     only the brand pages, so anything saved from Explore never appeared. */
  const saved=(state.saved||[]).map(id=>{const b=studios.find(x=>x.id===id);if(b)return {kind:'brand',id,name:b.name,sub:b.category};
    const v=((window.VIRI&&VIRI.venues)||[]).find(x=>x.id===id);return v?{kind:'venue',id,name:v.brand,sub:`${v.area} · ${v.cat}`}:null;}).filter(Boolean);
  const going=state.routines||[];
  const list=mySessions();
  /* "Going to" listed classes from the old generated timetable; routines have no
     titles or times, so it showed nothing true. Your week covers it. */
  const tab=(profileTab==='going'||(profileTab==='moderation'&&!amAdmin()))?'sessions':profileTab;
  return `<div class="wrap pf">
    <header class="pf-head pf-card">
      <span class="pf-avatar">${avatarFor(p)}
        <button class="pf-avatar-edit" data-action="edit-photo" aria-label="${p.photo?'Change your photo':'Add a photo'}" title="${p.photo?'Change photo':'Add a photo'}">${p.photo?'Change':'Add photo'}</button></span>
      <div class="pf-id">
        <div class="pf-name-row">
          <h1>${escapeHTML(p.name)}</h1>
          <button class="button small" data-action="post-activity">Log a session</button>
          <button class="button small outline" data-action="edit-profile">Edit profile</button>
          <button class="button small outline" data-action="share-profile">Share</button>
        </div>
        <div class="pf-stats">
          <button class="stat-open" data-action="pf-tab" data-id="sessions"><b>${list.length}</b> session${list.length===1?'':'s'}</button>
          <button class="stat-open" data-action="show-friends"><b>${state.connections.length}</b> friend${state.connections.length===1?'':'s'}</button>
          <button class="stat-open" data-action="pf-tab" data-id="studios"><b>${saved.length}</b> saved</button>
        </div>
        <div class="pf-bio">
          ${p.bio
            ? `<p class="pf-bio-text">${escapeHTML(p.bio)} <button class="plain-link" data-action="edit-bio">Edit</button></p>`
            : `<p class="pf-bio-add"><button class="plain-link" data-action="edit-bio">Add a bio</button> <span class="small">Optional, and it helps people decide whether to say hello.</span></p>`}
          <p class="small">${escapeHTML(p.area||'Washington, DC')}${(p.times||[]).length?` &middot; ${escapeHTML(p.times.slice(0,2).join(', '))}`:''}</p>
          ${(()=>{const bits=[];
            /* Stored for eligibility, shown only on request. */
            const a=p.showAge?ageOf(p.birthDate||p.birthYear):null; if(a)bits.push(a+'');
            if(p.college)bits.push(escapeHTML(p.college)+(p.collegeYear?` \u2019${String(p.collegeYear).slice(-2)}`:''));
            else if(p.collegeYear)bits.push('Class of '+escapeHTML(p.collegeYear));
            if(p.industry)bits.push(escapeHTML(p.industry));
            return bits.length?`<p class="pf-facts">${bits.join(' &middot; ')}</p>`:'';})()}
          ${(p.interests||[]).length?`<div class="pf-chips">${p.interests.map(c=>
            `<span>${escapeHTML(c)}</span>`).join('')}</div>`:''}
        </div>
      </div>
      ${goalsPanel(state.goals,{own:true})}
    </header>
    <section class="pf-section"><div class="pf-section-head"><h2>Photos</h2></div>${galleryStrip(state.gallery,{own:true})}</section>
    <section class="pf-section pf-activity"><div class="pf-section-head"><h2>Activity</h2></div>
    <nav class="pf-tabs" aria-label="Your profile">
      ${[['sessions','Sessions'],['studios','Saved places'],...(amAdmin()?[['moderation','Moderation'+(modOpenCount()?` (${modOpenCount()})`:'')],['numbers','Numbers']]:[])].map(([k,label])=>
        `<button class="pf-tab${tab===k?' is-on':''}" data-action="pf-tab" data-id="${k}"${tab===k?' aria-current="true"':''}>${label}</button>`).join('')}
    </nav>
    <div class="pf-main">
    <div class="pf-body">${
      tab==='moderation'
        ? moderationPanel()
      : tab==='numbers'&&amAdmin()
        ? numbersPanel()
      : tab==='studios'
        ? (saved.length
            ? `<div class="pf-rows">${saved.map(s=>s.kind==='brand'
            ?`<a class="pf-row" href="#/studios/${escapeHTML(s.id)}"><b>${escapeHTML(s.name)}</b><span class="small">${escapeHTML(s.sub)}</span>${arrow}</a>`
            :`<a class="pf-row" href="#/explore" data-action="saved-venue" data-id="${escapeHTML(s.id)}"><b>${escapeHTML(s.name)}</b><span class="small">${escapeHTML(s.sub)}</span>${arrow}</a>`).join('')}</div>`
            : `<p class="pf-empty">Nothing saved yet. Save a studio or gym while you explore and it will sit here.</p>${button('Explore','#/explore','small outline')}`)
      : tab==='going'
        ? (going.length
            ? `<div class="pf-rows">${going.map(c=>{const v=exVenue(c.venue);
                return `<a class="pf-row" href="#/book/${c.id}"><b>${escapeHTML(c.title)}</b><span class="small">${escapeHTML(v?v.brand:'')} &middot; ${prettyDate(c.start)} &middot; ${prettyTime(c.start)}</span>${arrow}</a>`;}).join('')}</div>`
            : `<p class="pf-empty">Nothing on the plan. Add a class and the people going show up with it.</p>${button('Find a class','#/find','small outline')}`)
      : `${state.posts.length?'':`<p class="pf-sample">${list.length} sample sessions, so you can see the shape of this page. <button class="plain-link" data-action="post-activity">Log one of your own</button> and these make way.</p>`}
         <div class="sessions">${list.map(s=>sessionCard(s)).join('')}</div>
`
    }</div>
    <aside class="pf-rail">
      <div class="rail-box pf-weekbox">
        <p class="rail-label">Your week <span class="period-dates">${weekRangeLabel()}</span></p>
        ${going.length?[...going].sort((a,b)=>a.weekday-b.weekday||(BAND_HOUR[a.band]??0)-(BAND_HOUR[b.band]??0)).map(r=>
          `<div class="rail-line"><b>${escapeHTML(WEEKDAYS[r.weekday])}</b> &middot; ${escapeHTML(r.band)}<br>${escapeHTML(r.activity||'Training')}${r.venue?`<br><span class="small">${escapeHTML(r.venue)}</span>`:''}
            <span class="week-acts"><button class="plain-link" data-action="edit-routine" data-id="${escapeHTML(r.id)}">Edit</button><button class="plain-link" data-action="remove-routine" data-id="${escapeHTML(r.id)}">Remove</button><button class="plain-link" data-action="offer-pass" data-id="${escapeHTML(r.id)}">Guest pass</button></span></div>`).join('')
          :'<p class="small">Tell VIRI where you train and roughly when. That is how it finds the people who are there with you.</p>'}
        <button class="button small outline" data-action="add-routine">${going.length?'Add another':'Add to my week'}</button>
        <a class="text-link" href="#/explore">Find studios &amp; gyms ${arrow}</a>
      </div>
      <div class="rail-box plain">
        <p class="rail-label">Waiting for you</p>
        ${(state.incoming||[]).length
          ? (state.incoming||[]).slice(0,3).map(id=>{const p=personById(id)||{name:'A member'};
              return `<p class="rail-line"><b>${escapeHTML(p.name)}</b><br><span class="small">wants to connect</span></p>`;}).join('')
            + '<button class="plain-link" data-action="show-friends">Answer them</button>'
          : '<p class="small">No requests waiting.</p>'}
        <a class="text-link" href="#/find">Find people ${arrow}</a>
      </div>
    </aside>
    </div>
    </section>
    ${goalHistory()}
  </div>`;
}
/* ---- the home feed: other people's sessions ---- */
const FEED_SHAPE=[
  {title:'45 minutes, no complaints',cat:'Indoor cycling',dur:45,went:9,ago:'This morning · 6:00am',
   place:'CycleBar Georgetown',img:'brand-cyclebar.webp',comments:3,
   note:'Front row, back row, does not matter. Still the fastest 45 minutes of my week. Same bike Thursday if anyone wants it.'},
  {title:'Six miles and a flat white',cat:'Running',dist:'6.0 mi',dur:57,went:4,ago:'Yesterday · 6:30am',
   place:'Rock Creek Park',comments:1,
   note:'Same time Saturday if anyone wants in. We stop for coffee, it is not a race.'},
  {title:'Shaking by minute twelve',cat:'Barre',dur:60,went:11,ago:'Yesterday · 10:00am',
   place:'Barre3 14th Street',comments:0,
   note:'First time at this location. Everyone was lovely and nobody mentioned my form.'}
];
function feedPage(){
  if(!signedIn())return authPage();
  const feed=state.feed||[];
  const waiting=(state.incoming||[]).length;
  return `<div class="wrap feed-wrap">
    <section class="feed-col">
      <div class="feed-top">
        <h1>This week, near you</h1>
        <a class="text-link" href="#/find">Find people ${arrow}</a>
      </div>
      ${waiting?`<div class="preview-note is-plain"><b>${waiting}</b> ${waiting===1?'person is':'people are'} waiting for you to answer. <button class="plain-link" data-action="show-friends">See ${waiting===1?'it':'them'}</button></div>`:''}
      ${feed.length
        ? `<div class="sessions">${feed.map(s=>sessionCard(s,s.by)).join('')}</div>`
: (state.suggested||[]).length
  ? `<div class="feed-suggest">
       <p class="rail-label">People who train like you</p>
       <p class="small feed-suggest-why">${(state.connections||[]).length?'Your friends have not logged a session yet. Meanwhile, these are members nearby whose week looks like yours.':'Your feed fills with sessions from your friends. These are members nearby whose week looks like yours.'}</p>
       ${(state.suggested||[]).map(p=>`<div class="find-row">
         <span class="av-md">${p.photo?`<img src="${escapeHTML(p.photo)}" alt="">`:escapeHTML(initials(p.name))}</span>
         <div class="find-who">
           <b>${escapeHTML(p.name)}</b>
           <span class="small">${escapeHTML([p.area,(p.interests||[]).slice(0,2).join(', ')].filter(Boolean).join(' · '))}</span>
           ${p.usual?`<span class="small find-usual">Usually: ${escapeHTML(p.usual)}</span>`:''}
           ${p.slotMatches&&p.slotMatches.length?`<span class="find-why">You both train ${escapeHTML(p.slotMatches.slice(0,2).map(r=>WEEKDAYS[r.weekday]+' '+r.band).join(' and '))}</span>`:''}
           ${p.shared&&p.shared.length?`<span class="find-why">You both do ${escapeHTML(p.shared.slice(0,2).join(' and '))}</span>`:''}
         </div>
         <button class="button small" data-action="ex-connect" data-id="${escapeHTML(p.id)}">Connect</button>
         ${safetyButton(p.id,p.name)}
       </div>`).join('')}
       <a class="text-link" href="#/find">See everyone ${arrow}</a>
     </div>`
  : `<div class="feed-empty">
       <p class="dialog-copy">${(state.connections||[]).length
         ? 'Nothing from your friends yet. When they log a session it appears here.'
         : 'Nobody else has joined your area yet. When they do, they will show up here.'}</p>
       <a class="button small" href="#/find">Find people ${arrow}</a>
       ${inviteBox()}
     </div>`}
    </section>
    <aside class="feed-rail">
      <div class="rail-box">
        <p class="rail-label">Your week <span class="period-dates">${weekRangeLabel()}</span></p>
        ${(()=>{
          /* the same week as the box on your profile: your routines, not the
             old booked-classes list, which nothing adds to any more */
          const rs=[...(state.routines||[])].sort((a,b)=>a.weekday-b.weekday||(BAND_HOUR[a.band]??0)-(BAND_HOUR[b.band]??0));
          if(!rs.length&&(state.lastWeekRoutines||[]).length)return '<p class="small">A new week. Plan your workouts so VIRI can show you who is training when you are.</p><div class="week-plan-actions"><button class="button small" data-action="add-routine">Plan this week</button><button class="button small outline" data-action="copy-last-week">Same as last week</button></div>';
          if(!rs.length)return '<p class="small">Tell VIRI where you train and roughly when. That is how it finds the people who are there with you.</p><button class="button small outline" data-action="add-routine">Add to my week</button>';
          return rs.slice(0,6).map(r=>`<p class="rail-line"><b>${escapeHTML(WEEKDAYS[r.weekday])}</b> &middot; ${escapeHTML(r.band)}<br>${escapeHTML(r.activity||'Training')}${r.venue?`<br><span class="small">${escapeHTML(r.venue)}</span>`:''}</p>`).join('')
            +(rs.length>6?`<p class="small">and ${rs.length-6} more on <a href="#/profile">your profile</a></p>`:'');
        })()}
        <a class="text-link" href="#/explore">Find studios &amp; gyms ${arrow}</a>
      </div>
      <div class="rail-box plain">
        <p class="rail-label">Your circle</p>
        <p class="rail-line"><b>${(state.connections||[]).length}</b> friend${(state.connections||[]).length===1?'':'s'}</p>
        <a class="text-link" href="#/find">Find more ${arrow}</a>
      </div>
      ${inviteBox(true)}
    </aside>
  </div>`;}
/* ---- find: people first, classes second ----
   A match is a real overlap, not a guess: either you are both booked into the
   same class, or the class is one your own answers say you would go to. */
function findPage(){
  if(!signedIn())return authPage();
  const p=state.profile;
  const results=state.found||null;   /* null until a search has run */
  const card=m=>{const st=exLinked(m.id);
    return `<div class="find-row">
      <span class="av-md">${m.photo?`<img src="${escapeHTML(m.photo)}" alt="">`:escapeHTML(initials(m.name))}</span>
      <div class="find-who">
        <b><a class="person-link" href="#/member/${escapeHTML(m.id)}">${escapeHTML(m.name)}</a></b>
        <span class="small">${escapeHTML([m.area,m.age?m.age+'':''].filter(Boolean).join(' · '))}</span>
        <span class="find-why">${(m.shared&&m.shared.length)||(m.sharedTimes&&m.sharedTimes.length)
          ? `You both do ${escapeHTML((m.shared||[]).slice(0,2).join(' and ')||'')}${(m.shared||[]).length&&(m.sharedTimes||[]).length?', ':''}${(m.sharedTimes||[]).length?escapeHTML((m.sharedTimes||[]).slice(0,1).join('')).toLowerCase():''}`
          : escapeHTML((m.interests||[]).slice(0,3).join(', ')||'No activities listed')}</span>
      </div>
      ${st==='connected'?'<span class="tag">Friend</span>'
        :st==='incoming'?`<button class="button small" data-action="ex-connect" data-id="${escapeHTML(m.id)}">Accept</button>`
        :st==='requested'?'<span class="tag">Requested</span>'
        :`<button class="button small" data-action="ex-connect" data-id="${escapeHTML(m.id)}">Connect</button>`}
      ${safetyButton(m.id,m.name)}
    </div>`;};
  return `<section class="page-head"><div class="wrap"><p class="eyebrow">Find your people</p><h1>Who else trains<br>the way you do.</h1></div></section>
  <div class="wrap find">
    <form class="find-bar find-filters" id="find-form">
      <div class="field find-name"><label for="find-name">Name</label>
        <input id="find-name" name="name" type="search" placeholder="Search for a friend by name" value="${escapeHTML(findName)}" autocomplete="off"></div>
      <div class="field"><label for="find-city">City</label>
        <select id="find-city" name="city">
          <option value="near"${findCitySel==='near'?' selected':''}>Near me${p&&p.city?` (${escapeHTML(p.city)})`:''}</option>
          <option value="any"${findCitySel==='any'?' selected':''}>Anywhere</option>
          ${VIRI.cities.map(c=>`<option value="${c.id}"${findCitySel===c.id?' selected':''}>${escapeHTML(c.name)}</option>`).join('')}
        </select></div>
      <div class="field"><label for="find-act">Activity</label>
        <select id="find-act" name="activity"><option value="">Any activity</option>
          ${JOIN_FORMS.filter(x=>x!=='No preference'&&x!=='Other').map(x=>`<option${findAct===x?' selected':''}>${escapeHTML(x)}</option>`).join('')}
        </select></div>
      <div class="field"><label for="find-time">Usually trains</label>
        <select id="find-time" name="time"><option value="">Any time</option>
          ${JOIN_TIMES.map(x=>`<option${findTime===x?' selected':''}>${escapeHTML(x)}</option>`).join('')}
        </select></div>
      <button class="button" type="submit">Search</button>
    </form>
    <p class="field-eg find-hint">Looking for someone you know? Type her name: it searches every city unless you choose one.</p>
    ${(state.roomMatches||[]).length?`<p class="rail-label find-head">In the room with you</p>
      <div class="find-results">${(state.roomMatches||[]).slice(0,6).map(m=>{
        const exact=(m.slots||[]).filter(s=>s.exact);
        /* say only what is actually shared: the studio when it is the same one,
           otherwise the activity, and the day and time when those match too */
        const shared=(m.slots||[]).find(s=>s.sameVenue);
        const why=exact.length
          ? `Same time as you: ${escapeHTML(exact[0].sameVenue&&exact[0].venue?exact[0].venue:(exact[0].activity||'the same activity'))} on ${escapeHTML(WEEKDAYS[exact[0].weekday])}s, ${escapeHTML(exact[0].band)}`
          : `You both go to ${escapeHTML((shared&&shared.venue)||'the same place')}`;
        const st=exLinked(m.id);
        return `<div class="find-row">
          <span class="av-md">${faceOf(m)}</span>
          <div class="find-who"><b><a class="person-link" href="#/member/${escapeHTML(m.id)}">${escapeHTML(m.name)}</a></b>
            <span class="find-why">${why}</span></div>
          ${st==='connected'?'<span class="tag">Friend</span>'
            :st==='requested'?'<span class="tag">Requested</span>'
            :`<button class="button small" data-action="ex-connect" data-id="${escapeHTML(m.id)}">Connect</button>`}
          ${safetyButton(m.id,m.name)}
        </div>`;}).join('')}</div>`
      :signedIn()?`<div class="find-empty-room"><p class="rail-label find-head">In the room with you</p>${(state.routines||[]).length
        ? `<p class="small">Nobody else has added ${escapeHTML((state.routines[0].venue||state.routines[0].activity||'your routine').split(' — ')[0])} to their week yet, so you may be the first. Bring someone who goes with you.</p>${inviteBox(true)}`
        : `<p class="small">Add the classes, runs or gym times you actually do, and this shows the women who are there at the same time.</p><button class="button small outline" data-action="add-routine">Add to my week</button>`}</div>`:''}
    ${results&&results.length?`<p class="rail-label find-head">${escapeHTML(findScope)}</p>`:''}
    <div class="find-results">
      ${results===null
        ? '<p class="small">Finding people near you&hellip;</p>'
        : results.length
          ? results.map(card).join('')
          : `<p class="small">Nobody matched${findName?` &ldquo;${escapeHTML(findName)}&rdquo;`:''}. Try Anywhere, or set a filter back to Any.</p>`}
    </div>
  </div>`;}

let findCity='', findActivities=[], feedFetched=false;
let findName='', findCitySel='near', findAct='', findTime='', findScope='Others nearby';
/* What people type for each Explore city. A leading = means the whole field must
   match, for abbreviations that would otherwise match inside other names. */
const CITY_TERMS={dc:['Washington','DC','D.C.'],nyc:['New York','NYC','Brooklyn','Manhattan','Queens','Bronx','Staten Island'],
  la:['Los Angeles','=LA','=L.A.','Santa Monica','Hollywood'],mia:['Miami'],bos:['Boston','Cambridge','Somerville'],
  chi:['Chicago'],phl:['Philadelphia','Philly'],atl:['Atlanta','=ATL'],
  dal:['Dallas','Addison','Richardson'],hou:['Houston'],phx:['Phoenix','Scottsdale','Tempe','Paradise Valley'],
  sf:['San Francisco','=SF'],det:['Detroit','Royal Oak','Ferndale','Dearborn'],sea:['Seattle'],
  msp:['Minneapolis','St. Paul','Saint Paul','St Paul','Edina','St. Louis Park','Twin Cities','=MSP'],
  tpa:['Tampa'],sd:['San Diego','La Jolla'],den:['Denver'],
  orl:['Orlando','Winter Park','Maitland'],clt:['Charlotte'],bal:['Baltimore','Towson'],
  stl:['=St. Louis','=Saint Louis','=St Louis','=STL'],sat:['San Antonio','Alamo Heights'],aus:['Austin','=ATX'],
  pdx:['=Portland','Portland, OR','Portland, Oregon','=PDX'],sac:['Sacramento'],pit:['Pittsburgh'],lv:['Las Vegas','Henderson','Summerlin','=Vegas']};
function cityIdFromText(t){
  const v=String(t||'').toLowerCase().trim(); if(!v)return '';
  for(const [id,terms] of Object.entries(CITY_TERMS))
    if(terms.some(x=>x.startsWith('=')?v===x.slice(1).toLowerCase():v.includes(x.toLowerCase())))return id;
  return '';
}
function cityTermsFor(sel){
  if(sel==='any')return null;
  if(sel==='near'){const mine=(state.profile&&state.profile.city)||'';const id=cityIdFromText(mine);return id?CITY_TERMS[id]:(mine?[mine]:null);}
  return CITY_TERMS[sel]||null;
}
async function runSearch(){
  const f=$('#find-form');
  if(f){const fd=new FormData(f);findName=String(fd.get('name')||'').trim();findCitySel=String(fd.get('city')||'near');
    findAct=String(fd.get('activity')||'');findTime=String(fd.get('time')||'');}
  /* a name means "find this person", so Near me widens to everywhere */
  const sel=findName&&findCitySel==='near'?'any':findCitySel;
  const cityName=sel==='any'?'':sel==='near'?((state.profile&&state.profile.city)||''):((VIRI.cities.find(c=>c.id===sel)||{}).name||'');
  findScope=findName?`Matching "${findName}"${cityName?' in '+cityName:''}`:cityName?`Members in ${cityName}`:'Members everywhere';
  state.found=await dbSearchPeople({ name:findName, cityTerms:cityTermsFor(sel), activities:findAct?[findAct]:[], times:findTime?[findTime]:[] });
  render(false);
}
function authPage(){return `<section class="auth-layout"><div class="auth-image"><img src="${A}studio-entry.jpg" alt="Two women arriving at the studio together"><h2>A new ritual.<br>A new circle.<br>A little more you.</h2></div><div class="auth-form"><p class="eyebrow">Welcome back</p><h1>Back to your circle.</h1><p>Sign in to your VIRI account.</p><form id="auth-form"><div class="field"><label for="auth-email">Email address</label><input id="auth-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div><div class="field"><label for="auth-pass">Password</label><input id="auth-pass" name="password" type="password" autocomplete="current-password" required></div><p class="auth-forgot"><a href="#/forgot">Forgot your password?</a></p><p id="auth-error" class="field-error" role="alert"></p><button class="button" type="submit" style="margin-top:18px">Open my profile</button></form><p class="small">New here? <a href="#/signup">Join VIRI</a></p></div></section>`;}
function bindAuth(){$('#auth-form')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const fd=new FormData(e.target), err=$('#auth-error');
  const email=String(fd.get('email')||'').trim().toLowerCase(), pass=String(fd.get('password')||'');
  if(!email||!pass){err.textContent='Enter your email and password.';return;}
  const btn=e.target.querySelector('button[type=submit]'), label=btn.innerHTML;
  btn.disabled=true; btn.textContent='Signing in\u2026';
  const res=await dbSignIn(email,pass);
  btn.disabled=false; btn.innerHTML=label;
  /* Supabase says "Invalid login credentials" for a wrong password AND for an
     unconfirmed address, which sends people hunting for a typo that is not
     there. Name the likelier cause. */
  if(res.error){err.textContent=/invalid login/i.test(res.error.message)
    ? 'That email and password did not match. If you have just signed up, open the confirmation link first.'
    : res.error.message; return;}
  toast('Welcome back to your circle.'); goTo('#/profile');
});}

/* The "Show my age" switch in Settings called toggleShowAge, which was never
   written, so it threw and changed nothing. It saves, and says what happened. */
async function toggleShowAge(on){
  const r=await dbSetShowAge(on);
  if(r.error){toast(r.error.message);render(false);return;}
  save();render(false);toast(on?'Your age now shows on your profile.':'Your age is hidden from your profile.');
}
async function toggleDigest(on){
  const r=await dbSetEmailDigest(on);
  if(r.error){toast(r.error.message);render(false);return;}
  save();render(false);toast(on?'You will get one email a day when something new happens.':'Daily emails are off.');
}

/* ===================== stopping the daily email ===================== */
let stopEmails={token:null,status:'idle'};
function stopEmailsPage(token){
  if(stopEmails.token!==token)stopEmails={token,status:'start'};
  const s=stopEmails.status;
  const body=s==='ok'
    ? '<p class="eyebrow">VIRI</p><h1>Those emails have stopped.</h1><p>You will not get the daily summary any more. You can turn it back on any time in Settings.</p>'
    : s==='bad'
      ? '<p class="eyebrow">VIRI</p><h1>That link did not work.</h1><p>It may have been copied only in part. Sign in and switch the daily email off in Settings instead.</p>'
      : '<p class="eyebrow">VIRI</p><h1>Stopping the emails…</h1>';
  return `<div class="wrap handoff"><div class="handoff-card thanks-card">${body}<p style="margin-top:18px">${button('Go to VIRI','#/','small')}</p></div></div>`;
}

/* ===================== newsletter confirmation ===================== */
let subConfirm={token:null,status:'idle'};
function confirmSubscriptionPage(token){
  if(subConfirm.token!==token)subConfirm={token,status:'start'};
  const s=subConfirm.status;
  const body=s==='ok'
    ? '<p class="eyebrow">The VIRI Edit</p><h1>You are subscribed.</h1><p>It arrives every Sunday. Every issue has a link at the bottom to stop it.</p>'
    : s==='bad'
      ? '<p class="eyebrow">The VIRI Edit</p><h1>That link did not work.</h1><p>It may have been copied only in part. Sign up again at the bottom of the Read page and use the newest email.</p>'
      : '<p class="eyebrow">The VIRI Edit</p><h1>Confirming…</h1>';
  return `<div class="wrap handoff"><div class="handoff-card thanks-card">${body}<p style="margin-top:18px">${button('Read The VIRI Edit','#/read','small')}</p></div></div>`;
}

/* ===================== moderation =====================
   A tab on an admin's own profile, so her profile stays a normal profile. Kept
   in plain variables, not `state`, because state is saved in the browser and an
   admin tab must never outlive the sign-in it belongs to. */
let adminFor=null, adminIs=false, modData=undefined;
const amAdmin=()=>!!(authUser&&adminFor===authUser.id&&adminIs);
function checkAdmin(){
  const me=authUser&&authUser.id;
  if(!me||adminFor===me||typeof dbIsAdmin!=='function')return;
  adminFor=me; adminIs=false; modData=undefined;
  dbIsAdmin().then(async ok=>{
    if(!authUser||authUser.id!==me)return;
    adminIs=ok; if(!ok)return;           /* nothing changes for a non-admin, so no redraw to close a menu */
    modData=await dbLoadReports();
    if(location.hash==='#/profile')render(false);
  });
}
const modOpenCount=()=>modData&&modData.reports?modData.reports.filter(r=>r.status==='open').length:0;
function modName(id){
  const me=authUser&&authUser.id; if(id===me)return 'You';
  const p=personById(id); return p?p.name:null;
}
function modPerson(id,fallback){
  const n=modName(id); if(!n)return `<span class="small">${fallback}</span>`;
  return isRealAccount(id)&&id!==(authUser&&authUser.id)?`<a class="person-link" href="#/member/${escapeHTML(id)}">${escapeHTML(n)}</a>`:escapeHTML(n);
}
function modReportCard(r){
  const label=(REPORT_REASONS.find(x=>x[0]===r.reason)||[,r.reason||'Report'])[1];
  const open=r.status==='open', sus=!!(modData.suspended||{})[r.reportedId];
  const when=d=>new Date(d).toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'});
  const outcome=open?'':({dismissed:'Dismissed',suspended:'Member suspended',deleted:'Account deleted'}[r.action]||'Handled');
  return `<article class="mod-report${open?' is-open':''}">
    <p class="mod-head"><b>${escapeHTML(label)}</b> <span class="small">${escapeHTML(when(r.at))}</span></p>
    <p class="mod-who">About ${modPerson(r.reportedId,'A deleted member')} &middot; reported by ${modPerson(r.reporterId,'A member who has left')}</p>
    ${r.detail?`<p class="mod-detail">&ldquo;${escapeHTML(r.detail)}&rdquo;</p>`:''}
    ${open?'':`<p class="mod-outcome"><b>${escapeHTML(outcome)}</b> by ${escapeHTML(modName(r.handledBy)||'an admin')}${r.handledAt?` on ${escapeHTML(when(r.handledAt))}`:''}${r.note?` &mdash; ${escapeHTML(r.note)}`:''}</p>`}
    <div class="mod-acts">
      ${open?`<label class="visually-hidden" for="mod-note-${escapeHTML(r.id)}">Note, optional</label>
        <input id="mod-note-${escapeHTML(r.id)}" class="mod-note" maxlength="500" placeholder="A note for the record (optional)">
        <div class="mod-btns">
          <button class="button small outline" data-action="mod-dismiss" data-id="${escapeHTML(r.id)}">Dismiss</button>
          ${r.reportedId&&!sus?`<button class="button small outline" data-action="mod-suspend" data-id="${escapeHTML(r.id)}" data-member="${escapeHTML(r.reportedId)}">Suspend</button>`:''}
          ${r.reportedId?`<button class="button small outline mod-danger" data-action="mod-delete" data-id="${escapeHTML(r.id)}" data-member="${escapeHTML(r.reportedId)}">Delete account</button>`:''}
        </div>`:''}
      ${sus?`<button class="plain-link" data-action="mod-unsuspend" data-id="${escapeHTML(r.id)}" data-member="${escapeHTML(r.reportedId)}">Lift suspension</button>`:''}
      ${!open&&r.action==='dismissed'?`<button class="plain-link" data-action="mod-reopen" data-id="${escapeHTML(r.id)}">Reopen</button>`:''}
    </div></article>`;
}
function moderationPanel(){
  if(!amAdmin())return '';
  if(modData===undefined)return '<p class="small">Loading reports…</p>';
  if(modData===null)return '<p class="small">Reports could not be loaded. Refresh to try again.</p>';
  const open=modData.reports.filter(r=>r.status==='open'), done=modData.reports.filter(r=>r.status!=='open');
  return `<div class="mod">
    <p class="small mod-lede">Only you and the other VIRI admins see this tab. Suspending hides a member and signs her out until you lift it. Deleting an account cannot be undone. Every action is recorded with your name.</p>
    <h3 class="mod-h">Open (${open.length})</h3>
    ${open.length?open.map(modReportCard).join(''):'<p class="small">Nothing waiting.</p>'}
    ${done.length?`<details class="mod-done"><summary class="mod-h">Handled (${done.length})</summary>${done.map(modReportCard).join('')}</details>`:''}
  </div>`;
}
/* suspend and delete take two taps, so a stray one cannot do either */
async function modAct(btn){
  const kind=btn.dataset.action.replace('mod-',''), rid=btn.dataset.id, member=btn.dataset.member;
  if((kind==='suspend'||kind==='delete')&&btn.dataset.armed!=='1'){
    btn.dataset.armed='1'; btn.dataset.label=btn.textContent; btn.textContent=kind==='delete'?'Tap again to delete for good':'Tap again to suspend'; return;
  }
  const note=((document.getElementById('mod-note-'+rid)||{}).value||'').trim();
  btn.disabled=true;
  const r=kind==='dismiss'?await dbAdminResolve(rid,'dismissed',note)
        :kind==='reopen'?await dbAdminResolve(rid,'open','')
        :kind==='suspend'?await dbAdminSuspend(member,note)
        :kind==='unsuspend'?await dbAdminUnsuspend(member)
        :await dbAdminDeleteAccount(member,note);
  if(r.error){btn.disabled=false;btn.dataset.armed='';if(btn.dataset.label)btn.textContent=btn.dataset.label;toast(r.error.message);return;}
  modData=await dbLoadReports(); render(false);
  toast({dismiss:'Report dismissed.',reopen:'Report reopened.',suspend:'Member suspended.',unsuspend:'Suspension lifted.',delete:'Account deleted.'}[kind]);
}

/* ===================== notifications ===================== */
function noteText(n){
  const who=`<b>${escapeHTML(((personById(n.actorId)||{}).name)||'A member')}</b>`, d=n.detail||{};
  if(n.kind==='comment')return `${who} commented on <i>${escapeHTML(d.title||'your session')}</i>${d.excerpt?`: “${escapeHTML(d.excerpt)}”`:''}`;
  if(n.kind==='tag')return `${who} said you went to <i>${escapeHTML(d.title||'a session')}</i> together`;
  if(n.kind==='like')return `${who} liked <i>${escapeHTML(d.title||'your session')}</i>`;
  if(n.kind==='reply')return `${who} replied to your comment on <i>${escapeHTML(d.title||'a session')}</i>${d.excerpt?`: “${escapeHTML(d.excerpt)}”`:''}`;
  if(n.kind==='join')return `${who} added your ${d.weekday!=null&&WEEKDAYS[d.weekday]?escapeHTML(WEEKDAYS[d.weekday])+' ':''}${escapeHTML(d.activity||'routine')}${d.place?` at ${escapeHTML(d.place)}`:''} to their week`;
  if(n.kind==='friend_request')return d.via==='invite'?`${who} joined VIRI from your invite and sent you a friend request`:`${who} sent you a friend request`;
  if(n.kind==='friend_accept')return `${who} accepted your friend request`;
  if(n.kind==='pass_request')return `${who} asked for your guest pass${d.place?` at ${escapeHTML(d.place)}`:''}`;
  if(n.kind==='pass_accept')return `${who} said yes to your guest pass request${d.place?` at ${escapeHTML(d.place)}`:''}`;
  return who;
}
function notificationsPage(){
  if(!signedIn())return authPage();
  const list=state.notifications||[];
  return `<div class="wrap notes"><section class="pf-section"><div class="pf-section-head"><h2>Notifications</h2></div>
    ${list.length?`<ul class="note-list">${list.map(n=>`<li class="note${n.read?'':' is-new'}">
      <button class="note-open" data-action="open-note" data-id="${escapeHTML(n.id)}">
        <span class="av-sm">${avatarFor(personById(n.actorId)||{name:'VIRI'})}</span>
        <span class="note-text"><span>${noteText(n)}</span><span class="small">${escapeHTML(prettyDate(n.at))}</span></span>
      </button></li>`).join('')}</ul>`
      :'<p class="small">Nothing yet. When someone sends you a friend request, or a friend likes or comments on one of your sessions, replies to your comment, tags you in theirs, adds your routine to their week, or asks for a guest pass, it shows up here.</p>'}
  </section></div>`;
}
/* a comment opens its thread on your profile; a tag or a join opens the friend */
function openNote(id){
  const n=(state.notifications||[]).find(x=>x.id===id); if(!n)return;
  if(n.sessionId)openThreads.add(String(n.sessionId));
  if(n.kind==='pass_request'||n.kind==='pass_accept'){openPasses(n.passId);return;}
  if(n.sessionId){goTo('#/post/'+encodeURIComponent(String(n.sessionId)));return;}
  /* a request opens the requests, ready to answer; one already answered opens her profile */
  if(n.kind==='friend_request'&&(state.incoming||[]).includes(n.actorId)){requestsModal();return;}
  goTo(`#/member/${n.actorId}`);
}

/* ===================== forgotten passwords ===================== */
const authShell=inner=>`<section class="auth-layout"><div class="auth-image"><img src="${A}studio-entry.jpg" alt="Two women arriving at the studio together"><h2>A new ritual.<br>A new circle.<br>A little more you.</h2></div><div class="auth-form">${inner}</div></section>`;
function forgotPage(){return authShell(`<p class="eyebrow">Forgot your password</p><h1>Choose a new one.</h1>
  <p>Enter the email address you signed up with and we will send you a link to set a new password.</p>
  <form id="forgot-form"><div class="field"><label for="forgot-email">Email address</label><input id="forgot-email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div>
  <p id="forgot-error" class="field-error" role="alert"></p><button class="button" type="submit" style="margin-top:18px">Send the link</button></form>
  <p class="small"><a href="#/login">Back to sign in</a></p>`);}
function bindForgot(){$('#forgot-form')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const err=$('#forgot-error'), email=String(new FormData(e.target).get('email')||'');
  const btn=e.target.querySelector('button[type=submit]'), label=btn.innerHTML;
  btn.disabled=true; btn.textContent='Sending…';
  const r=await dbSendPasswordReset(email);
  btn.disabled=false; btn.innerHTML=label;
  if(r.error){err.textContent=r.error.message;return;}
  /* the same words whether or not there is an account */
  e.target.outerHTML=`<p class="auth-sent">If there is a VIRI account for <b>${escapeHTML(email.trim())}</b>, a link to choose a new password is on its way. It can take a minute, so check your spam folder too. The link works once.</p>`;
});}
/* Reached from the email's link (signed in for this purpose only), or from
   Settings to change a password you still know. */
function resetPasswordPage(){
  if(typeof authUser==='undefined'||!authUser)return authShell(`<p class="eyebrow">Choose a new password</p><h1>That link has run out.</h1>
    <p>Reset links work once and expire after a while. Ask for a fresh one and use it straight away.</p>
    <p style="margin-top:18px">${button('Send a new link','#/forgot','small')}</p>`);
  return authShell(`<p class="eyebrow">${state.profile?escapeHTML(state.profile.name):'Your account'}</p><h1>Choose a new password.</h1>
    <form id="reset-form">
      <div class="field"><label for="reset-pass">New password</label><input id="reset-pass" name="password" type="password" autocomplete="new-password" minlength="8" placeholder="At least 8 characters" required></div>
      <div class="field"><label for="reset-again">Type it again</label><input id="reset-again" name="again" type="password" autocomplete="new-password" minlength="8" required></div>
      <p id="reset-error" class="field-error" role="alert"></p><button class="button" type="submit" style="margin-top:18px">Save my new password</button></form>`);}
function bindReset(){$('#reset-form')?.addEventListener('submit',async e=>{
  e.preventDefault();
  const fd=new FormData(e.target), err=$('#reset-error');
  const pass=String(fd.get('password')||''), again=String(fd.get('again')||'');
  if(pass.length<8){err.textContent='Use at least 8 characters.';return;}
  if(pass!==again){err.textContent='Those two do not match. Type the same password twice.';return;}
  const btn=e.target.querySelector('button[type=submit]'), label=btn.innerHTML;
  btn.disabled=true; btn.textContent='Saving…';
  const r=await dbUpdatePassword(pass);
  btn.disabled=false; btn.innerHTML=label;
  if(r.error){err.textContent=r.error.message;return;}
  toast('Password changed. Use the new one next time you sign in.'); goTo(signedIn()?'#/profile':'#/login');
});}

/* ===================== booking hand-off ===================== */
function bookPage(id){
  const c=(typeof exClasses==='function'?exClasses():[]).find(x=>x.id===id);
  if(!c)return `<div class="wrap handoff"><div class="handoff-card"><h1>That class has gone.</h1>
    <p>It may have already started, or the week has rolled over.</p>
    <p style="margin-top:18px">${button('Back to Explore','#/explore','small')}</p></div></div>`;
  const v=exVenue(c.venue), d=new Date(c.start), going=c.going.length;
  return `<div class="wrap handoff"><div class="handoff-card">
    <p class="eyebrow">Almost there</p>
    <h1>Book this one with ${escapeHTML(v.brand)}</h1>
    <p>VIRI holds your plan and introduces you to the room. The class itself is booked with the studio, the way you always have.</p>
    <div class="handoff-class">
      <b>${escapeHTML(c.title)}</b>
      <span>${escapeHTML(v.brand)} &middot; ${escapeHTML(c.area)} &middot; with ${escapeHTML(c.coach)}</span>
      <span>${d.toLocaleDateString('en-US',{weekday:'long',month:'long',day:'numeric'})} &middot; ${prettyTime(c.start)} &middot; ${c.dur} min</span>
      ${going?`<span>${going} VIRI member${going===1?'':'s'} already going</span>`:''}
    </div>
    <div class="handoff-choices">
      <button class="choice" data-action="book-existing" data-id="${c.id}">
        <span><b>I already book with ${escapeHTML(v.brand)}</b>
        <span>Take me to their booking page and add this to my VIRI plan.</span></span>
        ${arrow}</button>
      <button class="choice" data-action="book-new" data-id="${c.id}">
        <span><b>I need to set up an account</b>
        <span>New to this studio. Show me how to sign up, then add it to my plan.</span></span>
        ${arrow}</button>
      <button class="choice" data-action="book-plan" data-id="${c.id}">
        <span><b>Just add it to my plan for now</b>
        <span>I will sort the booking out myself. Put me on the roster so people can find me.</span></span>
        ${arrow}</button>
    </div>
    <p class="handoff-foot">This preview does not connect to ${escapeHTML(v.brand)} yet, so nothing is reserved and no account is created. When it does, this is where the hand-off happens — see README-explore.md for which booking platform each studio runs on.</p>
    <p class="handoff-foot"><a class="plain-link" href="#/explore">&larr; Back to Explore</a></p>
  </div></div>`;
}
function bookChoose(id,kind){
  const c=(typeof exClasses==='function'?exClasses():[]).find(x=>x.id===id);
  if(!c)return;
  if(!state.joined.includes(c.id)){state.joined=[...state.joined,c.id];}
  snapshotPlan(c);save();
  const v=exVenue(c.venue);
  const copy=kind==='existing'
    ? `In the live product this would open ${v.brand}'s booking page with the class preselected. Added to your plan here.`
    : kind==='new'
    ? `In the live product this would walk you through setting up a ${v.brand} account. Added to your plan here.`
    : 'Added to your plan. You are on the roster for this class.';
  toast(copy);
  location.hash='#/explore';
}

/* ===================== profile setup ===================== */
const SETUP_TIMES=['Before work','Mornings','Lunchtime','After work','Evenings','Weekends'];
/* ===================== did you go? =====================
   This used to work off a plan snapshotted from a generated class, because
   those classes were rebuilt each load and vanished the moment they started.
   The source is a routine now — something the member said about her own week
   — so the occurrences are derived rather than remembered, and they are true.

   A band is turned into a nominal hour only so an occurrence can be ordered
   and known to have passed. Nobody is told you were there at 6:00 sharp. */
const BAND_HOUR={'Before 5am':4,'5–7am':6,'8–10am':9,'10–12pm':11,'12–3pm':13,'3–5pm':16,'5–7pm':18,'8pm Onward':20};
/* When each band is over. "Did you go?" waits for this, not for a nominal hour
   later: a 12–3pm class is not finished at 2. */
const BAND_END={'Before 5am':5,'5–7am':7,'8–10am':10,'10–12pm':12,'12–3pm':15,'3–5pm':17,'5–7pm':19,'8pm Onward':22};

function routineOccurrences(){
  const out=[], now=Date.now();
  for(const r of [...(state.routines||[]),...(state.lastWeekRoutines||[])]){
    const hour=BAND_HOUR[r.band]??7, endHour=BAND_END[r.band]??hour+1;
    /* a routine is for the week it was planned in (029), so it is only asked about there */
    const wkFrom=r.week?new Date(r.week+'T00:00:00').getTime():-Infinity, wkTo=r.week?wkFrom+7*864e5:Infinity;
    /* Only slots that were still to come when the routine was added. Adding a
       Wednesday class on a Sunday used to ask, at once, about the Wednesday
       before — a class nobody had said they would go to. A routine with no
       recorded start (an old cached copy) asks about nothing until reloaded. */
    const since=r.createdAt?new Date(r.createdAt).getTime():now;
    /* today and the last seven days, so a week away still has something to answer */
    for(let back=0;back<=7;back++){
      const d=new Date(); d.setHours(hour,0,0,0); d.setDate(d.getDate()-back);
      if(d.getDay()!==r.weekday)continue;
      const end=new Date(d); end.setHours(endHour,0,0,0);
      if(end.getTime()>now||end.getTime()<=since)continue;
      if(d.getTime()<wkFrom||d.getTime()>=wkTo)continue;
      const where=(r.venue||'').split(' — ')[0];
      out.push({ id:`${r.id}:${d.toISOString().slice(0,10)}`,
        title:where?`${r.activity||'Training'} at ${where}`:(r.activity||'Training'),
        cat:r.activity||'', dur:60, start:d.getTime(), end:end.getTime(), place:r.venue||'', going:[] });
    }
  }
  return out.sort((x,y)=>x.start-y.start);
}
/* A session already logged by hand that day, for the same activity, is the
   same session the routine is asking about. Asking anyway made "I went" add
   a second copy of a run that was already on the profile. */
const loggedByHand=p=>{
  const day=new Date(p.start).toDateString(), act=String(p.cat||'').trim().toLowerCase();
  return !!act&&(state.posts||[]).some(x=>x.date&&new Date(x.date).toDateString()===day
    &&String(x.activity||'').trim().toLowerCase()===act);
};
/* routineOccurrences() only returns slots that are over */
const pendingPlans=()=>routineOccurrences()
  .filter(p=>!(state.logged||[]).includes(p.id)&&!loggedByHand(p));
function attendModal(){
  const list=pendingPlans();
  if(!list.length)return postActivity();
  openModal(list.length===1?'Did you go?':'Did you go to these?',
    `<p class="dialog-copy">${list.length===1?'This is in your week.':'These are in your week.'} Logging takes one tap &mdash; everything is already known.</p>
     <div class="attend-list">${list.map(p=>`<div class="attend-row">
       <div class="attend-what"><b>${escapeHTML(p.title)}</b>
         <span class="small">${prettyDate(p.start)} ${prettyTime(p.start)} &middot; ${escapeHTML(p.place)} &middot; ${fmtDuration(p.dur)}</span></div>
       <div class="attend-acts">
         <button class="button small" data-action="attend-yes" data-id="${escapeHTML(p.id)}">I went</button>
         <button class="plain-link" data-action="attend-more" data-id="${escapeHTML(p.id)}">Add a photo</button>
         <button class="plain-link" data-action="attend-no" data-id="${escapeHTML(p.id)}">I did not</button>
       </div></div>`).join('')}</div>
     <div class="dialog-actions">
       <button class="button small outline" data-action="post-new">Log something else</button>
       <button class="button small outline" data-action="close-modal">Not now</button>
     </div>`);
}
const takePlan=id=>routineOccurrences().find(p=>p.id===id);
function logAttended(id){
  const p=takePlan(id); if(!p)return;
  state.posts.push({title:p.title,activity:p.cat,place:p.place,duration:p.dur,
    description:'',date:new Date(p.start).toISOString(),
    withIds:[],went:Math.max(1,(p.going||[]).length),fromPlan:p.id});
  state.logged=[...(state.logged||[]),id];
  if(typeof dbAddSession==='function'){
    const post=state.posts[state.posts.length-1];
    dbPush(dbAddSession(post).then(r=>{if(r&&r.data&&r.data.id){post.id=r.data.id;render(false);}return r;}),'that session');
    dbPush(dbRecordPlanAnswer({id,title:p.title,cat:p.cat,place:p.place,start:p.start,dur:p.dur}),'the answer');
  }
  save();closeModal();render(false);
  toast('Logged. You can add a photo or tag people any time.');
}
function skipAttended(id){
  state.logged=[...(state.logged||[]),id];
  const p=takePlan(id);
  if(typeof dbRecordPlanAnswer==='function'&&p)dbPush(dbRecordPlanAnswer({id,title:p.title,cat:p.cat,place:p.place,start:p.start,dur:p.dur}),'the answer');
  save();closeModal();render(false);toast('Left off your sessions.');
}
/* ---- photos on a post ----
   One picture per session, scaled to 900px and stored as a data URL. The whole
   of localStorage is about 5MB, so a full-size phone photo would fill it on its
   own; this keeps one at roughly a quarter of a megabyte. */
let postPhoto='';
function shrinkImage(file,maxW=900){return new Promise(res=>{
  if(!file||!/^image\//.test(file.type))return res('');
  const fr=new FileReader();
  fr.onload=()=>{const img=new Image();
    img.onload=()=>{const k=Math.min(1,maxW/img.width);
      const c=document.createElement('canvas');
      c.width=Math.round(img.width*k);c.height=Math.round(img.height*k);
      c.getContext('2d').drawImage(img,0,0,c.width,c.height);
      res(c.toDataURL('image/jpeg',.75));};
    img.onerror=()=>res('');img.src=fr.result;};
  fr.onerror=()=>res('');fr.readAsDataURL(file);});}
/* Your own sessions can be changed after they are posted: the same form,
   filled in, saving over the original. */
function editSession(id){
  const p=(state.posts||[]).find(x=>String(x.id)===String(id));
  if(!p){toast('That session could not be found. Refresh and try again.');return;}
  postActivity(null,p);
}
function postActivity(pre,edit){
  postPhoto='';
  let keepPhoto=!!(edit&&edit.photo);
  const dur0=Math.round(Number(edit?edit.duration:(pre&&pre.dur))||45);
  const miles0=edit?(parseFloat(edit.distance)||''):'';
  const act0=edit?edit.activity:(pre&&pre.cat);
  const friends=(state.connections||[]).map(id=>personById(id)).filter(Boolean);
  const v=(x)=>escapeHTML(x||'');
  openModal(edit?'Edit this session':pre?'Log this session':'Log a session',
   `<p class="small" style="margin-bottom:20px">${edit?'Change anything, then save.':pre?'Everything from your plan is filled in. Change anything you like.':'This is saved to your profile.'}</p>
    <form id="post-form">
      <div class="field"><label for="post-title">Name this session</label>
        <input id="post-title" name="title" required maxlength="70" value="${v(edit?edit.title:(pre&&pre.title))}" placeholder="A lunchtime walk with a friend"></div>
      <div class="field"><label for="post-activity">Activity</label>
        <input id="post-activity" name="activity" maxlength="40" value="${v(act0)}" placeholder="Pilates" list="post-cats">
        <datalist id="post-cats">${JOIN_FORMS.filter(x=>x!==JOIN_ANY.forms&&x!=='Other').map(c=>`<option>${escapeHTML(c)}</option>`).join('')}</datalist></div>
      <div class="field"><label for="post-place">Where</label>
        <input id="post-place" name="place" maxlength="60" value="${v(edit?edit.place:(pre&&pre.place))}" placeholder="Club Pilates Dupont"></div>
      <fieldset class="interest-fieldset"><legend>How long</legend>
        <div class="post-pair">
          <label class="post-unit"><input id="post-hours" name="hours" type="number" inputmode="numeric" min="0" max="23" step="1" value="${Math.floor(dur0/60)}"><span>hours</span></label>
          <label class="post-unit"><input id="post-minutes" name="minutes" type="number" inputmode="numeric" min="0" max="59" step="1" value="${dur0%60}"><span>minutes</span></label>
        </div></fieldset>
      <div class="field" id="post-distance-field"${isDistanceActivity(act0)?'':' hidden'}><label for="post-distance">Distance <span class="field-optional">Optional</span></label>
        <div class="post-pair"><label class="post-unit"><input id="post-distance" name="distance" type="number" inputmode="decimal" min="0" max="500" step="0.01" placeholder="6.2" value="${miles0}"><span>miles</span></label></div>
        <p class="field-eg">For runs, walks, hikes and rides. Leave it blank if you did not track it.</p></div>
      <div class="field"><label for="post-description">How was it?</label>
        <textarea id="post-description" name="description" maxlength="400" placeholder="Share a little about your ritual.">${v(edit&&edit.description)}</textarea></div>
      <div class="field"><label for="post-photo">A photo <span class="field-optional">Optional</span></label>
        <div class="photo-drop" id="post-drop" data-has="${keepPhoto?1:0}">
          <input id="post-photo" type="file" accept="image/*" class="visually-hidden">
          <div class="photo-empty"><p class="photo-lede">Drag a photo here, or <button type="button" class="plain-link" id="post-pick">choose a file</button>.</p></div>
          <div class="photo-editor"><figure class="post-shot"><img id="post-preview" alt="Your photo"${keepPhoto?` src="${v(edit.photo)}"`:''}></figure>
            <p class="photo-swap"><button type="button" class="plain-link" id="post-repick">Choose another</button>
              <button type="button" class="plain-link" id="post-unpick">Remove</button></p></div>
        </div></div>
      ${`<fieldset class="interest-fieldset"><legend>Who you went with <span class="field-optional">Optional</span></legend>
        ${friends.length
          ? `<div class="check-grid">${friends.map(p=>
              `<label class="check-box"><input type="checkbox" name="withIds" value="${escapeHTML(p.id)}"${edit&&(edit.withIds||[]).includes(p.id)?' checked':''}><span>${escapeHTML(p.name)}</span></label>`).join('')}</div>`
          : '<p class="small">You can tag the people you have connected to. Connect with someone first and they appear here.</p>'}
      </fieldset>`}
      <p id="post-error" class="field-error" role="alert"></p>
      <div class="dialog-actions">${edit?'<button type="button" class="plain-link session-delete" id="post-delete">Delete this session</button>':''}<button class="button small" type="submit">${edit?'Save changes':'Post activity'}</button></div>
    </form>`,
   ()=>{
     const drop=$('#post-drop'), file=$('#post-photo'), prev=$('#post-preview');
     const take=async f=>{const d=await shrinkImage(f);
       if(!d){$('#post-error').textContent='That file could not be read as an image.';return;}
       postPhoto=d;keepPhoto=false;prev.src=d;drop.dataset.has='1';$('#post-error').textContent='';};
     $('#post-pick')?.addEventListener('click',()=>file.click());
     $('#post-repick')?.addEventListener('click',()=>file.click());
     $('#post-unpick')?.addEventListener('click',()=>{postPhoto='';keepPhoto=false;file.value='';drop.dataset.has='0';});
     file.addEventListener('change',()=>{if(file.files?.[0])take(file.files[0]);});
     ['dragenter','dragover'].forEach(t=>drop.addEventListener(t,e=>{e.preventDefault();drop.classList.add('is-over');}));
     ['dragleave','dragend'].forEach(t=>drop.addEventListener(t,e=>{
       if(t==='dragleave'&&drop.contains(e.relatedTarget))return;drop.classList.remove('is-over');}));
     drop.addEventListener('drop',e=>{e.preventDefault();drop.classList.remove('is-over');
       const f=e.dataTransfer?.files?.[0];if(f)take(f);});
     /* two taps, so a stray one cannot remove a session */
     $('#post-delete')?.addEventListener('click',async e=>{
       const b=e.currentTarget;
       if(b.dataset.armed!=='1'){b.dataset.armed='1';b.textContent='Tap again to delete';return;}
       b.disabled=true;b.textContent='Deleting…';
       const r=await dbDeleteSession(edit);
       if(r.error){b.disabled=false;b.dataset.armed='';b.textContent='Delete this session';$('#post-error').textContent=r.error.message;return;}
       save();closeModal();render(false);toast('Session deleted.');
     });
     /* miles appear once the activity is one that has them */
     const distField=$('#post-distance-field');
     $('#post-activity').addEventListener('input',e=>{distField.hidden=!isDistanceActivity(e.target.value);});
     $('#post-form').addEventListener('submit',e=>{
       e.preventDefault();
       const f=Object.fromEntries(new FormData(e.target));
       if(!String(f.title||'').trim())return;
       const minutes=Math.round((Number(f.hours)||0)*60+(Number(f.minutes)||0));
       if(minutes<1){$('#post-error').textContent='How long was it? Add hours, minutes or both.';return;}
       const miles=!distField.hidden&&Number(f.distance)>0?Math.round(Number(f.distance)*100)/100:0;
       if(edit){
         /* changed only if a new photo was chosen, or one it had was removed */
         const photoChanged=!!postPhoto||(!!edit.photo&&!keepPhoto);
         Object.assign(edit,{title:String(f.title).trim(),activity:String(f.activity||'').trim(),
           place:String(f.place||'').trim(),duration:minutes,distance:miles?`${miles} mi`:'',
           description:String(f.description||'').trim()});
         if(photoChanged&&!postPhoto){edit.photo='';edit.photoPath='';}
         /* tags of people no longer in your friends list are not shown, so they are kept */
         const before=[...(edit.withIds||[])], shown=friends.map(p=>p.id);
         const ticked=[...e.target.querySelectorAll('input[name="withIds"]:checked')].map(i=>i.value);
         const after=[...new Set([...ticked,...before.filter(id=>!shown.includes(id))])];
         const tagsChanged=after.length!==before.length||after.some(id=>!before.includes(id));
         if(tagsChanged){edit.withIds=after;edit.went=1+after.length;}
         if(typeof dbUpdateSession==='function')dbPush((async()=>{
           if(photoChanged&&postPhoto){
             const path=await dbUploadPhoto(postPhoto,'session');
             if(!path)return {error:{message:'The photo could not be uploaded.'}};
             edit.photoPath=path;edit.photo=await dbPhotoUrl(path);render(false);}
           const r=await dbUpdateSession(edit,{photoChanged});
           if(r.error||!tagsChanged)return r;
           return dbSetSessionTags(edit.id,before,after);
         })(),'those changes');
         if(photoChanged&&postPhoto)edit.photo=postPhoto;
         save();closeModal();render(false);toast('Session updated.');
         return;
       }
       const withIds=[...e.target.querySelectorAll('input[name="withIds"]:checked')].map(i=>i.value);
       state.posts.push({title:String(f.title).trim(),activity:String(f.activity||'').trim(),
         place:String(f.place||'').trim(),duration:minutes,distance:miles?`${miles} mi`:'',
         description:String(f.description||'').trim(),photo:postPhoto,withIds,
         went:1+withIds.length,date:new Date().toISOString(),
         fromPlan:pre?pre.id:null});
       if(pre)state.logged=[...(state.logged||[]),pre.id];
       if(typeof dbAddSession==='function'){
         /* upload first: the row should hold a path, not a megabyte of image */
         const post=state.posts[state.posts.length-1];
         dbPush((async()=>{
           if(postPhoto){const path=await dbUploadPhoto(postPhoto,'session');
             if(path){post.photo=path;post.photoPath=path;}}
           const r=await dbAddSession(post);
           /* keep the id, so the session can be edited without a reload */
           if(r&&r.data&&r.data.id)post.id=r.data.id;
           if(post.photo&&!/^data:/.test(post.photo))post.photo=await dbPhotoUrl(post.photo);
           render(false); return r;
         })(),'that session');
         if(pre)dbPush(dbRecordPlanAnswer({id:pre.id,title:pre.title,cat:pre.cat,place:pre.place,start:pre.start,dur:pre.dur}),'the answer');
       }
       save();closeModal();render(false);toast('Session added to your profile.');
     });
   });
}
/* The real privacy policy, replacing the preview notice that claimed nothing
   left the browser — untrue from the moment the database went in. Every claim
   below describes what the code actually does; if the code changes, this has
   to change with it. */
function privacyPage(){return `<article class="article-detail legal">
  <p class="eyebrow">VIRI</p>
  <h1>Your privacy</h1>
  <p class="legal-date">Last updated 25 December 2026</p>

  <h2>Who we are</h2>
  <p>VIRI (Vitality Ritual) is a service for finding people to work out with. It is run by Margaret Cole, in Washington, DC. You can reach us about anything on this page at <a href="mailto:info@vitalityritual.org">info@vitalityritual.org</a>, and we will give you a postal address if you ask for one.</p>
  <p>VIRI is not a company. It is run by one person, and that person is responsible for your data. If that changes, this page will say so.</p>

  <h2>What we collect</h2>
  <p><b>When you make an account:</b> your email address and a password. The password is stored hashed &mdash; we never see it and cannot recover it for you.</p> <p><b>Emails.</b> Apart from confirming your address and resetting a password, we send one kind of email: if you have notifications you have not yet seen in VIRI, a single summary a day, and nothing on a day when nothing new has happened. It names the person and the session, never what anyone wrote. You can switch it off in Settings, or with the link in any of the emails. If you subscribe to The VIRI Edit we also email you once to confirm that, and then once a week, on Sundays.</p>
  <p><b>Your profile.</b> Your name and the neighbourhood and city where you train are required. A photograph, a short bio, your college and year, and your industry are all optional. Your age is the one thing we require, because VIRI is for over-18s &mdash; but whether it appears on your profile is your choice, and it is off unless you turn it on. The activities you do and the times of week you usually train are what the search matches you on.</p>
  <p><b>What you do on VIRI:</b> sessions you log (activity, place, how long, how far, any note or photograph, the date, who you were with), classes you add to your plan, studios you save, people you connect with, and messages you send.</p>
  <p><b>Safety records:</b> if you report someone, we keep what you told us. If you block someone, we keep that too.</p>
  <p>Reports are read by the people who run VIRI. We can suspend an account, which hides the member and stops her signing in, or delete it. We record who took the action, when, and any note we made. A report about someone is kept after she leaves, because it is the record of what happened.</p>
  <p><b>If you subscribe to the VIRI edit</b> we keep your email address and the date you signed up, so we can send it to you. We also record whether you open each issue and which links you click, so we can see what is useful. This works through a tiny invisible image in the email and by routing links through links.vitalityritual.org. You can switch off image loading in your email app to avoid the open count. You do not need an account to subscribe, and subscribing does not make one. Every issue has an unsubscribe link, and you can ask us to remove you at any time.</p>
  <p>We count visits with <b>GoatCounter</b>, a privacy-friendly analytics service. It uses no cookies and does not identify you: it records which pages are read, which site sent the visitor, and general details such as browser, screen size and country. It does not store your IP address. There is no tracking pixel and no advertising network on this website (the newsletter is covered above). Nobody is following you around the internet on our behalf.</p>

  <h2>Who sees your sessions</h2>
  <p>Your sessions are visible to you and to your friends, and to nobody else. Friends can like a session, comment on it, and like or reply to each other&rsquo;s comments. You can delete any comment on your own sessions, and anyone can delete their own comments. Likes and comments are deleted when the session or the account is.</p>
  <p>When someone sends you a friend request or accepts yours, or a friend likes or comments on one of your sessions, replies to your comment, says you went somewhere together, adds one of your routines to their week, or asks for a guest pass you have offered, you get a notification inside VIRI.</p>

  <h2>Invites</h2>
  <p>You have a personal invite link. If someone joins or signs in through it, VIRI sends you a friend request from her and records that she came through your link; you decide whether to accept. If you join through a friend&rsquo;s link, the same happens the other way round.</p>
  <p>The people who run VIRI can see totals, such as how many members there are or how many sessions were logged this week. These are counts worked out by the database, not records about any one person.</p>

  <h2>Guest passes</h2>
  <p>If you offer a guest pass, it is visible to every member who is signed in to VIRI: your name and neighbourhood, the studio, the date, a rough time and any note you add. It is not visible to anyone who is not signed in. A member can ask you for it, and you decide. We keep the request and your answer until the pass or either account is deleted, or the date has long gone. VIRI does not provide, check or sell guest passes.</p>

  <h2>Why the optional fields matter</h2>
  <p>Your neighbourhood, your usual training times, the studios and gyms you save and the sessions you log together describe where you are likely to be, and when. That is the point of the product &mdash; it is how you find someone to train with &mdash; but it is genuinely sensitive, more so than it first appears.</p>
  <p>So every one of those fields is optional, and you can remove any of them at any time. Think about what you are comfortable with other members seeing before you fill them in.</p>

  <h2>Who else touches your data</h2>
  <p>We use five other companies to run VIRI. They handle data on our behalf and are not allowed to use it for anything else.</p>
  <ul>
    <li><b>Supabase</b> &mdash; the database, your login, and your photographs</li>
    <li><b>Resend</b> &mdash; sends your confirmation, password-reset and notification emails</li>
    <li><b>FormSubmit</b> &mdash; relays the contact form, city suggestions and report notifications to our inbox</li>
    <li><b>GitHub Pages</b> &mdash; serves this website</li>
    <li><b>GoatCounter</b> &mdash; counts page visits, without cookies</li>
  </ul>
  <p>The Explore map loads its tiles from OpenStreetMap. Draw Your Route loads its maps from OpenFreeMap and sends the line you draw to a routing service run by FOSSGIS, in Germany, to turn it into streets. If you post a score, your nickname and score are public. Links to studios, gyms and articles take you to other companies&rsquo; websites, which have their own policies.</p>
  <p><b>We do not sell your data, and we do not share it for advertising.</b> We would disclose information if the law required it, or to protect someone from harm.</p>

  <h2>Your photographs</h2>
  <p>Photographs are stored privately. They are not at a public address that can be guessed or passed around &mdash; each view is a link that expires. When you upload a photograph it is re-encoded, which strips embedded location data, so a picture taken at your gym does not carry your gym&rsquo;s coordinates into VIRI.</p>

  <h2>What you can do</h2>
  <p>In <a href="#/settings">Settings</a>, at any time, without asking us:</p>
  <ul>
    <li><b>Download my data</b> gives you one file containing everything VIRI holds about you, with your photographs inside it rather than as links that expire.</li>
    <li><b>Delete my account</b> removes your profile, sessions, goals, routines, guest passes and requests for them, plans, saved studios, messages, connections, comments, likes, notifications and photographs. It is immediate and we cannot undo it.</li>
  </ul>
  <p>Depending on where you live you may have further rights &mdash; to correct information, to object to how it is used, or to complain to a regulator. Write to us and we will help.</p>

  <h2>What we keep after you leave</h2>
  <p>When you delete your account, everything above goes immediately.</p>
  <p>One exception: if somebody reported you, that report stays. Letting an account deletion erase the record of harm done to another member would make reporting worthless. Reports <i>you</i> filed about other people are deleted with your account.</p>

  <h2>Age</h2>
  <p>VIRI is for adults. You must be 18 or over to make an account, and we do not knowingly keep data about anyone younger. If you believe someone under 18 has an account, write to us and we will remove it.</p>

  <h2>Security</h2>
  <p>Your password is hashed. Photographs are private and reachable only by expiring links. Access to every table is controlled at the database itself, so one member&rsquo;s account cannot read another&rsquo;s data even if something goes wrong in the app. No system is perfect, and we will tell you promptly if something happens that affects you.</p>

  <h2>Changes</h2>
  <p>If we change this page in a way that matters, we will tell you rather than quietly updating it.</p>
</article>`;}

/* Only the preview terms live here now; the privacy branch this function used
   to carry claimed nothing left the browser, which the database made untrue.
   It is gone rather than merely unrouted, so it cannot be revived by accident. */
/* The terms of service. Published without legal review, which Margaret decided
   knowingly — the open questions are recorded in terms-of-service-notes.md
   rather than here, because an inventory of a waiver's weak points is not
   something to hand the people it is meant to work against. */
function termsPage(){return `<article class="article-detail legal">
  <p class="eyebrow">VIRI</p>
  <h1>Terms of service</h1>
  <p class="legal-date">Last updated 5 October 2026</p>

  <p class="legal-lede">VIRI helps you find people to exercise with. We do not check who those people are. Meeting someone from VIRI is your decision and your risk, exactly as it would be if you met them at the gym without us. Please read <a href="#terms-meeting">Meeting other members</a> &mdash; it is the most important part of this page.</p>

  <h2>1. Who you are agreeing with</h2>
  <p>VIRI (Vitality Ritual) is run by Margaret Cole in Washington, DC. &ldquo;We&rdquo; and &ldquo;us&rdquo; mean her. &ldquo;You&rdquo; means you.</p>
  <p>By making an account you accept these terms. If you do not accept them, do not make an account.</p>

  <h2>2. You must be 18</h2>
  <p>VIRI is for adults. You must be 18 or over. We ask your age when you join, and accounts we believe belong to someone under 18 are removed.</p>

  <h2>3. Who can join</h2>
  <p>VIRI is for women. Trans women are women.</p>
  <p>We do not verify this. We ask you to confirm it honestly when you join, and we remove accounts that we believe do not belong here.</p>

  <h2>4. Your account</h2>
  <p>Give us accurate information, and keep it accurate. Choose a password you do not use elsewhere, and keep it to yourself. What happens on your account is your responsibility.</p>
  <p>One person, one account. Do not make an account for anybody else, and do not pretend to be someone you are not.</p>

  <h2>5. What VIRI is, and what it is not</h2>
  <p>VIRI shows you other members whose activities and training times overlap with yours, and lets you talk to them. That is all it is.</p>
  <p><b>We do not check who anybody is.</b> There is no identity verification, no background check, no vetting, and no screening of any kind. We do not confirm that a name is real, that a photograph is of the person using the account, or that anything written on a profile is true.</p>
  <p>We are not a party to anything you arrange with another member. We do not supervise meetings, we are not present at them, and we are not responsible for what members do.</p>
  <p><b>Guest passes.</b> Members can offer guest passes they will not use, and ask each other for them. VIRI does not provide, check, hold or sell any pass, and cannot promise that a studio will honour one. Whether a pass is given, and how, is between the two members, and the studio’s own rules apply.</p>
  <p>We also do not run the studios or classes listed on VIRI, and we are not affiliated with them unless we say so. Check schedules, prices and requirements with the studio itself.</p>

  <h2 id="terms-meeting">6. Meeting other members</h2>
  <p><b>This is the part that matters.</b></p>
  <p>VIRI exists so you can meet people in person. That carries real risk. The people you meet are strangers, we have not checked them, and we cannot protect you from them.</p>
  <p><b>You decide whether to meet someone, and you accept the risk of doing so.</b> You are responsible for your own safety, and for deciding what information to share and with whom.</p>
  <p>Some things worth doing, every time:</p>
  <ul>
    <li>Meet in public, in a class or a studio, not somewhere private</li>
    <li>Tell someone you trust where you are going and who you are meeting</li>
    <li>Make your own way there and back</li>
    <li>Leave if you feel uncomfortable &mdash; you never owe anyone an explanation</li>
    <li>If you are in danger, contact the emergency services, not us</li>
  </ul>
  <p>Think carefully before putting your neighbourhood, your regular training times and the studios you attend on your profile. Together they describe where you can be found, and when. Every one of those fields is optional.</p>
  <p>You can <b>block</b> anyone, which stops them messaging you or sending you a request, and <b>report</b> anyone to us.</p>
  <p>We read every report. Reports about harassment, about feeling unsafe with someone, or about somebody pretending to be who they are not, are read <b>every day</b>. Everything else we aim to act on within two business days. We cannot undo harm that has already happened.</p>
  <p><b>If you are in danger, contact the emergency services.</b> We are not an emergency service, we are not monitoring VIRI around the clock, and we cannot respond like one.</p>

  <h2>7. What you post</h2>
  <p>Your sessions, photographs, bio and messages remain yours. By posting them you give us permission to store and display them on VIRI so the product can work &mdash; nothing more. We do not sell your content and we do not use it to advertise.</p>
  <p>Only post photographs you took or have the right to use, and do not post pictures of other people without their agreement.</p>

  <h2>8. How to behave</h2>
  <p>Do not:</p>
  <ul>
    <li>harass, threaten, stalk or intimidate anybody</li>
    <li>post anything sexual, violent, hateful or discriminatory</li>
    <li>pretend to be someone else, or lie about who you are</li>
    <li>use VIRI to advertise, recruit, sell or promote anything, which includes charging for a guest pass</li>
    <li>collect other members&rsquo; information, or share it outside VIRI</li>
    <li>use VIRI to arrange anything illegal</li>
    <li>try to break, overload or get around the security of the service</li>
  </ul>
  <p>Comments and messages are held to the same rules as everything else here: no harassment, no threats, nothing that outs or endangers someone. Report anything that crosses the line.</p>
  <p>Members who do these things lose their accounts.</p>

  <h2>9. Ending things</h2>
  <p>You can delete your account at any time in <a href="#/settings">Settings</a>. It is immediate.</p>
  <p>We can suspend or remove an account at any time, with or without warning, if we believe someone has broken these terms or is a risk to other members. We will usually explain, but when someone&rsquo;s safety is involved we may act first.</p>

  <h2>10. VIRI is provided as it is</h2>
  <p>VIRI is free, and it is provided as it is, with no promises. We do not guarantee that it will work, that it will be available, that anything on it is accurate, or that you will meet anyone.</p>
  <p>To the fullest extent the law allows, we exclude all warranties, express or implied.</p>

  <h2>11. What we are liable for</h2>
  <p>To the fullest extent the law allows, we are not liable for anything that happens between you and another member, including anything that happens when you meet in person. We are not liable for indirect or consequential loss, for lost data, or for the conduct of anyone else using VIRI.</p>
  <p>Where liability cannot lawfully be excluded, it is limited to one hundred US dollars.</p>
  <p>Nothing here excludes liability for our own fraud, for gross negligence or wilful misconduct, or for anything else that cannot lawfully be limited.</p>

  <h2>12. If you cause us a problem</h2>
  <p>If somebody brings a claim against us because of something you did on VIRI or something you did to another member, you agree to cover our reasonable costs in dealing with it.</p>

  <h2>13. Changes</h2>
  <p>We may change these terms. If a change matters, we will tell you before it takes effect. Continuing to use VIRI after that means you accept the new version.</p>

  <h2>14. Law</h2>
  <p>These terms are governed by the law of the District of Columbia, and any dispute belongs in the courts of the District of Columbia.</p>
  <p>If any part of this page turns out to be unenforceable, the rest still stands.</p>

  <h2>15. Talking to us</h2>
  <p><a href="mailto:info@vitalityritual.org">info@vitalityritual.org</a>. We will give you a postal address if you ask.</p>
</article>`;}
function notFound(){return `<section class="section wrap"><h1>Let’s find your way back.</h1><p style="margin:25px 0">This page isn’t part of your circle just yet.</p>${button('Back to VIRI','#/')}</section>`;}
function initWordmark(){
  const mark=$('#mark');
  if(!mark||mark.dataset.built)return;
  mark.dataset.built='1';
  $$('.mark-word',mark).forEach(word=>{
    const keep=Number(word.dataset.keep||0);
    const letters=[...word.textContent];
    word.textContent='';
    letters.forEach((ch,i)=>{
      const span=document.createElement('span');
      span.className='mark-letter '+(i<keep?'is-kept':'is-drop');
      span.textContent=ch;
      word.appendChild(span);
    });
  });
  if(matchMedia('(prefers-reduced-motion: reduce)').matches){mark.classList.add('is-merged');return;}
  requestAnimationFrame(()=>{
    $$('.mark-letter',mark).forEach(el=>{el.style.width=el.getBoundingClientRect().width+'px';});
    requestAnimationFrame(()=>{
      setTimeout(()=>{
        mark.classList.add('is-animating');
        setTimeout(()=>mark.classList.add('is-merged'),1500);
      },700);
    });
  });
}
/* Split a heading into word-level masks so it can rise from behind an edge. */
function maskText(el){
  if(!el||el.dataset.masked)return;
  el.dataset.masked='1';
  const out=document.createDocumentFragment();
  let i=0;
  const pushWord=(node)=>{
    const wrap=document.createElement('span');
    wrap.className='ml';
    const inner=document.createElement('span');
    inner.className='mi';
    inner.style.transitionDelay=(i++*55)+'ms';
    inner.appendChild(node);
    wrap.appendChild(inner);
    out.appendChild(wrap);
    out.appendChild(document.createTextNode(' '));
  };
  [...el.childNodes].forEach(node=>{
    if(node.nodeType===3){
      node.textContent.split(/\s+/).filter(Boolean).forEach(w=>pushWord(document.createTextNode(w)));
    } else if(node.nodeName==='BR'){
      out.appendChild(document.createElement('br'));
    } else {
      pushWord(node.cloneNode(true));
    }
  });
  el.innerHTML='';
  el.appendChild(out);
  el.classList.add('is-masked');
  /* headings that sit outside a scroll-reveal wrapper play on load */
  if(!el.closest('[data-reveal]')) requestAnimationFrame(()=>requestAnimationFrame(()=>el.classList.add('is-shown')));
}
const MASK_SELECTOR='.section-title,.statement h2,.feature-panel h2,.feature-copy h2,.page-head h1,.about-hero h1,.join-inner h2,.longevity-inner h2,.longevity-title,.about-story h2,.article-detail h1,.testimonial blockquote,.auth-form h1,.auth-image h2';

function initPageMotion(){
  $$(MASK_SELECTOR).forEach(maskText);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
  $$('.film-hero video, .about-hero video').forEach(v=>{
    const b=$(`[data-action="video-toggle"][data-video="${v.id}"]`)||$('.video-toggle');
    const sync=()=>{b.innerHTML=v.paused?'▶ <span>Play film</span>':'Ⅱ <span>Pause film</span>';b.setAttribute('aria-label',v.paused?'Play background video':'Pause background video');};
    v.addEventListener('play',sync);v.addEventListener('pause',sync);sync();
  });
  if(reduced||typeof IntersectionObserver==='undefined')return;
  const targets=$$('[data-reveal]');
  revealObserver=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('is-revealed');revealObserver.unobserve(entry.target);}}),{threshold:.08,rootMargin:'0px 0px -30px 0px'});
  targets.forEach(el=>{el.classList.add('will-reveal');revealObserver.observe(el);});
}
/* GUIDE-2027:start (written by guide-2027/build-article.py) */
/* ===================== 2027 guide: word generator + table of contents =====================
   Mounted into #wordgen-tool and #guide-toc on the ultimate-guide-2027 article. The article body already holds a
   plain picture of each (that is what Substack imports); this replaces them. Kept words stay in this browser. */
const WORDGEN=(()=>{
/* ---------- the word bank ----------
   t = tags a word answers to. Three question sets feed it:
   areas (what matters most), verbs (what you want more of), feelings (how you want to feel). */
const AREAS=[['health','Health'],['career','Career'],['money','Money'],['relationships','Relationships'],['learning','Learning'],['fun','Fun']];
const VERBS=[['rest','Rest'],['create','Creating'],['move','Moving'],['save','Saving'],['connect','Connecting'],['learn','Learning new things'],['finish','Finishing'],['simplify','Simplifying'],['start','Starting'],['decline','Saying no'],['play','Playing'],['build','Building']];
const FEELS=[['calm','Calm'],['confident','Confident'],['energized','Energized'],['free','Free'],['grounded','Grounded'],['focused','Focused'],['playful','Playful'],['brave','Brave'],['soft','Soft'],['organized','Organized'],['light','Light'],['abundant','Abundant']];
const BANK=[
 ['Rest','Permission to stop earning your downtime.','health rest calm soft'],
 ['Ease','Doing things the simpler way, on purpose.','simplify calm light free career'],
 ['Enough','Knowing that what you have, and what you’ve done, counts.','money simplify calm grounded abundant'],
 ['Courage','Doing it while you’re still a little scared.','start brave confident career relationships'],
 ['Consistency','Small and steady beats big and rare.','build finish grounded focused health career'],
 ['Bold','Taking up more space and asking for more.','start brave confident career'],
 ['Gentle','Talking to yourself like someone you love.','soft calm rest health relationships'],
 ['Focus','Fewer things, done properly.','focused simplify finish career learning'],
 ['Play','Making room for things with no point.','play playful fun light free'],
 ['Bloom','Growing at your own pace, in your own season.','learn create soft abundant health learning'],
 ['Rooted','Staying steady while everything around you moves.','grounded calm build health relationships'],
 ['Spark','Following whatever lights you up.','create energized playful fun learning'],
 ['Clarity','Knowing what you want and saying it plainly.','focused confident simplify career money'],
 ['Abundance','Expecting more good, not just less bad.','abundant money free light'],
 ['Build','One brick at a time.','build career money finish organized'],
 ['Finish','Closing the loops you keep leaving open.','finish organized focused career learning'],
 ['Begin','Starting before you feel ready.','start brave energized career learning'],
 ['Simplify','Less on the list, more in your day.','simplify calm organized light money'],
 ['Connect','Showing up for the people who matter.','connect relationships soft playful'],
 ['Present','Being where your feet are.','grounded calm relationships health fun'],
 ['Glow','Feeling good in your own skin.','health confident energized soft'],
 ['Strong','A body and a mind that can carry you.','move health confident build'],
 ['Move','Letting your body lead more often.','move health energized free'],
 ['Nourish','Feeding yourself well, in every sense.','health soft grounded abundant'],
 ['Balance','Room for work, rest, and everything in between.','rest health calm grounded career'],
 ['Intentional','Choosing on purpose, not by default.','focused organized simplify money career'],
 ['Curious','Asking more questions than you answer.','learn playful free learning'],
 ['Explore','Going somewhere new, big or small.','learn fun free playful energized'],
 ['Adventure','Saying yes to what scares and thrills you.','fun brave free energized'],
 ['Joy','Counting the good stuff, and making more of it.','fun playful light abundant'],
 ['Freedom','Fewer shoulds, more choices.','free decline light money'],
 ['Boundaries','Saying no without writing a speech.','decline confident relationships career grounded'],
 ['Release','Letting go of what’s already finished with you.','decline simplify light free soft'],
 ['Trust','Believing it can work out.','calm brave relationships grounded'],
 ['Patience','Letting good things take their time.','calm build grounded soft money'],
 ['Discipline','Doing it when you don’t feel like it.','build focused finish organized health'],
 ['Momentum','One win leading to the next.','energized build start finish career'],
 ['Thrive','Wanting more than just getting by.','energized abundant confident career health'],
 ['Wealth','Building something that outlasts the paycheck.','save money build abundant organized'],
 ['Secure','Enough saved to sleep well.','save money calm grounded organized'],
 ['Invest','Putting time and money where you want things to grow.','save money learn learning build career'],
 ['Declutter','Clearing space, inside and out.','simplify organized light calm'],
 ['Create','Making things for no reason but wanting to.','create playful free fun learning'],
 ['Soft','Being kind to yourself without making it a project.','soft rest calm health'],
 ['Kind','To other people, and to yourself.','relationships soft connect calm'],
 ['Steady','Showing up even when it isn’t exciting.','build grounded health career focused finish'],
 ['Lighten','Taking things a little less seriously.','light playful rest calm fun'],
 ['Choose','Making the decision and moving on.','decline confident focused career relationships'],
 ['Open','To people, plans, and surprises.','connect relationships free playful brave'],
 ['Shine','Letting yourself be seen.','confident brave career energized'],
 ['Home','Making your space feel like yours.','simplify organized rest soft fun'],
 ['Becoming','Not who you should be, but who you’re turning into.','learning brave soft grounded learn'],
 ['Alive','Feeling it all, on an ordinary day.','energized playful move fun'],
 ['Savor','Slowing down enough to enjoy it.','rest calm fun relationships grounded'],
 ['Reset','Starting over any day, not just January.','start rest calm simplify'],
 ['Leap','Taking the jump you keep looking at.','start brave career energized'],
 ['Worthy','Not having to earn the good things.','confident soft abundant relationships money'],
 ['Wild','A little less planned, a little more you.','free playful brave fun energized'],
 ['Whole','All of you, not just the productive part.','soft grounded rest health relationships'],
].map(([w,m,t])=>({w,m,t:t.split(' ')}));

const KEY='viri-2027-word-v1';
const COLORS=[['#8C3B2E','#f4efe8'],['#5a4433','#f4efe8'],['#63554a','#f4efe8'],['#73301F','#f4efe8'],['#4a392d','#f4efe8']];


function mount(root){
  const pick={areas:new Set(),verbs:new Set(),feels:new Set()};
  let shown=[],cur=null,colorI=0,kept=[];
  try{kept=JSON.parse(localStorage.getItem(KEY)||'[]')}catch(e){}
  const chips=(grp,list)=>list.map(([k,l])=>`<li><button type="button" class="chip" data-g="${grp}" data-k="${k}" aria-pressed="false">${l}</button></li>`).join('');
  root.innerHTML=`
  <p class="script">need some help?</p>
  <p class="wg-h">Find your <em>2027 word</em></p>
  <p class="lede">Answer as many or as few as you like. We’ll suggest a word. Don’t love it? Ask for another one until one feels right.</p>
  <fieldset><legend>What matters most to you right now?<small>Pick any</small></legend><ul class="chips">${chips('areas',AREAS)}</ul></fieldset>
  <fieldset><legend>What do you want more of next year?<small>Pick any</small></legend><ul class="chips">${chips('verbs',VERBS)}</ul></fieldset>
  <fieldset><legend>How do you want to feel?<small>Pick any</small></legend><ul class="chips">${chips('feels',FEELS)}</ul></fieldset>
  <div class="go"><button type="button" class="btn primary" id="wg-go" disabled>Find my word</button><span class="hint" id="wg-hint">Pick at least one above</span></div>
  <div class="result" id="wg-result" hidden></div>
  <section class="kept" id="wg-kept" hidden><p class="wg-k">Words you’ve kept</p><p>Come back to these whenever you like. They stay on this device and go nowhere else.</p><ul id="wg-kept-list"></ul></section>
  <p class="fine">Nothing you pick is sent anywhere.</p>
  <div class="sr" aria-live="polite" id="wg-live"></div>`;
  const q=s=>root.querySelector(s);
  const go=q('#wg-go'),hint=q('#wg-hint'),res=q('#wg-result'),keptEl=q('#wg-kept'),keptList=q('#wg-kept-list'),live=q('#wg-live');
  const total=()=>pick.areas.size+pick.verbs.size+pick.feels.size;
  function sync(){const n=total();go.disabled=n===0;hint.textContent=n?`${n} picked`:'Pick at least one above'}
  root.addEventListener('click',e=>{
    const c=e.target.closest('.chip');
    if(c){const s=pick[c.dataset.g];const on=c.getAttribute('aria-pressed')!=='true';c.setAttribute('aria-pressed',on);on?s.add(c.dataset.k):s.delete(c.dataset.k);shown=[];sync()}
  });
  function score(it){let n=0;for(const g of Object.values(pick))for(const k of g)if(it.t.includes(k))n++;return n}
  function choose(){
    let pool=BANK.map(it=>({it,s:score(it)}));
    const best=Math.max(...pool.map(p=>p.s));
    // everything within one point of the best match is a fair suggestion; skip the ones already shown
    let ok=pool.filter(p=>p.s>=Math.max(1,best-1)&&!shown.includes(p.it.w));
    if(!ok.length){shown=[];ok=pool.filter(p=>p.s>=Math.max(1,best-1))}
    if(!ok.length)ok=pool;
    // weight the strongest matches a little more
    const bag=[];ok.forEach(p=>{for(let i=0;i<(p.s===best?3:1);i++)bag.push(p.it)});
    return bag[Math.floor(Math.random()*bag.length)];
  }
  function show(it){
    cur=it;shown.push(it.w);colorI=(colorI+1)%COLORS.length;
    const [bg,fg]=COLORS[colorI];
    const isKept=kept.some(k=>k.w===it.w);
    res.hidden=false;
    res.innerHTML=`<div class="wcard" id="wg-card" style="background:${bg};color:${fg}"><div class="s">your 2027 word</div><div class="w">${it.w}</div><p class="m">${it.m}</p><div class="v">The VIRI Edit</div></div>
    <div class="acts"><button type="button" class="btn primary" id="wg-again">Another word</button><button type="button" class="btn" id="wg-keep" aria-pressed="${isKept}">${isKept?'Kept':'Keep this word'}</button><button type="button" class="btn" id="wg-save">Save as image</button></div>
    <p class="check">Does it fit? Hold it up to your three themes. If it feels a little exciting, and something you’d say to yourself on a hard day, it’s the one.</p>`;
    live.textContent=`Suggested word: ${it.w}. ${it.m}`;
    q('#wg-again').onclick=()=>show(choose());
    q('#wg-keep').onclick=keep;
    q('#wg-save').onclick=()=>saveImage(it,bg,fg);
  }
  go.onclick=()=>{shown=[];show(choose());res.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'nearest'})};
  function keep(){
    if(!cur)return;
    const i=kept.findIndex(k=>k.w===cur.w);
    if(i>-1)kept.splice(i,1);else kept.push({w:cur.w,m:cur.m});
    try{localStorage.setItem(KEY,JSON.stringify(kept))}catch(e){}
    const b=q('#wg-keep');const on=i<0;b.setAttribute('aria-pressed',on);b.textContent=on?'Kept':'Keep this word';
    renderKept();
  }
  function renderKept(){
    keptEl.hidden=!kept.length;
    keptList.innerHTML=kept.map((k,i)=>`<li><span>${k.w}</span><small>${k.m}</small><button type="button" data-rm="${i}" aria-label="Remove ${k.w}">Remove</button></li>`).join('');
  }
  keptList.addEventListener('click',e=>{
    const b=e.target.closest('[data-rm]');if(!b)return;
    kept.splice(+b.dataset.rm,1);try{localStorage.setItem(KEY,JSON.stringify(kept))}catch(e){}
    renderKept();const kb=q('#wg-keep');if(kb&&cur){const on=kept.some(k=>k.w===cur.w);kb.setAttribute('aria-pressed',on);kb.textContent=on?'Kept':'Keep this word'}
  });
  // "Save as image": a 1080x1350 card drawn on a canvas, for a story or a screenshot-free share
  async function saveImage(it,bg,fg){
    try{
      await Promise.all([document.fonts.load("italic 120px 'Bodoni Moda'"),document.fonts.load("80px 'Mea Culpa'"),document.fonts.load("22px Jost")]);
      const W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;const x=c.getContext('2d');
      x.fillStyle=bg;x.fillRect(0,0,W,H);
      x.strokeStyle=fg;x.globalAlpha=.4;x.lineWidth=2;x.strokeRect(54,54,W-108,H-108);x.globalAlpha=1;
      x.fillStyle=fg;x.textAlign='center';
      x.font="96px 'Mea Culpa'";x.fillText('my 2027 word',W/2,330);
      let size=280;x.font=`italic ${size}px 'Bodoni Moda'`;
      while(x.measureText(it.w).width>W-220&&size>80){size-=8;x.font=`italic ${size}px 'Bodoni Moda'`}
      x.fillText(it.w,W/2,H/2+size*.28);
      // meaning, wrapped
      x.font="34px Jost";const words=it.m.split(' ');let line='',y=H/2+size*.28+110;const lines=[];
      for(const w of words){const t=line?line+' '+w:w;if(x.measureText(t).width>W-340&&line){lines.push(line);line=w}else line=t}
      lines.push(line);x.globalAlpha=.95;lines.forEach((l,i)=>x.fillText(l,W/2,y+i*50));x.globalAlpha=.8;
      x.font="500 24px Jost";x.letterSpacing='8px';x.fillText('THE VIRI EDIT',W/2+4,H-120);x.letterSpacing='0px';
      const blob=await new Promise(r=>c.toBlob(r,'image/png'));
      const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`my-2027-word-${it.w.toLowerCase()}.png`;document.body.appendChild(a);a.click();a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
    }catch(e){live.textContent='Could not save the image. A screenshot of the card works too.'}
  }
  renderKept();sync();
}
return{mount};
})();

const GUIDE_TOC=(()=>{
const ITEMS=[['Look back before you leap forward','Reflect on what 2026 actually was'],['Choose your themes and your word','Three themes, one word'],['Goal setting that survives a bad week','One or two goals per theme'],['Build your 2027 vision board','Pinterest first, then a real board'],['Habits and systems','Triggers, trackers and a weekly reset'],['Your 2027 calendar','Milestones, start dates and rest'],['The “not doing” list','Three to five things to let go of'],['My 2027, as an example','The whole process, with a real plan'],['Start this week','Four small things before the week is out']];
function mount(root){
  root.innerHTML=`<p class="gt-s">inside</p><p class="gt-h">Your 2027 guide, in <em>nine steps</em></p><ol>${ITEMS.map((it,i)=>`<li><a href="#step-${i+1}" data-step="step-${i+1}"><span class="gt-n">${i+1}</span><span class="gt-t">${it[0]}</span></a></li>`).join('')}</ol><p class="gt-f">Do them in order or skip around</p>`;
  root.addEventListener('click',e=>{const a=e.target.closest('a[data-step]');if(!a)return;e.preventDefault();const t=document.getElementById(a.dataset.step);if(t)t.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth',block:'start'});});
}
return{mount};
})();
/* GUIDE-2027:end */
/* ===================== Pick a Card (December reflection) =====================
   Mounted into #pick-tool on the pick-a-card article. The article body already holds a plain
   three-round version (that is what Substack imports); this replaces it with five cards you can
   turn over. Kept cards and notes live only in this browser (localStorage). */
const PICK=(()=>{
const DECK={
  light:['What’s the best thing you ate this year?','What song was the soundtrack to your year?','What was the best movie or TV show you watched this year?','What’s one small thing that made you feel put together?','What’s a purchase you’re glad you made?','Which day this year would you relive?','What’s your most-worn item of clothing this year?','What’s the best advice you got?'],
  medium:['What are you proud of that nobody noticed?','What did you say yes to that you’re glad about?','What did you say no to that you’re glad about?','What’s something you’re finally letting go of?','Who made your year better?','What did you do this year that past you would be surprised by?','What’s one habit you developed that you love?','What felt hard this year that you’re better at now?'],
  deeper:['What do you want more of next year?','What do you want less of next year?','What’s one thing you wish you knew on January 1st of 2026?','What would need to happen for December to be a “successful” month?','What are you still carrying that you could put down?','When did you feel most like yourself this year?','What’s something you’re looking forward to in the next year, even just a little bit?','What does a good life look like for you right now?']
};
const LABEL={light:'Light',medium:'Medium',deeper:'Deeper'};
const INK='#3b322a',CREAM='#f4efe8',EL='rgba(59,50,42,.16)',ED='rgba(244,239,232,.18)';
const PAL={
  all:[['#8C3B2E',CREAM,'transparent'],['#5a4433',CREAM,'transparent'],['#7d6d60',CREAM,'transparent'],['#c9bcae',INK,'transparent'],['#fbf9f5',INK,EL]],
  light:[['#fbf9f5',INK,EL],['#e6bfb3',INK,EL],['#dccbb2',INK,EL],['#c9a68f',INK,EL],['#b9aea2',INK,EL]],
  medium:[['#bfb1a3',INK,'transparent'],['#a8998a',INK,'transparent'],['#8f7f71',CREAM,'transparent'],['#7d6d60',CREAM,'transparent'],['#63554a',CREAM,'transparent']],
  deeper:[['#8C3B2E',CREAM,ED],['#73301F',CREAM,ED],['#5a4433',CREAM,ED],['#4a392d',CREAM,ED],['#3b322a',CREAM,ED]]
};
const KKEY='viri-kept-cards-v1';
function mount(root){
  root.classList.add('pk');
  root.innerHTML=`<ul class="pk-chips" aria-label="Choose a deck">${['all','light','medium','deeper'].map((m,i)=>`<li><button type="button" class="pk-chip" data-mood="${m}" aria-pressed="${i===0}">${m==='all'?'Any':LABEL[m]}</button></li>`).join('')}</ul>
  <div class="pk-spread" id="pk-spread"></div>
  <div class="pk-under"><button type="button" class="pk-again" id="pk-again">Pick one for me</button><button type="button" class="pk-keep" id="pk-keep" aria-pressed="false" hidden>Keep this card</button><span class="pk-hint" id="pk-hint">Pick one</span><button type="button" class="pk-browse" id="pk-browse" aria-expanded="false">Browse all 24 cards</button></div>
  <div class="pk-all" id="pk-all" hidden></div>
  <section class="pk-kept-wrap" id="pk-kept-wrap" hidden><h3>Your kept cards</h3><p class="pk-note">Come back to these whenever you like. Anything you write stays on this device and goes nowhere else.</p><div class="pk-kept" id="pk-kept"></div></section>
  <p class="pk-fine">Your cards and notes are saved only in this browser.</p><div class="pk-sr" aria-live="polite" id="pk-live"></div>`;
  const q=s=>root.querySelector(s);
  const spread=q('#pk-spread'),hint=q('#pk-hint'),live=q('#pk-live'),again=q('#pk-again'),keepBtn=q('#pk-keep'),keptWrap=q('#pk-kept-wrap'),keptEl=q('#pk-kept'),allEl=q('#pk-all'),browse=q('#pk-browse');
  const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  let mood='all',queue=[],picked=false,timer=null,current=null,kept=[];
  try{kept=JSON.parse(localStorage.getItem(KKEY)||'[]');if(!Array.isArray(kept))kept=[];}catch(e){kept=[];}
  const saveKept=()=>{try{localStorage.setItem(KKEY,JSON.stringify(kept));}catch(e){}};
  const isKept=t=>kept.some(k=>k.t===t);
  const cards=[0,1,2,3,4].map(i=>{
    const d=document.createElement('div');d.className='pk-card';
    d.innerHTML=`<button type="button" class="pk-inner" aria-label="Card ${i+1} of 5, face down"><span class="pk-face pk-back"><span class="pk-mark"><b>VIRI</b><span>pick a card</span></span></span><span class="pk-face pk-front"><span class="pk-mood"></span><span class="pk-prompt"></span><span class="pk-sig">viri</span></span></button>`;
    d.querySelector('.pk-inner').addEventListener('click',()=>pick(i));
    spread.appendChild(d);return d;
  });
  const pool=()=>(mood==='all'?Object.keys(DECK):[mood]).flatMap(k=>DECK[k].map(t=>({t,k})));
  const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
  const draw=()=>{if(queue.length<1)queue=shuffle(pool());return queue.pop();};
  function paint(){cards.forEach((c,i)=>{const p=PAL[mood][i];c.style.setProperty('--c',p[0]);c.style.setProperty('--t',p[1]);c.style.setProperty('--e',p[2]);});}
  function assign(){const used=new Set();cards.forEach(c=>{let x=draw(),g=0;while(used.has(x.t)&&g++<60)x=draw();used.add(x.t);c.querySelector('.pk-prompt').textContent=x.t;c.querySelector('.pk-mood').textContent=LABEL[x.k];c.dataset.text=x.t;c.dataset.mood=x.k;});}
  function syncKeep(){if(!current){keepBtn.hidden=true;return;}keepBtn.hidden=false;const on=isKept(current.t);keepBtn.setAttribute('aria-pressed',on?'true':'false');keepBtn.textContent=on?'Kept · tap to remove':'Keep this card';}
  function renderKept(){
    keptWrap.hidden=!kept.length;keptEl.textContent='';
    kept.forEach(k=>{
      const d=document.createElement('div');d.className='pk-k';d.style.cssText='--c:'+(k.bg||'#7d6d60')+';--t:'+(k.fg||CREAM)+';--e:'+(k.e||'transparent');
      const m=document.createElement('span');m.className='pk-kmood';m.textContent=LABEL[k.k]||'';
      const p=document.createElement('p');p.className='pk-kprompt';p.textContent=k.t;
      const ta=document.createElement('textarea');ta.placeholder='Write whatever comes up…';ta.value=k.note||'';ta.setAttribute('aria-label','Your notes on: '+k.t);
      ta.addEventListener('input',()=>{k.note=ta.value;saveKept();});
      const rm=document.createElement('button');rm.type='button';rm.className='pk-rm';rm.textContent='Let this one go';
      rm.addEventListener('click',()=>{kept=kept.filter(x=>x.t!==k.t);saveKept();renderKept();syncKeep();syncAll();});
      d.append(m,p,ta,rm);keptEl.appendChild(d);
    });
  }
  function deal(){
    clearTimeout(timer);const was=picked;picked=false;
    cards.forEach(c=>{c.classList.remove('chosen');const b=c.querySelector('.pk-inner');b.classList.remove('flipped');b.tabIndex=0;});
    spread.classList.remove('picked');
    timer=setTimeout(assign,was&&!reduce?650:0);
    hint.textContent='Pick one';again.textContent='Pick one for me';current=null;syncKeep();
  }
  function pick(i){
    if(picked)return;picked=true;
    const c=cards[i];c.classList.add('chosen');spread.classList.add('picked');
    cards.forEach((x,j)=>{if(j!==i){x.querySelector('.pk-inner').tabIndex=-1;if(x.dataset.text&&!queue.some(y=>y.t===x.dataset.text))queue.unshift({t:x.dataset.text,k:x.dataset.mood});}});
    const cs=getComputedStyle(c);
    current={t:c.dataset.text,k:c.dataset.mood,bg:cs.getPropertyValue('--c').trim(),fg:cs.getPropertyValue('--t').trim(),e:cs.getPropertyValue('--e').trim()};
    timer=setTimeout(()=>{c.querySelector('.pk-inner').classList.add('flipped');live.textContent=c.dataset.text;syncKeep();},reduce?0:450);
    hint.textContent='';again.textContent='Pick again';
  }
  keepBtn.addEventListener('click',()=>{
    if(!current)return;
    if(isKept(current.t))kept=kept.filter(k=>k.t!==current.t);else kept.push({t:current.t,k:current.k,bg:current.bg,fg:current.fg,e:current.e,note:''});
    saveKept();renderKept();syncKeep();syncAll();
  });
  again.addEventListener('click',()=>{if(picked)deal();else pick(Math.floor(Math.random()*cards.length));});
  root.querySelectorAll('.pk-chip').forEach(b=>b.addEventListener('click',()=>{
    mood=b.dataset.mood;queue=[];
    root.querySelectorAll('.pk-chip').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
    paint();deal();
  }));
  function syncAll(){allEl.querySelectorAll('.pk-minikeep').forEach(b=>{const on=isKept(b.dataset.t);b.textContent=on?'Kept':'Keep';b.setAttribute('aria-pressed',on?'true':'false');});}
  function buildAll(){
    allEl.textContent='';
    ['light','medium','deeper'].forEach(k=>{
      const sec=document.createElement('section');
      const h=document.createElement('h3');h.className='pk-alltitle';h.textContent=LABEL[k];sec.appendChild(h);
      const g=document.createElement('div');g.className='pk-grid';
      DECK[k].forEach((t,i)=>{
        const p=PAL[k][i%5];
        const w=document.createElement('div');w.className='pk-cw';
        w.innerHTML='<div class="pk-mini" style="--c:'+p[0]+';--t:'+p[1]+';--e:'+p[2]+'"><span class="pk-mood"></span><span class="pk-miniq"></span><button type="button" class="pk-minikeep"></button></div>';
        w.querySelector('.pk-mood').textContent=LABEL[k]+' '+(i+1);
        w.querySelector('.pk-miniq').textContent=t;
        const kb=w.querySelector('.pk-minikeep');kb.dataset.t=t;
        kb.addEventListener('click',()=>{
          if(isKept(t))kept=kept.filter(x=>x.t!==t);else kept.push({t,k,bg:p[0],fg:p[1],e:p[2],note:''});
          saveKept();renderKept();syncKeep();syncAll();
        });
        g.appendChild(w);
      });
      sec.appendChild(g);allEl.appendChild(sec);
    });
    syncAll();
  }
  browse.addEventListener('click',()=>{
    const open=allEl.hidden;
    if(open&&!allEl.children.length)buildAll();
    allEl.hidden=!open;browse.setAttribute('aria-expanded',open?'true':'false');
    browse.textContent=open?'Hide all cards':'Browse all 24 cards';
  });
  paint();assign();renderKept();
}
return {mount};
})();
/* ===================== The December Checklist =====================
   Mounted into #chk-tool on the december-checklist article. The article body already holds a plain
   four-week list (that is what Substack imports); this replaces it with ticks you can save. Ticks live
   only in this browser (localStorage). */
const CHK=(()=>{
const WEEKS=[
  {n:1,dates:'Dec 1–7',start:1,tag:'settle in',intro:'The first week is about letting December in. Nothing here takes more than a few minutes, and most of it is about making your space a little calmer before the month speeds up. Start with whichever one sounds easiest.',items:['Light a candle','Put up something festive (even one thing)','Make a December playlist','Make your space cozy with what you already have']},
  {n:2,dates:'Dec 8–14',start:8,tag:'the fun part',intro:'This is the week to actually enjoy it. Go out, eat something warm, watch the movie you always say you’ll watch. It’s the stretch before everything gets busy, so use it.',items:['Walk through a holiday market or a decorated street','Drink something seasonal','Watch a holiday movie','Bake or cook something warm']},
  {n:3,dates:'Dec 15–21',start:15,tag:'get it done',intro:'Here’s where December gets practical. Wrap up the gifts, the cards and the inbox, so the last week can belong to you. A little tidying now saves a lot of stress later.',items:['Finish gifts and cards','Clear your inbox and your camera roll','Do a mini reset of your space','Plan your days off']},
  {n:4,dates:'Dec 22–31',start:22,tag:'wind down',intro:'The last week is for slowing down. Look back at the year, rest without earning it, and pick the word or feeling you want to carry into January.',items:['Write down one good thing from each month of 2026','<a href="#/read/pick-a-card">Pull a few cards from the December reflection</a>','Rest on purpose','Choose one word or feeling for next year']}
];
const KEY='viri-dec-checklist-2026';
const TICK='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 6.4 4.8 9 10 3.2"/></svg>';
function mount(root){
  let saved={};try{saved=JSON.parse(localStorage.getItem(KEY)||'{}')||{};}catch(e){saved={};}
  const now=new Date(),inDec=now.getMonth()===11,d=now.getDate();
  const cur=inDec?WEEKS.filter(w=>d>=w.start).pop().n:0;
  const total=WEEKS.reduce((a,w)=>a+w.items.length,0);
  root.classList.add('chk');
  root.innerHTML=`<div class="chk-progress"><div class="chk-track"><div class="chk-fill" id="chk-fill"></div></div><div class="chk-num" id="chk-num" aria-live="polite">0 of ${total}</div></div>`+
    WEEKS.map(w=>`<section class="chk-week"><div class="chk-wk"><h3>Week ${w.n}</h3><p class="chk-dates">${w.dates}</p><p class="chk-tag">${w.tag}</p>${cur===w.n?'<span class="chk-now">This week</span>':''}</div><div class="chk-body"><p class="chk-intro">${w.intro}</p><ul>`+
      w.items.map((t,i)=>{const id=`w${w.n}i${i}`;return `<li><label for="chk-${id}"><input type="checkbox" id="chk-${id}" ${saved[id]?'checked':''}><span class="chk-box">${TICK}</span><span class="chk-txt">${t}</span></label></li>`;}).join('')+`</ul></div></section>`).join('')+
    `<div class="chk-end"><span>Your ticks stay on this device. Nothing is sent anywhere.</span><button type="button" class="chk-reset" id="chk-reset">Start over</button></div>`;
  const boxes=()=>[...root.querySelectorAll('input[type=checkbox]')];
  function update(){
    const b=boxes(),done=b.filter(x=>x.checked).length;
    root.querySelector('#chk-num').textContent=done+' of '+total;
    root.querySelector('#chk-fill').style.width=(done/total*100)+'%';
    const s={};b.forEach(x=>{if(x.checked)s[x.id.replace('chk-','')]=1;});
    try{localStorage.setItem(KEY,JSON.stringify(s));}catch(e){}
  }
  root.addEventListener('change',update);
  root.querySelector('#chk-reset').addEventListener('click',()=>{boxes().forEach(x=>{x.checked=false;});update();});
  update();
}
return {mount};
})();
/* ===================== The VIRI Winter Arc planner =====================
   Mounted into #arc-tool on the winter-arc-planner article. Each goal is one
   pre-written content block; the quiz answers only choose and combine them. */
const ARC=(()=>{
const AREAS=[
  ['fitness','Fitness','Workouts, strength, classes, endurance'],
  ['career','Career','Promotions, job search, work boundaries'],
  ['side','Side Project','Starting, launching or growing your own thing'],
  ['nutrition','Nutrition','Cooking, meal prep, eating well'],
  ['sleep','Sleep & Recovery','Sleep, rest days, routines'],
  ['mental','Mental Health','Stress, screen time, journaling'],
  ['learning','Reading & Learning','Books, classes, grad school'],
  ['relationships','Relationships','Friends, family, dating'],
  ['money','Money','Saving, budgeting, spending less'],
];
const READ={
  'first-marathon-guide':['Fitness','VIRI’s Realistic Guide to Training for Your First Marathon'],
  'run-essentials':['Fitness','Starting Your Running Journey? Here Are Our Top Essentials'],
  'dc-long-run-route':['Fitness','How to Run Your Way Through Washington, D.C.'],
  'winter-arc':['Wellness','How I’m Starting My Winter Arc'],
  'first-six-months-corporate':['Career','7 Things I Wish I’d Known in My First Six Months in Corporate'],
  'side-project-full-time':['Career','How to Start a Side Project While Working Full-Time'],
  'busy-personality-trait':['Career','It’s Time to Stop Acting Like Being Busy is a Personality Trait'],
  'corporate-burnout':['Career','Dealing With Corporate Burnout? Here’s How I Avoid It'],
  'september-reset':['Wellness','The Truth About the September Wellness Reset'],
  'books-changed-how-i-think':['Lifestyle','Books That Changed How I Think'],
  'done-romanticizing':['Wellness','I’m Done Romanticizing and Optimizing My Life'],
  'turning-23':['Lifestyle','On Turning 23: 23 Things I’ve Learned So Far'],
  'saving-money':['Money','13 Ways I Save Money as a Post-Grad Girl Living on My Own'],
  'fall-things-to-do':['Lifestyle','8 Actually Interesting Ways to Keep Yourself Busy This Fall'],
  'holiday-gift-guide':['Lifestyle','VIRI’s Holiday Gift Guide for the Fitness Girl in Your Life'],
};
/* One pre-written content block per goal. kind: {w:workout label} | {b:[day 0=Mon, title, detail, timed?]} | {d:daily line}
   habit: [habit, gentle detail, ambitious detail]   ms: [first month, middle, last month] */
const G=(id,label,adj,phrase,kind,read,habit,ms)=>({id,label,adj,phrase,read,habit,ms,
  workout:kind.w, daily:kind.d, block:kind.b&&{day:kind.b[0],b:kind.b[1],i:kind.b[2],t:!!kind.b[3]}});
const GOALS={
  fitness:[
    G('consistent','Stay consistent','more consistent','showing up every week',{w:'Workout'},'winter-arc',
  ['Never miss twice in a row','A short workout beats a skipped one.','Hit every planned workout and track your streak.'],
  ['Track every workout for a month','Get through the holidays without a two-week gap','Your longest streak yet']),
G('routine','Build a workout routine','more structured','in a real workout routine',{w:'Workout'},'winter-arc',
      ['Work out on your scheduled days','Twenty minutes counts.','Every scheduled workout, and never skip twice in a row.'],
      ['Two weeks without skipping','Build each session to 45 minutes','Exercise feels like part of your week']),
    G('strong','Get stronger','stronger','stronger than in September',{w:'Strength'},'winter-arc',
      ['Lift on your scheduled days','A simple full-body routine, 30 minutes.','Log every lift and add weight when the last set feels easy.'],
      ['Learn one full-body routine by heart','Add weight to your main lifts','Train without a plan in front of you']),
    G('classes','Take more classes','more energized','a regular at my favorite class',{w:'Class'},'fall-things-to-do',
      ['Book your classes a week ahead','Pilates, yoga, spin, HIIT, whatever you love.','Book every class a week ahead and try one new format each month.'],
      ['Find a studio and class time you love','Go to the same class every week','Become a regular somewhere']),
    G('endurance','Build endurance','fitter','with more endurance than ever',{w:'Cardio'},'run-essentials',
      ['Do steady cardio on your scheduled days','Running, cycling, swimming or rowing.','Three cardio sessions a week, with one longer session on the weekend.'],
      ['Find a cardio you actually enjoy','Go longer than you could in week one','Your longest session yet feels doable']),
    G('event','Train for an event','event-ready','ready for race day',{w:'Training'},'first-marathon-guide',
      ['Follow your training week','A race, a triathlon, a big hike.','Follow the plan exactly and log every session.'],
      ['Sign up and pick a training plan','Hit your biggest training week','Taper and trust the work']),
    G('sport','Play a sport','more competitive','playing on a team',{w:'Practice / game'},'fall-things-to-do',
      ['Show up for your team','One game or practice a week.','Practice, games, and one extra skills session a week.'],
      ['Sign up for a winter league','Learn your teammates’ names','Finish the season']),
    G('mobility','Get more flexible','looser','moving without stiffness',{w:'Mobility'},'september-reset',
      ['Stretch or do mobility work','Fifteen minutes on workout days.','A 30-minute mobility session plus a 10-minute daily stretch.'],
      ['Find a routine you actually like','Get noticeably closer to your toes','Mobility is part of every workout']),
    G('move','Move more every day','more active','hitting my steps every day',{w:'Long walk'},'dc-long-run-route',
      ['Hit a daily step goal','Start at 8,000 steps.','10,000 steps a day, plus one long weekend walk or hike.'],
      ['Find your current daily average','Add 2,000 steps a day','Walking becomes your default']),
  ],
  career:[
    G('promo','Earn a promotion','sharper','ready for promotion season',{b:[1,'Career hour','log wins, plan next steps',1]},'first-six-months-corporate',
      ['Keep a weekly wins log','Three lines every Friday.','A wins log, reviewed with your manager every two weeks.'],
      ['Start your wins log','Ask your manager what “next level” looks like','Walk into reviews with proof']),
    G('job','Find a new job','ready to move','in a job I’m excited about',{b:[2,'Job search hour','applications + outreach',1]},'first-six-months-corporate',
      ['Apply with intention','Two tailored applications a week.','Five tailored applications and two networking messages a week.'],
      ['Update your résumé and LinkedIn','Land your first interviews','Have an offer or a clear next step']),
    G('visible','Get noticed at work','more visible','known for my work',{b:[4,'Weekly update','share one win with your team']},'busy-personality-trait',
      ['Share your work weekly','One update to your manager or team.','A weekly update plus one stretch project.'],
      ['Volunteer for one new project','Present your work once','Leadership knows your name']),
    G('network','Grow my network','more connected','known in my field',{b:[3,'Reach out','one message or coffee']},'first-six-months-corporate',
      ['Reach out to one person a week','A message, a coffee, a comment.','Two conversations a week, with a follow-up within 48 hours.'],
      ['List ten people you’d like to know','Have four real conversations','Ask one person for advice or an intro']),
    G('skill','Build a skill for work','more skilled','better at my job',{b:[0,'Skill hour','one lesson, notes after',1]},'books-changed-how-i-think',
      ['Do one lesson a week','Write down one takeaway.','Two lessons a week and one small project that uses them.'],
      ['Choose the skill and block the time','Use it on a real task at work','Teach it to someone else']),
    G('bounds','Set work boundaries','less burned out','leaving work at work',{d:'Log off by 6:00'},'corporate-burnout',
      ['Keep a hard log-off time','No email after you log off.','Hard log-off, no work apps on your phone, one full day off a week.'],
      ['Pick your log-off time and keep it','Turn off work notifications at night','Get through the holidays without work creep']),
  ],
  side:[
    G('start','Start a side project','bolder','a side project further along',{b:[5,'Side-project block','2 hours, phone away']},'side-project-full-time',
      ['Protect your project hours','One focused block a week.','Two focused blocks a week, each with one finished task.'],
      ['Pick one goal for the month','Finish the first real piece','Share it with ten people']),
    G('idea','Figure out my idea','more decisive','clear on my idea',{b:[2,'Idea hour','research + notes',1]},'side-project-full-time',
      ['Keep a running idea list','Add to it whenever something sparks.','Test one idea a week by talking to someone who’d use it.'],
      ['List ten ideas','Pick one and test it','Commit to it for the new year']),
    G('launch','Launch something','launched','with something live',{b:[5,'Launch block','build toward the date']},'side-project-full-time',
      ['Work toward one launch date','Pick it and put it on your calendar.','A launch date plus two build sessions a week.'],
      ['Set the launch date and scope','Finish a version you’d show a friend','Launch it publicly']),
    G('content','Post content consistently','more consistent online','posting on a real schedule',{b:[6,'Content batch','shoot, write, schedule']},'side-project-full-time',
      ['Post on a set schedule','Once a week, same day.','Three posts a week, batched in one session.'],
      ['Choose your platform and schedule','Batch a full month of content','Look back at what worked']),
    G('write','Start a newsletter or blog','published','writing every week',{b:[3,'Writing hour','draft, edit, publish',1]},'side-project-full-time',
      ['Publish one post a week','Short is fine.','One post a week, with the next one already in drafts.'],
      ['Pick a name and publish the first post','Publish every week of the month','Reach your first 50 readers']),
    G('sell','Make my first sale','in business','with my first paying customer',{b:[5,'Sales block','reach out to five people']},'side-project-full-time',
      ['Ask for the sale','Tell one person a week what you offer.','Five outreach messages a week.'],
      ['Decide what you’ll sell and for how much','Make your first offer','Land your first paying customer']),
  ],
  nutrition:[
    G('prep','Meal prep every week','prepared','with meals ready every week',{b:[6,'Meal prep','list first, 2 hours']},'september-reset',
      ['Meal prep on Sundays','Two lunches and one dinner ready.','Every weekday lunch prepped, plus two dinners.'],
      ['Find three go-to prep meals','Prep every Sunday this month','Prep without needing a recipe']),
    G('cook','Cook at home more','nourished','cooking most nights',{b:[2,'Cook dinner','try one new recipe']},'saving-money',
      ['Cook dinner at home','Two nights a week to start.','Four nights a week, with one new recipe each week.'],
      ['Learn three easy dinners','Cook more than you order','Host a dinner']),
    G('protein','Eat more protein','fueled','eating to fuel my training',{d:'Protein at every meal'},'first-marathon-guide',
      ['Build meals around protein','Start with breakfast.','Hit a daily protein target and track it for the month.'],
      ['Find five high-protein breakfasts','Protein at every meal, most days','It’s how you eat now']),
    G('water','Drink more water','hydrated','actually hydrated',{d:'Refill your bottle twice'},'winter-arc',
      ['Drink water through the day','A full bottle by lunch.','Two full bottles a day, water before coffee.'],
      ['Find a bottle you’ll carry everywhere','Hit your goal five days a week','Hit it every day without thinking']),
    G('whole','Eat more whole foods','nourished','eating more whole foods',{d:'Vegetables at lunch and dinner'},'september-reset',
      ['Add a vegetable to every meal','Keep it simple.','Vegetables at every meal and processed snacks out of the house.'],
      ['Swap one processed snack','Shop the edges of the store','Most of your meals are whole foods']),
    G('caffeine','Cut back on caffeine','steadier','off the caffeine rollercoaster',{d:'Coffee before noon only'},'winter-arc',
      ['Keep coffee to the morning','Nothing after noon.','One coffee a day, and none after 10 a.m.'],
      ['Track how much you actually drink','Cut one cup a day','Afternoons without the crash']),
  ],
  sleep:[
    G('eight','Get 8 hours a night','more rested','finally well rested',{d:'Lights out by {bed}'},'winter-arc',
      ['Keep the same bedtime','Phone charges outside the bedroom.','Same bedtime and wake time every day, weekends included.'],
      ['Pick a bedtime and keep it on weeknights','Keep it on weekends too','Eight hours is normal now']),
    G('snooze','Wake up without snoozing','more awake','up with my first alarm',{d:'Same wake-up time'},'winter-arc',
      ['Get up with the first alarm','Alarm across the room.','First alarm, every day, and sunlight within ten minutes.'],
      ['Move your alarm across the room','No snoozing for two weeks','You wake before the alarm']),
    G('winddown','Build a wind-down routine','calmer at night','winding down instead of scrolling',{d:'Screens off an hour before bed'},'done-romanticizing',
      ['Start winding down an hour before bed','Dim lights, book, tea.','Screens off an hour before bed, every night.'],
      ['Choose three steps for your routine','Do it five nights a week','Your body knows when it’s bedtime']),
    G('morning','Build a morning routine','more grounded','grounded in a morning routine',{d:'Water, light, then phone'},'winter-arc',
      ['Start the day the same way','Water, light, then everything else.','Same wake time plus 30 minutes for yourself before work.'],
      ['Choose your wake time and stick to it','Add one thing you look forward to','The routine runs without thinking']),
    G('stretch','Stretch after every workout','looser','recovering properly',{d:'Stretch after you move'},'first-marathon-guide',
      ['Stretch after every workout','Five minutes, no matter how easy it felt.','Ten minutes after every workout, plus a weekly foam-roll session.'],
      ['Learn a five-minute routine','Never skip it after a hard day','Fewer aches, better runs']),
    G('restdays','Take real rest days','recovered','resting without guilt',{b:[6,'Full rest day','nothing scheduled']},'busy-personality-trait',
      ['Keep one day a week unscheduled','No workouts, no to-do list.','One full rest day plus one easy-only day each week.'],
      ['Protect one rest day a week','Notice how your body feels after it','Rest is part of the plan']),
  ],
  mental:[
    G('stress','Stress less','lighter','calmer through the busy season',{d:'10-minute walk, no phone'},'corporate-burnout',
      ['Take a daily no-phone walk','Ten minutes is enough.','A daily walk, plus one evening a week with no work at all.'],
      ['Notice what drains you most','Cut or move one of those things','Leave the holidays rested, not depleted']),
    G('scroll','Scroll less','more present','off my phone and present',{d:'No phone for the first hour'},'done-romanticizing',
      ['Keep the first hour phone-free','Alarm clock, not phone.','No phone for the first and last hour of the day.'],
      ['Check your screen time and set a limit','Cut it by an hour a day','Delete the app you miss least']),
    G('journal','Journal','clearer','clear on what I want next',{d:'Three lines before bed'},'turning-23',
      ['Write three lines a night','What happened, how it felt, one thing for tomorrow.','A page every night and a longer entry every Sunday.'],
      ['Write every night for two weeks','Reread November and notice patterns','Write a letter to yourself for next year']),
    G('meditate','Meditate','calmer','starting the day calm',{d:'10 minutes of quiet'},'done-romanticizing',
      ['Sit quietly for a few minutes','Five minutes, same time every day.','Fifteen minutes every morning.'],
      ['Find a guided practice you like','Meditate most days','Reach for it when stress hits']),
    G('checkin','Check in with myself','more self-aware','checked in with myself',{b:[6,'Weekly check-in','how am I, really?']},'turning-23',
      ['Do a weekly check-in','Fifteen minutes on Sunday.','A weekly check-in plus a short monthly review.'],
      ['Name what you need more and less of','Make one change based on it','Know your own warning signs']),
    G('outside','Get outside every day','sunnier','outside every day',{d:'20 minutes outside'},'fall-things-to-do',
      ['Get outside daily','Even a walk around the block.','Thirty minutes outside every day, morning light first.'],
      ['Find three outdoor spots near you','Outside every day for a month','Winter weather doesn’t stop you']),
  ],
  learning:[
    G('read','Read more','more curious','a few books deeper',{d:'20 pages before bed'},'books-changed-how-i-think',
      ['Read before bed','Twenty pages, phone in another room.','Thirty pages a night and one book finished each month.'],
      ['Finish your first book of the arc','Start a reading list for next year','Finish book three']),
    G('club','Join a book club','well read','reading with a group',{b:[3,'Book club','or reading night',1]},'books-changed-how-i-think',
      ['Join or start a book club','One book a month.','One book a month, and you host one meeting.'],
      ['Find or start a club','Finish the first book on time','Pick the next book']),
    G('grad','Plan for grad school','prepared','with a grad school plan',{b:[0,'Grad school hour','one program at a time',1]},'first-six-months-corporate',
      ['Research one hour a week','One program or requirement at a time.','Two hours a week, plus a call with a current student.'],
      ['Shortlist five programs','Book test prep or info sessions','Make your enrollment plan']),
    G('course','Take an online class','sharper','finishing a class I chose',{b:[1,'Class hour','one lesson, notes after',1]},'books-changed-how-i-think',
      ['Do one lesson a week','Write down one takeaway.','Two lessons a week and finish the course.'],
      ['Pick a course and enroll','Finish half of it','Finish it and use what you learned']),
    G('news','Keep up with the news','more informed','actually informed',{d:'Ten minutes of news'},'busy-personality-trait',
      ['Read the news daily','Ten minutes, one trusted source.','Ten minutes daily plus one long-form article a week.'],
      ['Pick your sources','Read daily for a month','Talk about what you read']),
    G('language','Learn a language','more fluent','conversational in a new language',{d:'10 minutes of practice'},'books-changed-how-i-think',
      ['Practice daily','Ten minutes in an app counts.','Twenty minutes daily plus one conversation a week.'],
      ['Learn the 100 most common words','Hold a simple conversation','Watch a show in that language']),
  ],
  relationships:[
    G('friends','See friends more','closer','closer to my people',{b:[4,'Plans with friends','one standing plan']},'fall-things-to-do',
      ['Keep one plan on the calendar each week','Dinner, a walk, a class together.','One plan a week and a call to someone far away.'],
      ['Make a standing weekly plan','Host something small','Start the year with a group tradition']),
    G('family','Call family more','closer to home','closer to my family',{b:[2,'Call someone you love','on your walk or commute']},'turning-23',
      ['Call one family member a week','Use your walk or commute.','Two calls a week and one visit during the arc.'],
      ['Set a standing call','Plan a holiday visit','Start a family tradition for next year']),
    G('newfriends','Make new friends','more social','with new friends in my city',{b:[3,'Try a group event','run club, class, meetup']},'dc-long-run-route',
      ['Go to one group event a week','Run club, class, meetup.','One event a week and follow up with one new person.'],
      ['Find two groups to try','Become a regular at one','Make plans with someone you met']),
    G('texts','Be better at texting back','more responsive','the friend who texts back',{d:'Zero unread texts'},'turning-23',
      ['End the day with no unread texts','Answer while it’s quick.','No unread texts, plus one “thinking of you” message a day.'],
      ['Clear your backlog','Reply within a day for a month','People notice']),
    G('dates','Plan more dates','more connected','prioritizing my relationship',{b:[4,'Date night','plan it, don’t default']},'fall-things-to-do',
      ['Plan one date a week','Something you planned on purpose.','A weekly date, alternating who plans it.'],
      ['Make a list of date ideas','Try three new ones','Plan something special for the new year']),
    G('host','Host more','the host','hosting the people I love',{b:[5,'Host something','dinner, game night, brunch']},'holiday-gift-guide',
      ['Host once a month','Keep it simple.','Host every two weeks, and one holiday gathering.'],
      ['Host something small','Host a holiday get-together','Start a recurring gathering']),
  ],
  money:[
    G('save','Save money','more secure','with more in savings',{b:[6,'Money check-in','15 minutes, review the week']},'saving-money',
      ['Do a weekly money check-in','Fifteen minutes on Sunday.','A weekly check-in and an automatic transfer every payday.'],
      ['Know exactly what you spend in a month','Hit your first savings target','Start the year with a savings goal']),
    G('budget','Make a budget','organized','with a budget that works',{b:[6,'Budget check-in','compare plan to actual']},'saving-money',
      ['Set a simple budget','Needs, wants, savings.','A detailed budget, tracked weekly.'],
      ['Track every expense for a month','Build your budget from real numbers','Stick to it for a full month']),
    G('holiday','Stay on budget for the holidays','more prepared','through the holidays on budget',{b:[6,'Gift + travel check','update the list']},'holiday-gift-guide',
      ['Set a holiday spending limit','Write the list before you shop.','A set budget per person, tracked in one list.'],
      ['Set your holiday budget','Finish shopping under budget','Start January with no holiday debt']),
    G('fund','Build an emergency fund','safer','with a real safety net',{b:[6,'Savings check','watch the fund grow']},'saving-money',
      ['Save automatically each payday','Any amount counts.','A fixed percentage every payday, untouched.'],
      ['Open a separate savings account','Reach your first milestone','Have one month of expenses saved']),
    G('spend','Spend less on impulse','more intentional','spending on purpose',{d:'Wait 48 hours before buying'},'saving-money',
      ['Wait before you buy','Forty-eight hours for anything non-essential.','A 48-hour rule plus one no-spend week a month.'],
      ['Unsubscribe from shopping emails','Do your first no-spend week','Spend less than last year’s December']),
    G('learn','Learn about money','money-smart','confident with money',{b:[0,'Money hour','one book chapter or podcast',1]},'saving-money',
      ['Learn one money topic a week','A chapter, podcast or article.','Two topics a week and a written plan for next year.'],
      ['Pick a beginner money book','Understand your paycheck and benefits','Write your money goals for next year']),
  ],
};
const DEFAULT_HABITS=[
  ['Take a 10-minute walk daily','Fresh air, no phone.'],
  ['Plan your week on Sunday','Fifteen minutes with your calendar.'],
  ['Drink water before coffee','One full glass, first thing.'],
];
const DAYS=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
const WORKOUT_DAYS={2:[1,5],3:[0,2,5],4:[0,1,3,5],5:[0,1,3,4,5],6:[0,1,2,3,4,5]};
const MONTHS=['January','February','March','April','May','June','July','August','September','October','November','December'];
/* "Something else": her own words become a generic block in that category's slot. */
const CUSTOM_DAY={career:1,side:5,nutrition:6,mental:6,learning:3,relationships:4,money:6};
const CUSTOM_READ={fitness:'winter-arc',career:'first-six-months-corporate',side:'side-project-full-time',nutrition:'september-reset',sleep:'winter-arc',mental:'done-romanticizing',learning:'books-changed-how-i-think',relationships:'fall-things-to-do',money:'saving-money'};
const KEY='viri-winter-arc';
const esc=s=>escapeHTML(String(s));
const fresh=()=>({areas:[],goals:{},custom:{},days:null,time:null,style:null,start:null,end:null});
/* Workouts only belong in the plan when Fitness is one of the picked categories. */
const fitOn=()=>S.areas.includes('fitness');
let S=fresh(), step=0, view='quiz', unlocked=false, startISO=null, root=null, gateError='', busy=false, email='', mailNote='';

/* What a visitor answered stays in their own browser, so the plan is still there when they come back. */
function load(){try{const j=JSON.parse(localStorage.getItem(KEY)||'null');if(j&&j.S){S={...fresh(),...j.S};step=Math.min(j.step||0,4);view=j.view||'quiz';unlocked=!!j.unlocked;startISO=j.startISO||null;email=j.email||'';if(view==='plan'&&!startISO)view='quiz';}}catch(_){}}
function save(){try{localStorage.setItem(KEY,JSON.stringify({S,step,view,unlocked,startISO,email}));}catch(_){}}

function makeCustom(a){
  const t=esc((S.custom[a]||'').trim()); if(!t)return null;
  const g={id:'custom',label:t,adj:null,phrase:`closer to “${t}”`,read:CUSTOM_READ[a],
    habit:[`Make time for “${t}”`,'One small step every week.','Two focused sessions a week, tracked.'],
    ms:['Decide what “done” looks like','Reach the halfway point','Finish strong']};
  if(a==='fitness')g.workout=t; else if(a==='sleep')g.daily=t; else g.block={day:CUSTOM_DAY[a],b:t,i:'your own goal'};
  return g;
}
const areaName=a=>(AREAS.find(x=>x[0]===a)||[])[1]||a;
const goal=(a,id)=>id==='custom'?makeCustom(a):(GOALS[a]||[]).find(g=>g.id===id);
const picks=a=>S.goals[a]||[];
const primary=()=>S.areas.map(a=>goal(a,picks(a)[0])).filter(Boolean);
const chosen=()=>[...primary(),...S.areas.flatMap(a=>picks(a).slice(1).map(id=>goal(a,id)))].filter(Boolean);

function startDate(){
  const now=new Date(); now.setHours(0,0,0,0);
  if(S.start==='monday'){const d=(8-now.getDay())%7||7; now.setDate(now.getDate()+d);}
  return now;
}
function dates(){
  const start=startISO?new Date(startISO+'T00:00:00'):startDate();
  const end=S.end==='jan'?new Date(start.getFullYear()+(start.getMonth()===0?0:1),0,31):new Date(start.getFullYear(),11,31);
  const weeks=Math.max(1,Math.ceil((end-start)/864e5/7));
  const months=[]; const m=new Date(start.getFullYear(),start.getMonth(),1);
  while(m<=end){months.push(MONTHS[m.getMonth()]); m.setMonth(m.getMonth()+1);}
  const f=d=>`${MONTHS[d.getMonth()].slice(0,3)} ${d.getDate()}`;
  return {weeks,months,label:`${f(start)} – ${f(end)}, ${end.getFullYear()}`,endName:`${MONTHS[end.getMonth()]} ${end.getDate()}`,nextYear:end.getMonth()===0?end.getFullYear():end.getFullYear()+1};
}
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;

const chip=(act,v,on,label,extra='')=>`<button type="button" class="arc-chip${extra}" data-act="${act}" data-v="${v}" aria-pressed="${on}">${label}</button>`;
const STEPS=[
  {title:'What do you want to focus on this winter?',hint:'Pick as many as you like.',ok:()=>S.areas.length>0,
   body:()=>`<div class="arc-choices is-areas">${AREAS.map(([k,l,s])=>`<button type="button" class="arc-choice" data-act="area" data-v="${k}" aria-pressed="${S.areas.includes(k)}"><b>${l}</b><span>${s}</span></button>`).join('')}</div>`},
  {title:'What are you working toward?',hint:'Pick one or two for each.',ok:()=>S.areas.every(a=>picks(a).length&&(!picks(a).includes('custom')||(S.custom[a]||'').trim())),
   body:()=>S.areas.map(a=>{const p=picks(a),full=p.length>=2;
     return `<div class="arc-group"><span class="arc-label">${areaName(a)}</span><div class="arc-chips">${GOALS[a].map(g=>chip('goal',g.id,p.includes(g.id),g.label).replace('data-act="goal"',`data-act="goal" data-a="${a}"${!p.includes(g.id)&&full?' disabled':''}`)).join('')}${chip('goal','custom',p.includes('custom'),'Something else',' is-other').replace('data-act="goal"',`data-act="goal" data-a="${a}"${!p.includes('custom')&&full?' disabled':''}`)}</div>${p.includes('custom')?`<label class="visually-hidden" for="arc-custom-${a}">Your own ${areaName(a)} goal</label><input class="arc-input" id="arc-custom-${a}" data-area="${a}" maxlength="60" placeholder="Write your own goal" value="${esc(S.custom[a]||'')}">`:''}</div>`;}).join('')},
  {title:'What does your week look like?',hint:'Be realistic. Your arc should fit the life you already have.',ok:()=>S.time&&(!fitOn()||S.days),
   body:()=>`${fitOn()?`<div class="arc-group"><span class="arc-label">Days you can work out</span><div class="arc-chips">${[2,3,4,5,6].map(n=>chip('days',n,S.days===n,`${n} days`)).join('')}</div></div>`:''}
   <div class="arc-group"><span class="arc-label">You’re a…</span><div class="arc-chips">${chip('time','morning',S.time==='morning','Morning person')}${chip('time','evening',S.time==='evening','Evening person')}</div></div>`},
  {title:'How hard do you want to push?',hint:'',ok:()=>S.style,
   body:()=>`<div class="arc-choices">${[['gentle','Gentle','Small, steady habits you can keep through the holidays.'],['ambitious','Ambitious','A fuller plan for when you’re ready to really go for it.']].map(([k,b,s])=>`<button type="button" class="arc-choice" data-act="style" data-v="${k}" aria-pressed="${S.style===k}"><b>${b}</b><span>${s}</span></button>`).join('')}</div>`},
  {title:'When does your arc run?',hint:'',ok:()=>S.start&&S.end,
   body:()=>`<div class="arc-group"><span class="arc-label">Start</span><div class="arc-chips">${chip('start','today',S.start==='today','Today')}${chip('start','monday',S.start==='monday','Next Monday')}</div></div>
   <div class="arc-group"><span class="arc-label">Finish</span><div class="arc-chips">${chip('end','dec',S.end==='dec','December 31')}${chip('end','jan',S.end==='jan','January 31')}</div></div>`},
];

function quiz(){
  const s=STEPS[step], pct=((step+1)/STEPS.length)*100;
  return `<section class="arc-card">
    <div class="arc-progress"><span class="arc-label">Step ${step+1} of ${STEPS.length}</span><div class="arc-track"><div class="arc-fill" style="width:${pct}%"></div></div></div>
    <div class="arc-q"><h2>${s.title}</h2>${s.hint?`<p class="arc-hint">${s.hint}</p>`:''}</div>
    ${s.body()}
    <div class="arc-nav">${step>0?`<button type="button" class="arc-link" data-act="back">Back</button>`:'<span></span>'}<button type="button" class="arc-btn" data-act="next"${s.ok()?'':' disabled'}>${step===STEPS.length-1?'Build my arc':'Next'}</button></div>
  </section>`;
}

function gate(){
  return `<section class="arc-card">
    <div class="arc-q"><p class="arc-label">Your arc is ready</p><h2>Where should we find you?</h2><p class="arc-hint">Enter your email to see your plan.</p></div>
    <form class="arc-field" id="arc-gate" novalidate><label class="visually-hidden" for="arc-email">Email address</label><input class="arc-input" id="arc-email" type="email" placeholder="Email address" autocomplete="email" required><button class="arc-btn" type="submit"${busy?' disabled':''}>${busy?'One moment…':'Show my arc'}</button></form>
    <p class="arc-error" role="alert">${esc(gateError)}</p>
    <p class="arc-fine">We’ll email you a copy, and you’ll get The VIRI Edit on Sundays. Unsubscribe anytime.</p>
    <div class="arc-nav"><button type="button" class="arc-link" data-act="back-quiz">Back</button><span></span></div>
  </section>`;
}

function oneLiner(gs){
  if(!gs.length)return '';
  const adjs=[...new Set(gs.slice(0,-1).map(g=>g.adj).filter(Boolean))], last=gs[gs.length-1].phrase;
  let s=adjs.length===0?last:adjs.length===1?`${adjs[0]} and ${last}`:`${adjs.join(', ')}, and ${last}`;
  s=s.charAt(0).toUpperCase()+s.slice(1); return s.endsWith('”')?s.slice(0,-1)+'.”':s+'.';
}

/* "Share to your story": draws the plan as a 1080x1920 image (Instagram story size)
   with the link back to the planner, then opens the phone's share sheet or downloads it. */
async function storyImage(){
  const tx=s=>{const e=document.createElement('div'); e.innerHTML=String(s||''); return e.textContent.trim();};
  const gs=chosen(), d=dates(), amb=S.style==='ambitious';
  const habits=gs.map(g=>[g.habit[0],amb?g.habit[2]:g.habit[1]]);
  for(const h of DEFAULT_HABITS){if(habits.length>=3)break; habits.push(h);}
  const line=tx(oneLiner(primary().slice(0,3)));
  try{await Promise.all(['400 60px "Bodoni Moda"','italic 400 60px "Bodoni Moda"','400 120px Italianno','400 30px Jost'].map(f=>document.fonts.load(f)));}catch(e){}
  const W=1080,H=1920,c=document.createElement('canvas'); c.width=W; c.height=H; const x=c.getContext('2d');
  const BG='#efe9e1',INK='#3b322a',COCOA='#5a4433',MUTED='#7d6d60',RULE='#cdbfb0';
  x.fillStyle=BG; x.fillRect(0,0,W,H);
  x.strokeStyle=RULE; x.lineWidth=2; x.strokeRect(54,54,W-108,H-108);
  x.textBaseline='alphabetic'; x.textAlign='center';
  const spaced=(t,y,px,col,gap)=>{x.font=`400 ${px}px Jost, sans-serif`; x.fillStyle=col; const ch=[...t]; const ws=ch.map(k=>x.measureText(k).width); const tot=ws.reduce((a,b)=>a+b,0)+gap*(ch.length-1); let cx=W/2-tot/2; x.textAlign='left'; ch.forEach((k,i)=>{x.fillText(k,cx,y); cx+=ws[i]+gap;}); x.textAlign='center';};
  const wrap=(t,font,max)=>{x.font=font; const out=[]; let cur=''; t.split(/\s+/).forEach(w=>{const n=cur?cur+' '+w:w; if(x.measureText(n).width>max&&cur){out.push(cur); cur=w;}else cur=n;}); if(cur)out.push(cur); return out;};
  /* the top ~250px and bottom ~250px of a story sit under Instagram's own buttons */
  spaced('THE VIRI EDIT',300,28,MUTED,9);
  x.font='400 165px Italianno, cursive'; x.fillStyle=COCOA; x.fillText('My Winter Arc',W/2,500);
  spaced(`${tx(d.label).toUpperCase()} · ${d.weeks} WEEKS`,615,26,MUTED,6);
  let size=70, ll; do{ll=wrap(line,`400 ${size}px "Bodoni Moda", Georgia, serif`,840); if(ll.length<=4)break; size-=6;}while(size>40);
  let y=760; x.fillStyle=INK; ll.forEach(l=>{x.fillText(l,W/2,y); y+=size*1.28;});
  y+=30; x.fillStyle=RULE; x.fillRect(W/2-40,y,80,2); y+=95;
  spaced('THREE ANCHOR HABITS',y,24,MUTED,7); y+=80;
  /* habits shrink until the block ends above the sign-off (long goals wrap to 2 lines) */
  const hs=habits.slice(0,3).map(([b,s])=>[tx(b),tx(s)]);
  const sizes=[[52,33],[46,30],[42,28],[38,26]];
  const lay=([tp,sp])=>hs.map(([b,s])=>({bl:wrap(b,`400 ${tp}px "Bodoni Moda", Georgia, serif`,820),sl:wrap(s,`400 ${sp}px Jost, sans-serif`,820).slice(0,2)}));
  let pick=sizes[sizes.length-1], rows=lay(pick);
  for(const z of sizes){const r=lay(z), h=r.reduce((t,o)=>t+o.bl.length*z[0]*1.23+o.sl.length*z[1]*1.4+z[0]*1.1,0); if(y+h<=1500){pick=z; rows=r; break;}}
  const [tp,sp]=pick;
  rows.forEach(({bl,sl})=>{
    x.font=`400 ${tp}px "Bodoni Moda", Georgia, serif`; x.fillStyle=INK; bl.forEach(l=>{x.fillText(l,W/2,y); y+=tp*1.23;});
    x.font=`400 ${sp}px Jost, sans-serif`; x.fillStyle=MUTED; sl.forEach(l=>{x.fillText(l,W/2,y); y+=sp*1.4;});
    y+=tp*1.1;
  });
  x.font='italic 400 52px "Bodoni Moda", Georgia, serif'; x.fillStyle=COCOA; x.fillText('Build yours, free.',W/2,Math.min(Math.max(y+50,1580),1610));
  spaced('VITALITYRITUAL.ORG',Math.min(Math.max(y+125,1655),1685),30,INK,10);
  const blob=await new Promise(r=>c.toBlob(r,'image/png'));
  if(!blob)return;
  try{window.goatcounter&&window.goatcounter.count&&window.goatcounter.count({path:'planner-share',title:'Shared plan image',event:true});}catch(e){}
  const file=new File([blob],'my-winter-arc.png',{type:'image/png'});
  if(navigator.canShare&&navigator.canShare({files:[file]})){
    try{await navigator.share({files:[file],title:'My Winter Arc',text:'Built mine with the free VIRI Winter Arc planner: vitalityritual.org/read/winter-arc-planner/'}); return;}
    catch(e){if(e&&e.name==='AbortError')return;}
  }
  const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='my-winter-arc.png'; document.body.appendChild(a); a.click();
  setTimeout(()=>{URL.revokeObjectURL(a.href); a.remove();},1000);
}
function plan(){
  const gs=chosen(), d=dates(), amb=S.style==='ambitious';
  const wt=S.time==='morning'?'6:30 am':'6:00 pm', bt=S.time==='morning'?'7:30 am':'7:30 pm', bed=S.time==='morning'?'9:30':'10:30';
  const fit=gs.filter(g=>g.workout), cells=DAYS.map(()=>[]);
  ((fitOn()&&WORKOUT_DAYS[S.days])||[]).forEach((di,i)=>{
    const w=fit.length?fit[i%fit.length].workout:'Move';
    cells[di].push({k:'move',b:w,i:`<span class="arc-time">${wt}</span> · ${fit.length?(amb?'45 min':'30 min'):'walk, class or ride'}`});
  });
  gs.filter(g=>g.block).forEach(g=>cells[g.block.day].push({k:'block',b:g.block.b,i:g.block.t?`<span class="arc-time">${bt}</span> · ${g.block.i}`:g.block.i}));
  cells[6].push({k:'block',b:'Plan the week',i:'15 min with your calendar'});
  cells.forEach(c=>{if(fitOn()){if(!c.some(x=>x.k==='move'))c.unshift({k:'rest',b:'Rest',i:'stretch + walk'});}else if(!c.length)c.push({k:'rest',b:'Free',i:'nothing planned'});});
  const daily=gs.filter(g=>g.daily).map(g=>g.daily.replace('{bed}',bed));
  const habits=gs.map(g=>[g.habit[0],amb?g.habit[2]:g.habit[1]]);
  for(const h of DEFAULT_HABITS){if(habits.length>=3)break; habits.push(h);}
  const reads=[...new Set(gs.map(g=>g.read))].filter(id=>READ[id]).slice(0,3);
  const ms=(g,mi)=>g.ms[d.months.length===1?2:d.months.length===2?(mi===0?0:2):Math.min(mi,2)];
  return `<article class="arc-sheet">
    <header class="arc-sheet-head">
      <p class="arc-label">${d.label} · ${d.weeks} weeks</p>
      <span class="arc-script">Your Winter Arc</span>
      <h2 class="arc-line">${oneLiner(primary().slice(0,3))}</h2>
      <div class="arc-tags">${S.areas.map(a=>`<span>${areaName(a)}</span>`).join('')}<span>${amb?'Ambitious':'Gentle'}</span>${fitOn()?`<span>${S.days} workouts a week</span>`:''}</div>
    </header>
    <section class="arc-sec">
      <div class="arc-sec-head"><h3>Your weekly rhythm</h3><span class="arc-label">Repeat every week</span></div>
      ${daily.length?`<div class="arc-daily"><span class="arc-label">Every day</span>${daily.map(x=>`<span>${x}</span>`).join('<span aria-hidden="true">·</span>')}</div>`:''}
      <div class="arc-week">${cells.map((c,i)=>`<div class="arc-day"><span class="arc-day-name">${DAYS[i]}</span><div class="arc-items">${c.map(x=>`<div class="arc-item is-${x.k}"><b>${x.b}</b><i>${x.i}</i></div>`).join('')}</div></div>`).join('')}</div>
    </section>
    <div class="arc-two">
      <section class="arc-sec"><h3>Three anchor habits</h3>
        <ul class="arc-habits">${habits.slice(0,3).map(([b,s])=>`<li><span class="arc-box" aria-hidden="true"></span><div><b>${b}</b><span>${s}</span></div></li>`).join('')}</ul>
      </section>
      <section class="arc-sec"><h3>Month by month</h3>
        <div class="arc-months">${d.months.map((m,mi)=>`<div class="arc-month"><h4>${m}</h4><ul>${gs.map(g=>`<li>${ms(g,mi)}</li>`).join('')}</ul></div>`).join('')}</div>
      </section>
    </div>
    <section class="arc-ritual">
      <span class="arc-label">Closing ritual · ${d.endName}</span>
      <h3>Close the arc on purpose.</h3>
      <p>Set aside thirty minutes on the last day. Bring this page and answer three questions:</p>
      <ol><li>What am I proudest of from these ${d.weeks} weeks?</li><li>Which habit do I want to carry into ${d.nextYear}?</li><li>What do I want my next arc to be about?</li></ol>
    </section>
    ${reads.length?`<section class="arc-sec arc-reads-sec">
      <div class="arc-sec-head"><h3>Read next on VIRI</h3><span class="arc-label">Picked for your goals</span></div>
      <div class="arc-reads">${reads.map(id=>`<a class="arc-read" href="#/read/${id}"><span class="arc-label">${READ[id][0]}</span><b>${READ[id][1]}</b></a>`).join('')}</div>
    </section>`:''}
    <footer class="arc-sheet-foot"><span class="arc-label">vitalityritual.org · The VIRI Winter Arc</span></footer>
  </article>
  ${mailNote?`<p class="arc-mailed">${esc(mailNote)}</p>`:''}
  <div class="arc-actions"><button type="button" class="arc-btn" data-act="print">Save as PDF</button><button type="button" class="arc-btn" data-act="share">Share to your story</button><button type="button" class="arc-link" data-act="edit">Edit answers</button><button type="button" class="arc-link" data-act="reset">Start over</button></div>
  <p class="arc-print-cta">Want it on paper? <a href="#/printable">Get the free Winter Arc printable</a>: a 30-day habit tracker and thirty days of small habits.</p>`;
}

function draw(scroll){
  if(!root||!root.isConnected)return;
  root.innerHTML=view==='plan'?plan():view==='gate'?gate():quiz();
  save();
  if(scroll){const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;root.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});}
}
function build(){startISO=iso(startDate()); view='plan'; mailNote=''; draw(true); sendPlan();}
/* The emailed copy is built in the database from the goal ids (send_winter_arc, supabase/033),
   so the page sends only what was picked. Says nothing unless the email really went out. */
async function sendPlan(){
  if(!email||typeof dbSendWinterArc!=='function')return;
  const r=await dbSendWinterArc(email,{areas:S.areas,goals:S.goals,custom:S.custom,days:fitOn()?S.days:null,time:S.time,style:S.style,start:startISO,end:S.end});
  if(r&&r.data===true&&view==='plan'){mailNote=`We’ve emailed a copy to ${email}.`; draw(false);}
}

function onClick(e){
  const b=e.target.closest('[data-act]'); if(!b||b.disabled||!root.contains(b))return;
  const v=b.dataset.v, act=b.dataset.act;
  if(act==='area'){S.areas=S.areas.includes(v)?S.areas.filter(x=>x!==v):[...S.areas,v]; Object.keys(S.goals).forEach(k=>{if(!S.areas.includes(k))delete S.goals[k];}); return draw(false);}
  if(act==='goal'){const a=b.dataset.a, cur=picks(a), on=!cur.includes(v); S.goals[a]=on?[...cur,v].slice(0,2):cur.filter(x=>x!==v); draw(false); if(v==='custom'&&on){const i=document.getElementById('arc-custom-'+a); if(i)i.focus();} return;}
  if(act==='days'){S.days=+v; return draw(false);}
  if(['time','style','start','end'].includes(act)){S[act]=v; return draw(false);}
  if(act==='next'){if(step<STEPS.length-1){step++; return draw(true);} if(unlocked)return build(); view='gate'; return draw(true);}
  if(act==='back'){step=Math.max(0,step-1); return draw(true);}
  if(act==='back-quiz'){view='quiz'; return draw(true);}
  if(act==='edit'){view='quiz'; step=0; return draw(true);}
  if(act==='reset'){S=fresh(); step=0; view='quiz'; startISO=null; return draw(true);}
  if(act==='share'){b.disabled=true; storyImage().catch(()=>{}).finally(()=>{b.disabled=false;}); return;}
  if(act==='print'){document.documentElement.classList.add('arc-print'); try{window.print();}finally{setTimeout(()=>document.documentElement.classList.remove('arc-print'),500);} }
}
function onInput(e){
  const a=e.target.dataset&&e.target.dataset.area; if(!a)return;
  S.custom[a]=e.target.value; save();
  const n=root.querySelector('[data-act="next"]'); if(n)n.disabled=!STEPS[step].ok();
}
async function onSubmit(e){
  if(e.target.id!=='arc-gate')return;
  e.preventDefault(); if(busy)return;
  const typed=root.querySelector('#arc-email').value;
  if(typeof dbSubscribe!=='function'){gateError='Signing up is unavailable right now. Please try again in a moment.';return draw(false);}
  busy=true; gateError=''; draw(false);
  const r=await dbSubscribe(typed,subSource('winter-arc'));
  busy=false;
  if(r.error){gateError=r.error.message; draw(false); const i=root.querySelector('#arc-email'); if(i){i.value=typed; i.focus();} return;}
  email=String(typed).trim().toLowerCase(); unlocked=true; build();
}
function mount(el){
  root=el; load();
  el.addEventListener('click',onClick); el.addEventListener('input',onInput); el.addEventListener('submit',onSubmit);
  draw(false);
}
return {mount};
})();
const ARCHIVED=new Set(['community','explore','studios','signup','start','join','login','forgot','reset-password','profile','member','feed','i','post','find','messages','notifications','settings','book']);
function render(scroll=true){shownRoute=routeStr();revealObserver?.disconnect();const [path,id]=routeStr().split('/');let html;if(ARCHIVED.has(path)){location.replace('#/');return;}switch(path){case '':html=editorialHome();break;case 'community':html=id==='about'?aboutPage():home();break;case 'explore':html=explorePage();break;case 'studios':html=studiosPage(id);break;case 'read':html=readPage(id);break;case 'subscribe':html=subscribePage();break;case 'printable':html=printablePage();break;case 'quiz':html=quizPage('arc');break;case 'workout-quiz':html=quizPage('workout');break;case 'tools':html=toolsPage();break;case 'about':html=viriAboutPage();break;case 'connect':html=contactPage();break;case 'reply':html=replyPage(id);break;case 'thanks':html=thanksPage();break;case 'check-email':html=checkEmailPage();break;case 'signup':html=signupPage();break;case 'start':html=polaroidPage();break;case 'join':html=joinPage();break;case 'login':html=authPage();break;case 'forgot':html=forgotPage();break;case 'notifications':html=notificationsPage();break;case 'confirm-subscription':html=confirmSubscriptionPage(id);break;case 'stop-emails':html=stopEmailsPage(id);break;case 'reset-password':html=resetPasswordPage();break;case 'profile':html=profilePage();break;case 'member':html=memberPage(id);if(typeof ensureMember==='function')ensureMember(id);break;case 'feed':html=feedPage();break;case 'i':html=invitePage(id);break;case 'post':html=postPage(id);break;case 'find':html=findPage();break;case 'messages':html=messagesPage();break;case 'settings':html=settingsPage();break;case 'book':html=bookPage(id);break;case 'privacy':html=privacyPage();break;case 'terms':html=termsPage();break;default:html=notFound();}$('#main').innerHTML=html;renderFooter();const names={'':'Vitality Ritual',community:'Community',explore:'Explore',studios:'Studios & gyms',read:'The VIRI edit',subscribe:'Subscribe to the VIRI Edit',quiz:'Which winter arc are you?','workout-quiz':'Which workout matches your personality?',about:'About VIRI',connect:'Contact us',reply:'Reply to The VIRI Edit',thanks:'Thank you','check-email':'Check your email',signup:'Sign up',start:'Join now',join:'Create your profile',login:'Welcome back',forgot:'Forgot your password',notifications:'Notifications','confirm-subscription':'Confirm your subscription','stop-emails':'Stop the daily email','reset-password':'Choose a new password',profile:'Your circle',member:'A member',feed:'Feed',post:'Post',i:'You’re invited',find:'Find your people',messages:'Messages',settings:'Settings',book:'Book this class',privacy:'Your privacy',terms:'Terms of service'};document.title=`VIRI — ${names[path]||'Find your way'}`;if(path==='read'&&id){const art=allArticles().find(x=>x.id===id);if(art)document.title=`${art.title} — The VIRI Edit`;}$$('.site-header nav a').forEach(a=>{if(a.getAttribute('href')===`#/${path}`)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current');});$('#menu-panel').hidden=true;$('#menu-button').setAttribute('aria-expanded','false');$('#account-panel').hidden=true;$('#account-button').setAttribute('aria-expanded','false');syncAccountLinks();if(scroll){window.scrollTo({top:0,behavior:'instant'});$('#main').focus({preventScroll:true});}initPageMotion();if($('#arc-tool'))ARC.mount($('#arc-tool'));if($('#pick-tool'))PICK.mount($('#pick-tool'));if($('#wordgen-tool'))WORDGEN.mount($('#wordgen-tool'));if($('#guide-toc'))GUIDE_TOC.mount($('#guide-toc'));if($('#chk-tool'))CHK.mount($('#chk-tool'));if($('#fave-form'))bindFaves();if($('#auth-form'))bindAuth();if(path==='stop-emails'&&stopEmails.status==='start'){stopEmails.status='working';const tok=stopEmails.token;dbStopDigestEmails(tok).then(r=>{if(stopEmails.token!==tok)return;stopEmails.status=r&&r.data?'ok':'bad';if((location.hash||'').startsWith('#/stop-emails'))render(false);});}if(path==='forgot')bindForgot();if(path==='confirm-subscription'&&subConfirm.status==='start'){subConfirm.status='working';const tok=subConfirm.token;dbConfirmSubscription(tok).then(r=>{if(subConfirm.token!==tok)return;subConfirm.status=r&&r.data?'ok':'bad';if((location.hash||'').startsWith('#/confirm-subscription'))render(false);});}if(path==='notifications'&&state.unseenNotes&&typeof dbMarkNotificationsRead==='function')dbMarkNotificationsRead().then(()=>syncAccountLinks());if(path==='reset-password')bindReset();if(path==='read'&&id)updateReadProgress();if(path==='subscribe'&&matchMedia('(pointer:fine)').matches)$('#sub-email')?.focus({preventScroll:true});countView();/* the cursor waits in the field on a computer; on a phone it would pop the keyboard over the page */checkNewWeek();maybeWeekPrompt(path);if(path==='signup')bindSignup();if(path==='connect')bindContact();if(path==='reply')bindReply();if(path==='check-email')startConfirmWatch();if(path==='find'){$('#find-form')?.addEventListener('submit',e=>{e.preventDefault();runSearch();});if(typeof dbRoutineMatches==='function'&&state.roomMatches===undefined){state.roomMatches=[];dbRoutineMatches().then(()=>{if(location.hash==='#/find')render(false);});}if(state.found===undefined||state.found===null)runSearch();}if(path==='profile'&&signedIn()&&!goalHistoryLoaded&&typeof dbLoadGoalHistory==='function'){goalHistoryLoaded=true;dbLoadGoalHistory().then(r=>{if(r===null)state.goalHistory=null;if(location.hash==='#/profile')render(false);});}if(path==='profile'&&signedIn())checkAdmin();if(path==='messages'){$('#msg-form')?.addEventListener('submit',e=>{e.preventDefault();sendMessage(e.target);});const b=$('#msg-body');if(b)b.scrollTop=b.scrollHeight;if(msgThread&&typeof dbMarkThreadRead==='function')dbMarkThreadRead(msgThread);}/* Fetch on arrival, not on every render — render() re-runs this block, so an
   unguarded fetch-then-render is an infinite loop. The flag clears when you
   leave, so coming back fetches again. */
if(path!=='feed')feedFetched=false;
else if(!feedFetched&&typeof dbLoadFeed==='function'){feedFetched=true;dbLoadFeed().then(()=>{if(location.hash==='#/feed')render(false);});}if(path==='join')bindJoin();if(path==='read'&&id==='vision-board')vbMount();
  $$('form.js-sub').forEach(f=>f.addEventListener('submit',async e=>{e.preventDefault();
    const form=e.currentTarget, input=form.querySelector('input[type=email]');
    const btn=form.querySelector('button[type=submit]');
    if(btn)btn.disabled=true;
    const r=await dbSubscribe(input.value,subSource(form.dataset.place||'site'));
    if(btn)btn.disabled=false;
    if(r.error){toast(r.error.message);return;}
    form.reset();
    if(form.dataset.place==='printable'){unlockPrintable();return;}
    if(form.dataset.place==='perfreview'){unlockReview(form);return;}
    signupThanks(form);
    toast(r.data==='already'?'You are already on the list.':'You’re on the list. The VIRI Edit arrives on Sundays.');}));if(path==='explore'&&$('#ex-search')){$('#ex-search').addEventListener('input',e=>{ex.query=e.target.value;exRefresh();});exBindMap();}}
/* Everything a visitor without an account cannot really do. Clicking any of these
   while signed out goes to the sign-up page instead of opening a form that would
   fail at the end. Listed rather than inferred, so a new public button is public
   unless someone adds it here; tools/check.rb keeps every name below real. */
const NEEDS_ACCOUNT=new Set(['add-routine','copy-last-week','edit-routine','remove-routine','offer-pass','pass-ask','pass-withdraw','pass-answer','pass-remove',
  'save-studio','book-existing','book-new','book-plan','join-event','post-activity','post-new','edit-session','session-like','session-join','session-talk',
  'comment-delete','comment-like','comment-reply','invite-copy','invite-share','numbers-refresh','attend-yes','attend-no','finish-next','attend-more','add-goal','edit-goal','remove-goal','goal-yes','goal-no','history-goal-delete',
  'edit-bio','edit-profile','add-gallery','remove-photo','edit-photo','show-friends','show-requests','accept-request','decline-request','withdraw-request',
  'remove-friend','msg-open','person-menu','report-person','block-person','block-confirm','unblock-person','toggle-show-age','toggle-digest','export-data',
  'delete-account','share-profile','open-note']);
let authSettled=typeof dbBoot!=='function';   /* false until the saved sign-in has been looked for, so a member's first click is never mistaken for a visitor's */
function needAccount(){
  if($('#modal')&&$('#modal').open)closeModal();
  toast('Create a profile to complete this action.');
  location.hash='#/signup';
}
document.addEventListener('click',e=>{const t=e.target.closest('[data-action]');if(!t)return;const {action,id,index,category,view,kind,name,channel}=t.dataset;if(NEEDS_ACCOUNT.has(action)&&authSettled&&!signedIn()){e.preventDefault();needAccount();return;}switch(action){case 'video-toggle':{const v=$('#'+(t.dataset.video||'about-video'));if(v.paused)v.play().catch(()=>toast('Video playback is unavailable in this browser.'));else v.pause();break;}case 'close-modal':closeModal();break;case 'edit-topic':editTopic=t.dataset.id;render(false);break;case 'join-back':joinStep=Math.max(0,joinStep-1);render(false);break;case 'studio-prev':studioIndex=Math.max(0,studioIndex-1);$('#studio-grid').innerHTML=studioCards();syncStudioNav();break;case 'studio-next':studioIndex=Math.min(STUDIO_LAST(),studioIndex+1);$('#studio-grid').innerHTML=studioCards();syncStudioNav();break;case 'ex-view':setExView(t.dataset.view);break;case 'pass-ask':passAskModal(t.dataset.id);break;case 'pass-withdraw':withdrawPass(t.dataset.id);break;case 'pass-answer':answerPass(t.dataset.id,t.dataset.accept==='1');break;case 'pass-remove':removePass(t,t.dataset.id);break;case 'offer-pass':offerPassModal(t.dataset.id);break;case 'ex-city':ex={...ex,city:t.dataset.id,venue:null};render(false);break;

case 'ex-cat':ex={...ex,cat:t.dataset.cat,cls:null};render(false);break;
case 'ex-members':ex={...ex,members:!ex.members,cls:null};render(false);break;
case 'ex-time-set':ex={...ex,time:t.dataset.time};exRefresh();break;
case 'ex-venue':ex={...ex,venue:t.dataset.id||null,cls:null};exRefresh(false);if(typeof exDraw==='function'&&$('#ex-mapframe'))exDraw();if(ex.venue)$('#ex-picked')?.scrollIntoView({block:'nearest',behavior:'smooth'});break;
case 'ex-class':ex={...ex,cls:t.dataset.id};exRefresh();$('#ex-panel')?.scrollIntoView({block:'nearest'});break;
case 'ex-back':ex={...ex,cls:null};exRefresh();break;
case 'ex-person':exPersonModal(t.dataset.id);break;
case 'ex-connect':exConnect(t.dataset.id);break;
case 'book-existing':bookChoose(t.dataset.id,'existing');break;
case 'book-new':bookChoose(t.dataset.id,'new');break;
case 'book-plan':bookChoose(t.dataset.id,'plan');break;
case 'ex-zoom':exZoom(t.dataset.dir);break;
case 'ex-reset':ex={...ex,cat:'All',members:false,query:'',venue:null};render(false);break;
case 'reset-filters':explore={...explore,query:'',category:'All',area:'All neighborhoods'};render(false);break;case 'event-details':eventDetails(id);break;case 'join-event':toggleJoin(id);break;case 'show-map':closeModal();const target=allEvents().find(x=>x.id===id);explore={...explore,selected:id,kind:target?.type==='club'?'clubs':'classes',view:'map',category:'All',area:'All neighborhoods',query:''};if(location.hash!=='#/explore')location.hash='#/explore';else render(false);break;case 'save-studio':{const nowOn=!state.saved.includes(id);state.saved=nowOn?[...state.saved,id]:state.saved.filter(x=>x!==id);if(typeof dbSetStudio==='function')dbPush(dbSetStudio(id,nowOn),'that studio');save();render(false);}toast(state.saved.includes(id)?'Saved to your profile.':'Removed from your saved list.');break;case 'saved-venue':{const v=((window.VIRI&&VIRI.venues)||[]).find(x=>x.id===t.dataset.id);if(v){ex={...ex,city:v.city,venue:v.id,cat:'All',query:''};exView='studios';}break;}case 'studio-explore':ex={...ex,cat:(VIRI.categories||[]).includes(category)?category:'All',venue:null,query:''};exView='studios';break;case 'post-activity':pendingPlans().length?attendModal():postActivity();break;case 'post-new':closeModal();postActivity();break;case 'edit-session':editSession(t.dataset.id);break;case 'open-note':openNote(t.dataset.id);break;case 'mod-dismiss':case 'mod-suspend':case 'mod-delete':case 'mod-unsuspend':case 'mod-reopen':modAct(t);break;case 'session-like':toggleLike(t.dataset.id);break;case 'attend-yes':logAttended(t.dataset.id);break;case 'attend-no':skipAttended(t.dataset.id);break;case 'finish-next':{const n=(state.plans||[]).filter(x=>x.start>Date.now()).sort((a,b)=>a.start-b.start)[0];if(n){n.start=Date.now()-(n.dur+5)*60000;save();render(false);toast('Moved into the past. The + now has something to ask you.');}break;}case 'attend-more':{const p=takePlan(t.dataset.id);closeModal();postActivity(p);break;}case 'show-friends':friendsModal();break;case 'show-requests':requestsModal();break;case 'edit-bio':bioModal();break;case 'add-gallery':addGalleryPhoto();break;case 'add-routine':routineModal(t.dataset.id);break;case 'copy-last-week':copyLastWeek(t);break;case 'add-goal':goalModal(t.dataset.id);break;case 'edit-goal':goalModal(null,t.dataset.id);break;case 'remove-goal':removeGoal(t.dataset.id);break;case 'goal-yes':answerGoal(t.dataset.id,t.dataset.day,true);break;case 'goal-no':answerGoal(t.dataset.id,t.dataset.day,false);break;case 'remove-routine':removeRoutine(t.dataset.id);break;case 'open-photo':{const who=(location.hash||'').startsWith('#/member/')?personById(location.hash.split('/')[2]):null;openLightbox(who?(who.gallery||[]):(state.gallery||[]),Number(t.dataset.index)||0);break;}case 'photo-prev':lightboxAt=(lightboxAt-1+lightboxOf.length)%lightboxOf.length;openLightbox(lightboxOf,lightboxAt);break;case 'photo-next':lightboxAt=(lightboxAt+1)%lightboxOf.length;openLightbox(lightboxOf,lightboxAt);break;case 'remove-photo':removeGalleryPhoto(t.dataset.id);break;case 'edit-photo':photoModal();break;case 'accept-request':exConnect(t.dataset.id);break;case 'decline-request':respondToRequest(t.dataset.id,'declined');break;case 'withdraw-request':respondToRequest(t.dataset.id,'withdrawn');break;case 'remove-friend':respondToRequest(t.dataset.id,'removed');break;case 'msg-open':msgThread=t.dataset.id;render(false);if(typeof dbMarkThreadRead==='function')dbMarkThreadRead(msgThread);break;case 'log-out':dbSignOut().then(()=>{$('#account-panel').hidden=true;$('#account-button')?.setAttribute('aria-expanded','false');toast('Signed out.');location.hash='#/';render(false);});break;case 'pf-tab':profileTab=t.dataset.id;render(false);break;case 'session-join':joinSession(t.dataset.id);break;case 'session-talk':{const sid=t.dataset.id;if(!sid){toast('This is a sample session, so there is nobody to talk to yet.');break;}openThreads.has(sid)?openThreads.delete(sid):openThreads.add(sid);render(false);break;}case 'comment-delete':deleteComment(t.dataset.id,t.dataset.session,t);break;case 'comment-like':toggleCommentLike(t.dataset.id);break;case 'comment-reply':startReply(t.dataset.id,t.dataset.session);break;case 'comment-reply-cancel':replyingTo=null;render(false);break;case 'confirm-check':confirmCheckNow();break;case 'invite-copy':inviteCopy();break;case 'invite-share':inviteShare();break;case 'numbers-refresh':numbersData=undefined;render(false);break;case 'post-back':if(history.length>1)history.back();else location.hash='#/feed';break;case 'edit-routine':{const r=(state.routines||[]).find(x=>x.id===t.dataset.id);if(r)routineModal(null,{editId:r.id,activity:r.activity,venueLabel:r.venue,venueId:r.venueId,days:[r.weekday],band:r.band});break;}case 'history-goal-delete':deleteHistoryGoal(t);break;case 'share-profile':toast('Your profile link is copied in the live product. Nothing leaves this device in the preview.');break;case 'find-chip':{const v=t.dataset.id;findActivities=findActivities.includes(v)?findActivities.filter(x=>x!==v):[...findActivities,v];runSearch();break;}case 'edit-profile':editProfileModal();break;case 'person-menu':personMenu(t.dataset.id,t.dataset.name);break;case 'report-person':closeModal();reportModal(t.dataset.id,t.dataset.name);break;case 'block-person':closeModal();blockConfirm(t.dataset.id,t.dataset.name);break;case 'block-confirm':doBlock(t.dataset.id,t.dataset.name);break;case 'unblock-person':doUnblock(t.dataset.id,t.dataset.name);break;case 'toggle-show-age':toggleShowAge(t.checked);break;case 'toggle-digest':toggleDigest(t.checked);break;case 'export-data':exportMyData(t);break;case 'delete-account':deleteAccountModal();break;case 'credits':openModal('Photography',`<p class="dialog-copy">Images are shown for this design preview. Studio photography belongs to the respective brands and photographers.</p><p style="margin-top:18px">Running photograph: Tyler Nix / Unsplash, via Shape Republic. Pilates studio: Ohouse. Yoga class: Three Birds Yoga. Yoga mats: Mayo Clinic News Network. Brand imagery: CycleBar, [solidcore], Pure Barre, CorePower Yoga, SoulCycle, Orangetheory, Club Pilates, and Barry’s.</p><p class="small" style="margin-top:18px">Community photographs are AI-generated originals; the lifestyle photography was supplied for this preview.</p>`);break;}});
$('#menu-button').addEventListener('click',()=>{const open=$('#menu-panel').hidden;$('#menu-panel').hidden=!open;$('#menu-button').setAttribute('aria-expanded',String(open));});
bindAccountMenu();
document.addEventListener('click',e=>{if(!e.target.closest('.site-header')){$('#menu-panel').hidden=true;$('#menu-button').setAttribute('aria-expanded','false');$('#account-panel').hidden=true;$('#account-button').setAttribute('aria-expanded','false');}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#menu-panel').hidden=true;$('#menu-button').setAttribute('aria-expanded','false');$('#account-panel').hidden=true;$('#account-button').setAttribute('aria-expanded','false');}});
window.addEventListener('hashchange',()=>{if($('#modal').open)closeModal();render();});
initWordmark();
render(false);
/* The first render happens before the server answers, so it draws the
   signed-out site; this redraws once the session is known. */
/* arriving from a password-reset email goes straight to choosing the new one */
if(typeof dbBoot==='function')dbBoot().then(r=>{authSettled=true;if(r&&r.claim==='recovery')history.replaceState(null,'','#/reset-password');render(false);}).catch(()=>{authSettled=true;});
