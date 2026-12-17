/* Direction of the slide between pages (styles.css). Loaded in <head> without defer: pagereveal fires before the first
   paint. Homepage, then the main pages, then anything inside a section. Going up a level, back along the timber chain,
   or pressing the browser's Back button slides back; everything else slides forward. Added to every page by _sync_slide.py. */
(function(){
  var CHAIN=['forest-management','sawmills','wood-products','pulp-paper-packaging'];
  function at(u){ var s=new URL(u,location.href).pathname.replace(/\/$/,'/index.html').split('/'), f=s.pop().replace(/\.html$/,''), d=s.pop()||'';
    return {f:f, n:/^(insights|case-studies|glossary)$/.test(d)||/^deployment-/.test(f)?2:f==='index'?0:1}; }
  addEventListener('pagereveal',function(e){
    if(!e.viewTransition||!e.viewTransition.types) return;
    var a=window.navigation&&navigation.activation, from=(a&&a.from&&a.from.url)||document.referrer, back=false;
    if(from){ var x=at(from), y=at(location.href), i=CHAIN.indexOf(x.f), j=CHAIN.indexOf(y.f); back=y.n<x.n||(i>-1&&j>-1&&j<i); }
    if(a&&a.navigationType==='traverse'&&a.from&&a.entry) back=a.entry.index<a.from.index;
    if(back) e.viewTransition.types.add('back');
  });
})();
/* Headings fade in only when scripts run; without them everything shows (styles.css, html.js). */
document.documentElement.classList.add('js');
/* Escape closes an open menu and keeps it closed until the pointer or the focus leaves it. */
document.addEventListener('keydown',function(e){
  if(e.key!=='Escape') return;
  [].forEach.call(document.querySelectorAll('.nav-group'),function(g){
    var inside=g.contains(document.activeElement);
    if(!inside&&!g.matches(':hover')&&!g.classList.contains('open')) return;
    if(inside&&g.querySelector('.nav-pop').contains(document.activeElement)) g.querySelector('a').focus();
    g.classList.remove('open'); g.classList.add('esc');
    function off(ev){ if(ev.type==='focusout'&&g.contains(ev.relatedTarget)) return; g.classList.remove('esc'); g.removeEventListener('mouseleave',off); g.removeEventListener('focusout',off); }
    g.addEventListener('mouseleave',off); g.addEventListener('focusout',off);
  });
});
/* The phone menu button says whether the menu is open. */
document.addEventListener('DOMContentLoaded',function(){
  var n=document.getElementById('nav'), b=n&&n.querySelector('.nav-toggle'); if(!b) return;
  function s(){ var o=n.classList.contains('open'); b.setAttribute('aria-expanded',o); b.setAttribute('aria-label',o?'Close menu':'Open menu'); document.documentElement.classList.toggle('menu-open',o&&getComputedStyle(b).display!=='none'); }
  document.addEventListener('keydown',function(e){ if(e.key==='Escape'&&n.classList.contains('open')){ n.classList.remove('open'); b.focus(); } });
  s(); new MutationObserver(s).observe(n,{attributes:true,attributeFilter:['class']});
});
