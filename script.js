(function(){
'use strict';
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
var lang=localStorage.getItem('nile-lang')||'ar';
function setLang(l){lang=l;localStorage.setItem('nile-lang',l);var r=document.documentElement;r.lang=l;r.dir=l==='ar'?'rtl':'ltr';
 $$('[data-ar]').forEach(function(e){e.innerHTML=e.getAttribute('data-'+l)});$('#lang').textContent=l==='ar'?'EN':'AR';
 $$('#svc option, #dct option').forEach(function(o){o.textContent=o.getAttribute('data-'+l)});
 $('#date').lang=l;renderSlots();renderMine();}
$('#lang').onclick=function(){setLang(lang==='ar'?'en':'ar')};
$('#menu').onclick=function(){$('#nav').classList.toggle('on')};
$$('#nav a').forEach(function(a){a.onclick=function(){$('#nav').classList.remove('on')}});
/* progress bar + active nav */
var prog=$('#prog');function onScroll(){var h=document.documentElement;prog.style.width=(h.scrollTop/(h.scrollHeight-h.clientHeight)*100)+'%';
 var cur='';$$('main section[id]').forEach(function(s){if(s.getBoundingClientRect().top<140)cur=s.id});
 $$('#nav a').forEach(function(a){a.classList.toggle('act',a.getAttribute('href')==='#'+cur)});}
addEventListener('scroll',onScroll,{passive:true});onScroll();
/* reveal */
if(!('IntersectionObserver' in window)||/noanim/.test(location.search)){document.documentElement.classList.add('noanim')}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(e){io.observe(e)});}
/* count up */
function count(el){var to=+el.dataset.count,t0=null;function f(t){if(!t0)t0=t;var p=Math.min((t-t0)/1400,1);el.textContent=Math.round(to*(1-Math.pow(1-p,3))).toLocaleString('en');if(p<1)requestAnimationFrame(f)}requestAnimationFrame(f)}
$$('[data-count]').forEach(function(e){if(/noanim/.test(location.search)){e.textContent=(+e.dataset.count).toLocaleString('en')}else count(e)});
/* ripple */
$$('.btn').forEach(function(b){b.addEventListener('click',function(e){var r=b.getBoundingClientRect(),s=document.createElement('span'),d=Math.max(r.width,r.height);s.className='rp';s.style.cssText='width:'+d+'px;height:'+d+'px;left:'+(e.clientX-r.left-d/2)+'px;top:'+(e.clientY-r.top-d/2)+'px';b.appendChild(s);setTimeout(function(){s.remove()},600)})});
/* tilt + hero parallax (pointer devices) */
if(matchMedia('(hover:hover)').matches){$$('.tilt').forEach(function(c){c.addEventListener('mousemove',function(e){var r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform='perspective(700px) rotateY('+(x*6)+'deg) rotateX('+(-y*6)+'deg) translateY(-6px)'});c.addEventListener('mouseleave',function(){c.style.transform=''})});
 var art=$('#art');document.addEventListener('mousemove',function(e){var x=e.clientX/innerWidth-.5,y=e.clientY/innerHeight-.5;$$('.float',art).forEach(function(f,i){f.style.translate=(x*(i?-18:18))+'px '+(y*14)+'px'})});}
