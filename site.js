/* Roots Butchery — shared behaviours (sub-pages) */
(function () {
  /* mobile nav */
  var burger = document.querySelector("#burger");
  var nav = document.querySelector("#mainNav");
  if (burger && nav) {
    burger.addEventListener("click", function () { nav.classList.toggle("open"); });
    nav.querySelectorAll("a").forEach(function (a) {
      a.addEventListener("click", function () { nav.classList.remove("open"); });
    });
  }

  /* scroll reveal */
  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add("in"); observer.unobserve(en.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal").forEach(function (el) { observer.observe(el); });

  /* stats count-up */
  var statObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      statObserver.unobserve(el);
      var target = Number(el.dataset.count);
      var t0 = Date.now(), dur = 1300;
      var iv = setInterval(function () {
        var p = Math.min(1, (Date.now() - t0) / dur);
        el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3))).toLocaleString("en-ZA");
        if (p >= 1) clearInterval(iv);
      }, 30);
    });
  }, { threshold: 0.4 });
  document.querySelectorAll("[data-count]").forEach(function (el) { statObserver.observe(el); });

  /* contact accordion */
  document.querySelectorAll(".acc-head").forEach(function (head) {
    head.addEventListener("click", function () {
      var item = head.closest(".acc-item");
      if (item) item.classList.toggle("open");
    });
  });

  /* highlight today's hours row */
  var today = new Date().getDay();
  document.querySelectorAll("#hoursTable tr").forEach(function (tr) {
    if (Number(tr.dataset.d) === today) tr.classList.add("today");
  });

  /* store locator search -> Google Maps */
  var locatorForm = document.querySelector("#locatorForm");
  if (locatorForm) {
    locatorForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var q = (document.querySelector("#locatorInput").value || "").trim() || "South Africa";
      window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Roots Butchery near " + q), "_blank");
    });
  }
  document.querySelectorAll(".chip[data-q]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var input = document.querySelector("#locatorInput");
      if (input) input.value = chip.dataset.q;
      window.open("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Roots Butchery " + chip.dataset.q), "_blank");
    });
  });

  /* contact form -> mailto */
  var contactForm = document.querySelector("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.querySelector("#cfName").value.trim();
      var phone = document.querySelector("#cfPhone").value.trim();
      var email = document.querySelector("#cfEmail").value.trim();
      var subject = document.querySelector("#cfSubject").value.trim() || "Website enquiry";
      var msg = document.querySelector("#cfMsg").value.trim();
      var body = ["Name: " + name, phone ? "Phone: " + phone : null, "Email: " + email, "", msg].filter(Boolean).join("\n");
      var url = "mailto:info@rootsbutchery.co.za?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      var note = document.querySelector("#formNote");
      if (note) {
        note.innerHTML = 'Ready to send ✓ — <a href="' + url + '">tap here if your email app didn\'t open</a>. For faster service, call <a href="tel:+27105909270">010 590 9270</a>.';
        note.classList.add("show");
      }
      window.location.href = url;
    });
  }

  /* gallery lightbox */
  var lightbox = document.querySelector("#lightbox");
  if (lightbox) {
    var lbImg = document.querySelector("#lbImg");
    var lbCap = document.querySelector("#lbCap");
    document.querySelectorAll(".gitem").forEach(function (item) {
      item.addEventListener("click", function () {
        var img = item.querySelector("img");
        lbImg.src = img.src;
        var cap = item.querySelector(".cap");
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lightbox.classList.add("open");
      });
    });
    var closeLb = function () { lightbox.classList.remove("open"); };
    var xBtn = document.querySelector("#lbClose");
    if (xBtn) xBtn.addEventListener("click", closeLb);
    lightbox.addEventListener("click", function (e) { if (e.target === lightbox) closeLb(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeLb(); });
  }

  /* back to top */
  var toTop = document.querySelector("#toTop");
  if (toTop) {
    window.addEventListener("scroll", function () {
      toTop.classList.toggle("show", window.scrollY > 700);
    }, { passive: true });
    toTop.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); });
  }
})();
