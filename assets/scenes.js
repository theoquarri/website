/* Plays each .qs scene once, when it scrolls into view, then leaves it finished (see scenes.css). */
(function(){
  if(!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion:reduce)').matches) return;
  var ALL=['is1','is2','is3','is4','is5'];
  document.querySelectorAll('.qs[data-t]').forEach(function(el){
    var t=el.getAttribute('data-t').split(',').map(Number);
    el.classList.add('rewind'); ALL.forEach(function(c){ el.classList.remove(c); });
    void el.offsetWidth; el.classList.remove('rewind');
    var io=new IntersectionObserver(function(e){
      if(!e[0].isIntersecting) return;
      io.disconnect();
      t.forEach(function(ms,i){ setTimeout(function(){ el.classList.add(ALL[i]); },ms); });
    },{threshold:.35});
    io.observe(el);
  });
})();
/* A dark box on white shows half a pixel of grey at 125% display scaling. Snap its top and height to whole screen pixels. */
(function(){
  var f=document.querySelector('.qs-wide'); if(!f) return;
  function snap(){
    f.style.marginTop=f.style.height='';
    var r=f.getBoundingClientRect(), top=r.top+scrollY;
    if(!r.height) return;
    f.style.boxSizing='border-box';            /* multiples of 4px are whole screen pixels at 100, 125, 150 and 175% */
    f.style.marginTop=(Math.ceil(top/4-.001)*4-top)+'px';
    f.style.height=(Math.ceil(r.height/4)*4)+'px';
  }
  snap(); addEventListener('load',snap); addEventListener('resize',snap);
  if(document.fonts&&document.fonts.ready) document.fonts.ready.then(snap);
})();
/* The timeline line follows the reader: it reaches a step as that step passes the middle of the screen. */
(function(){
  var T=[].slice.call(document.querySelectorAll('.tl')); if(!T.length) return;
  var tick=false;
  function run(){
    tick=false; var at=innerHeight*.8;
    T.forEach(function(t){
      var r=t.getBoundingClientRect(), end=scrollY+innerHeight>=document.documentElement.scrollHeight-4;
      t.style.setProperty('--p',end?1:Math.max(0,Math.min(1,(at-r.top)/r.height)));
      [].forEach.call(t.children,function(li){ if(end||li.getBoundingClientRect().top<at) li.classList.add('on'); else li.classList.remove('on'); });
    });
  }
  T.forEach(function(t){ t.classList.add('js'); }); run();
  function ask(){ if(!tick){ tick=true; requestAnimationFrame(run); } }
  addEventListener('scroll',ask,{passive:true}); addEventListener('resize',ask); addEventListener('load',run);
})();
/* Deployment pages: the back links return to the page the visitor came from, at the place they left it. */
(function qvBack(){
  var L=document.querySelectorAll('a.qv-strip,.qv-back a'); if(!L.length) return;
  var N={'index':'Home','platform':'Deployed applications','forest-management':'Forest Management','sawmills':'Sawmills','wood-products':'Wood Products','pulp-paper-packaging':'Pulp, Paper & Packaging','finance-and-strategy-teams':'Finance & Strategy','operations-teams':'Operations','how-it-works':'How We Work','case-studies':'Case studies'};
  function name(u){ return (u.pathname.split('/').pop()||'index').replace(/\.html$/,''); }
  var from=null, direct=false;
  try{ from=new URL(document.referrer); if(from.origin!==location.origin) from=null; }catch(e){}
  if(from&&N[name(from)]){ direct=true; try{ sessionStorage.setItem('qvFrom',from.href); }catch(e){} }
  else if(from&&/^deployment-/.test(name(from))){ try{ from=new URL(sessionStorage.getItem('qvFrom')); }catch(e){ from=null; } }
  else { try{ sessionStorage.removeItem('qvFrom'); }catch(e){} from=null; }
  if(!from||!N[name(from)]) return;
  [].forEach.call(L,function(a){
    a.href=from.href;
    if(a.className.indexOf('qv-strip')>-1) a.setAttribute('aria-label','Back to '+N[name(from)]); else a.textContent='\u2190 '+N[name(from)];
    if(direct) a.addEventListener('click',function(e){ if(e.button||e.metaKey||e.ctrlKey||e.shiftKey) return; e.preventDefault(); history.back(); });
  });
})();
