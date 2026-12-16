(function(){
  var css=document.createElement('style');
  css.textContent=
  '#pwBtn{position:fixed;left:12px;bottom:84px;z-index:9998;background:#0755D9;color:#fff;border:0;border-radius:20px;padding:8px 14px;font-size:13px;display:none;box-shadow:0 2px 8px rgba(0,0,0,.25)}'+
  '#pwBox{position:fixed;inset:0;background:rgba(7,21,47,.6);z-index:9999;display:none;align-items:center;justify-content:center;padding:16px}'+
  '#pwBox .c{background:#fff;border-radius:16px;padding:18px;width:100%;max-width:340px;direction:rtl;font-family:inherit}'+
  '#pwBox h3{margin:0 0 12px;color:#07152F}'+
  '#pwBox input{width:100%;box-sizing:border-box;padding:10px;margin:5px 0;border:1px solid #ccc;border-radius:8px;font-size:15px}'+
  '#pwBox button{padding:10px 14px;border:0;border-radius:8px;font-size:14px;margin-top:8px}'+
  '#pwOk{background:#FF7900;color:#fff}#pwNo{background:#eee;margin-right:6px}'+
  '#pwMsg{font-size:13px;margin-top:6px;min-height:18px}';
  document.head.appendChild(css);

  var btn=document.createElement('button');
  btn.id='pwBtn';btn.textContent='تغيير كلمة المرور';
  document.body.appendChild(btn);

  var box=document.createElement('div');
  box.id='pwBox';
  box.innerHTML='<div class="c"><h3>تغيير كلمة المرور</h3>'+
  '<input id="pwOld" type="password" placeholder="كلمة المرور الحالية">'+
  '<input id="pwNew" type="password" placeholder="كلمة المرور الجديدة (6 أحرف على الأقل)">'+
  '<input id="pwNew2" type="password" placeholder="أعد كتابة كلمة المرور الجديدة">'+
  '<div id="pwMsg"></div>'+
  '<button id="pwOk">حفظ</button><button id="pwNo">إلغاء</button></div>';
  document.body.appendChild(box);

  function msg(t,ok){var m=document.getElementById('pwMsg');m.textContent=t;m.style.color=ok?'#0a7d3b':'#c00';}
  function close(){box.style.display='none';['pwOld','pwNew','pwNew2'].forEach(function(i){document.getElementById(i).value='';});msg('');}

  btn.onclick=function(){box.style.display='flex';};
  document.getElementById('pwNo').onclick=close;

  document.getElementById('pwOk').onclick=async function(){
    var o=document.getElementById('pwOld').value;
    var n=document.getElementById('pwNew').value;
    var n2=document.getElementById('pwNew2').value;
    if(!o||!n){return msg('املأ جميع الحقول');}
    if(n.length<6){return msg('كلمة المرور الجديدة قصيرة (6 أحرف على الأقل)');}
    if(n!==n2){return msg('كلمتا المرور الجديدتان غير متطابقتين');}
    msg('جارٍ الحفظ...',true);
    try{
      var s=await sb.auth.getSession();
      var user=s.data&&s.data.session&&s.data.session.user;
      if(!user){return msg('سجّل الدخول أولاً');}
      var chk=await sb.auth.signInWithPassword({email:user.email,password:o});
      if(chk.error){return msg('كلمة المرور الحالية غير صحيحة');}
      var r=await sb.auth.updateUser({password:n});
      if(r.error){return msg('تعذّر التغيير: '+r.error.message);}
      msg('تم تغيير كلمة المرور بنجاح',true);
      setTimeout(close,1500);
    }catch(e){msg('حدث خطأ، حاول مرة أخرى');}
  };

  function refresh(){
    sb.auth.getSession().then(function(s){
      btn.style.display=(s.data&&s.data.session)?'block':'none';
    });
  }
  sb.auth.onAuthStateChange(refresh);
  refresh();
})();
