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

var st=document.querySelector('.still');
if(st)st.addEventListener('click',function(){var o=document.querySelector('.hero').classList.toggle('quiet');st.setAttribute('aria-pressed',o);st.textContent=o?'Play animation':'Pause animation'});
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
for(i=0;i<120;i++){var rx=8+rnd()*584,ry=211-rnd()*18,l=16+rnd()*40,a=(rnd()-.5)*50,f=rnd()>.75;res.push([add('path',{d:'M'+(-l/2)+' 0Q0 '+(-5-rnd()*7)+' '+l/2+' 0',stroke:f?'#8d57ad':['#8c9a45','#a99f49','#77883c'][i%3],'stroke-width':f?5:3.4,'stroke-linecap':'round',fill:'none',transform:'translate('+rx+' '+ry+') rotate('+a+')'}),rnd()])}
for(i=0;i<60;i++)dots.push([add('circle',{cx:14+rnd()*572,cy:0,r:3.6,fill:'#d9b3ee'}),rnd(),236+rnd()*120]);
var wk=document.getElementById('wk'),T=[[0,'Just cut. The green plants lie on the bed as a mulch. They shade the soil, slow down weeds and soften the rain.'],[1,'The soft leaves go first. Soil microbes feed on them, and nitrogen starts moving into the soil.'],[4,'Leaves are mostly gone. Stems are tougher and break down more slowly, so they keep the soil covered for longer.'],[7,'A new crop can use the released nutrients. Timing matters: release that is too early can be lost to rain before roots reach it.'],[10,'Only fibrous stems remain. Part of the plant has become soil organic matter, which helps the soil hold water and nutrients.']];
var draw=function(){var w=+wk.value,m=Math.exp(-.17*w),n=(1-m)/(1-Math.exp(-.17*12))*.88;document.getElementById('wkn').textContent=w;wk.setAttribute('aria-valuetext','Week '+w);
document.getElementById('m1').style.width=m*100+'%';document.getElementById('m2').style.width=n*100+'%';top.setAttribute('opacity',(.15+n*.8).toFixed(2));
res.forEach(function(q){q[0].setAttribute('opacity',q[1]<m?1:0);q[0].style.filter=w>2?'sepia('+Math.min(1,w/9)+') brightness('+(1-w*.035)+')':''});
dots.forEach(function(q){q[0].setAttribute('opacity',q[1]<n?.95:0);q[0].setAttribute('cy',q[2])});
plants.setAttribute('opacity',w<5?0:1);var k=Math.min(1,Math.max(0,(w-4)/8)*1.0+.12);[].forEach.call(plants.children,function(p,z){var x=50+z*62+((z*37)%10);p.setAttribute('transform','translate('+x+' 212) scale('+(k*2.1).toFixed(2)+')')});
var t=T[0][1];T.forEach(function(q){if(w>=q[0])t=q[1]});document.getElementById('wkt').textContent=t};
wk.addEventListener('input',draw);draw()}
})();
