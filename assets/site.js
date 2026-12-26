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
})();
