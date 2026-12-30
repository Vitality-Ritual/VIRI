/* A Read / Watch switch on the course pages. The script tag says which videos: data-set="weekend" data-first="5" (none: the 15 minute course). */
(function(){
var me=document.currentScript,set=me.getAttribute('data-set'),first=+(me.getAttribute('data-first')||1),ver=(me.src.split('v=')[1]||'1');
function file(i){return set?'video-l'+(first+i)+'-'+set+'.html':'video-part'+(i+1)+'.html'}
function remember(m){try{localStorage.setItem('viri-ns-mode',m)}catch(e){}}
function last(){try{return localStorage.getItem('viri-ns-mode')}catch(e){return null}}
var S=[].slice.call(document.querySelectorAll('section.lesson'));if(!S.length)return;
var css=document.createElement('style');
css.textContent='.vswitch{display:flex;justify-content:center;gap:8px;margin:0 0 34px}.vswitch button{font:400 13px Jost,sans-serif;letter-spacing:.18em;text-transform:uppercase;border:1px solid #345578;border-radius:999px;background:transparent;color:#345578;padding:10px 28px;cursor:pointer;min-width:130px}.vswitch button.on{background:#345578;color:#fbf8f1}.vbox{display:none;margin:4px 0 26px}.vbox iframe{display:block;width:100%;border:0;background:transparent}body.watch .vbox{display:block}body.watch section.lesson:not(.cur){display:none}.vnav{display:none;justify-content:space-between;align-items:center;gap:10px;margin:6px 0 30px}body.watch .vnav{display:flex}.vnav button{font:400 12px Jost,sans-serif;letter-spacing:.16em;text-transform:uppercase;border:1px solid #345578;border-radius:999px;background:transparent;color:#345578;padding:11px 20px;cursor:pointer}.vnav button.next{background:#345578;color:#fbf8f1}.vnav button[disabled]{visibility:hidden}.vnav span{font:300 14px Jost,sans-serif;color:#546c89;white-space:nowrap}@media(max-width:480px){.vnav button{padding:10px 13px;letter-spacing:.1em}}body.watch section.lesson>*:not(.num):not(h2):not(.dek):not(.rule):not(.check):not(.vbox):not(.vnav){display:none}';
document.head.appendChild(css);
var frames=S.map(function(s,i){var box=document.createElement('div');box.className='vbox';var f=document.createElement('iframe');f.title=set?'Video, lesson '+(first+i):'Video, part '+(i+1);f.allow='autoplay';f.dataset.src=file(i)+'?embed=1&v='+ver;box.appendChild(f);var rule=s.querySelector('.rule');rule.parentNode.insertBefore(box,rule.nextSibling);return f});
var sw=document.createElement('div');sw.className='vswitch';sw.innerHTML='<button type="button" data-m="read">Read</button><button type="button" data-m="watch">Watch</button>';
S[0].parentNode.insertBefore(sw,S[0]);
var cur=0;
/* one part at a time in Watch, with buttons under the video and again under the questions */
function row(i){var d=document.createElement('div');d.className='vnav';d.innerHTML='<button type="button" data-go="'+(i-1)+'"'+(i?'':' disabled')+'>&larr; Previous</button><span>Video '+(i+1)+' of '+S.length+'</span><button type="button" class="next" data-go="'+(i+1)+'"'+(i<S.length-1?'':' disabled')+'>Next video &rarr;</button>';return d}
S.forEach(function(s,i){var v=s.querySelector('.vbox');v.parentNode.insertBefore(row(i),v.nextSibling);s.appendChild(row(i))});
function show(i,jump){if(i<0||i>=S.length)return;cur=i;pause();S.forEach(function(s,k){s.classList.toggle('cur',k===i)});
 if(document.body.classList.contains('watch')){var f=frames[i];if(!f.getAttribute('src'))f.src=f.dataset.src;size();
  if(jump)window.scrollTo({top:frames[i].getBoundingClientRect().top+scrollY-190,behavior:'instant'});dispatchEvent(new Event('scroll'))}}
document.addEventListener('click',function(e){var b=e.target.closest('.vnav button');if(b){show(+b.dataset.go,true);return}
 var a=e.target.closest('a[href^="#l"]');if(a&&document.body.classList.contains('watch')){var k=S.map(function(s){return '#'+s.id}).indexOf(a.getAttribute('href'));if(k>=0){e.preventDefault();show(k,true)}}},true);
function size(){frames.forEach(function(f){var w=f.parentNode.clientWidth;if(w)f.style.height=Math.ceil(w*9/16+64)+'px'})}
function pause(except){frames.forEach(function(f){try{if(f.contentWindow!==except&&f.contentWindow.pauseVideo)f.contentWindow.pauseVideo()}catch(e){}})}
function mode(m){var w=m==='watch';document.body.classList.toggle('watch',w);[].forEach.call(sw.children,function(b){b.classList.toggle('on',b.dataset.m===m);b.setAttribute('aria-pressed',b.dataset.m===m)});
 if(w)show(cur);else pause();dispatchEvent(new Event('scroll'))}
sw.addEventListener('click',function(e){var b=e.target.closest('button');if(!b)return;mode(b.dataset.m);remember(b.dataset.m);history.replaceState(null,'',b.dataset.m==='watch'?'#watch':location.pathname)});
addEventListener('message',function(e){if(e.origin===location.origin&&e.data==='viri-video-play')pause(e.source)});
addEventListener('resize',size);mode(location.hash==='#watch'||(last()==='watch'&&!/^#l\d/.test(location.hash))?'watch':'read');
})();
