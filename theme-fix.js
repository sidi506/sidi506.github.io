(function(){
function set(){
  var m=document.querySelector('meta[name="theme-color"]');
  if(!m){
    m=document.createElement("meta");
    m.name="theme-color";
    document.head.appendChild(m);
  }
  m.setAttribute("content","#0755D9");
}
set();
setTimeout(set,1500);
})();
