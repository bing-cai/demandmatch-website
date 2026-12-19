/* Pixel clouds mockup (2026-12-16): the site's Mint sky, pixelated, clouds drift slowly and glide a little when the page scrolls. */
(function(){
var cv=document.createElement('canvas');cv.id='dm-sky';cv.setAttribute('aria-hidden','true');document.body.prepend(cv);
var cx=cv.getContext('2d');
var top=[134,204,244],bot=[196,232,252]; /* the pale blue sky of the palette mockup (Richard, 2026-12-16) */
var tones=['#ffffff','#ffffff','#f6f9fc','#e3eef7']; /* white pixel clouds, only a faint shade underneath (Richard, 2026-12-16) */
var PX=13,W=0,H=0,layers=[],seed=7;
var still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function rnd(){seed=(seed*16807)%2147483647;return seed/2147483647}
function cloud(w){
  var h=Math.round(w*.42),b=[],n=3+Math.floor(rnd()*4),i,x,y;
  for(i=0;i<n;i++){var r=w*(.16+rnd()*.16);b.push({x:w*.18+rnd()*w*.64,y:h-r*.55-rnd()*h*.25,r:r})}
  var c=document.createElement('canvas');c.width=w;c.height=h;var g=c.getContext('2d');
  for(y=0;y<h-2;y++)for(x=0;x<w;x++){
    var best=null;
    for(i=0;i<n;i++){var o=b[i],d=((x-o.x)*(x-o.x)+((y-o.y)*1.25)*((y-o.y)*1.25))/(o.r*o.r);if(d<=1&&(!best||o.y-o.r<best.y-best.r))best=o}
    if(!best)continue;
    var t=(y-best.y)/best.r;g.fillStyle=tones[t<-.55?0:t<.1?1:t<.5?2:3];g.fillRect(x,y,1,1);
  }
  return c;
}
function build(){
  seed=7;var s=8/PX;
  /* more depth (local try, 2026-12-19): the far clouds paler and slower, the near ones faster; ?fx= without sky keeps the old values */
  var deep=!window.dmFx||window.dmFx.indexOf('sky')>-1;
  layers=(deep?[{sp:.03,dr:.4,a:.62,n:16,mn:12,mx:22},{sp:.09,dr:1,a:.88,n:12,mn:24,mx:42},{sp:.2,dr:1.9,a:1,n:7,mn:42,mx:70}]:[{sp:.04,dr:.6,a:.8,n:16,mn:14,mx:26},{sp:.08,dr:1,a:.92,n:12,mn:24,mx:42},{sp:.13,dr:1.6,a:1,n:8,mn:38,mx:64}]).map(function(L){
    var f=Math.max(H*2.2,60),cs=[];
    for(var i=0;i<L.n;i++){var w=Math.max(8,Math.round((L.mn+rnd()*(L.mx-L.mn))*s));cs.push({img:cloud(w),x:rnd()*(W+w),y:(i+rnd()*.7)/L.n*f})}
    L.f=f;L.cs=cs;return L;
  });
}
function resize(){W=Math.ceil(innerWidth/PX);H=Math.ceil(innerHeight/PX);cv.width=W;cv.height=H;cx.imageSmoothingEnabled=false;build()}
function sky(){
  var n=10;
  for(var i=0;i<n;i++){
    var f=i/(n-1),c=top.map(function(v,j){return Math.round(v+(bot[j]-v)*f)});
    cx.fillStyle='rgb('+c+')';var y0=Math.floor(i*H/n),y1=Math.floor((i+1)*H/n);cx.fillRect(0,y0,W,y1-y0);
    if(i<n-1){var m=top.map(function(v,j){return Math.round(v+(bot[j]-v)*((i+1)/(n-1)))});cx.fillStyle='rgb('+m+')';for(var x=i%2;x<W;x+=2)cx.fillRect(x,y1-1,1,1)}
  }
}
var t0=performance.now(),sy=scrollY;
function frame(now){
  var t=still?0:(now-t0)/1000;
  sy+=(scrollY-sy)*(still?1:.04); /* clouds glide after the scroll, never jump */
  sky();
  layers.forEach(function(L){
    cx.globalAlpha=L.a;
    L.cs.forEach(function(c){
      var w=c.img.width,span=W+w,x=Math.round((((c.x+t*L.dr*8/PX)%span)+span)%span-w);
      var y=Math.round(((c.y-sy*L.sp/PX)%L.f+L.f)%L.f-c.img.height);
      if(!(y<H&&y+c.img.height>0)){c.v=0;return}
      var hit=covers(x*PX,y*PX,w*PX,c.img.height*PX);
      if(c.v==null)c.v=hit?0:1;
      c.v+=((hit?0:1)-c.v)*(still?1:.08); /* a cloud drifting towards words fades out, and back in once clear */
      if(c.v>.02){cx.globalAlpha=L.a*c.v;cx.drawImage(c.img,x,y)}
    });
  });
  cx.globalAlpha=1;requestAnimationFrame(frame);
}
/* Clouds only where no words stand on the sky (Richard, 2026-12-16): every element with its own text whose ancestors are all
   see-through (no background, no card) marks a zone; a cloud overlapping a zone is not drawn. Zones are measured in page
   coordinates and re-measured on resize and every 1.5 s, as the page reveals and changes. */
var zones=[],PAD=28;
function clear(el){
  for(var n=el;n&&n!==document.body;n=n.parentElement){
    var c=getComputedStyle(n);
    if(c.backgroundImage!=='none')return false;
    var m=c.backgroundColor.match(/[\d.]+/g);
    if(m&&(m.length<4||+m[3]>0))return false;
    if(n.id==='dm-sky'||n.classList.contains('top'))return false;
  }
  return true;
}
function measure(){
  var seen=new Set(),out=[],ok=new Map(),wk=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),t;
  while(t=wk.nextNode()){
    if(!/\S/.test(t.nodeValue))continue;
    var el=t.parentElement;if(!el||seen.has(el))continue;seen.add(el);
    if(!el.offsetParent&&getComputedStyle(el).position!=='fixed')continue;
    if(!ok.has(el))ok.set(el,clear(el));
    if(!ok.get(el))continue;
    var r=document.createRange();r.selectNodeContents(el);var b=r.getBoundingClientRect();
    if(b.width<2||b.height<2)continue;
    out.push([b.left-PAD,b.top+scrollY-PAD,b.right+PAD,b.bottom+scrollY+PAD]);
  }
  zones=out;
}
function covers(x,y,w,h){
  var top=y+scrollY,bot=top+h,r=x+w;
  for(var i=0;i<zones.length;i++){var z=zones[i];if(x<z[2]&&r>z[0]&&top<z[3]&&bot>z[1])return true}
  return false;
}
addEventListener('load',measure);setTimeout(measure,300);setInterval(measure,1500);addEventListener('resize',function(){setTimeout(measure,100)});
addEventListener('resize',resize);resize();requestAnimationFrame(frame);
})();
