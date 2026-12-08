// Header: background on scroll (single passive listener)
const header = document.querySelector(".header");

function updateHeaderOnScroll() {
  if (header) header.classList.toggle("scrolled", window.scrollY > 50);
}

window.addEventListener("scroll", updateHeaderOnScroll, { passive: true });
updateHeaderOnScroll();

// Logo scroller: duplicate items for the infinite animation (skipped with reduced motion)
const scrollers = document.querySelectorAll(".scroller");

if (scrollers.length > 0 && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  addAnimation();
}

function addAnimation() {
  scrollers.forEach((scroller) => {
    scroller.setAttribute("data-animated", true);
    const scrollerInner = scroller.querySelector(".scroller__inner");
    if (!scrollerInner) return;

    Array.from(scrollerInner.children).forEach((item) => {
      const duplicatedItem = item.cloneNode(true);
      duplicatedItem.setAttribute("aria-hidden", true);
      // Duplicates are decorative: keep their alt text out of the accessibility tree
      duplicatedItem.querySelectorAll("img").forEach((img) => img.setAttribute("alt", ""));
      scrollerInner.appendChild(duplicatedItem);
    });
  });
}

// Mobile navigation
(() => {
  const mobileToggle = document.querySelector(".mobile-menu-toggle");
  const nav = document.querySelector(".nav");
  const overlay = document.querySelector(".mobile-overlay");

  if (!mobileToggle || !nav || !overlay) return;

  const isOpen = () => nav.classList.contains("active");

  function setMenuState(open) {
    nav.classList.toggle("active", open);
    overlay.classList.toggle("active", open);
    mobileToggle.classList.toggle("active", open);
    mobileToggle.setAttribute("aria-expanded", String(open));
    mobileToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    // Prevent body scroll while the menu is open
    document.body.style.overflow = open ? "hidden" : "";
  }

  const closeMobileMenu = () => setMenuState(false);

  mobileToggle.addEventListener("click", () => setMenuState(!isOpen()));
  overlay.addEventListener("click", closeMobileMenu);

  window.addEventListener("resize", () => {
    if (window.innerWidth > 992 && isOpen()) closeMobileMenu();
  });

  window.addEventListener("scroll", () => {
    if (isOpen()) closeMobileMenu();
  }, { passive: true });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && isOpen()) {
      closeMobileMenu();
      mobileToggle.focus();
    }
  });

  nav.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", closeMobileMenu);
  });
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

// Accept common phone formats like "+1 (202) 948-4230" by removing spaces, dots, dashes and parentheses
function normalizePhone(value) {
  return value.trim().replace(/[\s().-]/g, "");
}

function trimFormFields() {
  FORM_FIELD_IDS.forEach((id) => {
    const el = document.getElementById(id);
    if (el) el.value = el.value.trim();
  });
  const phone = document.getElementById("phone");
  if (phone) phone.value = normalizePhone(phone.value);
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
  const phone = normalizePhone(value);
  if (!phone) return "Please enter your phone number.";
  if (!REGEX_PHONE.test(phone)) {
    return "Please enter a valid phone number (digits, optional leading +).";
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

// Galería: lightbox (GLightbox se carga desde el CDN solo en index.html)
if (typeof GLightbox === "function" && document.querySelector(".glightbox")) {
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  GLightbox({
    selector: ".glightbox",
    touchNavigation: true,
    loop: true,
    openEffect: reduceMotion ? "none" : "zoom",
    closeEffect: reduceMotion ? "none" : "zoom",
    slideEffect: reduceMotion ? "none" : "slide",
  });
}
