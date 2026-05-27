
window.addEventListener("scroll", function () {
  const header = document.querySelector(".header-section") || document.querySelector(".header");

  if (header && window.scrollY > 50) {
    header.classList.add("scrolled");
  } else if (header) {
    header.classList.remove("scrolled");
  }
});








const scrollers = document.querySelectorAll(".scroller");

if (scrollers.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach(scroller => {
    scroller.setAttribute('data-animated', true);
    const scrollerInner = scroller.querySelector('.scroller__inner');
    const scrollerContent = Array.from(scrollerInner.children);

    scrollerContent.forEach(item => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      scrollerInner.appendChild(duplicatedItem);

    })
  })
}





// Navbar functionality
(() => {
  const mobileToggle = document.querySelector('.mobile-menu-toggle');
  const nav = document.querySelector('.nav');
  const overlay = document.querySelector('.mobile-overlay');
  const dropdowns = document.querySelectorAll('.dropdown');

  // Toggle mobile menu
  function toggleMobileMenu() {
    const isOpen = nav.classList.contains('active');
    
    nav.classList.toggle('active');
    overlay.classList.toggle('active');
    mobileToggle.classList.toggle('active');
    
    // Prevent body scroll when menu is open
    if (!isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }

  // Close mobile menu
  function closeMobileMenu() {
    nav.classList.remove('active');
    overlay.classList.remove('active');
    mobileToggle.classList.remove('active');
    document.body.style.overflow = '';
  }

  // Toggle dropdown
  function toggleDropdown(dropdown) {
    const isActive = dropdown.classList.contains('active');
    
    // Close all other dropdowns
    dropdowns.forEach(d => d.classList.remove('active'));
    
    // Toggle current dropdown
    if (!isActive) {
      dropdown.classList.add('active');
    }
  }

  // Event listeners - solo si los elementos existen
  if (mobileToggle && nav && overlay) {
    mobileToggle.addEventListener('click', toggleMobileMenu);
    overlay.addEventListener('click', closeMobileMenu);

    // Close mobile menu on window resize
    window.addEventListener('resize', () => {
      if (window.innerWidth > 992) {
        closeMobileMenu();
      }
    });

    // Close mobile menu on scroll
    window.addEventListener('scroll', () => {
      if (nav.classList.contains('active')) {
        closeMobileMenu();
      }
    });

    // Close mobile menu when clicking on nav links
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        closeMobileMenu();
      });
    });
  }

  // Dropdown functionality - solo si existen dropdowns
  if (dropdowns.length > 0) {
    dropdowns.forEach(dropdown => {
      const toggle = dropdown.querySelector('.dropdown-toggle');
      
      if (toggle) {
        toggle.addEventListener('click', (e) => {
          e.preventDefault();
          toggleDropdown(dropdown);
        });
      }
    });

    // Close dropdowns when clicking outside
    document.addEventListener('click', (e) => {
      if (!e.target.closest('.dropdown')) {
        dropdowns.forEach(d => d.classList.remove('active'));
      }
    });
  }
})();







const contactForm = document.getElementById("formulario");
const formContainer = document.querySelector(".contact-form-panel");
const formSuccess = document.getElementById("form-success");
const formSuccessReset = document.getElementById("form-success-reset");
const formSubmitError = document.getElementById("form-submit-error");

const FORM_LIMITS = {
  nameMin: 2,
  nameMax: 50,
  messageMin: 10,
  messageMax: 1500,
  phoneMin: 7,
  phoneMax: 15,
};

const REGEX_EMAIL = /^[\w.+-]+@[\w.-]+\.[a-zA-Z]{2,}$/;
const REGEX_PHONE = /^\+?\d+$/;

const FORM_FIELD_IDS = ["name", "email", "phone", "message"];

function trimFormFields() {
  FORM_FIELD_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = el.value.trim();
  });
}

function validateName(value) {
  const name = value.trim();
  if (!name) return "Please enter your name.";
  if (name.length < FORM_LIMITS.nameMin) {
    return `Name must be at least ${FORM_LIMITS.nameMin} characters.`;
  }
  if (name.length > FORM_LIMITS.nameMax) {
    return `Name must be ${FORM_LIMITS.nameMax} characters or fewer.`;
  }
  return null;
}

function validateEmail(value) {
  const email = value.trim();
  if (!email) return "Please enter your email address.";
  if (!REGEX_EMAIL.test(email)) return "Please enter a valid email address.";
  return null;
}

