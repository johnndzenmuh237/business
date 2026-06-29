/* ==========================================================================
   VANTAGE — Business Pro Template
   main.js — Global behaviors used on every page
   ========================================================================== */
(function(){
  "use strict";

  document.addEventListener("DOMContentLoaded", function(){
    initHeaderScroll();
    initMobileNav();
    initMobileDropdowns();
    initScrollReveal();
    initAccordions();
    initBackToTop();
    initActiveNavLink();
    initFilterBar();
    initSmoothAnchors();
  });

  /* ---------- Header: condense + shadow on scroll ---------- */
  function initHeaderScroll(){
    var header = document.querySelector(".site-header");
    if(!header) return;
    var toggle = function(){
      header.classList.toggle("is-scrolled", window.scrollY > 24);
    };
    toggle();
    window.addEventListener("scroll", toggle, { passive:true });
  }

  /* ---------- Mobile nav drawer ---------- */
  function initMobileNav(){
    var toggleBtn = document.querySelector(".nav-toggle");
    var nav = document.querySelector(".nav");
    if(!toggleBtn || !nav) return;
    toggleBtn.addEventListener("click", function(){
      var isOpen = nav.classList.toggle("is-open");
      toggleBtn.classList.toggle("is-active", isOpen);
      toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
      document.body.style.overflow = isOpen ? "hidden" : "";
    });
    // Close drawer when a plain link is tapped (mobile)
    nav.querySelectorAll(".nav-link:not(.has-dropdown > .nav-link)").forEach(function(link){
      link.addEventListener("click", function(){
        if(window.innerWidth <= 960){
          nav.classList.remove("is-open");
          toggleBtn.classList.remove("is-active");
          document.body.style.overflow = "";
        }
      });
    });
  }

  /* ---------- Mobile: tap to expand "Services" style dropdowns ---------- */
  function initMobileDropdowns(){
    document.querySelectorAll(".has-dropdown > .nav-link").forEach(function(trigger){
      trigger.addEventListener("click", function(e){
        if(window.innerWidth > 960) return; // desktop uses hover
        e.preventDefault();
        trigger.parentElement.classList.toggle("is-open");
      });
    });
  }

  /* ---------- Scroll reveal via IntersectionObserver ---------- */
  function initScrollReveal(){
    var items = document.querySelectorAll("[data-reveal]");
    if(!items.length) return;
    if(!("IntersectionObserver" in window)){
      items.forEach(function(el){ el.classList.add("is-visible"); });
      return;
    }
    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold:0.15, rootMargin:"0px 0px -40px 0px" });

    items.forEach(function(el, i){
      var group = el.closest("[data-reveal-group]");
      if(group){
        var siblingIndex = Array.prototype.indexOf.call(group.children, el);
        el.style.setProperty("--stagger-i", siblingIndex);
      }
      observer.observe(el);
    });
  }

  /* ---------- Accordion (FAQ + service detail) ---------- */
  function initAccordions(){
    document.querySelectorAll(".accordion-item").forEach(function(item, idx){
      var trigger = item.querySelector(".accordion-trigger");
      var panel = item.querySelector(".accordion-panel");
      if(!trigger || !panel) return;
      var inner = panel.querySelector(".accordion-panel-inner");

      // open first item by default within each accordion group
      var group = item.closest(".accordion");
      var isFirst = group && group.querySelector(".accordion-item") === item;
      if(item.classList.contains("is-open") || (isFirst && !group.dataset.noDefault)){
        item.classList.add("is-open");
        panel.style.maxHeight = inner.scrollHeight + "px";
      }

      trigger.addEventListener("click", function(){
        var willOpen = !item.classList.contains("is-open");

        // close siblings in the same accordion group (single-open behavior)
        if(group){
          group.querySelectorAll(".accordion-item.is-open").forEach(function(openItem){
            if(openItem !== item){
              openItem.classList.remove("is-open");
              openItem.querySelector(".accordion-panel").style.maxHeight = null;
            }
          });
        }

        item.classList.toggle("is-open", willOpen);
        panel.style.maxHeight = willOpen ? inner.scrollHeight + "px" : null;
        trigger.setAttribute("aria-expanded", willOpen ? "true" : "false");
      });

      window.addEventListener("resize", function(){
        if(item.classList.contains("is-open")){
          panel.style.maxHeight = inner.scrollHeight + "px";
        }
      });
    });
  }

  /* ---------- Back-to-top button ---------- */
  function initBackToTop(){
    var btn = document.querySelector(".back-to-top");
    if(!btn) return;
    window.addEventListener("scroll", function(){
      btn.classList.toggle("is-visible", window.scrollY > 600);
    }, { passive:true });
    btn.addEventListener("click", function(){
      window.scrollTo({ top:0, behavior:"smooth" });
    });
  }

  /* ---------- Highlight current page in nav ---------- */
  function initActiveNavLink(){
    var path = window.location.pathname.split("/").pop() || "index.html";
    document.querySelectorAll(".nav-link[href]").forEach(function(link){
      var href = link.getAttribute("href");
      if(href === path){
        link.classList.add("is-active");
      }
    });
  }

  /* ---------- Generic filter bar (used on Portfolio page) ---------- */
  function initFilterBar(){
    var bar = document.querySelector(".filter-bar");
    if(!bar) return;
    var items = document.querySelectorAll("[data-category]");
    bar.querySelectorAll(".filter-btn").forEach(function(btn){
      btn.addEventListener("click", function(){
        bar.querySelectorAll(".filter-btn").forEach(function(b){ b.classList.remove("is-active"); });
        btn.classList.add("is-active");
        var filter = btn.dataset.filter;
        items.forEach(function(item){
          var show = filter === "all" || item.dataset.category === filter;
          item.style.display = show ? "" : "none";
        });
      });
    });
  }

  /* ---------- Smooth-scroll for in-page anchors (e.g. #pricing) ---------- */
  function initSmoothAnchors(){
    document.querySelectorAll('a[href^="#"]:not([href="#"])').forEach(function(link){
      link.addEventListener("click", function(e){
        var target = document.querySelector(link.getAttribute("href"));
        if(!target) return;
        e.preventDefault();
        var headerH = document.querySelector(".site-header") ? document.querySelector(".site-header").offsetHeight : 0;
        var top = target.getBoundingClientRect().top + window.scrollY - headerH - 16;
        window.scrollTo({ top: top, behavior:"smooth" });
      });
    });
  }

})();