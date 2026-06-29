/* ==========================================================================
   VANTAGE — Business Pro Template
   forms.js — Client-side validation + submit handling
   --------------------------------------------------------------------------
   This template ships with front-end validation only, so it works the
   moment you unzip it with no server required. To receive real submissions,
   pick ONE of the following and update the `action` attribute / fetch URL:

   1) Formspree   — <form action="https://formspree.io/f/{your-id}" method="POST">
   2) Netlify Forms — add `data-netlify="true"` and a hidden `form-name` input
   3) Your own endpoint — replace the fetch() call in submitForm() below with
      your API route (e.g. /api/contact) and keep the same JSON shape.

   Every form on the site already has data-validate="true" — no per-page
   JS is required, this single file powers all of them.
   ========================================================================== */
(function(){
  "use strict";

  var EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  document.addEventListener("DOMContentLoaded", function(){
    document.querySelectorAll('form[data-validate="true"]').forEach(initForm);
  });

  function initForm(form){
    form.addEventListener("submit", function(e){
      e.preventDefault();
      var valid = validateForm(form);
      if(!valid) return;
      submitForm(form);
    });

    // Clear error state as the user types
    form.querySelectorAll("input, textarea, select").forEach(function(field){
      field.addEventListener("input", function(){
        var wrapper = field.closest(".field");
        if(wrapper) wrapper.classList.remove("has-error");
      });
    });
  }

  function validateForm(form){
    var isValid = true;
    form.querySelectorAll("[required]").forEach(function(field){
      var wrapper = field.closest(".field");
      var value = field.value.trim();
      var fieldValid = true;

      if(field.type === "checkbox"){
        fieldValid = field.checked;
      } else if(field.type === "email"){
        fieldValid = value.length > 0 && EMAIL_RE.test(value);
      } else {
        fieldValid = value.length > 0;
      }

      if(!fieldValid){
        isValid = false;
        if(wrapper) wrapper.classList.add("has-error");
      } else if(wrapper){
        wrapper.classList.remove("has-error");
      }
    });
    return isValid;
  }

  function submitForm(form){
    var submitBtn = form.querySelector('[type="submit"]');
    var successPanel = form.parentElement.querySelector(".form-success");

    if(submitBtn) submitBtn.classList.add("is-loading");

    // ---- Demo behavior: simulates a network request so the template can
    // be evaluated without a backend. Replace this whole block with a real
    // fetch() call to your form endpoint when you deploy the site. ----
    setTimeout(function(){
      if(submitBtn) submitBtn.classList.remove("is-loading");
      form.reset();
      form.style.display = "none";
      if(successPanel) successPanel.classList.add("is-visible");
    }, 900);

    /* Example real integration (uncomment and configure):
    var data = Object.fromEntries(new FormData(form).entries());
    fetch(form.getAttribute("action"), {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(data)
    })
    .then(function(res){
      if(!res.ok) throw new Error("Request failed");
      form.reset();
      form.style.display = "none";
      if(successPanel) successPanel.classList.add("is-visible");
    })
    .catch(function(){
      alert("Something went wrong sending your message — please try again or email us directly.");
    })
    .finally(function(){
      if(submitBtn) submitBtn.classList.remove("is-loading");
    });
    */
  }

})();