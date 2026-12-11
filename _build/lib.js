var RULES=[
['hero','hero','home'],['afi-hero','hero','aficion'],['vis-hero','hero','visorias'],['sp-hero','hero','patrocinadores'],
['news-card','card','news'],['blog-card','card','blog'],['blog-feature','card','feature'],['promo-card','card','promo'],['sp-card','card','sponsor'],['squad-card','card','squad'],['prog-card','card','program'],['recurso-card','card','resource'],['asesor-card','card','advisor'],
['afi-faq','faq','aficion'],['vis-faq','faq','visorias'],['lightbox','lightbox','noticias'],['vis-lb','lightbox','visorias'],['afi-section','page-section','aficion'],['vis-sec','page-section','visorias'],
['afi-head','section-head'],['afi-block','content-block'],['afi-asesores','asesores'],['afi-honor','honor'],['afi-prog-head','prog-head'],['afi-programs','programs'],['afi-recursos','recursos'],['afi-reventa','reventa'],['afi-rule-edge','rule-edge'],['afi-seguro','seguro'],['afi-stadium','stadium'],['afi-zona','zona'],
['vis','visorias'],['vis-alert','alert'],['vis-band','band'],['vis-br-m','br-m'],['vis-btn','btn'],['vis-camino','camino'],['vis-cnode','camino-node'],['vis-cta','cta-banner'],['vis-denuncia','denuncia'],['vis-eyebrow','section-eyebrow'],['vis-field','form-field'],['vis-form','form'],['vis-free','free'],['vis-glow-news','glow-news'],['vis-in','is-in'],['vis-input','form-input'],['vis-req','requirements'],['vis-steps','steps'],['vis-sub','section-sub'],['vis-textarea','form-textarea'],['vis-title','section-title'],['vis-wrap','wrap'],['vis-zoom','zoom'],
['sp-grid','card-grid'],['sp-main','page-body']
];
var RMAP={};RULES.forEach(r=>RMAP[r[0]]=r);
var esc=s=>s.replace(/[-\/\\^$*+?.()|[\]{}]/g,'\\$&');
var ALT=RULES.map(r=>r[0]).sort((a,b)=>b.length-a.length).map(esc).join('|');
var reCss=new RegExp('\\.('+ALT+')(__[\\w-]+|--[\\w-]+)?(?![\\w-])','g');
function splitTop(s){var out=[],d=0,b=0;for(var i=0;i<s.length;i++){var c=s[i];if(c==='(')d++;else if(c===')')d--;else if(c===','&&d===0){out.push(s.slice(b,i));b=i+1}}out.push(s.slice(b));return out}
function selOne(sel){var st={};return sel.replace(reCss,function(m,blk,suf){var r=RMAP[blk],n=r[1],v=r[2];suf=suf||'';if(!v)return '.'+n+suf;var el=suf.indexOf('__')===0;if(!el){if(st[blk])return '.'+n+suf;st[blk]=1;return suf===''?'.'+n+'--'+v:'.'+n+'--'+v+'.'+n+suf}if(st[blk])return '.'+n+suf;st[blk]=1;return '.'+n+'--'+v+' .'+n+suf})}
function selFn(pre){return splitTop(pre).map(selOne).join(',')}
function blogSel(pre){return pre.replace(/\.blog__head(?![\w-])/g,'.hero--noticias').replace(/\.blog__(eyebrow|title|sub)(?![\w-])/g,'.hero--noticias .hero__$1')}
function mapTok(t){for(var i=0;i<RULES.length;i++){var o=RULES[i][0],n=RULES[i][1],v=RULES[i][2];if(t===o)return v?n+' '+n+'--'+v:n;if(t.indexOf(o+'__')===0||t.indexOf(o+'--')===0)return n+t.slice(o.length)}return t}
var SORTED=RULES.slice().sort((a,b)=>b[0].length-a[0].length);
function mapTok2(t){for(var i=0;i<SORTED.length;i++){var o=SORTED[i][0],n=SORTED[i][1],v=SORTED[i][2];if(t===o)return v?n+' '+n+'--'+v:n;if(t.indexOf(o+'__')===0||t.indexOf(o+'--')===0)return n+t.slice(o.length)}
 var b={'blog__head':'hero hero--noticias','blog__eyebrow':'hero__eyebrow','blog__title':'hero__title','blog__sub':'hero__sub'};return b[t]||t}
