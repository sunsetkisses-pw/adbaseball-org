// AD Baseball Organization — shared site script
(function(){
  var nav=document.querySelector('header.nav');
  function onScroll(){ if(nav) nav.classList.toggle('scrolled', window.scrollY>40); }
  window.addEventListener('scroll', onScroll); onScroll();

  var burger=document.querySelector('.burger'), menu=document.querySelector('.nav ul');
  if(burger&&menu){
    burger.addEventListener('click', function(){ menu.classList.toggle('open'); });
    menu.querySelectorAll('a').forEach(function(a){ a.addEventListener('click', function(){ menu.classList.remove('open'); }); });
  }

  var io=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting){ e.target.classList.add('in'); io.unobserve(e.target);} }); },{threshold:.12});
  window.__reveal=function(root){ (root||document).querySelectorAll('.reveal:not(.in)').forEach(function(el){ io.observe(el); }); };
  window.__reveal();

  // lightbox for any .gallery
  var lb=document.createElement('div'); lb.className='lightbox'; lb.innerHTML='<img alt="">'; document.body.appendChild(lb);
  lb.addEventListener('click', function(){ lb.classList.remove('open'); });
  document.addEventListener('keydown', function(e){ if(e.key==='Escape') lb.classList.remove('open'); });
  document.querySelectorAll('.gallery a').forEach(function(a){
    a.addEventListener('click', function(e){ e.preventDefault(); lb.querySelector('img').src=a.getAttribute('href'); lb.classList.add('open'); });
  });
})();
