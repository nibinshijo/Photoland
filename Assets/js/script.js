/**
 * PHOTOLAND Photography Studio — Interactive Application Script
 * Features:
 *  1. Preloader & Hero Entrance Animations
 *  2. Sticky Navbar, Parallax Hero & Mobile Menu Auto-Close
 *  3. Smooth Scrolling & Booking / Service Pre-selection
 *  4. Scroll Reveal Animations (Intersection Observer)
 *  5. Animated Statistics Counters (Intersection Observer)
 *  6. Dynamic Gallery Category Filtering
 *  7. Interactive Lightbox with Prev/Next & Keyboard Navigation
 *  8. Testimonial Carousel Guard & Controls
 *  9. Contact / Booking Form Validation & Confirmation
 * 10. Back-to-Top Button
 */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initPreloader();
    initHeroEntrance();
    initNavbarAndScroll();
    initSmoothBookingLinks();
    initScrollReveal();
    initStatsCounters();
    initGalleryAndLightbox();
    initTestimonialCarousel();
    initBookingFormValidation();
    initBackToTop();
  });

  /* -------------------- 1. PRELOADER -------------------- */
  function initPreloader() {
    const preloader = document.getElementById("preloader");
    if (!preloader) return;

    const dismissPreloader = () => {
      preloader.classList.add("hidden");
    };

    if (document.readyState === "complete") {
      setTimeout(dismissPreloader, 250);
    } else {
      window.addEventListener("load", () => setTimeout(dismissPreloader, 280), { once: true });
      // Fallback ensures the preloader never blocks viewing
      setTimeout(dismissPreloader, 1400);
    }
  }

  /* -------------------- 2. HERO ENTRANCE -------------------- */
  function initHeroEntrance() {
    const heroItems = document.querySelectorAll(".hero-animate");
    heroItems.forEach((el) => {
      const delay = parseInt(el.getAttribute("data-delay") || "0", 10);
      setTimeout(() => {
        el.classList.add("is-visible");
      }, delay);
    });
  }

  /* -------------------- 3. STICKY NAVBAR, PARALLAX & MOBILE MENU -------------------- */
  function initNavbarAndScroll() {
    const navbar = document.getElementById("mainNavbar");
    const heroSection = document.getElementById("hero");
    const navCollapseEl = document.getElementById("navbarContent");
    const navLinks = document.querySelectorAll("#navbarContent .nav-link, #navbarContent .btn-gold-nav");
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const handleScroll = () => {
      const scrollY = window.scrollY || window.pageYOffset;

      if (navbar) {
        if (scrollY > 45) {
          navbar.classList.add("scrolled");
        } else {
          navbar.classList.remove("scrolled");
        }
      }

      // Subtle hero parallax while hero is visible
      if (heroSection && !prefersReducedMotion && scrollY <= heroSection.offsetHeight) {
        const offset = Math.round(scrollY * 0.24);
        document.documentElement.style.setProperty("--hero-parallax", `${offset}px`);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });

    // Close mobile menu after clicking a link
    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (navCollapseEl && navCollapseEl.classList.contains("show") && typeof bootstrap !== "undefined") {
          const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navCollapseEl);
          bsCollapse.hide();
        }
      });
    });
  }

  /* -------------------- 4. SMOOTH SCROLL & SERVICE BOOKING -------------------- */
  function initSmoothBookingLinks() {
    const scrollTriggers = document.querySelectorAll('a[href^="#"]');
    const serviceSelect = document.getElementById("serviceSelect");
    const formPanel = document.getElementById("contact-form");
    const fullNameInput = document.getElementById("fullName");

    function scrollToElement(targetEl) {
      const navbar = document.getElementById("mainNavbar");
      const navHeight = navbar ? navbar.offsetHeight : 76;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - navHeight + 4;
      window.scrollTo({ top: Math.max(0, top), behavior: "smooth" });
    }

    scrollTriggers.forEach((anchor) => {
      anchor.addEventListener("click", (event) => {
        const href = anchor.getAttribute("href");
        if (!href || href === "#" || href.length < 2) return;

        const targetEl = document.querySelector(href);
        if (!targetEl) return;

        event.preventDefault();

        const selectedService = anchor.getAttribute("data-service");
        const isBookingAction = anchor.classList.contains("js-scroll-booking") || Boolean(selectedService);

        if (isBookingAction && formPanel) {
          scrollToElement(formPanel);

          if (selectedService && serviceSelect) {
            serviceSelect.value = selectedService;
            serviceSelect.classList.remove("is-invalid");
            serviceSelect.classList.add("is-valid");
          }

          formPanel.classList.add("is-highlighted");
          setTimeout(() => formPanel.classList.remove("is-highlighted"), 1800);

          if (fullNameInput) {
            setTimeout(() => fullNameInput.focus({ preventScroll: true }), 550);
          }
        } else {
          scrollToElement(targetEl);
        }
      });
    });
  }

  /* -------------------- 5. SCROLL REVEAL (INTERSECTION OBSERVER) -------------------- */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll(".reveal-on-scroll");
    if (!revealEls.length) return;

    if (!("IntersectionObserver" in window)) {
      revealEls.forEach((el) => el.classList.add("revealed"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("revealed");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach((el) => observer.observe(el));
  }

  /* -------------------- 6. ANIMATED STATISTICS COUNTERS -------------------- */
  function initStatsCounters() {
    const statsSection = document.getElementById("statsSection");
    const counters = document.querySelectorAll(".counter");
    if (!statsSection || !counters.length) return;

    let hasAnimated = false;

    const animateCounter = (counterEl) => {
      const target = parseInt(counterEl.getAttribute("data-target") || "0", 10);
      const duration = 1600;
      const startTime = performance.now();

      function update(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        // Ease-out cubic curve
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        counterEl.textContent = current.toLocaleString();

        if (progress < 1) {
          requestAnimationFrame(update);
        } else {
          counterEl.textContent = target.toLocaleString();
        }
      }

      requestAnimationFrame(update);
    };

    const runCounters = () => {
      if (hasAnimated) return;
      hasAnimated = true;
      counters.forEach(animateCounter);
    };

    if (!("IntersectionObserver" in window)) {
      runCounters();
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            runCounters();
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(statsSection);
  }

  /* -------------------- 7. GALLERY FILTERING & LIGHTBOX -------------------- */
  function initGalleryAndLightbox() {
    const filterButtons = document.querySelectorAll(".filter-btn");
    const galleryItems = Array.from(document.querySelectorAll(".gallery-item"));

    const lightbox = document.getElementById("galleryLightbox");
    const lightboxBackdrop = document.getElementById("lightboxBackdrop");
    const lightboxImg = document.getElementById("lightboxImg");
    const lightboxCategory = document.getElementById("lightboxCategory");
    const lightboxTitle = document.getElementById("lightboxTitle");
    const lightboxCaption = document.getElementById("lightboxCaption");
    const lightboxCounter = document.getElementById("lightboxCounter");
    const closeBtn = document.getElementById("lightboxClose");
    const prevBtn = document.getElementById("lightboxPrev");
    const nextBtn = document.getElementById("lightboxNext");

    if (!galleryItems.length) return;

    let activeFilter = "all";
    let currentIndex = 0;

    function getVisibleItems() {
      return galleryItems.filter((item) => {
        const cat = item.getAttribute("data-category");
        return activeFilter === "all" || cat === activeFilter;
      });
    }

    // Category Filtering
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filterValue = btn.getAttribute("data-filter") || "all";
        if (filterValue === activeFilter) return;

        activeFilter = filterValue;

        filterButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");

        galleryItems.forEach((item) => {
          const itemCategory = item.getAttribute("data-category");
          const matches = activeFilter === "all" || itemCategory === activeFilter;

          item.classList.remove("is-filtering-in");

          if (matches) {
            item.classList.remove("is-hidden");
            // Force reflow so filter-in animation replays cleanly
            void item.offsetWidth;
            item.classList.add("is-filtering-in");
          } else {
            item.classList.add("is-hidden");
          }
        });
      });
    });

    // Lightbox Display Helper
    function renderLightboxImage(visibleItems, index) {
      if (!visibleItems.length || !lightboxImg) return;

      const safeIndex = (index + visibleItems.length) % visibleItems.length;
      currentIndex = safeIndex;

      const item = visibleItems[safeIndex];
      const img = item.querySelector("img");
      const category = item.getAttribute("data-category") || "";
      const title = item.getAttribute("data-title") || "";
      const caption = item.getAttribute("data-caption") || "";

      lightboxImg.classList.add("is-switching");
      setTimeout(() => {
        lightboxImg.src = img ? img.getAttribute("src") : "";
        lightboxImg.alt = img ? img.getAttribute("alt") || title : title;
        if (lightboxCategory) lightboxCategory.textContent = category;
        if (lightboxTitle) lightboxTitle.textContent = title;
        if (lightboxCaption) lightboxCaption.textContent = caption;
        if (lightboxCounter) lightboxCounter.textContent = `${safeIndex + 1} / ${visibleItems.length}`;
        lightboxImg.classList.remove("is-switching");
      }, 120);
    }

    function openLightbox(clickedItem) {
      if (!lightbox) return;
      const visibleItems = getVisibleItems();
      const idx = visibleItems.indexOf(clickedItem);
      currentIndex = idx >= 0 ? idx : 0;

      renderLightboxImage(visibleItems, currentIndex);
      lightbox.classList.add("active");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove("active");
      lightbox.setAttribute("aria-hidden", "true");
      document.body.style.overflow = "";
    }

    function showNext() {
      const visibleItems = getVisibleItems();
      renderLightboxImage(visibleItems, currentIndex + 1);
    }

    function showPrev() {
      const visibleItems = getVisibleItems();
      renderLightboxImage(visibleItems, currentIndex - 1);
    }

    // Bind gallery item clicks & keyboard activation
    galleryItems.forEach((item) => {
      item.setAttribute("tabindex", "0");
      item.setAttribute("role", "button");

      item.addEventListener("click", () => openLightbox(item));
      item.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          openLightbox(item);
        }
      });
    });

    if (closeBtn) closeBtn.addEventListener("click", closeLightbox);
    if (lightboxBackdrop) lightboxBackdrop.addEventListener("click", closeLightbox);
    if (nextBtn) nextBtn.addEventListener("click", showNext);
    if (prevBtn) prevBtn.addEventListener("click", showPrev);

    document.addEventListener("keydown", (e) => {
      if (!lightbox || !lightbox.classList.contains("active")) return;
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    });
  }

  /* -------------------- 8. TESTIMONIAL CAROUSEL -------------------- */
  function initTestimonialCarousel() {
    const carouselEl = document.getElementById("testimonialCarousel");
    if (!carouselEl) return;

    if (typeof bootstrap !== "undefined" && bootstrap.Carousel) {
      bootstrap.Carousel.getOrCreateInstance(carouselEl, {
        interval: 6500,
        pause: "hover",
        ride: "carousel"
      });
    }
  }

  /* -------------------- 9. CONTACT FORM VALIDATION -------------------- */
  function initBookingFormValidation() {
    const form = document.getElementById("bookingForm");
    if (!form) return;

    const fullName = document.getElementById("fullName");
    const emailAddress = document.getElementById("emailAddress");
    const phoneNumber = document.getElementById("phoneNumber");
    const serviceSelect = document.getElementById("serviceSelect");
    const preferredDate = document.getElementById("preferredDate");
    const messageInput = document.getElementById("messageInput");
    const successAlert = document.getElementById("formSuccessAlert");
    const successDetails = document.getElementById("formSuccessDetails");

    // Restrict minimum selectable date to today
    const todayStr = new Date().toISOString().split("T")[0];
    if (preferredDate) {
      preferredDate.setAttribute("min", todayStr);
    }

    const validators = {
      fullName: (val) => val.trim().length >= 2,
      emailAddress: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim()),
      phoneNumber: (val) => val.replace(/\D/g, "").length >= 7,
      serviceSelect: (val) => val.trim().length > 0,
      preferredDate: (val) => val.trim().length > 0 && val >= todayStr,
      messageInput: (val) => val.trim().length >= 10
    };

    const fields = [fullName, emailAddress, phoneNumber, serviceSelect, preferredDate, messageInput].filter(Boolean);

    function validateField(field) {
      const fn = validators[field.id];
      if (!fn) return true;
      const isValid = fn(field.value);
      field.classList.toggle("is-valid", isValid);
      field.classList.toggle("is-invalid", !isValid);
      return isValid;
    }

    fields.forEach((field) => {
      const eventName = field.tagName === "SELECT" || field.type === "date" ? "change" : "input";
      field.addEventListener(eventName, () => {
        if (field.classList.contains("is-invalid") || field.classList.contains("is-valid")) {
          validateField(field);
        }
      });
      field.addEventListener("blur", () => {
        if (field.value.trim() !== "") {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      let allValid = true;
      let firstInvalid = null;

      fields.forEach((field) => {
        const valid = validateField(field);
        if (!valid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = field;
        }
      });

      if (!allValid) {
        if (successAlert) successAlert.classList.add("d-none");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      const clientName = fullName.value.trim();
      const chosenService = serviceSelect.value;
      const chosenDate = preferredDate.value;

      if (successDetails) {
        successDetails.textContent = `Thank you, ${clientName}. We received your ${chosenService} inquiry for ${chosenDate} and will contact you shortly.`;
      }

      if (successAlert) {
        successAlert.classList.remove("d-none");
        successAlert.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      form.reset();
      fields.forEach((field) => {
        field.classList.remove("is-valid", "is-invalid");
      });
    });
  }

  /* -------------------- 10. BACK TO TOP BUTTON -------------------- */
  function initBackToTop() {
    const backToTopBtn = document.getElementById("backToTop");
    if (!backToTopBtn) return;

    const toggleVisibility = () => {
      if ((window.scrollY || window.pageYOffset) > 420) {
        backToTopBtn.classList.add("visible");
      } else {
        backToTopBtn.classList.remove("visible");
      }
    };

    toggleVisibility();
    window.addEventListener("scroll", toggleVisibility, { passive: true });

    backToTopBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();