function mapHtml(html){return html.replace(/class="([^"]*)"/g,function(m,c){var seen={},out=[];c.split(/\s+/).filter(Boolean).forEach(function(t){mapTok2(t).split(' ').forEach(function(x){if(!seen[x]){seen[x]=1;out.push(x)}})});return 'class="'+out.join(' ')+'"'})}
function mobileMedia(p){return /max-width:\s*(767|478)px/.test(p)}
function walk(css,h){var out='',start=0,stack=[],n=css.length,i,c,q,d;
 function skipStr(){q=css[i];i++;while(i<n&&css[i]!==q){if(css[i]==='\\')i++;i++}}
 for(i=0;i<n;i++){c=css[i];
  if(c==='"'||c==="'"){skipStr();continue}
  if(c==='('){d=1;i++;while(i<n&&d>0){var x=css[i];if(x==='(')d++;else if(x===')')d--;else if(x==='"'||x==="'"){skipStr()}i++}i--;continue}
  var mob=stack.some(function(s){return s===true});
  if(c==='{'){var pre=css.slice(start,i),t=pre.trim(),np;
   if(t.charAt(0)==='@'){np=h.at?h.at(pre):pre;stack.push(/^@media/.test(t)?mobileMedia(t):null)}else{np=h.prelude?h.prelude(pre,mob):pre;stack.push(null)}
   out+=np+'{';start=i+1}
  else if(c===';'||c==='}'){var seg=css.slice(start,i),tt=seg.trim();
   out+=(tt&&tt.charAt(0)!=='@'&&h.decl?h.decl(seg,mob):seg)+c;if(c==='}')stack.pop();start=i+1}
 }
 return out+css.slice(start)}
