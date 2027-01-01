// GitHub keeps the count. This only reads it, and remembers the last number you saw in this browser.
(function(){
  var $=function(s){return document.querySelector(s)}, before=null;
  try{ before=localStorage.getItem('downloads'); }catch(e){}
  function look(){
    $('#again').disabled=true; $('#since').textContent='';
    fetch('https://api.github.com/repos/deskritter/deskritter.github.io/releases?per_page=100',{cache:'no-cache'}).then(function(r){ if(!r.ok) throw r.status; return r.json(); }).then(function(all){
      var total=0, rows=$('#each tbody'); rows.textContent='';
      all.forEach(function(v){
        var n=0; v.assets.forEach(function(a){ if(/\.exe$/.test(a.name)) n+=a.download_count; }); total+=n;
        var r=rows.insertRow(); r.insertCell().textContent=v.tag_name.replace(/^v/,''); r.insertCell().textContent=n.toLocaleString();
      });
      $('#each').hidden=!all.length; $('#count').textContent=total.toLocaleString(); $('h1').textContent=total===1?'download':'downloads';
      var more=before===null?0:total-before; if(more>0) $('#since').textContent=more.toLocaleString()+' more since you last looked!';
      try{ localStorage.setItem('downloads',total); }catch(e){}
    }).catch(function(e){ $('#count').textContent='?'; $('#since').textContent=e===403||e===429?'GitHub needs a break. Try again in an hour.':"I couldn't reach GitHub. Check your internet and try again."; }).then(function(){ $('#again').disabled=false; });
  }
  $('#again').addEventListener('click',look); look();
})();
