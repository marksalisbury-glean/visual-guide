/* Shared behavior for every page in the guide */
document.body.classList.add('js');

/* --- copy-to-clipboard on code blocks --- */
document.querySelectorAll('.copy').forEach(function(btn){
  btn.addEventListener('click', function(){
    var pre = btn.closest('.code').querySelector('pre');
    var text = pre.innerText;
    navigator.clipboard.writeText(text).then(function(){
      var old = btn.textContent;
      btn.textContent = 'Copied ✓'; btn.classList.add('done');
      setTimeout(function(){ btn.textContent = old; btn.classList.remove('done'); }, 1400);
    }).catch(function(){ btn.textContent = 'Press Ctrl+C'; });
  });
});

/* --- reveal sections as they scroll into view --- */
(function(){
  var els = document.querySelectorAll('.reveal');
  if(!('IntersectionObserver' in window)){ els.forEach(function(e){e.classList.add('in');}); return; }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){ if(en.isIntersecting){ en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold:.12 });
  els.forEach(function(e){ io.observe(e); });
})();

/* --- highlight current page in nav --- */
(function(){
  var here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function(a){
    if(a.getAttribute('href') === here) a.classList.add('active');
  });
})();
