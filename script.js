// script.js - lightweight helpers
document.addEventListener('DOMContentLoaded', function(){
  var ctas = document.querySelectorAll('.btn');
  ctas.forEach(function(b){
    b.addEventListener('click', function(){
      try {
        // Simple event for analytics (if available)
        if(window.dataLayer) window.dataLayer.push({event: 'moon_cta_click'});
        if(window._pt) _pt.push(['track', 'cta_click']);
      } catch(e){}
      // small visual 'press' feedback
      b.style.transform = 'translateY(-3px)';
      setTimeout(function(){ b.style.transform = ''; }, 160);
    });
  });
});
