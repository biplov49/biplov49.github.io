(function(){
var m=document.querySelector('.menu'),n=document.querySelector('.top nav');
m.addEventListener('click',function(){m.setAttribute('aria-expanded',n.classList.toggle('open'))});
var h=document.querySelector('.has'),hb=h.querySelector('button');
var set=function(o){h.classList.toggle('open',o);hb.setAttribute('aria-expanded',o)};
hb.addEventListener('click',function(){set(!h.classList.contains('open'))});
document.addEventListener('click',function(e){if(!h.contains(e.target))set(false)});
h.addEventListener('keydown',function(e){if(e.key==='Escape'){set(false);hb.focus()}});
h.querySelectorAll('a').forEach(function(x){x.addEventListener('click',function(){set(false)})});
var q=document.getElementById('q');
if(q){var t=document.getElementById('topic'),c=document.getElementById('count'),ps=[].slice.call(document.querySelectorAll('.pub'));
var f=function(){var s=q.value.trim().toLowerCase(),k=0;ps.forEach(function(p){var ok=(!t.value||p.dataset.topic===t.value)&&p.textContent.toLowerCase().indexOf(s)>-1;p.hidden=!ok;if(ok)k++});
c.textContent=k?'Showing '+k+' of '+ps.length+' publications':'No publication matches. Try a different word or choose all topics.'};
q.addEventListener('input',f);t.addEventListener('change',f);f()}
var d=document.querySelector('dialog');
if(d){var b=[].slice.call(document.querySelectorAll('.gal button')),i=0,im=d.querySelector('img'),p=d.querySelector('p');
var show=function(k){i=(k+b.length)%b.length;im.src=b[i].dataset.full;im.alt=b[i].querySelector('img').alt;p.textContent=b[i].parentNode.querySelector('figcaption').textContent};
b.forEach(function(x,k){x.addEventListener('click',function(){show(k);d.showModal()})});
d.querySelector('.prev').onclick=function(){show(i-1)};d.querySelector('.next').onclick=function(){show(i+1)};d.querySelector('.close').onclick=function(){d.close()};
d.addEventListener('click',function(e){if(e.target===d)d.close()});
d.addEventListener('keydown',function(e){if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1)})}

var bed=document.getElementById('bed');
if(bed){var N='http://www.w3.org/2000/svg',seed=7,rnd=function(){seed=(seed*16807)%2147483647;return seed/2147483647};
var add=function(t,a,p){var e=document.createElementNS(N,t);for(var k in a)e.setAttribute(k,a[k]);(p||bed).appendChild(e);return e};
var df=add('defs',{}),g=add('linearGradient',{id:'sky',x2:0,y2:1},df);add('stop',{offset:0,'stop-color':'#6d9fd0'},g);add('stop',{offset:1,'stop-color':'#f3dfae'},g);
add('rect',{width:600,height:420,fill:'url(#sky)'});add('path',{d:'M0 214Q150 204 300 212T600 208V420H0Z',fill:'#5a3a29'});
var top=add('path',{d:'M0 214Q150 204 300 212T600 208V268Q450 280 300 268T0 274Z',fill:'#2b1911',opacity:0});
for(var i=0;i<70;i++)add('circle',{cx:rnd()*600,cy:230+rnd()*185,r:1+rnd()*3.2,fill:rnd()>.5?'#7a5540':'#432a1d'});
var plants=add('g',{}),res=[],dots=[],i2;
for(i=0;i<9;i++){var x=50+i*62+rnd()*10,p=add('g',{transform:'translate('+x+' 212)'},plants),s=add('path',{d:'M0 0C-3 -14 3 -26 0 -44',stroke:'#7f9a45','stroke-width':3,fill:'none'},p);
[-16,-28,-40].forEach(function(y,q){add('path',{d:'M0 '+y+'q-17 -14 -21 -3q8 9 21 3z',fill:'#8fae4d'},p);add('path',{d:'M0 '+y+'q17 -14 21 -3q-8 9 -21 3z',fill:'#9cbb58'},p)})}
for(i=0;i<120;i++){var rx=8+rnd()*584,ry=211-rnd()*18,l=16+rnd()*40,a=(rnd()-.5)*50,f=rnd()>.75;res.push([add('path',{d:'M'+(-l/2)+' 0Q0 '+(-5-rnd()*7)+' '+l/2+' 0',stroke:f?'#e0b23c':['#8c9a45','#a99f49','#77883c'][i%3],'stroke-width':f?5:3.4,'stroke-linecap':'round',fill:'none',transform:'translate('+rx+' '+ry+') rotate('+a+')'}),rnd()])}
for(i=0;i<60;i++)dots.push([add('circle',{cx:14+rnd()*572,cy:0,r:3.6,fill:'#f2ca62'}),rnd(),236+rnd()*120]);
var wk=document.getElementById('wk'),T=[[0,'Just cut. The green plants lie on the bed as a mulch. They shade the soil, slow down weeds and soften the rain.'],[1,'The soft leaves go first. Soil microbes feed on them, and nitrogen starts moving into the soil.'],[4,'Leaves are mostly gone. Stems are tougher and break down more slowly, so they keep the soil covered for longer.'],[7,'A new crop can use the released nutrients. Timing matters: release that is too early can be lost to rain before roots reach it.'],[10,'Only fibrous stems remain. Part of the plant has become soil organic matter, which helps the soil hold water and nutrients.']];
var draw=function(){var w=+wk.value,m=Math.exp(-.17*w),n=(1-m)/(1-Math.exp(-.17*12))*.88;document.getElementById('wkn').textContent=w;wk.setAttribute('aria-valuetext','Week '+w);
document.getElementById('m1').style.width=m*100+'%';document.getElementById('m2').style.width=n*100+'%';top.setAttribute('opacity',(.15+n*.8).toFixed(2));
res.forEach(function(q){q[0].setAttribute('opacity',q[1]<m?1:0);q[0].style.filter=w>2?'sepia('+Math.min(1,w/9)+') brightness('+(1-w*.035)+')':''});
dots.forEach(function(q){q[0].setAttribute('opacity',q[1]<n?.95:0);q[0].setAttribute('cy',q[2])});
plants.setAttribute('opacity',w<5?0:1);var k=Math.min(1,Math.max(0,(w-4)/8)*1.0+.12);[].forEach.call(plants.children,function(p,z){var x=50+z*62+((z*37)%10);p.setAttribute('transform','translate('+x+' 212) scale('+(k*2.1).toFixed(2)+')')});
var t=T[0][1];T.forEach(function(q){if(w>=q[0])t=q[1]});document.getElementById('wkt').textContent=t};
wk.addEventListener('input',draw);draw()}

var sg=document.getElementById('stage');
if(sg){var box=sg.closest('.scene'),pl=document.getElementById('plot'),gd=document.getElementById('grown'),cnt=0,W4=[6.1,6.8,5,7.6],still=matchMedia('(prefers-reduced-motion:reduce)').matches;
var plant=function(x,y){var k=Math.floor(Math.random()*4),im=new Image();im.src='assets/img/scene-plant'+(k+1)+'.webp';im.alt='';var d=.55+(y-66)/34*.75;im.style.cssText='left:'+x+'%;top:'+y+'%;width:'+(W4[k]*d)+'%;z-index:'+Math.round(y);pl.appendChild(im);if(pl.children.length>60)pl.removeChild(pl.firstChild);cnt++;gd.textContent=cnt===1?'1 plant growing':cnt+' plants growing'};
sg.addEventListener('click',function(e){var r=sg.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;plant(Math.min(66,Math.max(2,x)),Math.min(101,Math.max(74,y+4)))});
document.getElementById('grow').addEventListener('click',function(){for(var i=0;i<3;i++)plant(8+Math.random()*54,76+Math.random()*24)});
var rb=document.getElementById('rest'),off=false,seen=false;rb.addEventListener('click',function(){off=box.classList.toggle('rest');rb.setAttribute('aria-pressed',off);rb.textContent=off?'Play movement':'Pause movement';if(!off)loop()});
var cv=document.getElementById('pollen'),cx=cv.getContext('2d'),mo=[],i3,run=false;for(i3=0;i3<70;i3++)mo.push([Math.random()*1885,150+Math.random()*470,.8+Math.random()*2,Math.random()*6.3,.15+Math.random()*.4]);
var paint=function(){cx.clearRect(0,0,1885,620);mo.forEach(function(m){m[0]+=m[4];m[1]-=m[4]*.35;m[3]+=.02;if(m[0]>1890||m[1]<90){m[0]=Math.random()*1300;m[1]=430+Math.random()*180}cx.globalAlpha=.25+.45*Math.abs(Math.sin(m[3]));cx.fillStyle='#ffe09a';cx.beginPath();cx.arc(m[0],m[1]+Math.sin(m[3])*5,m[2],0,6.3);cx.fill()})};
var loop=function(){if(run)return;run=true;var f=function(){if(off||!seen){run=false;return}paint();requestAnimationFrame(f)};f()};
paint();if(!still&&'IntersectionObserver' in window)new IntersectionObserver(function(e){seen=e[0].isIntersecting;if(seen&&!off)loop()}).observe(sg)}
})();
