/* =========================================================
   Noite Tranquila — comportamento da página
   ========================================================= */

/* 1. Cole aqui o link do seu checkout (Kiwify, Hotmart, Tynk etc.).
      Enquanto estiver vazio, os botões de compra rolam para a oferta. */
const CHECKOUT_URL = "https://lastlink.com/p/C7016C4E5/checkout-payment";

/* 2. Opcional: ID do Meta Pixel. Deixe vazio para não carregar nada. */
const META_PIXEL_ID = "1168979195831354";

(function () {
  "use strict";

  const nav = document.querySelector(".nav");
  const sticky = document.getElementById("stickyCta");
  const offer = document.getElementById("oferta");
  const note = document.querySelector(".checkout-note");
  const checkoutLinks = document.querySelectorAll(".js-checkout");

  /* ---------- checkout ---------- */
  const hasCheckout = /^https?:\/\//i.test(CHECKOUT_URL);
  if (hasCheckout) {
    checkoutLinks.forEach(function (link) {
      link.href = CHECKOUT_URL;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.addEventListener("click", function () {
        if (typeof window.fbq === "function") window.fbq("track", "InitiateCheckout");
      });
    });
  } else {
    checkoutLinks.forEach(function (link) {
      link.addEventListener("click", function (event) {
        event.preventDefault();
        if (offer) offer.scrollIntoView({ behavior: "smooth", block: "start" });
        if (note) {
          note.hidden = false;
          window.setTimeout(function () { note.hidden = true; }, 5000);
        }
      });
    });
  }

  /* ---------- nav / sticky ---------- */
  let lastY = 0;
  function onScroll() {
    const y = window.scrollY || window.pageYOffset;
    if (nav) nav.classList.toggle("scrolled", y > 24);
    if (sticky) {
      const offerTop = offer ? offer.getBoundingClientRect().top : 9999;
      const show = y > window.innerHeight * 0.72 && offerTop > window.innerHeight * 0.25;
      sticky.classList.toggle("show", show);
    }
    lastY = y;
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  /* ---------- reveal on scroll ---------- */
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("in");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach(function (item) { observer.observe(item); });
  } else {
    revealItems.forEach(function (item) { item.classList.add("in"); });
  }

  /* ---------- FAQ: uma resposta por vez ---------- */
  const details = document.querySelectorAll(".faq details");
  details.forEach(function (item) {
    item.addEventListener("toggle", function () {
      if (!item.open) return;
      details.forEach(function (other) {
        if (other !== item) other.open = false;
      });
    });
  });

  /* ---------- Meta Pixel (opcional) ---------- */
  if (META_PIXEL_ID) {
    !(function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    })(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    window.fbq("init", META_PIXEL_ID);
    window.fbq("track", "PageView");
  }

  /* ---------- ano do rodapé ---------- */
  const year = document.querySelector(".copyright");
  if (year) {
    year.textContent = year.textContent.replace(/\d{4}/, new Date().getFullYear());
  }
})();
