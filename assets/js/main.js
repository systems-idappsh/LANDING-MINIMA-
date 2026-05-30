(function () {
  "use strict";

  const WHATSAPP_NUMBER = "52XXXXXXXXXX";
  const WHATSAPP_MESSAGE = "Hola, vengo del sitio web de thayspostres. Me gustaría consultar un pedido personalizado.";

  function isConfiguredWhatsappNumber(number) {
    if (typeof number !== "string") {
      return false;
    }

    const cleanNumber = number.replace(/\D/g, "");
    const hasPlaceholderCharacters = /X/i.test(number);

    return cleanNumber.length >= 12 && !hasPlaceholderCharacters;
  }

  function buildWhatsappUrl(number, message) {
    const cleanNumber = number.replace(/\D/g, "");
    const encodedMessage = encodeURIComponent(message);
    return "https://wa.me/" + cleanNumber + "?text=" + encodedMessage;
  }

  function setupWhatsappLinks() {
    const whatsappLinks = document.querySelectorAll("[data-whatsapp-link]");
    const statusElement = document.getElementById("whatsapp-status");
    const isWhatsappReady = isConfiguredWhatsappNumber(WHATSAPP_NUMBER);

    if (!whatsappLinks.length) {
      return;
    }

    whatsappLinks.forEach(function (link) {
      if (!(link instanceof HTMLAnchorElement)) {
        return;
      }

      if (isWhatsappReady) {
        link.href = buildWhatsappUrl(WHATSAPP_NUMBER, WHATSAPP_MESSAGE);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        return;
      }

      link.href = "#contacto";
      link.removeAttribute("target");

      link.addEventListener("click", function (event) {
        event.preventDefault();

        if (statusElement) {
          statusElement.textContent = "WhatsApp aún no está configurado. Reemplaza WHATSAPP_NUMBER en assets/js/main.js por el número real confirmado.";
        }

        const contactSection = document.getElementById("contacto");
        if (contactSection) {
          contactSection.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });
  }

  function setupMobileMenu() {
    const toggleButton = document.querySelector(".nav__toggle");
    const menu = document.getElementById("nav-menu");
    const menuLinks = document.querySelectorAll(".nav__link");

    if (!toggleButton || !menu) {
      return;
    }

    function closeMenu() {
      toggleButton.setAttribute("aria-expanded", "false");
      toggleButton.setAttribute("aria-label", "Abrir menú");
      menu.classList.remove("is-open");
      document.body.classList.remove("nav-open");
    }

    function openMenu() {
      toggleButton.setAttribute("aria-expanded", "true");
      toggleButton.setAttribute("aria-label", "Cerrar menú");
      menu.classList.add("is-open");
      document.body.classList.add("nav-open");
    }

    toggleButton.addEventListener("click", function () {
      const isExpanded = toggleButton.getAttribute("aria-expanded") === "true";

      if (isExpanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    menuLinks.forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1024) {
        closeMenu();
      }
    });
  }

  function setupCurrentYear() {
    const currentYearElement = document.getElementById("current-year");

    if (!currentYearElement) {
      return;
    }

    currentYearElement.textContent = String(new Date().getFullYear());
  }

  function setupFaqBehavior() {
    const faqItems = document.querySelectorAll(".faq-item");

    if (!faqItems.length) {
      return;
    }

    faqItems.forEach(function (item) {
      item.addEventListener("toggle", function () {
        if (!item.open) {
          return;
        }

        faqItems.forEach(function (otherItem) {
          if (otherItem !== item) {
            otherItem.open = false;
          }
        });
      });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    setupWhatsappLinks();
    setupMobileMenu();
    setupCurrentYear();
    setupFaqBehavior();
  });
})();