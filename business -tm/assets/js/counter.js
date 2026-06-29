/* ==========================================================================
   VANTAGE — Business Pro Template
   counter.js — Animates numbers in elements with [data-counter]
   Usage: <span class="stat-num" data-counter="248" data-suffix="+">0</span>
   Optional attributes: data-duration (ms, default 1800), data-prefix, data-suffix, data-decimals
   ========================================================================== */
(function(){
  "use strict";

  function animateCounter(el){
    var target = parseFloat(el.dataset.counter);
    if(isNaN(target)) return;
    var duration = parseInt(el.dataset.duration || "1800", 10);
    var decimals = parseInt(el.dataset.decimals || "0", 10);
    var prefix = el.dataset.prefix || "";
    var suffix = el.dataset.suffix || "";
    var startTime = null;

    function easeOutExpo(t){
      return t === 1 ? 1 : 1 - Math.pow(2, -10 * t);
    }

    function step(timestamp){
      if(!startTime) startTime = timestamp;
      var progress = Math.min((timestamp - startTime) / duration, 1);
      var eased = easeOutExpo(progress);
      var current = (target * eased).toFixed(decimals);
      el.textContent = prefix + Number(current).toLocaleString() + suffix;
      if(progress < 1){
        requestAnimationFrame(step);
      } else {
        el.textContent = prefix + Number(target.toFixed(decimals)).toLocaleString() + suffix;
      }
    }
    requestAnimationFrame(step);
  }

  document.addEventListener("DOMContentLoaded", function(){
    var counters = document.querySelectorAll("[data-counter]");
    if(!counters.length) return;

    if(!("IntersectionObserver" in window)){
      counters.forEach(animateCounter);
      return;
    }

    var observer = new IntersectionObserver(function(entries){
      entries.forEach(function(entry){
        if(entry.isIntersecting){
          animateCounter(entry.target);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold:0.4 });

    counters.forEach(function(el){ observer.observe(el); });
  });

})();