function validatePhone(value) {
  const phone = value.trim();
  if (!phone) return "Please enter your phone number.";
  if (!REGEX_PHONE.test(phone)) {
    return "Use digits only. Optional leading +. No spaces or dashes.";
  }
  const digits = phone.startsWith("+") ? phone.slice(1) : phone;
  if (digits.length < FORM_LIMITS.phoneMin) {
    return `Phone number must have at least ${FORM_LIMITS.phoneMin} digits.`;
  }
  if (digits.length > FORM_LIMITS.phoneMax) {
    return `Phone number must have at most ${FORM_LIMITS.phoneMax} digits.`;
  }
  return null;
}

function validateMessage(value) {
  const message = value.trim();
  if (!message) return "Please enter your message.";
  if (message.length < FORM_LIMITS.messageMin) {
    return `Message must be at least ${FORM_LIMITS.messageMin} characters.`;
  }
  if (message.length > FORM_LIMITS.messageMax) {
    return `Message must be ${FORM_LIMITS.messageMax} characters or fewer.`;
  }
  return null;
}

function validatePrivacy(checked) {
  if (!checked) return "Please accept the privacy policy to continue.";
  return null;
}

function collectFormErrors() {
  const errors = {};
  const nameMsg = validateName(document.getElementById("name")?.value ?? "");
  const emailMsg = validateEmail(document.getElementById("email")?.value ?? "");
  const phoneMsg = validatePhone(document.getElementById("phone")?.value ?? "");
  const messageMsg = validateMessage(document.getElementById("message")?.value ?? "");
  const privacyMsg = validatePrivacy(document.getElementById("privacy")?.checked ?? false);

  if (nameMsg) errors.name = nameMsg;
  if (emailMsg) errors.email = emailMsg;
  if (phoneMsg) errors.phone = phoneMsg;
  if (messageMsg) errors.message = messageMsg;
  if (privacyMsg) errors.privacy = privacyMsg;

  return errors;
}

function setFieldError(fieldId, message) {
  const input = document.getElementById(fieldId);
  const errorEl = document.getElementById(`${fieldId}-error`);
  const fieldWrapper = input?.closest(".form-field");

  if (!errorEl) return;

  if (message) {
    errorEl.textContent = message;
    errorEl.classList.add("is-visible");
    input?.setAttribute("aria-invalid", "true");
    fieldWrapper?.classList.add("is-invalid");
  } else {
    errorEl.textContent = "";
    errorEl.classList.remove("is-visible");
    input?.removeAttribute("aria-invalid");
    fieldWrapper?.classList.remove("is-invalid");
  }
}

function setPrivacyError(message) {
  const checkbox = document.getElementById("privacy");
  const errorEl = document.getElementById("checkbox-error");

  if (!errorEl) return;

  if (message) {
    errorEl.textContent = message;
    errorEl.classList.add("is-visible");
    checkbox?.setAttribute("aria-invalid", "true");
  } else {
    errorEl.textContent = "";
    errorEl.classList.remove("is-visible");
    checkbox?.removeAttribute("aria-invalid");
  }
}

function clearFormErrors() {
  FORM_FIELD_IDS.forEach((id) => setFieldError(id, null));
  setPrivacyError(null);
  hideFormSubmitError();
}

function hideFormSubmitError() {
  if (!formSubmitError) return;
  formSubmitError.textContent = "";
  formSubmitError.hidden = true;
}

