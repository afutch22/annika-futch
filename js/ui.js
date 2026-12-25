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
// Background layout: glitter, coffee, and big stars share one rhythm down the page, alternating sides.
// Nothing sits on another piece, on words, or on anything you can click.
(function(){
var bits=[].slice.call(document.querySelectorAll('.bit')), mug=document.querySelector('.mug'), splats=[].slice.call(document.querySelectorAll('.splat'));
if(!mug) return;
var clones=[];
function boxes(sel){return [].map.call(document.querySelectorAll(sel),function(e){return e.getBoundingClientRect()}).filter(function(q){return q.width&&q.height})}
function hits(a,list,pad){return list.some(function(q){return a.left<q.right+pad&&a.right>q.left-pad&&a.top<q.bottom+pad&&a.bottom>q.top-pad})}
function words(){
  var out=[], w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT), t, r=document.createRange();
  while((t=w.nextNode())){
    if(!t.textContent.trim()||t.parentElement.closest('.sr,.skip,script,noscript,dialog,.coffee'))continue;
    r.selectNodeContents(t); out.push.apply(out,r.getClientRects());
  }
  return [].filter.call(out,function(q){return q.width&&q.height});
}
// glitter, splash, glitter, ring, ... in the order they appear down the page
function sequence(n){
  var g=bits.slice(), d=splats.slice(), seq=[], k=0;
  while(g.length||d.length){ if(g.length)seq.push(g.shift()); if(d.length)seq.push(d.shift()) }
  while(seq.length+1<n){ var src=(k%2?splats:bits)[(k>>1)%(k%2?splats:bits).length], c=src.cloneNode(true); src.parentNode.appendChild(c); clones.push(c); seq.push(c); k++ }
  seq.splice(Math.floor(seq.length/2),0,mug);
  return seq;
}
function place(){
  clones.forEach(function(c){c.remove()}); clones=[];
  bits.concat(splats,mug).forEach(function(e){e.style.display='none'});
  var H=document.body.getBoundingClientRect().height, W=document.documentElement.clientWidth;
  // big stars balance each other: one high on the right, one past halfway on the left
  var b2=document.querySelector('.b2'), t1=document.querySelector('.t1');
  if(b2) b2.style.top=Math.round(H*0.6-230)+'px';
  if(t1) t1.style.top=Math.round(H*0.4)+'px';
  var text=words(), busy=boxes('header,a,button:not(.mug),input,textarea,.art,.a1,.a2,.pickme,.pigeon,figure,.chart'), taken=[];
  var seq=sequence(Math.min(14,Math.round(H/330))), top=100, step=(H-top-20)/seq.length, odd=+(mug.dataset.side==='r');
  seq.forEach(function(e,i){
    var ring=e===mug, glit=e.classList.contains('bit'), side=(i+odd)%2?'r':'l';
    e.style.display='';
    var w=e.offsetWidth, h=e.offsetHeight||w, want=top+step*(i+0.5)-h/2, done=false, reach=Math.max(step*0.5,90);
    for(var pass=0;pass<2&&!done;pass++) for(var k=0;k<40&&!done;k++){
      var y=want+(k%2?1:-1)*Math.ceil(k/2)*24;
      if(Math.abs(y-want)>reach||y<90||y+h>H-6) continue;
      var s=pass?(side==='l'?'r':'l'):side;
      var x=ring?-w*0.38:(glit?2:14);
      e.style.top=y+'px'; e.style.left=(s==='l'?x:W-w-x)+'px'; e.style.right='auto';
      var a=e.getBoundingClientRect(), core={left:a.left+w*.1,right:a.right-w*.1,top:a.top+h*.1,bottom:a.bottom-h*.1};
      done=!hits(core,busy,0)&&!hits(core,taken,24)&&(ring||!hits(core,text,0));
    }
    if(done) taken.push(e.getBoundingClientRect()); else e.style.display='none';
  });
}
var timer;
window.addEventListener('load',function(){setTimeout(place,60)});
window.addEventListener('resize',function(){clearTimeout(timer);timer=setTimeout(place,220)});
if(document.fonts) document.fonts.ready.then(function(){setTimeout(place,60)});
})();
