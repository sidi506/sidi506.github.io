document.addEventListener('DOMContentLoaded',function(){
  var sheet=document.getElementById('moresheet');
  if(!sheet)return;
  var D={
    ar:{pw:'تغيير كلمة المرور',ab:'من نحن'},
    fr:{pw:'Changer le mot de passe',ab:'À propos'},
    en:{pw:'Change password',ab:'About us'}
  };
  function add(){
    if(sheet.querySelector('[data-extra]'))return;
    var ref=null;
    sheet.querySelectorAll('.mrow').forEach(function(r){
      if((r.getAttribute('onclick')||'').indexOf('openAppearance')>-1)ref=r;
    });
    if(!ref)return;
    var txt=ref.textContent.replace('🎨','').trim();
    var lg=/[\u0600-\u06FF]/.test(txt)?'ar':(/Appearance/i.test(txt)?'en':'fr');
    function make(fn,icon,label){
      var c=ref.cloneNode(true);
      c.setAttribute('onclick',fn);
      c.setAttribute('data-extra','1');
      c.innerHTML=ref.innerHTML.replace('🎨',icon).replace(txt,label);
      return c;
    }
    var a=make('openPasswordBox()','🔑',D[lg].pw);
    var b=make("closeMore();location.href='about.html'",'ℹ️',D[lg].ab);
    ref.parentNode.insertBefore(a,ref.nextSibling);
    ref.parentNode.insertBefore(b,a.nextSibling);
  }
  new MutationObserver(add).observe(sheet,{childList:true});
});
