(function(){
var root=document.getElementById('aca2Mos');if(!root)return;
var seen={},gal=[];[].slice.call(document.querySelectorAll('.acr-mc__tile')).forEach(function(t){var u=t.getAttribute('data-full');if(u&&!seen[u]){seen[u]=1;gal.push({src:u,cap:t.getAttribute('data-cap')||''})}});
gal.sort(function(a,b){return a.src<b.src?-1:1});
var slots=[].slice.call(root.querySelectorAll('.aca2-mos__slot'));if(gal.length<slots.length)return;
var all=root.querySelector('.aca2-mos__all');
var N=gal.length,DUR=3400,shown=[],ptr=0,turn=0,seenMax=0,hover=false,vis=false,t0=0,el=0,raf=0;
var RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
function pad(n){return(n<10?'0':'')+n}
function setCount(){}
function fill(s,i){var g=gal[i];s.setAttribute('data-full',g.src);s.setAttribute('data-cap',g.cap);s.setAttribute('aria-label','Ampliar: '+g.cap);s.querySelector('.aca2-mos__cap').textContent=g.cap}
slots.forEach(function(s,k){shown[k]=k;fill(s,k);var im=document.createElement('img');im.className='aca2-mos__img';im.alt=gal[k].cap;im.decoding='async';im.src=gal[k].src;s.insertBefore(im,s.firstChild)});
ptr=slots.length;seenMax=slots.length;setCount();
function nextIdx(){var i=ptr;while(shown.indexOf(i%N)>-1)i++;ptr=(i+1)%N;return i%N}
function swap(){
var k=turn%slots.length;turn++;var s=slots[k],i=nextIdx(),g=gal[i];
var im=new Image();im.className='aca2-mos__img is-in';im.alt=g.cap;im.decoding='async';im.src=g.src;
var go=function(){var old=s.querySelectorAll('.aca2-mos__img');s.insertBefore(im,s.querySelector('.aca2-mos__cap'));fill(s,i);shown[k]=i;
requestAnimationFrame(function(){requestAnimationFrame(function(){im.classList.add('is-on')})});
setTimeout(function(){old.forEach(function(o){o.remove()});im.classList.remove('is-in','is-on')},1700);
seenMax=Math.min(N,seenMax+1);if(i+1>seenMax&&seenMax<N){}setCount()};
(im.decode?im.decode():Promise.resolve()).then(go,go);
}
function paused(){return hover||!vis||document.hidden||!!document.querySelector('.acr-lb.is-open')}
function loop(ts){raf=requestAnimationFrame(loop);if(!t0)t0=ts;var dt=ts-t0;t0=ts;if(paused())return;el+=dt;if(el>=DUR){el=0;swap()}}
if(!RM){
root.addEventListener('mouseenter',function(){hover=true});root.addEventListener('mouseleave',function(){hover=false});
root.addEventListener('focusin',function(){hover=true});root.addEventListener('focusout',function(){hover=false});
new IntersectionObserver(function(es){vis=es[0].isIntersecting},{threshold:.35}).observe(root);
raf=requestAnimationFrame(loop);
}
function open(el){if(window.acrLbOpen)window.acrLbOpen(el)}
slots.forEach(function(s){s.addEventListener('click',function(){open(s)})});
all.addEventListener('click',function(){open(slots[0])});
})();
