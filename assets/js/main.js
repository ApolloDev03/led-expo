// AOS.init({
//   duration: 900,
//   once: true,
//   offset: 80
// });

// /* Sticky header effect */
// const header = document.getElementById("mainHeader");

// window.addEventListener("scroll", function () {
//   if (window.scrollY > 60) {
//     header.classList.add("sticky-active");
//   } else {
//     header.classList.remove("sticky-active");
//   }
// });

// /* Close mobile menu after link click */
// document.querySelectorAll(".led-menu .nav-link, .visitor-btn").forEach(function (link) {
//   link.addEventListener("click", function () {
//     const navbar = document.querySelector(".navbar-collapse");

//     if (navbar.classList.contains("show")) {
//       const bsCollapse = new bootstrap.Collapse(navbar);
//       bsCollapse.hide();
//     }
//   });
// });

// /* Bootstrap carousel speed */
// const heroCarousel = document.querySelector("#heroCarousel");

// if (heroCarousel) {
//   new bootstrap.Carousel(heroCarousel, {
//     interval: 4500,
//     ride: "carousel",
//     pause: false,
//     touch: true
//   });
// }
// const ledxHeroSlider = document.querySelector("#ledxHeroSlider");

// if (ledxHeroSlider) {
//   new bootstrap.Carousel(ledxHeroSlider, {
//     interval: 4500,
//     ride: "carousel",
//     pause: false,
//     touch: true,
//     wrap: true
//   });
// }



/* ==================================================
   AOS INIT
================================================== */
if (typeof AOS !== "undefined") {
  AOS.init({
    duration: 900,
    once: true,
    offset: 80
  });
}


/* ==================================================
   STICKY HEADER EFFECT
================================================== */
const header = document.getElementById("mainHeader");

window.addEventListener("scroll", function () {
  if (!header) return;

  if (window.scrollY > 60) {
    header.classList.add("sticky-active");
  } else {
    header.classList.remove("sticky-active");
  }
});


/* ==================================================
   CLOSE MOBILE MENU AFTER LINK CLICK
================================================== */
document.querySelectorAll(".led-menu .nav-link, .visitor-btn").forEach(function (link) {
  link.addEventListener("click", function () {
    const navbar = document.querySelector(".navbar-collapse");

    if (navbar && navbar.classList.contains("show") && typeof bootstrap !== "undefined") {
      const bsCollapse = new bootstrap.Collapse(navbar);
      bsCollapse.hide();
    }
  });
});


/* ==================================================
   BOOTSTRAP CAROUSELS
================================================== */
if (typeof bootstrap !== "undefined") {
  const heroCarousel = document.querySelector("#heroCarousel");

  if (heroCarousel) {
    new bootstrap.Carousel(heroCarousel, {
      interval: 4500,
      ride: "carousel",
      pause: false,
      touch: true
    });
  }

  const ledxHeroSlider = document.querySelector("#ledxHeroSlider");

  if (ledxHeroSlider) {
    new bootstrap.Carousel(ledxHeroSlider, {
      interval: 4500,
      ride: "carousel",
      pause: false,
      touch: true,
      wrap: true
    });
  }
}

/* ==================================================
   COMMON CAPTCHA FUNCTION
   Use for Exhibitor / Book Stall / Visitor / Contact
================================================== */

