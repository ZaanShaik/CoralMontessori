(function(){
  var el = document.getElementById("testimonials-list"); if (!el) return;
  var list = window.CORAL_TESTIMONIALS || [];
  if (!list.length) {
    el.innerHTML = [1,2,3].map(function(n){
      return '<div class="placeholder"><b>Parent testimonial '+n+'</b><p class="note">Placeholder. Real, consented parent quotes will appear here.</p></div>';
    }).join("");
    return;
  }
  el.innerHTML = list.map(function(t){
    return '<div class="card"><p class="quote">&ldquo;'+t.quote+'&rdquo;</p><p class="quote-by">'+t.name+(t.programme?' · parent of a '+t.programme+' student':'')+'</p></div>';
  }).join("");
})();
