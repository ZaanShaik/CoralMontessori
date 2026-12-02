/* Visit-request form: opens WhatsApp with the details filled in. Nothing is sent until the parent taps send. */
document.addEventListener("submit", function(e){
  var form = e.target;
  if (form.id !== "visitForm") return;
  e.preventDefault();
  var f = new FormData(form);
  var msg = "Campus visit request\n"
    + "Parent: " + f.get("parent") + "\n"
    + "Child: " + f.get("child") + "\n"
    + "Date of birth: " + (f.get("dob") || "not given") + "\n"
    + "Programme: " + f.get("programme") + "\n"
    + "Transport: " + f.get("transport") + "\n"
    + "Preferred time: " + (f.get("when") || "flexible");
  window.open("https://wa.me/919945090363?text=" + encodeURIComponent(msg), "_blank", "noopener");
});

/* Hand-drawn underlines: draw in once, when the heading scrolls into view */
(function(){
  var els = document.querySelectorAll(".hand");
  if (!els.length) return;
  if (!("IntersectionObserver" in window)) {
    els.forEach(function(el){ el.classList.add("in-view"); });
    return;
  }
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.6 });
  els.forEach(function(el){ io.observe(el); });
})();
