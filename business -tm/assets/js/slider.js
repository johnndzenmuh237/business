/* ==========================================================================
   VANTAGE — Business Pro Template
   slider.js — Dependency-free carousel
   Usage: wrap slides in <div class="slider" data-autoplay="6000">
            <div class="slider-track">
              <div class="slider-slide">...</div>
              <div class="slider-slide">...</div>
            </div>
          </div>
   Dots and arrows are generated automatically. Add data-autoplay="0" to disable.
   ========================================================================== */
(function(){
  "use strict";

  function Slider(root){
    this.root = root;
    this.track = root.querySelector(".slider-track");
    this.slides = Array.prototype.slice.call(root.querySelectorAll(".slider-slide"));
    this.index = 0;
    this.autoplayMs = parseInt(root.dataset.autoplay || "6000", 10);
    this.timer = null;
    if(this.slides.length < 2) return; // nothing to slide
    this.build();
    this.bindEvents();
    this.goTo(0, false);
    this.startAutoplay();
  }

  Slider.prototype.build = function(){
    var self = this;

    // Arrows
    this.prevBtn = document.createElement("button");
    this.prevBtn.className = "slider-arrow slider-prev";
    this.prevBtn.setAttribute("aria-label", "Previous slide");
    this.prevBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>';

    this.nextBtn = document.createElement("button");
    this.nextBtn.className = "slider-arrow slider-next";
    this.nextBtn.setAttribute("aria-label", "Next slide");
    this.nextBtn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>';

    this.root.appendChild(this.prevBtn);
    this.root.appendChild(this.nextBtn);

    // Dots
    this.dotsWrap = document.createElement("div");
    this.dotsWrap.className = "slider-dots";
    this.slides.forEach(function(slide, i){
      var dot = document.createElement("button");
      dot.className = "slider-dot";
      dot.setAttribute("aria-label", "Go to slide " + (i + 1));
      dot.addEventListener("click", function(){ self.goTo(i); self.restartAutoplay(); });
      self.dotsWrap.appendChild(dot);
    });
    this.root.appendChild(this.dotsWrap);
    this.dots = Array.prototype.slice.call(this.dotsWrap.children);
  };

  Slider.prototype.bindEvents = function(){
    var self = this;
    this.prevBtn.addEventListener("click", function(){ self.prev(); self.restartAutoplay(); });
    this.nextBtn.addEventListener("click", function(){ self.next(); self.restartAutoplay(); });

    this.root.addEventListener("mouseenter", function(){ self.stopAutoplay(); });
    this.root.addEventListener("mouseleave", function(){ self.startAutoplay(); });

    // Touch / swipe support
    var startX = 0, deltaX = 0, dragging = false;
    this.track.addEventListener("touchstart", function(e){
      dragging = true; startX = e.touches[0].clientX; deltaX = 0;
    }, { passive:true });
    this.track.addEventListener("touchmove", function(e){
      if(!dragging) return;
      deltaX = e.touches[0].clientX - startX;
    }, { passive:true });
    this.track.addEventListener("touchend", function(){
      if(!dragging) return;
      dragging = false;
      if(deltaX > 40) self.prev();
      else if(deltaX < -40) self.next();
      self.restartAutoplay();
    });

    // Keyboard support when slider has focus
    this.root.setAttribute("tabindex", "0");
    this.root.addEventListener("keydown", function(e){
      if(e.key === "ArrowLeft"){ self.prev(); self.restartAutoplay(); }
      if(e.key === "ArrowRight"){ self.next(); self.restartAutoplay(); }
    });
  };

  Slider.prototype.goTo = function(i, animate){
    this.index = (i + this.slides.length) % this.slides.length;
    this.track.style.transition = animate === false ? "none" : "";
    this.track.style.transform = "translateX(-" + (this.index * 100) + "%)";
    this.dots.forEach(function(dot, di){ dot.classList.toggle("is-active", di === this.index); }, this);
  };

  Slider.prototype.next = function(){ this.goTo(this.index + 1); };
  Slider.prototype.prev = function(){ this.goTo(this.index - 1); };

  Slider.prototype.startAutoplay = function(){
    var self = this;
    if(!this.autoplayMs) return;
    this.stopAutoplay();
    this.timer = setInterval(function(){ self.next(); }, this.autoplayMs);
  };
  Slider.prototype.stopAutoplay = function(){
    if(this.timer) clearInterval(this.timer);
  };
  Slider.prototype.restartAutoplay = function(){
    this.stopAutoplay();
    this.startAutoplay();
  };

  document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll(".slider").forEach(function(root){
      new Slider(root);
    });
  });

})();