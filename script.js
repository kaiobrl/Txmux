(function () {
  "use strict";

  const header = document.getElementById("site-header");
  const menuToggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("menu");
  const navLinks = Array.from(menu.querySelectorAll("a"));
  const revealItems = Array.from(document.querySelectorAll(".reveal"));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");
  const year = document.getElementById("year");

  year.textContent = String(new Date().getFullYear());

  function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 12);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    menu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  menuToggle.addEventListener("click", function () {
    setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenu(false);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuToggle.focus();
    }
  });

  document.addEventListener("click", function (event) {
    if (
      menuToggle.getAttribute("aria-expanded") === "true" &&
      !header.contains(event.target)
    ) {
      setMenu(false);
    }
  });

  window.addEventListener("resize", function () {
    if (window.innerWidth > 720 && menuToggle.getAttribute("aria-expanded") === "true") {
      setMenu(false);
    }
  });

  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });

    const sectionObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          navLinks.forEach(function (link) {
            link.classList.toggle(
              "active",
              link.getAttribute("href") === "#" + entry.target.id
            );
          });
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach(function (section) {
      sectionObserver.observe(section);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("visible");
    });
  }

  function getError(field, value) {
    if (!value) return "Este campo é obrigatório.";
    if (field.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      return "Informe um e-mail válido.";
    }
    return "";
  }

  function validateField(field) {
    const value = field.value.trim();
    const message = getError(field, value);
    const invalid = Boolean(message);
    const errorEl = document.getElementById(field.id + "-error");

    field.classList.toggle("invalid", invalid);
    field.setAttribute("aria-invalid", String(invalid));
    if (errorEl) errorEl.textContent = message;
    return !invalid;
  }

  const fields = Array.from(contactForm.querySelectorAll("input, textarea"));

  fields.forEach(function (field) {
    field.addEventListener("input", function () {
      if (field.classList.contains("invalid") || field.value.trim()) {
        validateField(field);
      }
    });
    field.addEventListener("blur", function () {
      validateField(field);
    });
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const valid = fields.map(validateField).every(Boolean);

    if (!valid) {
      formStatus.textContent = "Confira os campos destacados antes de enviar.";
      formStatus.className = "form-status error";
      const firstInvalid = contactForm.querySelector(".invalid");
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    const submitButton = contactForm.querySelector('button[type="submit"]');

    const name = document.getElementById("nome").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("mensagem").value.trim();
    const subject = "Contato via site — " + name;
    const body = "Nome: " + name + "\nE-mail: " + email + "\n\n" + message;

    formStatus.textContent = "Mensagem pronta! Abrindo seu aplicativo de e-mail...";
    formStatus.className = "form-status success";
    if (submitButton) submitButton.disabled = true;

    window.location.href =
      "mailto:kaiogustavobrl@gmail.com?subject=" +
      encodeURIComponent(subject) +
      "&body=" +
      encodeURIComponent(body);

    contactForm.reset();
    fields.forEach(function (field) {
      field.classList.remove("invalid");
      field.setAttribute("aria-invalid", "false");
      const errorEl = document.getElementById(field.id + "-error");
      if (errorEl) errorEl.textContent = "";
    });
    if (submitButton) submitButton.disabled = false;
  });
})();