/* before/after */
var cmp=$('#cmp'),aft=$('.after',cmp),knob=$('#knob');
function setCmp(p){p=Math.max(2,Math.min(98,p));aft.style.clipPath='inset(0 0 0 '+p+'%)';knob.style.left=p+'%'}
var drag=false;function mv(e){var r=cmp.getBoundingClientRect();setCmp((e.clientX-r.left)/r.width*100)}
cmp.addEventListener('pointerdown',function(e){drag=true;cmp.setPointerCapture(e.pointerId);mv(e)});cmp.addEventListener('pointermove',function(e){if(drag)mv(e)});cmp.addEventListener('pointerup',function(){drag=false});
/* gallery lightbox */
var lb=$('#lb');$$('.gal figure').forEach(function(f){f.onclick=function(){lb.innerHTML=f.querySelector('svg').outerHTML;lb.classList.add('on')}});lb.onclick=function(){lb.classList.remove('on')};
addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('on')});
/* testimonials */
var qs=$$('.quote'),ds=$$('#dots button'),qi=0,timer;
function show(i){qi=i;qs.forEach(function(q,j){q.classList.toggle('on',j===i)});ds.forEach(function(d,j){d.classList.toggle('on',j===i)})}
ds.forEach(function(d,i){d.onclick=function(){show(i);clearInterval(timer);timer=setInterval(function(){show((qi+1)%qs.length)},6000)}});
timer=setInterval(function(){show((qi+1)%qs.length)},6000);
/* booking */
var KEY='nile-bookings',TIMES=[];for(var h=10;h<22;h++){TIMES.push(h+':00');TIMES.push(h+':30')}
function load(){try{return JSON.parse(localStorage.getItem(KEY))||[]}catch(e){return[]}}
function save(a){localStorage.setItem(KEY,JSON.stringify(a))}
function pad(n){return n<10?'0'+n:''+n}
function iso(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate())}
var dateEl=$('#date'),sel=null;
(function(){var d=new Date();if(d.getHours()*60+d.getMinutes()>21*60-30||d.getHours()<0)d.setDate(d.getDate()+1);while(d.getDay()===5)d.setDate(d.getDate()+1);dateEl.min=iso(new Date());dateEl.value=iso(d)})();
function hash(s){var h=0;for(var i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)}
function fmt(t){var p=t.split(':'),h=+p[0],pm=h>=12;if(lang==='ar')return (h>12?h-12:h)+':'+p[1]+(pm?' م':' ص');return (h>12?h-12:h)+':'+p[1]+(pm?' PM':' AM')}
function taken(date,doc,t){if(hash(date+doc+t)%5===0)return true;return load().some(function(b){return b.date===date&&b.doc===doc&&b.time===t})}
function pastSlot(date,t){var n=new Date();if(date!==iso(n))return false;var p=t.split(':');return (+p[0]*60+ +p[1])<=n.getHours()*60+n.getMinutes()+30}
function renderSlots(){var box=$('#slots');box.innerHTML='';var d=dateEl.value;if(!d)return;var dt=new Date(d+'T12:00:00');
 if(dt.getDay()===5){box.innerHTML='<p class="err">'+(lang==='ar'?'العيادة مغلقة يوم الجمعة، اختار يوم تاني.':'The clinic is closed on Fridays. Please pick another day.')+'</p>';sel=null;return}
 var doc=$('#dct').value;if(sel&&(taken(d,doc,sel)||pastSlot(d,sel)))sel=null;
 TIMES.forEach(function(t){var b=document.createElement('button');b.type='button';b.textContent=fmt(t);var off=taken(d,doc,t)||pastSlot(d,t);b.disabled=off;if(t===sel)b.className='sel';b.onclick=function(){sel=t;$('#e-time').textContent='';renderSlots()};box.appendChild(b)})}
dateEl.onchange=renderSlots;$('#dct').onchange=renderSlots;
function renderMine(){var m=$('#mine'),a=load();if(!a.length){m.innerHTML='';return}
 m.innerHTML='<h4>'+(lang==='ar'?'حجوزاتك':'Your bookings')+'</h4>';a.forEach(function(b,i){var it=document.createElement('div');it.className='it';it.innerHTML='<span>'+b.date+' · '+fmt(b.time)+' · '+window.SVC[b.svc][lang==='ar'?0:1]+'</span>';var x=document.createElement('button');x.textContent=lang==='ar'?'إلغاء':'Cancel';x.onclick=function(){var l=load();l.splice(i,1);save(l);renderMine();renderSlots()};it.appendChild(x);m.appendChild(it)})}
function msg(id,t){$('#'+id).textContent=t}
$('#form').addEventListener('submit',function(e){e.preventDefault();var ok=true,ar=lang==='ar';
 ['e-date','e-time','e-name','e-phone'].forEach(function(i){msg(i,'')});
 var d=dateEl.value,name=$('#name').value.trim(),ph=$('#phone').value.replace(/\s/g,'');
 if(!d||new Date(d+'T12:00:00').getDay()===5){msg('e-date',ar?'اختار تاريخ صحيح (مش الجمعة).':'Pick a valid date (not Friday).');ok=false}
 if(!sel){msg('e-time',ar?'اختار ميعاد.':'Choose a time.');ok=false}
 if(name.length<3){msg('e-name',ar?'اكتب اسمك (٣ حروف على الأقل).':'Enter your name (min 3 characters).');ok=false}
 if(!/^01[0125]\d{8}$/.test(ph)){msg('e-phone',ar?'رقم موبايل مصري صحيح (11 رقم).':'Enter a valid Egyptian mobile (11 digits).');ok=false}
 if(!ok)return;
 var b={date:d,time:sel,svc:+$('#svc').value,doc:$('#dct').value,name:name,phone:ph.slice(0,4)+'XXXX'+ph.slice(-3)},l=load();l.push(b);save(l);
 $('#sum').innerHTML='<dt>'+(ar?'الخدمة':'Service')+'</dt><dd>'+window.SVC[b.svc][ar?0:1]+'</dd><dt>'+(ar?'الطبيب':'Doctor')+'</dt><dd>'+window.DOCN[b.doc][ar?0:1]+'</dd><dt>'+(ar?'الموعد':'When')+'</dt><dd>'+b.date+' · '+fmt(b.time)+'</dd><dt>'+(ar?'الاسم':'Name')+'</dt><dd>'+name.replace(/</g,'&lt;')+'</dd>';
 $('#formbody').style.display='none';$('#ok').classList.add('on');renderMine();sel=null;});
$('#again').onclick=function(){$('#ok').classList.remove('on');$('#formbody').style.display='';$('#name').value='';$('#phone').value='';renderSlots()};
setLang(lang);
})();