var SP=[[4,1],[8,2],[12,3],[16,4],[20,5],[24,6],[32,8],[40,10],[48,12],[80,20],[107,27]];
function snapSp(px){if(px<=3)return null;var b=SP[0];for(var i=0;i<SP.length;i++){var dn=Math.abs(SP[i][0]-px),db=Math.abs(b[0]-px);if(dn<=db)b=SP[i]}return 'var(--sp-'+b[1]+')'}
var RAD=[[2,'sm'],[4,'md'],[6,'lg'],[10,'xl']];
function snapRad(px){if(px>=100)return 'var(--r-pill)';if(px<1)return null;var b=RAD[0];for(var i=0;i<RAD.length;i++){if(Math.abs(RAD[i][0]-px)<Math.abs(b[0]-px)||Math.abs(RAD[i][0]-px)===Math.abs(b[0]-px))b=RAD[i]}return 'var(--r-'+b[1]+')'}
var FS=[['body-sm',11,10],['body',13,12],['lead',15,14],['body-lg',16,15],['read',17,16],['lead-lg',21,17],['micro',10,10],['tags',11,11],['btn',12,12],['mono-lg',13,12],['mono-num',21,18],['sub-sm',12,11],['sub-md',15,14],['sub-lg',19,16],['sub-xl',24,20],['hero-wide',29,15],['h5',20,19],['h4',24,22],['num',26,20],['h3',30,26],['num-lg',31,24],['h2',36,28],['menu',34,38],['h1',48,31],['score',50,30],['display',78,37],['counter',86,40],['poster',128,46]];
function snapFs(px,mob){var b=FS[0],k=mob?2:1;for(var i=0;i<FS.length;i++){if(Math.abs(FS[i][k]-px)<Math.abs(b[k]-px))b=FS[i]}return 'var(--fs-'+b[0]+')'}
var STAT={sp:0,rad:0,fs:0,sh:0,rgba:0,rgbaLeft:[]};
var WH={'0.92':'--atlas-fg-1','0.84':'--atlas-fg-read','0.72':'--atlas-fg-2','0.56':'--atlas-fg-3','0.4':'--atlas-fg-4','0.36':'--atlas-border-strong','0.22':'--atlas-border','0.14':'--atlas-border-soft','0.05':'--atlas-surface-1','0.1':'--atlas-surface-2','0.16':'--atlas-surface-3'};
var BK={'0.4':'--atlas-veil-soft','0.8':'--atlas-veil-hard','0.75':'--atlas-menu-main','0.55':'--atlas-menu-sub'};
var SO={'0.65':'--atlas-surface-glass','0.48':'--atlas-surface-glass-soft'};
var COL={'255,255,255':'--atlas-white','0,0,0':'--atlas-black','233,14,18':'--atlas-red','13,12,12':'--atlas-black-soft','24,23,23':'--atlas-black-raised','42,41,41':'--atlas-black-high','184,10,14':'--atlas-red-deep','74,5,7':'--atlas-red-wine','207,167,84':'--atlas-gold','31,138,91':'--atlas-success'};
function rgbaFn(val){return val.replace(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*([\d.]+)\s*)?\)/g,function(m,r,g,b,a){var key=r+','+g+','+b,tok=COL[key];if(!tok){STAT.rgbaLeft.push(m);return m}a=a===undefined?1:+a;STAT.rgba++;if(a>=1)return 'var('+tok+')';var as=String(a);var ex=key==='255,255,255'?WH[as]:key==='0,0,0'?BK[as]:key==='13,12,12'?SO[as]:null;if(ex)return 'var('+ex+')';var pct=Math.round(a*10000)/100;return 'color-mix(in srgb, var('+tok+') '+pct+'%, transparent)'})}
function declFn(seg,mob){
 var m=seg.match(/^(\s*)([\w-]+)(\s*:\s*)([\s\S]*?)(\s*!important)?(\s*)$/);if(!m)return seg;
 var ws=m[1],prop=m[2],colon=m[3],val=m[4],imp=m[5]||'',tail=m[6],P=prop.toLowerCase();
 if(P.charAt(0)!=='-'||P.indexOf('--')===0){}
 if(/^(padding|margin)(-(top|right|bottom|left|inline|block)(-(start|end))?)?$|^(gap|row-gap|column-gap)$/.test(P)&&!/\(/.test(val)&&!/-\d|-\./.test(val)&&/px/.test(val)){
  val=val.replace(/(\d*\.?\d+)px/g,function(s,n){var t=snapSp(+n);if(t){STAT.sp++;return t}return s})}
 else if(/^border(-(top|bottom|start|end)-(left|right|start|end))?-radius$/.test(P)&&!/\(/.test(val)&&/px/.test(val)){
  val=val.replace(/(\d*\.?\d+)px/g,function(s,n){var t=snapRad(+n);if(t){STAT.rad++;return t}return s})}
 else if(P==='font-size'&&/^\s*\d*\.?\d+px\s*$/.test(val)){STAT.fs++;val=snapFs(parseFloat(val),mob)}
 else if(P==='box-shadow'&&!/var\(--shadow/.test(val)&&!/inset|^\s*none/.test(val)){
  var s=val.match(/(-?[\d.]+)px\s+(-?[\d.]+)px\s+([\d.]+)px/);
  if(s&&+s[3]>0){STAT.sh++;var red=/233\s*,\s*14\s*,\s*18|--atlas-red(?!-)/.test(val);var bl=+s[3];val=red?'var(--shadow-cta-red)':bl<=3?'var(--shadow-elev-1)':bl<=16?'var(--shadow-elev-2)':'var(--shadow-elev-3)'}}
 if(/rgba?\(/.test(val))val=rgbaFn(val);
 return ws+prop+colon+val+imp+tail}
var BPMAX={1099:991,1100:991,1023:991,1024:991,920:991,900:991,639:478,599:478,600:478,480:478,479:478,420:478};
var BPMIN={1100:992,1024:992,901:992,1023:992};
var BPLEFT={};
function atFn(pre){if(!/^\s*@media/.test(pre))return pre;return pre.replace(/\((max|min)-width:\s*(\d+)px\)/g,function(m,k,v){v=+v;var t=(k==='max'?BPMAX:BPMIN)[v];if(t===undefined){var ok=k==='max'?[991,767,478]:[992,768];if(ok.indexOf(v)<0)BPLEFT[k+v]=1;return m}return '('+k+'-width: '+t+'px)'})}
function stripC(s){return s.replace(/\/\*[\s\S]*?\*\//g,'')}
