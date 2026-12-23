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
// Coffee stains: a mug ring hanging off one edge and small splashes, never on a link, button, or field.
(function(){
var items=[].slice.call(document.querySelectorAll('.stains > *')); if(!items.length) return;
function hits(a,list,pad){return list.some(function(q){return q.width&&a.left<q.right-pad&&a.right>q.left+pad&&a.top<q.bottom-pad&&a.bottom>q.top+pad})}
function boxes(sel){return [].map.call(document.querySelectorAll(sel),function(e){return e.getBoundingClientRect()})}
function words(){
  var out=[], w=document.createTreeWalker(document.querySelector('main'),NodeFilter.SHOW_TEXT), t, r=document.createRange();
  while((t=w.nextNode())){ if(!t.textContent.trim()||t.parentElement.closest('.sr,dialog'))continue; r.selectNodeContents(t); out.push.apply(out,r.getClientRects()) }
  return out;
}
function place(){
  items.forEach(function(e){e.style.display='none'});
  var H=document.body.getBoundingClientRect().height, W=document.documentElement.clientWidth;
  var text=words(), busy=boxes('header,a,button:not(.mug),input,textarea,.art,.pigeon,figure,.chart'), taken=boxes('.bit').filter(function(q){return q.width});
  items.forEach(function(e){
    e.style.display='';
    var mug=e.classList.contains('mug'), w=e.offsetWidth, h=e.offsetHeight||w, want=H*e.dataset.at-h/2, done=false;
    var edge=mug?-w*0.38:14, sides=[e.dataset.side, e.dataset.side==='l'?'r':'l'];
    for(var pass=0;pass<2&&!done;pass++) for(var k=0;k<60&&!done;k++){
      var y=want+(k%2?1:-1)*Math.ceil(k/2)*30;
      if(y<90||y+h>H-10) continue;
      for(var s=0;s<2&&!done;s++){
        e.style.top=y+'px'; e.style.left=(sides[s]==='l'?edge:W-w-edge)+'px';
        var a=e.getBoundingClientRect(), core={left:a.left+w*.08,right:a.right-w*.08,top:a.top+h*.08,bottom:a.bottom-h*.08};
        done=!hits(core,busy,2)&&!hits(core,taken,6)&&(mug&&pass?true:!hits(core,text,6));
      }
    }
    if(done) taken.push(e.getBoundingClientRect()); else e.style.display='none';
  });
}
var timer;
window.addEventListener('load',function(){setTimeout(place,60)});
window.addEventListener('resize',function(){clearTimeout(timer);timer=setTimeout(place,220)});
if(document.fonts) document.fonts.ready.then(function(){setTimeout(place,60)});
})();
