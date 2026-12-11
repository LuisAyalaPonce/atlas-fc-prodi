(function(){
var body=document.querySelector('.art-body');if(!body)return;
var el=document.createElement('div');el.className='read-progress';el.setAttribute('aria-hidden','true');
el.innerHTML='<span class="read-progress__bar"></span>';document.body.appendChild(el);
var bar=el.firstChild,tick=false;
function update(){tick=false;var r=body.getBoundingClientRect(),vh=window.innerHeight;
var total=r.height-vh*0.6,done=-r.top+vh*0.4;var p=Math.max(0,Math.min(1,done/total));
bar.style.transform='scaleX('+p+')';el.classList.toggle('is-on',r.top<vh*0.5&&p<1);}
function req(){if(!tick){tick=true;requestAnimationFrame(update);}}
window.addEventListener('scroll',req,{passive:true});window.addEventListener('resize',req);update();
})();