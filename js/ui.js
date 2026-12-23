// Screenshots enlarge in place, so you never lose your spot in a case study.
(function(){
var links=document.querySelectorAll('.shot a'); if(!links.length||!window.HTMLDialogElement) return;
var d=document.createElement('dialog'); d.className='zoom';
var x=document.createElement('button'); x.type='button'; x.textContent='close ✕';
var img=document.createElement('img'); d.append(x,img); document.body.append(d);
x.onclick=function(){d.close()};
d.onclick=function(e){if(e.target===d||e.target===img)d.close()};
links.forEach(function(a){a.addEventListener('click',function(e){
  if(e.metaKey||e.ctrlKey||e.shiftKey)return; e.preventDefault();
  var s=a.querySelector('img'); img.src=a.getAttribute('href'); img.alt=s.alt; d.setAttribute('aria-label',s.alt); d.showModal(); d.scrollTop=0;
})});
})();
// Glitter is spread in even steps down each page, alternating sides, and never sits on words.
(function(){
var bits=[].slice.call(document.querySelectorAll('.bit')); if(!bits.length) return;
function words(){
  var out=[], w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT), t, r=document.createRange();
  while((t=w.nextNode())){
    if(!t.textContent.trim()||t.parentElement.closest('.sr,.skip,script,noscript,dialog,.coffee span'))continue;
    r.selectNodeContents(t); out.push.apply(out,r.getClientRects());
  }
  document.querySelectorAll('.art,.pigeon,button,input,textarea').forEach(function(e){out.push(e.getBoundingClientRect())});
  return out.filter(function(q){return q.width&&q.height});
}
function place(){
  bits.forEach(function(b){b.style.display='none'});
  var page=document.body.getBoundingClientRect(), H=page.height, T=words();
  var top=110, step=(H-top-60)/bits.length, gap=Math.min(step*0.7,420), last=-1e9;
  bits.forEach(function(b,i){
    b.style.display='';
    var want=top+step*(i+0.5)-b.offsetHeight/2, ok=false;
    for(var k=0;k<40&&!ok;k++){
      var y=want+(k%2?1:-1)*Math.ceil(k/2)*24;
      if(y<top||y+b.offsetHeight>H||y-last<gap||Math.abs(y-want)>step*0.48) continue;
      b.style.top=y+'px';
      // try its own side first, then the other one
      for(var f=0;f<2&&!ok;f++){
        if(f){b.classList.toggle('l');b.classList.toggle('r')}
        var a=b.getBoundingClientRect();
        ok=!T.some(function(q){return a.left<q.right-4&&a.right>q.left+4&&a.top<q.bottom-4&&a.bottom>q.top+4});
      }
      if(ok) last=y; else {b.classList.toggle('l');b.classList.toggle('r')}
    }
    if(!ok) b.style.display='none';
  });
}
var timer;
window.addEventListener('load',place);
window.addEventListener('resize',function(){clearTimeout(timer);timer=setTimeout(place,150)});
if(document.fonts) document.fonts.ready.then(place);
})();
