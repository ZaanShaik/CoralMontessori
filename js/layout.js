/* Shared header and footer. Edit the nav list here once; every page picks it up. */
(function(){
  var page = document.body.dataset.page || "";
  var nav = [
    ["index.html","Home","home"],
    ["about.html","About Us","about"],
    ["curriculum.html","Curriculum","curriculum"],
    ["programmes.html","Programmes","programmes"],
    ["campus.html","Campus","campus"],
    ["admissions.html","Admissions","admissions"],
    ["news.html","News & Events","news"],
    ["contact.html","Contact","contact"]
  ];
  var items = nav.map(function(n, i){
    return '<li style="animation-delay:'+(0.2 + i*0.06).toFixed(2)+'s">'
      + '<a class="pill" href="'+n[0]+'"'+(n[2]===page?' aria-current="page"':'')+'>'
      + '<span class="circle" aria-hidden="true"></span>'
      + '<span class="label-stack"><span class="label">'+n[1]+'</span><span class="label-hover" aria-hidden="true">'+n[1]+'</span></span>'
      + '</a></li>';
  }).join("");
  var header = '<header class="site"><div class="wrap bar">'
    + '<a class="brand" href="index.html" aria-label="Coral Montessori home"><img src="assets/coral-logo-horizontal-red.png" alt="Coral Montessori: Learn. Grow. Succeed."></a>'
    + '<nav class="main" id="nav" aria-label="Main"><ul>'+items+'</ul></nav>'
    + '<div style="display:flex;gap:12px;align-items:center"><a class="btn-outline header-cta" href="contact.html#visit">Book a Visit</a>'
    + '<button class="menu-btn" aria-label="Open menu" aria-controls="nav" aria-expanded="false" onclick="toggleMenu(this)">&#9776;</button></div>'
    + '</div></header>';
  var footer = '<footer class="site"><div class="wrap fgrid">'
    + '<div><img src="assets/coral-logo-stacked-red.png" alt="Coral Montessori logo"><p style="margin-top:12px">Montessori and early childhood education in Rajiv Nagar, Mysuru, for children aged 2 to 6.</p></div>'
    + '<div><h4>Visit us</h4><p>1453, Syed Abdul Rahman Rd, Mother Theresa Colony, 2nd Stage, 3rd Stage, Rajiv Nagar, Mysuru, Karnataka 570019</p><p><a href="https://maps.app.goo.gl/sYxDiLTiPEigXyp3A" target="_blank" rel="noopener">Open in Google Maps</a></p></div>'
    + '<div><h4>Get in touch</h4><p>+91 99450 90363</p><p>coralmontessori2023@gmail.com</p><p><a href="https://www.coralmontessori.in">www.coralmontessori.in</a></p></div>'
    + '</div><div class="wrap copy">&copy; 2026 Coral Montessori. All rights reserved.</div></footer>';
  var wa = '<a class="wa" href="https://wa.me/919945090363" target="_blank" rel="noopener">WhatsApp Us</a>';
  var h = document.getElementById("site-header"); if (h) h.outerHTML = header;
  var f = document.getElementById("site-footer"); if (f) f.outerHTML = footer;
  document.body.insertAdjacentHTML("beforeend", wa);

  // Styles for the pill navigation and the home page background.
  ["css/nav.css", "css/background.css"].forEach(function(href){
    var l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = href;
    document.head.appendChild(l);
  });
})();
function toggleMenu(btn){
  var nav = document.getElementById("nav");
  var open = nav.classList.toggle("open");
  btn.setAttribute("aria-expanded", open);
}
(function () {
  var link = document.createElement('link');
  link.rel = 'icon';
  link.type = 'image/png';
  link.href = 'assets/Coral_Logos_red-removebg-preview red.png';
  document.head.appendChild(link);
})();
