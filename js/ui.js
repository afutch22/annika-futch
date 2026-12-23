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
// Glitter never sits on top of words: nudge each patch to the nearest clear spot, or hide it.
(function(){
var bits=[].slice.call(document.querySelectorAll('.bit')); if(!bits.length) return;
bits.forEach(function(b){b.dataset.top=b.style.top});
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
  var T=words(), used=[], H=document.body.getBoundingClientRect();
  bits.forEach(function(b){
    b.style.display=''; b.style.top=b.dataset.top;
    var start=b.offsetTop, ok=false;
    for(var i=0;i<60&&!ok;i++){
      var y=start+(i%2?1:-1)*Math.ceil(i/2)*36;
      if(y<0||y+b.offsetHeight>H.height) continue;
      b.style.top=y+'px';
      var a=b.getBoundingClientRect();
      ok=!T.concat(used).some(function(q){return a.left<q.right-4&&a.right>q.left+4&&a.top<q.bottom-4&&a.bottom>q.top+4});
      if(ok) used.push(a);
    }
    if(!ok) b.style.display='none';
  });
}
var timer;
window.addEventListener('load',place);
window.addEventListener('resize',function(){clearTimeout(timer);timer=setTimeout(place,150)});
if(document.fonts) document.fonts.ready.then(place);
})();
