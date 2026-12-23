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
