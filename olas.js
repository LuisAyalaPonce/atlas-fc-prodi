function initOlas(cv){
var ctx=cv.getContext('2d'),cs=getComputedStyle(document.documentElement);
var tok=function(n,d){return cs.getPropertyValue(n).trim()||d};
var red=tok('--atlas-red','#E90E12'),grey=tok('--atlas-fg-2','#999'),black=tok('--atlas-black','#000'),ff=tok('--font-display','sans-serif');
var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
var N=65,W=0,H=0,dpr=1,S=0,cx=0,cy=0,amp=0,rt;
function size(){dpr=Math.min(devicePixelRatio||1,1.5);W=cv.clientWidth;H=cv.clientHeight;cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);S=Math.min(W,H*1.5)*.25*(+cv.dataset.scale||1);cx=W/2;cy=H*(+cv.dataset.cy||.5);amp=S*.09;if(reduce)draw(1500)}
new ResizeObserver(function(){clearTimeout(rt);rt=setTimeout(size,100)}).observe(cv);
var SRC=[[-.6,-.4],[.55,-.5],[0,.65]];
var PK=[[0,0,.3,14,3.07,'ACADEMIA AGA'],[-.237,.573,.13,60,1.55,'ADMINISTRACIÓN'],[.237,.573,.13,60,1.55,'FUERZAS BÁSICAS'],[.573,.237,.13,60,1.55,'FEMENIL'],[.573,-.237,.13,60,1.55,'PRIMER EQUIPO']];
var TAU=6.2832,NB=96;
function wobAt(i,an,t){return 1+.32*Math.sin(3*an+i*2.1+t*.45)+.18*Math.sin(5*an-i*1.3-t*.35)+.1*Math.sin(2*an+t*.25)}
function hAt(x,z,t){var s=0;for(var k=0;k<3;k++){var d=Math.hypot(x-SRC[k][0],z-SRC[k][1]);s+=Math.sin(d*7-t*(1.4+k*.2)+k*2)*Math.exp(-d*1.1)}var c=0;for(var i=0;i<PK.length;i++){var p=PK[i],dx=x-p[0],dz=z-p[1],an=Math.atan2(dz,dx),w=wobAt(i,an,t);c+=Math.exp(-(dx*dx+dz*dz)*p[3]*w*w)*p[4]*(1+.12*Math.sin(an*2+i))*(1+Math.sin(t*1.3+i*1.7)*.007)}return s*.042+c}
var pts=[];
function add(x,z){var f=0,bi=0;for(var i=0;i<PK.length;i++){var e=Math.exp(-((x-PK[i][0])*(x-PK[i][0])+(z-PK[i][1])*(z-PK[i][1]))*PK[i][3]);if(e>f){f=e;bi=i}}pts.push({x:x,z:z,f:f,bi:bi})}
var LIM=1-8*2/(N-1);
for(var i=0;i<N;i++)for(var j=0;j<N;j++){var x=i/(N-1)*2-1,z=j/(N-1)*2-1,sk=0;if(Math.abs(x)>LIM||Math.abs(z)>LIM)continue;for(var u=0;u<PK.length;u++){var dx=x-PK[u][0],dz=z-PK[u][1];if(dx*dx+dz*dz<PK[u][2]*PK[u][2])sk=1}if(!sk)add(x,z)}
PK.forEach(function(P){var st=P[2]>.2?.019:.014,Q=Math.round(P[2]/st);for(var q=0;q<=Q;q++){var rr=q*st,n=q?Math.round(TAU*rr/st):1;for(var m=0;m<n;m++){var an=m/n*TAU+q;add(P[0]+rr*Math.cos(an),P[1]+rr*Math.sin(an))}}});
pts.sort(function(a,b){return (a.x+a.z)-(b.x+b.z)});
var n=pts.length,PX=new Float32Array(n),PY=new Float32Array(n),DP=new Float32Array(n),FF=new Float32Array(n),BI=new Uint8Array(n),Y=new Float32Array(n);
var SA=[new Float32Array(n),new Float32Array(n),new Float32Array(n)],SE=[new Float32Array(n),new Float32Array(n),new Float32Array(n)];
var NI=PK.map(function(){return {idx:[],d2:[],bin:[]}});
pts.forEach(function(p,k){PX[k]=p.x-p.z;PY[k]=p.x+p.z;DP[k]=(p.x+p.z+2)/4;FF[k]=p.f;BI[k]=p.bi;
for(var s=0;s<3;s++){var d=Math.hypot(p.x-SRC[s][0],p.z-SRC[s][1]);SA[s][k]=d*7;SE[s][k]=Math.exp(-d*1.1)}
PK.forEach(function(P,i){var dx=p.x-P[0],dz=p.z-P[1],d2=dx*dx+dz*dz;if(d2*P[3]<30){var an=Math.atan2(dz,dx);NI[i].idx.push(k);NI[i].d2.push(d2);NI[i].bin.push(Math.round((an+Math.PI)/TAU*NB)%NB)}})});
var HL=PK.map(function(P,i){var a=[];for(var k=0;k<n;k++)if(BI[k]===i&&FF[k]>.05)a.push(k);return a});
var tw=new Float32Array(NB),ta=new Float32Array(NB);
var hv=[0,0,0,0,0],mx=-1e4,my=-1e4,last=0;
addEventListener('pointermove',function(e){var r=cv.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top});document.addEventListener('pointerleave',function(){mx=my=-1e4});
function draw(ms){
var t=ms/1000;ctx.clearRect(0,0,W,H);
for(var k=0;k<n;k++)Y[k]=(Math.sin(SA[0][k]-t*1.4)*SE[0][k]+Math.sin(SA[1][k]-t*1.6+2)*SE[1][k]+Math.sin(SA[2][k]-t*1.8+4)*SE[2][k])*.042;
for(var i=0;i<PK.length;i++){var P=PK[i],br=1+Math.sin(t*1.3+i*1.7)*.007;
for(var b=0;b<NB;b++){var an=b/NB*TAU-Math.PI,w=wobAt(i,an,t);tw[b]=w*w*P[3];ta[b]=P[4]*br*(1+.12*Math.sin(an*2+i))}
var N2=NI[i],id=N2.idx,d2=N2.d2,bn=N2.bin;for(var m=0;m<id.length;m++)Y[id[m]]+=Math.exp(-d2[m]*tw[bn[m]])*ta[bn[m]]}
var CR=PK.map(function(P){return [cx+(P[0]-P[1])*S*.78,cy+(P[0]+P[1])*S*.3-hAt(P[0],P[1],t)*amp]});
var hover=-1,bd=1e9;CR.forEach(function(c,i){var d=Math.hypot(mx-c[0],my-(c[1]+S*.05));if(d<(i?S*.11:S*.22)&&d<bd){bd=d;hover=i}});
for(var q=0;q<5;q++)hv[q]+=((q===hover?1:0)-hv[q])*.12;
cv.style.cursor=hover>=0?'pointer':'default';
ctx.fillStyle=red;var la=-1,sx=S*.78,sy=S*.3;
for(var k=0;k<n;k++){var y=Y[k],r=(.8+DP[k]*1.9)*(1+y*.35)*.25*(1-.5*FF[k]);if(r<.2)r=.2;
var hi=hv[BI[k]]*Math.pow(FF[k],.7);if(hi>.01)r*=1+hi*.9;
var al=.35+DP[k]*.5+y*.3;al=al<.25?.25:al>1?1:al;if(hi>al)al=hi;al=Math.round(al*16)/16;if(al!==la){ctx.globalAlpha=al;la=al}
ctx.fillRect(cx+PX[k]*sx-r,cy+PY[k]*sy-y*amp-r,r*2,r*2)}
for(var i=0;i<5;i++){if(hv[i]<.04)continue;var L=HL[i];ctx.globalAlpha=.1*hv[i];ctx.beginPath();for(var m=0;m<L.length;m+=2){var k=L[m],hi=hv[i]*Math.pow(FF[k],.7);if(hi<.15)continue;var px=cx+PX[k]*sx,py=cy+PY[k]*sy-Y[k]*amp,rr=1.8*(1+hi*2);ctx.moveTo(px+rr,py);ctx.arc(px,py,rr,0,TAU)}ctx.fill()}
ctx.globalAlpha=1;ctx.textAlign='center';
PK.forEach(function(P,i){var big=i===0;ctx.fillStyle=hv[i]>.35?red:grey;ctx.font='800 '+Math.max(big?14:10,S*(big?.075:.03))+'px '+ff;ctx.fillText(P[5],CR[i][0],CR[i][1]-S*(big?.07:.04))});
var white=tok('--atlas-white','#fff');
for(var v=1;v<5;v++){var out=hv[0]>hv[v],e=Math.max(hv[v],hv[0]);if(e<.02)continue;var A=out?CR[0]:CR[v],B=out?CR[v]:CR[0],mx2=(A[0]+B[0])/2,my2=Math.min(A[1],B[1])-S*.28;
var PA=PK[out?0:v],PB=PK[out?v:0],qp=function(u){var x=PA[0]+(PB[0]-PA[0])*u,z=PA[1]+(PB[1]-PA[1])*u;return [cx+(x-z)*sx,cy+(x+z)*sy-hAt(x,z,t)*amp-S*.012]};
var steps=48,lim=Math.floor(steps*e);ctx.strokeStyle=red;ctx.lineWidth=1.2;ctx.globalAlpha=.55*e;ctx.beginPath();for(var s=0;s<=lim;s++){var P=qp(s/steps);s?ctx.lineTo(P[0],P[1]):ctx.moveTo(P[0],P[1])}ctx.stroke();
var u=(t*.275+v*.2)%1;if(u<=e){for(var tr=10;tr>=0;tr--){var uu=u-tr*.012;if(uu<0)continue;var Q=qp(uu);ctx.globalAlpha=(1-tr/11)*.5*e;ctx.fillStyle=red;ctx.beginPath();ctx.arc(Q[0],Q[1],Math.max(1,S*.012*(1-tr/14)),0,TAU);ctx.fill()}
var D=qp(u),g=ctx.createRadialGradient(D[0],D[1],0,D[0],D[1],S*.06);g.addColorStop(0,white);g.addColorStop(.25,red);g.addColorStop(1,'color-mix(in srgb, '+red+' 0%, transparent)');ctx.globalAlpha=e;ctx.fillStyle=g;ctx.beginPath();ctx.arc(D[0],D[1],S*.06,0,TAU);ctx.fill()}
ctx.globalAlpha=1}
CR.forEach(function(c,i){var k=(i?1:1.5)*Math.max(1,S/260),pu=(Math.sin(t*2.4+i)+1)/2;ctx.fillStyle=black;ctx.beginPath();ctx.arc(c[0],c[1],5*k+1.5,0,TAU);ctx.fill();ctx.fillStyle=red;ctx.beginPath();ctx.arc(c[0],c[1],3*k*(1+hv[i]*.4),0,TAU);ctx.fill();ctx.strokeStyle=red;ctx.lineWidth=1;ctx.globalAlpha=.7*(1-pu);ctx.beginPath();ctx.arc(c[0],c[1],(5+pu*9)*k,0,TAU);ctx.stroke();ctx.globalAlpha=1})}
var run=false,vis=true;
function loop(ms){if(!run)return;requestAnimationFrame(loop);var b=cv.getBoundingClientRect();if(b.width>0&&b.bottom>0&&b.top<innerHeight)draw(ms)}
function go(){var want=vis&&!document.hidden&&!reduce;if(want&&!run){run=true;requestAnimationFrame(loop)}else if(!want)run=false}
document.addEventListener('visibilitychange',go);
size();
(document.fonts&&document.fonts.load('800 20px '+ff)||Promise.resolve()).then(function(){if(reduce)draw(1500);else go()});
}
document.querySelectorAll('canvas[data-olas]').forEach(initOlas);