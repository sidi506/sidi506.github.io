(function(){
var RE=/المرصة|Al[\s-]?M[ae]rsa/gi;
function fix(s){return (typeof s==="string")?s.replace(RE,"SENVO"):s}

try{
  if(navigator.share){
    var orig=navigator.share.bind(navigator);
    navigator.share=function(d){
      try{
        if(d){
          d=Object.assign({},d);
          if(d.title)d.title=fix(d.title);
          if(d.text)d.text=fix(d.text);
        }
      }catch(e){}
      return orig(d);
    };
  }
}catch(e){}

function pass(){
  if(!document.body)return;
  var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT,null);
  var n,list=[];
  while((n=w.nextNode())){
    var p=n.parentNode;
    if(!p)continue;
    var tag=p.nodeName;
    if(tag==="SCRIPT"||tag==="STYLE"||tag==="TEXTAREA"||tag==="NOSCRIPT")continue;
    if(n.nodeValue.search(RE)>=0)list.push(n);
  }
  list.forEach(function(x){x.nodeValue=fix(x.nodeValue)});

  var els=document.querySelectorAll("[placeholder],[title],[alt]");
  for(var i=0;i<els.length;i++){
    ["placeholder","title","alt"].forEach(function(a){
      var v=els[i].getAttribute(a);
      if(v&&v.search(RE)>=0)els[i].setAttribute(a,fix(v));
    });
  }
}

var timer=null;
function start(){
  pass();
  new MutationObserver(function(){
    if(timer)return;
    timer=setTimeout(function(){timer=null;pass()},120);
  }).observe(document.body,{childList:true,subtree:true,characterData:true});
}

if(document.readyState==="loading"){document.addEventListener("DOMContentLoaded",start)}
else{start()}
})();
