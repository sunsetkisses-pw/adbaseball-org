/* AD Baseball · site script: menu, language, reveal, video, contact form preselect */
(function(){
  // mobile menu
  var burger=document.querySelector('.burger'), menu=document.getElementById('menu');
  if(burger&&menu){
    burger.addEventListener('click',function(){
      var open=menu.classList.toggle('open'); burger.setAttribute('aria-expanded',open?'true':'false');
    });
  }
  // language toggle (English / Español) on every page
  var btn=document.getElementById('lang');
  var els=[].slice.call(document.querySelectorAll('[data-es]'));
  els.forEach(function(e){ e.setAttribute('data-en', e.innerHTML); });
  var attrEls=[].slice.call(document.querySelectorAll('[data-es-attr]'));
  attrEls.forEach(function(e){ var a=e.getAttribute('data-es-attr').split('|'); e.setAttribute('data-en-attr', a[0]+'|'+e.getAttribute(a[0])); });
  function setLang(l){
    els.forEach(function(e){ e.innerHTML=e.getAttribute(l==='es'?'data-es':'data-en'); });
    attrEls.forEach(function(e){ var src=e.getAttribute(l==='es'?'data-es-attr':'data-en-attr').split('|'); e.setAttribute(src[0], src.slice(1).join('|')); });
    document.documentElement.lang=l;
    if(btn){ btn.textContent = l==='es'?'English':'Español'; btn.setAttribute('aria-label', l==='es'?'View this page in English':'Ver esta página en español'); }
    try{ localStorage.setItem('ad-lang',l); }catch(e){}
  }
  if(btn){ btn.addEventListener('click',function(){ setLang(document.documentElement.lang==='es'?'en':'es'); }); }
  var saved=null; try{ saved=localStorage.getItem('ad-lang'); }catch(e){}
  var q=new URLSearchParams(location.search).get('lang');
  if(q==='es'||(q!=='en'&&saved==='es')) setLang('es');
  window.__setLang=setLang;

  // reveal on scroll (skipped when reduced motion is requested)
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var rv=document.querySelectorAll('.reveal');
  if(reduce||!('IntersectionObserver' in window)){ rv.forEach(function(e){e.classList.add('in');}); }
  else{
    var io=new IntersectionObserver(function(es){es.forEach(function(e){ if(e.isIntersecting){e.target.classList.add('in'); io.unobserve(e.target);} });},{threshold:.08});
    rv.forEach(function(e){io.observe(e);});
  }

  // click-to-play YouTube
  document.querySelectorAll('.yt').forEach(function(box){
    var b=box.querySelector('.yt-play'); if(!b) return;
    b.addEventListener('click',function(){
      var f=document.createElement('iframe');
      f.src='https://www.youtube-nocookie.com/embed/'+box.getAttribute('data-yt')+'?autoplay=1&rel=0&playsinline=1';
      f.title='AD Baseball video';
      f.setAttribute('allow','autoplay; encrypted-media; picture-in-picture; fullscreen');
      f.setAttribute('allowfullscreen','');
      f.setAttribute('referrerpolicy','strict-origin-when-cross-origin');
      box.innerHTML=''; box.appendChild(f); f.focus();
    });
  });

  // contact form: preselect team from ?team=
  var sel=document.getElementById('team'); var t=new URLSearchParams(location.search).get('team');
  if(sel&&t){ for(var i=0;i<sel.options.length;i++){ if(sel.options[i].value===t){ sel.selectedIndex=i; } } }
})();
