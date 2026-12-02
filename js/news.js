(function(){
  var el = document.getElementById("news-list"); if (!el || !window.CORAL_NEWS) return;
  var items = window.CORAL_NEWS.slice().sort(function(a,b){ return b.date < a.date ? -1 : 1; });
  el.innerHTML = items.map(function(p){
    var media = (p.media || []).map(function(m){
      return m.type === "video"
        ? '<video controls preload="metadata" src="'+m.src+'"></video>'
        : '<img loading="lazy" src="'+m.src+'" alt="'+(m.alt||p.title)+'">';
    }).join("");
    return '<article class="card post"><span class="tagpill">'+p.type+'</span><h3>'+p.title+'</h3><p class="meta">'+p.date+'</p>'+media+'<p>'+p.body+'</p></article>';
  }).join("");
})();
