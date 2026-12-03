/* Loads content for the public pages: from the backend when it is connected,
   otherwise from the files in content/. */
(function(){
  function esc(s){ return String(s == null ? "" : s).replace(/[&<>"]/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]; }); }
  function fromFiles(){
    var n = (window.CORAL_NEWS || []).slice().sort(function(a,b){ return a.date < b.date ? 1 : -1; });
    return { testimonials: window.CORAL_TESTIMONIALS || [], news: n, photos: window.CORAL_PHOTOS || [] };
  }
  async function fromDB(db){
    var q = await Promise.all([
      db.from("testimonials").select("*").order("created_at", {ascending:false}),
      db.from("news").select("*").order("event_date", {ascending:false}),
      db.from("photos").select("*").order("created_at", {ascending:false})
    ]);
    var err = q[0].error || q[1].error || q[2].error;
    if (err) throw err;
    return {
      testimonials: q[0].data.map(function(r){ return {quote:r.quote, name:r.name, programme:r.programme}; }),
      news: q[1].data.map(function(r){ return {date:r.event_date, type:r.type, title:r.title, body:r.body, media:r.media || []}; }),
      photos: q[2].data.map(function(r){ return {src:r.url, caption:r.caption}; })
    };
  }
  function renderTestimonials(list){
    var el = document.getElementById("testimonials-list"); if (!el) return;
    if (!list.length) {
      el.innerHTML = [1,2,3].map(function(n){ return '<div class="placeholder"><b>Parent testimonial '+n+'</b><p class="note">Real, consented parent quotes will appear here.</p></div>'; }).join("");
      return;
    }
    el.innerHTML = list.map(function(t){
      return '<div class="card"><p class="quote">&ldquo;'+esc(t.quote)+'&rdquo;</p><p class="quote-by">'+esc(t.name)+(t.programme ? ' · parent of a '+esc(t.programme)+' student' : '')+'</p></div>';
    }).join("");
  }
  function renderNews(list){
    var el = document.getElementById("news-list"); if (!el) return;
    el.innerHTML = list.length ? list.map(function(p){
      var media = (p.media || []).map(function(m){
        return m.type === "video"
          ? '<video controls preload="metadata" src="'+esc(m.src)+'"></video>'
          : '<img loading="lazy" src="'+esc(m.src)+'" alt="'+esc(m.alt || p.title)+'">';
      }).join("");
      return '<article class="card post"><span class="tagpill">'+esc(p.type)+'</span><h3>'+esc(p.title)+'</h3><p class="meta">'+esc(p.date)+'</p>'+media+'<p>'+esc(p.body)+'</p></article>';
    }).join("") : '<p class="muted">No news yet. Check back soon.</p>';
  }
  function renderPhotos(list){
    var el = document.getElementById("campus-photos"); if (!el) return;
    el.innerHTML = list.length ? list.map(function(p){
      return '<figure class="card" style="padding:10px"><img loading="lazy" src="'+esc(p.src)+'" alt="'+esc(p.caption || "Coral Montessori campus")+'"><figcaption class="note" style="margin-top:8px">'+esc(p.caption)+'</figcaption></figure>';
    }).join("") : '<div class="placeholder"><b>Campus photos coming soon</b><p class="note">Photos will be added soon.</p></div>';
  }
    function renderPhotos(list){
    var el = document.getElementById("campus-photos"); if (!el) return;
    if (!list.length) {
      el.innerHTML = '<div class="placeholder"><b>Campus photos coming soon</b><p class="note">Photos will be added soon.</p></div>';
      return;
    }
    if (window.mountCampusSwap) {
      window.mountCampusSwap(list);
    } else {
      console.error("Card swap script not loaded; campus photos not shown.");
    }
  }
    render(fromFiles());
  });
})();
