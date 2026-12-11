(function(){var o=document.querySelector('.acr-open');if(!o)return;var mq=matchMedia('(max-width:767px)'),rot=false;
var sh=document.createElement('div');sh.className='acr-open__sheet';sh.setAttribute('role','status');sh.innerHTML='<p class="acr-open__sheet-t"></p><button class="acr-open__sheet-x" type="button" aria-label="Cerrar"><svg viewBox="0 0 14 14"><path d="M1 1l12 12M13 1L1 13"/></svg></button>';o.appendChild(sh);
var tx=sh.querySelector('p'),hs=[].slice.call(o.querySelectorAll('.acr-hs'));
function closeSheet(){sh.classList.remove('is-open');hs.forEach(function(x){x.classList.remove('is-open')})}
sh.querySelector('button').addEventListener('click',function(e){e.stopPropagation();closeSheet()});
window.__acrSheet=function(h){if(!mq.matches)return false;var same=h.classList.contains('is-open')&&sh.classList.contains('is-open');closeSheet();if(!same){h.classList.add('is-open');tx.textContent=h.querySelector('.acr-hs__card p').textContent;sh.classList.add('is-open')}return true};
function dims(){var r=(innerHeight-290)/innerWidth,s=document.documentElement.style;s.setProperty('--ry',(145)+'px');s.setProperty('--rs',r);s.setProperty('--rsi',1/r)}dims();addEventListener('resize',dims);
function set(v){rot=v;o.classList.toggle('is-rot',v);if(!v)closeSheet()}
var tm=0;o.__seq={step:function(){return false},enter:function(){clearTimeout(tm);set(false);if(mq.matches)window.__acrSheet(hs[0])}};if(mq.matches)window.__acrSheet(hs[0]);
})();
