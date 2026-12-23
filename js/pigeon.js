// Carrier pigeon contact form.
// Paste a Web3Forms access key between the quotes to have messages emailed straight to you.
// (The key is meant to be public. It only lets people send mail to the address that owns it.)
var PIGEON_KEY = 'ab2b390c-7679-4d82-be69-08e354d10e70';

(function(){
var f=document.getElementById('pf'); if(!f) return;
var status=document.getElementById('ps'), fine=document.getElementById('pfine'), coop=f.parentNode;
var btn=f.querySelector('button');
fine.textContent = PIGEON_KEY
  ? 'Your note is delivered by email through Web3Forms. Please leave out anything sensitive.'
  : 'This opens your email app with the note filled in. Press send there to finish the delivery.';
function invalid(el){return !el.value.trim() || (el.type==='email' && !el.validity.valid)}
f.addEventListener('submit',function(e){
  e.preventDefault();
  var fields=[f.elements['name'],f.elements['email'],f.elements['message']];
  var bad=fields.filter(invalid);
  fields.forEach(function(el){el.setAttribute('aria-invalid',invalid(el))});
  if(bad.length){
    var need=bad.map(function(el){return el.type==='email'?'a working email':'your '+el.name});
    var list=need.length>2 ? need.slice(0,-1).join(', ')+', and '+need[need.length-1] : need.join(' and ');
    status.textContent='The pigeon needs '+list+'.';
    bad[0].focus(); return;
  }
  var name=fields[0].value.trim(), mail=fields[1].value.trim(), msg=fields[2].value.trim();
  function fly(text){ coop.classList.add('fly'); status.textContent=text;
    setTimeout(function(){coop.classList.remove('fly'); btn.disabled=false},3200); }
  btn.disabled=true;
  if(!PIGEON_KEY){
    var to=['annikafutch','gmail.com'].join('@');
    location.href='mailto:'+to+'?subject='+encodeURIComponent('Carrier pigeon from '+name)+'&body='+encodeURIComponent(msg+'\n\n'+name+'\n'+mail);
    fly('Your pigeon is in your email app. Press send there.'); return;
  }
  status.textContent='Tying your note to the pigeon…';
  fetch('https://api.web3forms.com/submit',{method:'POST',headers:{'Content-Type':'application/json',Accept:'application/json'},
    body:JSON.stringify({access_key:PIGEON_KEY,subject:'Carrier pigeon from '+name,name:name,email:mail,message:msg,botcheck:f.elements['botcheck'].checked})})
  .then(function(r){return r.json()}).then(function(d){
    if(!d.success) throw 0;
    f.reset(); fly('Off it goes. Your note is on its way to Anni.');
  }).catch(function(){btn.disabled=false; status.textContent='The pigeon came back. Please try again or use LinkedIn above.'});
});
})();
