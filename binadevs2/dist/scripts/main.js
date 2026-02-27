// public/scripts/main.js
// Todo el JS interactivo del cliente: banner, cursor, navbar, FAQ, formulario, tracking

document.addEventListener("DOMContentLoaded", function () {

  // ========================================
  // BANNER PROMOCIONAL
  // ========================================
  const promoBanner = document.getElementById("promoBanner");
  const closeBanner = document.getElementById("closeBanner");

  if (localStorage.getItem("promoBannerClosed") === "true") {
    if (promoBanner) {
      promoBanner.style.display = "none";
      document.body.style.paddingTop = "0";
      const navbar = document.querySelector(".navbar");
      if (navbar) navbar.style.top = "0";
    }
  } else if (closeBanner && promoBanner) {
    closeBanner.addEventListener("click", function () {
      promoBanner.classList.add("hidden");
      localStorage.setItem("promoBannerClosed", "true");
      if (typeof gtag !== "undefined") {
        gtag("event", "promo_banner_closed", { event_category: "engagement" });
      }
      setTimeout(() => {
        promoBanner.style.display = "none";
        document.body.style.paddingTop = "0";
        const navbar = document.querySelector(".navbar");
        if (navbar) navbar.style.top = "0";
      }, 300);
    });
  }

  const promoCTA = document.querySelector(".promo-cta");
  if (promoCTA) {
    promoCTA.addEventListener("click", function () {
      if (typeof gtag !== "undefined") {
        gtag("event", "promo_banner_click", { event_category: "conversion" });
      }
    });
  }

  // ========================================
  // CURSOR PERSONALIZADO
  // ========================================
  const cursor = document.querySelector(".cursor");
  const cursorFollower = document.querySelector(".cursor-follower");

  if (cursor && cursorFollower && window.innerWidth > 768) {
    let mouseX = 0, mouseY = 0, cursorX = 0, cursorY = 0, followerX = 0, followerY = 0;

    document.addEventListener("mousemove", (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    });

    function animateCursor() {
      cursorX += (mouseX - cursorX) * 0.2;
      cursorY += (mouseY - cursorY) * 0.2;
      cursor.style.left = cursorX - 6 + "px";
      cursor.style.top  = cursorY - 6 + "px";
      followerX += (mouseX - followerX) * 0.1;
      followerY += (mouseY - followerY) * 0.1;
      cursorFollower.style.left = followerX - 20 + "px";
      cursorFollower.style.top  = followerY - 20 + "px";
      requestAnimationFrame(animateCursor);
    }
    animateCursor();

    document.querySelectorAll("a, button, .benefit-card, .service-card, .faq-item, .project-card").forEach((el) => {
      el.addEventListener("mouseenter", () => { cursor.classList.add("hover"); cursorFollower.classList.add("hover"); });
      el.addEventListener("mouseleave", () => { cursor.classList.remove("hover"); cursorFollower.classList.remove("hover"); });
    });
  }

  // ========================================
  // NAVBAR SCROLL
  // ========================================
  const navbar = document.querySelector(".navbar");
  if (navbar) {
    window.addEventListener("scroll", () => {
      navbar.classList.toggle("scrolled", window.pageYOffset > 50);
    });
  }

  // ========================================
  // MENÚ MÓVIL
  // ========================================
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu    = document.querySelector(".mobile-menu");

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenuBtn.classList.toggle("active");
      mobileMenu.classList.toggle("active");
      document.body.style.overflow = mobileMenu.classList.contains("active") ? "hidden" : "";
    });
    document.querySelectorAll(".mobile-menu a").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenuBtn.classList.remove("active");
        mobileMenu.classList.remove("active");
        document.body.style.overflow = "";
      });
    });
  }

  // ========================================
  // SMOOTH SCROLL
  // ========================================
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const targetId   = this.getAttribute("href");
      const buttonText = this.textContent.trim();
      if (targetId === "#contacto" && typeof gtag !== "undefined") {
        gtag("event", "click_cta_principal", {
          event_category: "conversion",
          event_label: buttonText,
          button_location: this.closest("section")?.id || "unknown",
        });
      }
      const target = document.querySelector(targetId);
      if (target) {
        window.scrollTo({
          top: target.getBoundingClientRect().top + window.pageYOffset - 80,
          behavior: "smooth",
        });
      }
    });
  });

  // ========================================
  // CONTADORES ANIMADOS
  // ========================================
  const counters = document.querySelectorAll(".stat-number");
  let countersAnimated = false;

  function animateCounters() {
    counters.forEach((counter) => {
      const target    = parseInt(counter.getAttribute("data-target"));
      const increment = target / (2000 / 16);
      let current = 0;
      const update = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(update);
        } else {
          counter.textContent = target;
        }
      };
      update();
    });
  }

  const statsSection = document.querySelector(".hero-stats");
  if (statsSection) {
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !countersAnimated) {
          animateCounters();
          countersAnimated = true;
        }
      });
    }, { threshold: 0.5 }).observe(statsSection);
  }

  // ========================================
  // FAQ ACORDEÓN
  // ========================================
  document.querySelectorAll(".faq-item").forEach((item) => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (button && answer) {
      button.addEventListener("click", function (e) {
        e.preventDefault();
        e.stopPropagation();
        const wasActive = item.classList.contains("active");
        document.querySelectorAll(".faq-item").forEach((faq) => {
          faq.classList.remove("active");
          const a = faq.querySelector(".faq-answer");
          if (a) a.style.maxHeight = "0px";
        });
        if (!wasActive) {
          item.classList.add("active");
          answer.style.maxHeight = answer.scrollHeight + "px";
        }
      });
    }
  });

  // ========================================
  // ANIMACIONES SCROLL REVEAL
  // ========================================
  const revealEls = document.querySelectorAll(".benefit-card, .service-card, .process-step, .project-card");
  new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => entry.target.classList.add("reveal", "active"), i * 50);
      }
    });
  }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }).observe === undefined
    ? null
    : (() => {
      const obs = new IntersectionObserver((entries) => {
        entries.forEach((entry, i) => {
          if (entry.isIntersecting) {
            setTimeout(() => entry.target.classList.add("reveal", "active"), i * 50);
          }
        });
      }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });
      revealEls.forEach((el) => obs.observe(el));
    })();

  // Section headers reveal
  document.querySelectorAll(".section-header").forEach((header) => {
    header.classList.add("reveal");
    new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) entry.target.classList.add("active");
      });
    }, { threshold: 0.3 }).observe(header);
  });

  // ========================================
  // PARALLAX
  // ========================================
  if (window.innerWidth > 768) {
    const shapes = document.querySelectorAll(".shape");
    const glows  = document.querySelectorAll(".glow");
    window.addEventListener("mousemove", (e) => {
      const mx = e.clientX / window.innerWidth  - 0.5;
      const my = e.clientY / window.innerHeight - 0.5;
      shapes.forEach((s, i) => { s.style.transform = `translate(${mx*(i+1)*20}px,${my*(i+1)*20}px)`; });
      glows.forEach((g, i)  => { g.style.transform  = `translate(${mx*(i+1)*10}px,${my*(i+1)*10}px)`; });
    });
  }

  // ========================================
  // EFECTO 3D CARDS
  // ========================================
  if (window.innerWidth > 768) {
    document.querySelectorAll(".service-card, .project-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const rx   = (e.clientY - rect.top  - rect.height / 2) / 20;
        const ry   = (rect.width / 2 - (e.clientX - rect.left)) / 20;
        card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
      });
      card.addEventListener("mouseleave", () => {
        card.style.transform = "perspective(1000px) rotateX(0) rotateY(0) translateY(0)";
      });
    });
  }

  // ========================================
  // FORMULARIO → WHATSAPP
  // ========================================
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
      e.preventDefault();
      e.stopPropagation();

      const nombre     = document.getElementById("nombre")?.value     || "";
      const empresa    = document.getElementById("empresa")?.value    || "";
      const email      = document.getElementById("email")?.value      || "";
      const telefono   = document.getElementById("telefono")?.value   || "";
      const servicio   = document.getElementById("servicio")?.value   || "";
      const presupuesto= document.getElementById("presupuesto")?.value|| "No especificado";
      const mensaje    = document.getElementById("mensaje")?.value    || "";

      if (!nombre || !telefono || !servicio || !mensaje) {
        alert("Por favor completá todos los campos obligatorios");
        return;
      }

      if (typeof gtag !== "undefined") {
        gtag("event", "form_submit", { event_category: "conversion", servicio_seleccionado: servicio });
      }

      let msg = `🌐 *NUEVA CONSULTA - BINADEVS*\n\n`;
      msg += `👤 *Nombre:* ${nombre}\n`;
      if (empresa) msg += `🏢 *Empresa:* ${empresa}\n`;
      if (email)   msg += `📧 *Email:* ${email}\n`;
      msg += `📱 *Teléfono:* ${telefono}\n`;
      msg += `🎯 *Servicio:* ${servicio}\n`;
      msg += `💰 *Presupuesto:* ${presupuesto}\n\n`;
      msg += `📝 *Mensaje:*\n${mensaje}`;

      window.open(`https://wa.me/5493413245783?text=${encodeURIComponent(msg)}`, "_blank");
      contactForm.reset();
    });
  }

  // ========================================
  // TRACKING: WhatsApp flotante
  // ========================================
  const wpFloat = document.querySelector(".whatsapp-float");
  if (wpFloat) {
    wpFloat.addEventListener("click", () => {
      if (typeof gtag !== "undefined") {
        gtag("event", "click_whatsapp", { event_category: "conversion", event_label: "whatsapp_float" });
      }
    });
  }

  // ========================================
  // TRACKING: Scroll depth
  // ========================================
  let s25 = false, s50 = false, s70 = false, s90 = false;
  window.addEventListener("scroll", function () {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    if (pct >= 25 && !s25) { s25 = true; if (typeof gtag !== "undefined") gtag("event","scroll_depth",{event_label:"25%"}); }
    if (pct >= 50 && !s50) { s50 = true; if (typeof gtag !== "undefined") gtag("event","scroll_depth",{event_label:"50%"}); }
    if (pct >= 70 && !s70) { s70 = true; if (typeof gtag !== "undefined") gtag("event","scroll_depth",{event_label:"70%"}); }
    if (pct >= 90 && !s90) { s90 = true; if (typeof gtag !== "undefined") gtag("event","scroll_depth",{event_label:"90%"}); }
  });

  // ========================================
  // TRACKING: Tiempo en página
  // ========================================
  let time = 0, t30 = false, t60 = false, t120 = false;
  const timer = setInterval(() => {
    time += 10;
    if (time >= 30  && !t30)  { t30  = true; if (typeof gtag !== "undefined") gtag("event","time_on_page",{event_label:"30s"}); }
    if (time >= 60  && !t60)  { t60  = true; if (typeof gtag !== "undefined") gtag("event","time_on_page",{event_label:"60s"}); }
    if (time >= 120 && !t120) { t120 = true; if (typeof gtag !== "undefined") gtag("event","time_on_page",{event_label:"120s"}); clearInterval(timer); }
  }, 10000);

});