function ledxSetupCaptcha(config) {
  const form = document.getElementById(config.formId);
  const captchaBox = document.getElementById(config.captchaBoxId);
  const refreshBtn = document.getElementById(config.refreshBtnId);
  const captchaInput = document.getElementById(config.inputId);
  const captchaError = document.getElementById(config.errorId);

  if (!form || !captchaBox || !refreshBtn || !captchaInput || !captchaError) {
    return;
  }

  let currentCaptcha = "";

  function generateCaptcha(clearError = true) {
    const chars = "0123456789";
    let captcha = "";

    for (let i = 0; i < 4; i++) {
      captcha += chars.charAt(Math.floor(Math.random() * chars.length));
    }

    currentCaptcha = captcha;
    captchaBox.innerHTML = "";

    captcha.split("").forEach(function (char) {
      const span = document.createElement("span");
      span.textContent = char;

      const rotate = Math.floor(Math.random() * 18) - 9;
      const yMove = Math.floor(Math.random() * 8) - 4;

      span.style.transform = "rotate(" + rotate + "deg) translateY(" + yMove + "px)";
      captchaBox.appendChild(span);
    });

    captchaInput.value = "";

    if (clearError) {
      captchaError.textContent = "";
      captchaInput.classList.remove("captcha-invalid");
    }
  }

  refreshBtn.addEventListener("click", function () {
    generateCaptcha(true);
  });

  captchaInput.addEventListener("input", function () {
    captchaError.textContent = "";
    captchaInput.classList.remove("captcha-invalid");
  });

  form.addEventListener("submit", function (e) {
    const enteredCaptcha = captchaInput.value.trim();

    if (enteredCaptcha !== currentCaptcha) {
      e.preventDefault();

      captchaError.textContent = "Captcha does not match.";
      captchaInput.classList.add("captcha-invalid");
      generateCaptcha(false);
      captchaInput.focus();

      return false;
    }

    captchaError.textContent = "";
    captchaInput.classList.remove("captcha-invalid");
  });

  generateCaptcha(true);
}

/* ==================================================
   RUN CAPTCHA AFTER PAGE LOAD
================================================== */

document.addEventListener("DOMContentLoaded", function () {

  /* Become Exhibitor Form */
  ledxSetupCaptcha({
    formId: "ledxExhibitorForm",
    captchaBoxId: "ledxCaptchaBox",
    refreshBtnId: "ledxRefreshCaptcha",
    inputId: "ledxCaptchaInput",
    errorId: "ledxCaptchaError"
  });

  /* Book My Stall Form */
  ledxSetupCaptcha({
    formId: "ledxBookStallForm",
    captchaBoxId: "ledxBookCaptchaBox",
    refreshBtnId: "ledxBookRefreshCaptcha",
    inputId: "ledxBookCaptchaInput",
    errorId: "ledxBookCaptchaError"
  });

  /* Visitor Registration Form */
  ledxSetupCaptcha({
    formId: "ledxVisitorForm",
    captchaBoxId: "ledxVisitorCaptchaBox",
    refreshBtnId: "ledxVisitorRefreshCaptcha",
    inputId: "ledxVisitorCaptchaInput",
    errorId: "ledxVisitorCaptchaError"
  });

  /* Contact Form */
  ledxSetupCaptcha({
    formId: "ledxContactForm",
    captchaBoxId: "ledxContactCaptchaBox",
    refreshBtnId: "ledxContactRefreshCaptcha",
    inputId: "ledxContactCaptchaInput",
    errorId: "ledxContactCaptchaError"
  });

});/* ==================================================
   VISITOR TYPE TAB FIELDS
================================================== */

const visitorTypeInputs = document.querySelectorAll("[data-visitor-tab]");
const visitorPanels = document.querySelectorAll("[data-visitor-panel]");

function ledxVisitorToggleFields(activeType) {
  visitorTypeInputs.forEach(function (input) {
    const label = input.closest(".ledx-radio-box");

    if (input.dataset.visitorTab === activeType) {
      label.classList.add("is-active");
    } else {
      label.classList.remove("is-active");
    }
  });

  visitorPanels.forEach(function (panel) {
    const isActive = panel.dataset.visitorPanel === activeType;

    panel.classList.toggle("is-active", isActive);

    panel.querySelectorAll("input, select, textarea").forEach(function (field) {
      if (isActive) {
        field.disabled = false;

        if (field.dataset.required === "true") {
          field.required = true;
        }
      } else {
        field.disabled = true;
        field.required = false;
        field.value = "";
      }
    });
  });
}

visitorTypeInputs.forEach(function (input) {
  input.addEventListener("change", function () {
    ledxVisitorToggleFields(this.dataset.visitorTab);
  });
});

ledxVisitorToggleFields("india");