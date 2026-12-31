(function(){
  var $=function(s){return document.querySelector(s)}, hour=new Date().getHours(), night=hour<6||hour>=20;
  if(night){ document.documentElement.classList.add('night'); $('.tall img').src='img/house-night.png'; $('.onroof').src='img/redpanda-sleep.png'; }
  function again(el,c){ el.classList.remove(c); void el.offsetWidth; el.classList.add(c); }

  // the egg
  var egg=$('#egg'), says=$('#eggsays'), warm=0, pets=['cat','bunny','fox','frog','ghost','penguin','dragon','dog','hamster','owl','axolotl','redpanda'], who='', called={redpanda:'red panda'};
  egg.addEventListener('click',function(){
    warm++;
    if(warm<4){ says.textContent=['','Ooh, warm.','Something moved!','Crack...'][warm]; again(egg,'wobble'); return; }
    if(warm===4){ who=pets[Math.floor(Math.random()*pets.length)]; egg.firstElementChild.src='img/'+who+'-wave.png'; var kind=called[who]||who, an=/^[ao]/.test(kind)?'an ':'a '; egg.firstElementChild.alt=(an+kind).replace('a','A')+', waving'; egg.setAttribute('aria-label','Pet the '+kind); says.textContent="Hi! I'm "+an+kind+'!'; again(egg,'pop'); return; }
    if(warm%5===0){ warm=0; egg.firstElementChild.src='img/egg.png'; egg.firstElementChild.alt='An egg'; egg.setAttribute('aria-label','Warm the egg'); says.textContent='Another egg! Keep me warm.'; return; }
  });

  // everyone on the shelf says what they're good at
  var good={cat:'I bring the yarn ball back.',bunny:'I do big happy hops.',fox:'I pounce!',frog:'I catch flies.',ghost:'Boo! Did I scare you?',penguin:'I slide on my tummy.',dragon:'I breathe a tiny flame.',dog:'I dig up bones for you.',hamster:'I run in my wheel.',owl:'I can look right behind me.',axolotl:'I float up in bubbles.',redpanda:'RAWR! Were you scared?'}, last=null;
  function hush(){ if(!last) return; last.querySelector('.bubble').remove(); last.querySelector('img').src='img/'+last.dataset.pet+'-sit.png'; last=null; }
  document.querySelectorAll('#shelf button').forEach(function(b){
    b.addEventListener('click',function(){ var same=last===b; hush(); if(same) return; last=b; var s=document.createElement('span'); s.className='bubble'; s.textContent=good[b.dataset.pet]; b.appendChild(s); b.querySelector('img').src='img/'+b.dataset.pet+'-wave.png'; again(b,'hop'); });
  });

  // the clips play while you're looking at them, unless you'd rather things stayed still
  var still=matchMedia('(prefers-reduced-motion:reduce)').matches||(navigator.connection&&navigator.connection.saveData), films=document.querySelectorAll('.film video');
  if('IntersectionObserver' in window) films.forEach(function(v){
    var b=document.createElement('button'), stopped=still; b.type='button'; v.controls=false; v.muted=true; v.parentNode.appendChild(b);
    function show(){ b.textContent=v.paused?'Play':'Pause'; }
    function go(){ var p=v.play(); if(p) p.catch(function(){ show(); }); }
    b.addEventListener('click',function(){ stopped=!v.paused; if(stopped) v.pause(); else go(); });
    v.addEventListener('play',show); v.addEventListener('pause',show); show();
    new IntersectionObserver(function(e){ if(!e[e.length-1].isIntersecting) v.pause(); else if(!stopped) go(); },{threshold:.4}).observe(v);
  });

  // the one in the corner, like on your own screen
  var buddy=$('#buddy'), face=buddy.querySelector('img'), talk=$('#buddysays'), t1, lines=['Purrrr...','This is where I would sit on your screen.','You scroll, I watch.','Are we going home?'], n=0;
  buddy.addEventListener('click',function(){ talk.textContent=lines[n++%lines.length]; face.src='img/cat-wave.png'; clearTimeout(t1); t1=setTimeout(function(){ talk.textContent=''; face.src='img/cat-sit.png'; },3500); });
  if(night) face.src='img/cat-sleep.png';

  // on a phone: pass the address on to a computer
  var send=$('#send'), sent=$('#sent'), here='https://deskritter.github.io/';
  if(navigator.share||navigator.clipboard){ send.hidden=false; send.addEventListener('click',function(){
    if(navigator.share) navigator.share({title:'Deskritter',text:'A little pet that lives on your screen',url:here}).catch(function(){});
    else navigator.clipboard.writeText(here).then(function(){ sent.textContent='Copied! Paste it in a message to yourself.'; }).catch(function(){ sent.textContent='On your computer, go to deskritter.github.io'; });
  }); }

  // which version this is
  fetch('latest.txt',{cache:'no-cache'}).then(function(r){return r.ok?r.text():''}).then(function(t){ var m=/^version=(\d+(?:\.\d+){2,3})/m.exec(t); if(m) $('#version').textContent='Version '+m[1]+'.'; }).catch(function(){});
})();
