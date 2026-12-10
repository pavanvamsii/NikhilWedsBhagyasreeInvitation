(function(){
var $=function(i){return document.getElementById(i)};
var rm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function toast(t){var e=$('toast');e.textContent=t;e.style.opacity=1;setTimeout(function(){e.style.opacity=0},3000)}
// petals
var pe=$('petals');
var cols=['#C94360','#B8304F','#EFA7B5','#F4BDC7'];
for(var i=0;i<(rm?0:(innerWidth<600?12:18));i++){var z=9+Math.random()*14,dp=z/23,c=cols[i%cols.length],w=document.createElement('div'),q=document.createElement('i');
w.className='pw';w.style.cssText='left:'+(Math.random()*100)+'%;width:'+z+'px;height:'+(z*1.25)+'px;opacity:'+(.45+dp*.4)+';--dx:'+((Math.random()-.3)*240)+'px;animation-duration:'+(17-dp*7+Math.random()*5)+'s;animation-delay:-'+(Math.random()*20)+'s';
q.className='pi';q.style.background='radial-gradient(circle at 30% 25%,rgba(255,255,255,.28),'+c+' 60%)';q.style.animationDuration=(2.6+Math.random()*3)+'s';q.style.animationDelay='-'+(Math.random()*4)+'s';w.appendChild(q);pe.appendChild(w)}
// intro
var intro=$('intro'),au=$('au');
var left=false,ty=0;
function leave(){if(left)return;left=true;$('mp').style.display='flex';intro.classList.add('gone');document.body.style.overflow='';
 removeEventListener('wheel',gs);removeEventListener('touchstart',ts);removeEventListener('touchmove',tm);removeEventListener('keydown',kd);
 document.body.classList.add('live');setTimeout(function(){intro.remove()},1200)}
function gs(e){if(e.deltaY>8)leave()}
function ts(e){ty=e.touches[0].clientY}
function tm(e){if(ty-e.touches[0].clientY>14)leave()}
function kd(e){if(['ArrowDown','PageDown',' '].indexOf(e.key)>-1)leave()}
document.body.style.overflow='hidden';
$('openDoors').onclick=function(){document.body.style.overflow='';document.documentElement.style.overflow='';intro.style.pointerEvents='none';intro.classList.add('open');setTimeout(leave,1700);
 addEventListener('wheel',gs,{passive:true});addEventListener('touchstart',ts,{passive:true});addEventListener('touchmove',tm,{passive:true});addEventListener('keydown',kd);
 if(au.getAttribute('src')){au.play().then(function(){setM(true)},function(){})}};

// reveal
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});
document.querySelectorAll('.rv').forEach(function(e){io.observe(e)});
// countdown (Asia/Kolkata)
var T=new Date('2026-12-13T20:22:00+05:30').getTime();
function tick(){var d=T-Date.now();
 if(d<=0){$('cdbox').hidden=true;$('done').hidden=false;return}
 $('d').textContent=Math.floor(d/864e5);$('h').textContent=Math.floor(d%864e5/36e5);$('m').textContent=Math.floor(d%36e5/6e4);var se=$('s');se.textContent=Math.floor(d%6e4/1e3);se.classList.remove('pp');void se.offsetWidth;se.classList.add('pp')}
tick();setInterval(tick,1000);
(function(){var n=48,p='',i,a,r,sp='',pt='';for(i=0;i<n*2;i++){a=Math.PI*i/n;r=i%2?90:100;p+=(i?'L':'M')+(110+r*Math.cos(a)).toFixed(1)+' '+(110+r*Math.sin(a)).toFixed(1)}p+='Z';
for(i=0;i<12;i++){a=Math.PI*i/6;sp+='<path d="M110 110L'+(110+82*Math.cos(a)).toFixed(1)+' '+(110+82*Math.sin(a)).toFixed(1)+'"/>';pt+='<ellipse cx="110" cy="64" rx="9" ry="20" transform="rotate('+(i*30)+' 110 110)"/>'}
$('chk').innerHTML='<svg viewBox="0 0 220 220" aria-hidden="true"><defs><radialGradient id="cg" cx="40%" cy="35%"><stop offset="0" stop-color="#F5E8C8"/><stop offset=".5" stop-color="#C9A45C"/><stop offset="1" stop-color="#8c6a2b"/></radialGradient></defs><path d="'+p+'" fill="url(#cg)"/><circle cx="110" cy="110" r="86" fill="none" stroke="#8c6a2b" stroke-width="3"/><circle cx="110" cy="110" r="80" fill="none" stroke="#C9A45C" stroke-width="5"/><g class="cin"><g stroke="#C9A45C" stroke-width="4" fill="none">'+sp+'</g><g fill="url(#cg)" stroke="#8c6a2b" stroke-width="1">'+pt+'</g><circle cx="110" cy="110" r="30" fill="none" stroke="#C9A45C" stroke-width="6"/></g><circle cx="110" cy="110" r="14" fill="url(#cg)" stroke="#8c6a2b" stroke-width="2"/></svg>'})();
document.querySelectorAll('.ele').forEach(function(e){if(!e.getAttribute('src'))e.src=document.querySelector('.ele[src]').src});
// hero particles + parallax
var gp=$('gp'),hi=$('hi');
if(!rm){for(var j=0;j<18;j++){var s=document.createElement('i');s.className='gd';s.style.left=Math.random()*100+'%';s.style.animationDuration=(10+Math.random()*10)+'s';s.style.animationDelay=(-Math.random()*14)+'s';gp.appendChild(s)}
 addEventListener('scroll',function(){if(scrollY<1200)hi.style.transform='translate3d(0,'+(scrollY*.1)+'px,0)'},{passive:true})}
// share
var url=location.href.split('#')[0];
// music
var on=false;
try{on=sessionStorage.getItem('music')==='1'}catch(e){}
au.volume=1;
function setM(v){on=v;$('mt').style.opacity=v?1:.5;try{sessionStorage.setItem('music',v?'1':'0')}catch(e){}}
setM(false);
$('mt').onclick=function(){
 if(!au.getAttribute('src')){toast('Music file not added yet');return}
 if(on){au.pause();setM(false)}else{au.play().then(function(){setM(true)},function(){toast('Music unavailable')})}};
})();
