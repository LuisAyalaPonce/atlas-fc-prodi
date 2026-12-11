/* Atlas FC · Academia — Arquitectura como diapositivas de 1 en 1 (entra de derecha a izquierda, como la cortina). */
(function(){if(!window.gsap)return;
function deck(acq,always,vert){if(!acq)return;var P=vert?'yPercent':'xPercent';
var S=Array.prototype.slice.call(acq.querySelectorAll('.acr-concept, .acr-open, .acr-block'));if(S.length<2)return;
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches,busy=false,cool=0,vh=function(){return innerHeight};
var y0=function(){return S[0].getBoundingClientRect().top+scrollY};
var inDeck=function(){return always||acq.classList.contains('is-open')&&!acq.classList.contains('is-gated')};
var idx=function(){return Math.round((scrollY-y0())/vh())};
var inside=function(){var y=scrollY,t=y0();return y>=t-2&&y<=t+(S.length-1)*vh()+2};
var jump=function(y){window.scrollTo({top:y,behavior:'instant'})};
var mark=function(){S.forEach(function(s,i){if(s.id==='acrMatter')s.classList.toggle('is-red',i===idx())})};
function go(to){
var from=idx();if(busy||to<0||to>=S.length||to===from)return;var _q=S[to].__seq;if(_q)_q.enter(to>from?0:8);busy=true;var d=to>from,el=S[d?to:from],zoomIn=d&&S[from].__seq&&S[to].classList.contains('acr-open'),zoomOut=!d&&S[to].__seq&&S[from].classList.contains('acr-open'),ty=y0()+to*vh();
if(reduce){jump(ty);mark();busy=false;return}
if(!d)setTimeout(mark,0);
el.style.position='relative';el.style.zIndex=30;
var done=function(){gsap.set(el,{clearProps:'transform'});el.style.zIndex='';el.style.position='';if(d)jump(ty);mark();setTimeout(function(){busy=false},120)};
if(zoomIn||zoomOut){var sv=S[zoomIn?from:to].querySelector('.atl-build__svg'),im=el.querySelector('.acr-open__img'),mp=el.querySelector('.acr-open__map'),T=1.8;
var fin=function(){gsap.set([el,sv,im,mp],{clearProps:'all'});el.style.zIndex='';el.style.position='';if(zoomIn)jump(ty);mark();setTimeout(function(){busy=false},120)};
if(zoomIn){gsap.set(el,{y:-vh(),opacity:0});gsap.set(mp,{opacity:0});gsap.set(im,{scale:1.35});
gsap.to(sv,{scale:2.6,opacity:0,duration:T,ease:'power2.inOut'});gsap.to(im,{scale:1,duration:T,ease:'power2.out'});
gsap.to(el,{opacity:1,duration:T,ease:'power2.inOut',onComplete:function(){gsap.to(mp,{opacity:1,duration:.5,onComplete:fin})}})}
else{jump(ty);gsap.set(el,{y:-vh(),opacity:1});gsap.set(sv,{scale:2.6,opacity:0});
gsap.to(sv,{scale:1,opacity:1,duration:T,ease:'power2.inOut'});gsap.to(im,{scale:1.35,duration:T,ease:'power2.in'});gsap.to(mp,{opacity:0,duration:.4});
gsap.to(el,{opacity:0,duration:T,ease:'power2.inOut',onComplete:fin})}return}
var a0={y:-vh()},a1={},b0={y:-vh()},b1={};a0[P]=100;a1[P]=0;b0[P]=0;b1[P]=100;a1.duration=b1.duration=1;a1.ease=b1.ease='expo.inOut';a1.onComplete=b1.onComplete=done;
if(d){gsap.set(el,a0);gsap.to(el,a1)}
else{jump(ty);gsap.set(el,b0);gsap.to(el,b1)}}
var step=function(dir){var i=idx();var q=S[i]&&S[i].__seq;if(q&&q.step(dir))return true;if(dir>0&&i<S.length-1){go(i+1);return true}if(dir<0&&i>0){go(i-1);return true}return false};
acq.__next=function(){var i=idx();if(i<S.length-1)go(i+1)};
addEventListener('wheel',function(e){if(always||!inDeck())return;if(busy){e.preventDefault();return}
var dir=e.deltaY>0?1:-1;if(Math.abs(e.deltaY)<4)return;var now=performance.now();
if(always&&!inside()){var y=scrollY,t=y0(),tl=t+(S.length-1)*vh();if(dir>0&&y>t-vh()*.9&&y<t||dir<0&&y<tl+vh()*.9&&y>tl){e.preventDefault();if(now-cool<500)return;cool=now;busy=true;var to=dir>0?t:tl;if(dir<0&&S[S.length-1].__seq)S[S.length-1].__seq.enter(8);if(dir>0&&S[0].__seq)S[0].__seq.enter(0);var pr={y:y};gsap.to(pr,{y:to,duration:reduce?0:.7,ease:'power2.inOut',onUpdate:function(){jump(pr.y)},onComplete:function(){jump(to);setTimeout(function(){busy=false},120)}})}return}
if(!inside())return;
var i0=idx(),q0=S[i0]&&S[i0].__seq;if(dir>0&&i0>=S.length-1||dir<0&&i0<=0){if(q0){if(now-cool<500){e.preventDefault();return}if(q0.step(dir)){e.preventDefault();cool=now}}return}
e.preventDefault();if(now-cool<500)return;cool=now;step(dir)},{passive:false});
addEventListener('keydown',function(e){if(always||!inDeck()||!inside()||e.target.closest&&e.target.closest('input,textarea,select'))return;
var k=e.key,dir=(k==='ArrowDown'||k==='PageDown'||k===' ')?1:(k==='ArrowUp'||k==='PageUp')?-1:0;if(!dir)return;
if(busy){e.preventDefault();return}var i=idx(),q=S[i]&&S[i].__seq;if(dir>0&&i>=S.length-1||dir<0&&i<=0){if(q&&q.step(dir))e.preventDefault();return}e.preventDefault();step(dir)});
var ty0=0;addEventListener('touchstart',function(e){ty0=e.touches[0].clientY},{passive:true});
addEventListener('touchmove',function(e){if(always)return;if(!inDeck()||!inside())return;var dy=ty0-e.touches[0].clientY,dir=dy>0?1:-1,i=idx();
var q=S[i]&&S[i].__seq;if(dir>0&&i>=S.length-1||dir<0&&i<=0){if(q&&Math.abs(dy)>40&&!busy){if(q.step(dir)){e.preventDefault();ty0=e.touches[0].clientY}}else if(q&&Math.abs(dy)<=40)e.preventDefault();return}e.preventDefault();if(!busy&&Math.abs(dy)>40){step(dir);ty0=e.touches[0].clientY}},{passive:false});
}
deck(document.getElementById('acqBuild'),true,true);deck(document.getElementById('acqPart2'),false);
})();

