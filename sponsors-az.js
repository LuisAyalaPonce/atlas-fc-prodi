(function(){
var grid=document.querySelector('.sp-grid');if(!grid)return;
var arrow='<svg viewBox="0 0 13 6" fill="none" aria-hidden="true"><path d="M13 2.96903L9.30172 5.93807V3.3976H0V2.54046H9.30172V0L13 2.96903Z" fill="currentColor"/></svg>';
var items=[].slice.call(grid.querySelectorAll('.sp-card')).map(function(a){var img=a.querySelector('.sp-card__logo img');return{url:a.href,name:a.querySelector('.sp-card__name').textContent.trim(),cat:a.querySelector('.sp-card__cat').textContent.trim(),desc:a.querySelector('.sp-card__desc').textContent.trim(),logo:img?img.getAttribute('src'):'',keep:img&&img.classList.contains('is-keep')}}).sort(function(a,b){return a.name.localeCompare(b.name,'es')});
var groups={},keys=[];items.forEach(function(s){var k=s.name[0].toUpperCase();if(!groups[k]){groups[k]=[];keys.push(k)}groups[k].push(s)});
var wrap=document.createElement('div');wrap.className='spz-list';wrap.setAttribute('aria-label','Patrocinadores A–Z');
wrap.innerHTML=keys.map(function(k){return '<section class="spz-group"><div class="spz-group__k">'+k+'</div>'+groups[k].map(function(s,i){var id='spz-'+k+i;
return '<article class="spz-row"><div class="spz-row__top"><span class="spz-logo"><img src="'+s.logo+'" alt="'+s.name+'"'+(s.keep?' class="is-keep"':'')+'></span><span class="spz-row__txt"><span class="spz-row__cat">'+s.cat+'</span><span class="spz-row__name">'+s.name+'</span></span><button class="spz-plus" type="button" aria-expanded="false" aria-controls="'+id+'" aria-label="Ver '+s.name+'"><span aria-hidden="true"></span></button></div><div class="spz-row__more" id="'+id+'"><div><div class="spz-row__body"><p class="spz-row__desc">'+s.desc+'</p><a class="spz-btn" href="'+s.url+'" target="_blank" rel="noopener">Visitar sitio'+arrow+'</a></div></div></div></article>'}).join('')+'</section>'}).join('');
grid.parentNode.insertBefore(wrap,grid.nextSibling);
wrap.addEventListener('click',function(e){var b=e.target.closest('.spz-plus');if(!b)return;var row=b.closest('.spz-row'),on=!row.classList.contains('is-open');
wrap.querySelectorAll('.spz-row.is-open').forEach(function(r){if(r!==row){r.classList.remove('is-open');r.querySelector('.spz-plus').setAttribute('aria-expanded','false')}});
row.classList.toggle('is-open',on);b.setAttribute('aria-expanded',on)});
})();