function showFormSubmitError(message) {
  if (!formSubmitError) return;
  formSubmitError.textContent = message;
  formSubmitError.hidden = false;
  formSubmitError.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function applyFormErrors(errors) {
  FORM_FIELD_IDS.forEach((id) => setFieldError(id, errors[id] ?? null));
  setPrivacyError(errors.privacy ?? null);
}

// function focusFirstInvalidField(errors) {
//   const order = ["name", "email", "phone", "message", "privacy"];
//   const firstId = order.find((id) => errors[id]);
//   const target =
//     firstId === "privacy"
//       ? document.getElementById("privacy")
//       : document.getElementById(firstId);

//   target?.focus({ preventScroll: false });
// }

function showFormSuccess() {
  if (!formContainer || !formSuccess) return;
  formContainer.classList.add("is-success");
  formSuccess.hidden = false;
  formSuccess.scrollIntoView({ behavior: "smooth", block: "nearest" });
}

function resetFormView() {
  if (!formContainer || !formSuccess) return;
  formContainer.classList.remove("is-success");
  formSuccess.hidden = true;
  contactForm?.reset();
  clearFormErrors();
}

if (formSuccessReset) {
  formSuccessReset.addEventListener("click", resetFormView);
}

if (contactForm) {
  contactForm.addEventListener("submit", handleSubmit);

  contactForm.addEventListener("input", (event) => {
    const { id } = event.target;
    if (!FORM_FIELD_IDS.includes(id)) return;

    const validators = {
      name: validateName,
      email: validateEmail,
      phone: validatePhone,
      message: validateMessage,
    };

    const message = validators[id](event.target.value);
    if (!message) setFieldError(id, null);
  });

  document.getElementById("privacy")?.addEventListener("change", (event) => {
    if (event.target.checked) setPrivacyError(null);
  });
}

async function handleSubmit(event) {
  event.preventDefault();
  const formEl = event.target;
  const submitBtn = formEl.querySelector(".form-submit");

  clearFormErrors();
  trimFormFields();

  const errors = collectFormErrors();
  if (Object.keys(errors).length > 0) {
    applyFormErrors(errors);
    //focusFirstInvalidField(errors);
    return;
  }

  if (submitBtn) submitBtn.disabled = true;
  hideFormSubmitError();

  try {
    const response = await fetch(formEl.action, {
      method: formEl.method,
      body: new FormData(formEl),
      headers: { Accept: "application/json" },
    });

    if (response.ok) {
      formEl.reset();
      clearFormErrors();
      showFormSuccess();
    } else {
      showFormSubmitError("Something went wrong. Please try again.");
    }
  } catch {
    showFormSubmitError("Something went wrong. Please check your connection and try again.");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}








/* Gallery lightbox */
// (() => {
//   const lightbox = document.getElementById("lightbox");
//   const lightboxImg = document.getElementById("lightbox-img");
//   const lightboxCaption = document.getElementById("lightbox-caption");
//   const galleryItems = document.querySelectorAll(".gallery-item");

//   if (!lightbox || !galleryItems.length) return;

//   const images = Array.from(galleryItems).map((item) => ({
//     src: item.querySelector("img")?.src || "",
//     alt: item.querySelector("img")?.alt || "",
//     caption: item.querySelector(".gallery-item__caption")?.textContent || "",
//   }));

//   let currentIndex = 0;

//   function openLightbox(index) {
//     currentIndex = index;
//     updateLightboxImage();
//     lightbox.hidden = false;
//     lightbox.classList.add("is-open");
//     document.body.style.overflow = "hidden";
//   }

//   function closeLightbox() {
//     lightbox.classList.remove("is-open");
//     lightbox.hidden = true;
//     document.body.style.overflow = "";
//   }

//   function updateLightboxImage() {
//     const img = images[currentIndex];
//     if (!img || !lightboxImg) return;
//     lightboxImg.src = img.src.replace("w=800", "w=1200");
//     lightboxImg.alt = img.alt;
//     if (lightboxCaption) lightboxCaption.textContent = img.caption;
//   }

//   function showNext() {
//     currentIndex = (currentIndex + 1) % images.length;
//     updateLightboxImage();
//   }

//   function showPrev() {
//     currentIndex = (currentIndex - 1 + images.length) % images.length;
//     updateLightboxImage();
//   }

//   galleryItems.forEach((item, index) => {
//     item.addEventListener("click", () => openLightbox(index));
//   });

//   lightbox.querySelector(".lightbox__close")?.addEventListener("click", closeLightbox);
//   lightbox.querySelector(".lightbox__nav--next")?.addEventListener("click", showNext);
//   lightbox.querySelector(".lightbox__nav--prev")?.addEventListener("click", showPrev);

//   lightbox.addEventListener("click", (e) => {
//     if (e.target === lightbox) closeLightbox();
//   });

//   document.addEventListener("keydown", (e) => {
//     if (!lightbox.classList.contains("is-open")) return;
//     if (e.key === "Escape") closeLightbox();
//     if (e.key === "ArrowRight") showNext();
//     if (e.key === "ArrowLeft") showPrev();
//   });
// })();









// Animación del subrayado en la sección de servicios
const servicesSection = document.querySelector('.services-section');
const servicesH2 = document.querySelector('.services-section h2');

if (servicesSection && servicesH2) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        servicesH2.classList.add('animated');
      } else {
        servicesH2.classList.remove('animated');
      }
    });
  }, {
    threshold: 0.2, // Se activa cuando el 20% de la sección es visible
    rootMargin: '0px'
  });

  observer.observe(servicesSection);
}








const lightbox = GLightbox({
  touchNavigation: true,
  loop: true,
});