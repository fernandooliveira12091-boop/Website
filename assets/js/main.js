/* São Lucas Materiais Para Construção — interações da landing page */
(function () {
  "use strict";

  /* ---------- Header: borda ao rolar ---------- */
  var header = document.querySelector(".header");
  var onScroll = function () {
    header.classList.toggle("is-scrolled", window.scrollY > 8);
  };
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* ---------- Menu mobile ---------- */
  var toggle = document.querySelector(".menu-toggle");
  var nav = document.getElementById("menu");

  function setMenu(open) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    nav.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  toggle.addEventListener("click", function () {
    setMenu(toggle.getAttribute("aria-expanded") !== "true");
  });
  nav.addEventListener("click", function (e) {
    if (e.target.closest("a")) setMenu(false);
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 1024px)").addEventListener("change", function (mq) {
    if (mq.matches) setMenu(false);
  });

  /* ---------- FAQ (acordeão: um item aberto por vez) ---------- */
  var questions = document.querySelectorAll(".faq__q");
  questions.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var willOpen = btn.getAttribute("aria-expanded") !== "true";
      questions.forEach(function (other) {
        other.setAttribute("aria-expanded", "false");
        document.getElementById(other.getAttribute("aria-controls")).hidden = true;
      });
      btn.setAttribute("aria-expanded", String(willOpen));
      document.getElementById(btn.getAttribute("aria-controls")).hidden = !willOpen;
    });
  });

  /* ---------- Status "Aberto agora" (horário de Brasília) ----------
     Seg–Sex 8h–18h · Sáb 8h–16h · Dom fechado.
     Não considera feriados. */
  var HOURS = { 1: [8, 18], 2: [8, 18], 3: [8, 18], 4: [8, 18], 5: [8, 18], 6: [8, 16] };
  var status = document.querySelector("[data-status]");
  if (status && window.Intl) {
    try {
      var parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "America/Sao_Paulo", weekday: "short", hour: "numeric", minute: "numeric", hour12: false
      }).formatToParts(new Date());
      var get = function (t) { return parts.find(function (p) { return p.type === t; }).value; };
      var day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
      var now = (parseInt(get("hour"), 10) % 24) + parseInt(get("minute"), 10) / 60;
      var today = HOURS[day];
      var open = !!today && now >= today[0] && now < today[1];
      status.classList.add(open ? "is-open" : "is-closed");
      status.textContent = open
        ? "Aberto agora · fecha às " + today[1] + "h"
        : "Fechado agora · Seg. a sex., 8h às 18h · Sáb., 8h às 16h";
    } catch (err) { /* mantém o texto padrão */ }
  }

  /* ---------- Ano no rodapé ---------- */
  var year = document.querySelector("[data-year]");
  if (year) year.textContent = new Date().getFullYear();

  /* ---------- Animação de entrada ---------- */
  var items = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-visible"); });
  }
})();