(function(){var hs=[].slice.call(document.querySelectorAll('.acr-hs'));if(!hs.length)return;
hs.forEach(function(h){h.querySelector('.acr-hs__dot').addEventListener('click',function(e){e.stopPropagation();if(window.__acrSheet&&window.__acrSheet(h))return;var o=h.classList.contains('is-open');hs.forEach(function(x){x.classList.remove('is-open');x.querySelector('.acr-hs__dot').setAttribute('aria-expanded','false')});if(!o){h.classList.add('is-open');this.setAttribute('aria-expanded','true')}})});
document.addEventListener('click',function(){hs.forEach(function(x){x.classList.remove('is-open')})})})();

(function(){var tiles=[].slice.call(document.querySelectorAll('.acr-mc__tile'));if(!tiles.length)return;
var lb=document.createElement('div');lb.className='acr-lb';lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.innerHTML='<button class="acr-lb__x" type="button" aria-label="Cerrar"><svg viewBox="0 0 14 14"><path d="M1 1l12 12M13 1L1 13"/></svg></button><button class="acr-lb__nav acr-lb__nav--p" type="button" aria-label="Anterior"><svg viewBox="0 0 14 14"><path d="M9 1L3 7l6 6"/></svg></button><button class="acr-lb__nav acr-lb__nav--n" type="button" aria-label="Siguiente"><svg viewBox="0 0 14 14"><path d="M5 1l6 6-6 6"/></svg></button><figure class="acr-lb__fig"><img class="acr-lb__img" alt=""><figcaption class="acr-lb__cap"></figcaption></figure>';document.body.appendChild(lb);
var im=lb.querySelector('img'),cp=lb.querySelector('figcaption'),cols=document.querySelector('.acr-matter__cols'),last=null;
var gal=[],seen={};tiles.forEach(function(t){var u=t.getAttribute('data-full');if(!seen[u]){seen[u]=1;gal.push(t)}});gal.sort(function(a,b){return a.getAttribute('data-full')<b.getAttribute('data-full')?-1:1});var gi=0;
function show(i){gi=(i+gal.length)%gal.length;var t=gal[gi];last=t;im.src=t.getAttribute('data-full');im.alt=cp.textContent=t.getAttribute('data-cap')||''}
function open(t){gi=Math.max(0,gal.indexOf(gal.filter(function(g){return g.getAttribute('data-full')===t.getAttribute('data-full')})[0]));show(gi);lb.classList.add('is-open');if(cols)cols.classList.add('is-paused');lb.querySelector('button').focus()}
function close(){lb.classList.remove('is-open');if(cols)cols.classList.remove('is-paused');if(last)last.focus({preventScroll:true})}
tiles.forEach(function(t){t.addEventListener('click',function(){open(t)})});window.acrLbOpen=open;
lb.addEventListener('click',function(e){if(e.target.closest('.acr-lb__nav'))return;close()});
lb.querySelector('.acr-lb__nav--p').addEventListener('click',function(e){e.stopPropagation();show(gi-1)});lb.querySelector('.acr-lb__nav--n').addEventListener('click',function(e){e.stopPropagation();show(gi+1)});
var sx=0;lb.addEventListener('touchstart',function(e){sx=e.touches[0].clientX},{passive:true});lb.addEventListener('touchend',function(e){var dx=e.changedTouches[0].clientX-sx;if(Math.abs(dx)>50)show(gi+(dx<0?1:-1))});
['wheel','touchmove'].forEach(function(n){lb.addEventListener(n,function(e){e.stopPropagation();e.preventDefault()},{passive:false})});
addEventListener('keydown',function(e){if(!lb.classList.contains('is-open'))return;e.stopPropagation();if(e.key==='Escape')close();else if(e.key==='ArrowRight'){e.preventDefault();show(gi+1)}else if(e.key==='ArrowLeft'){e.preventDefault();show(gi-1)}else e.preventDefault()},true);
})();
