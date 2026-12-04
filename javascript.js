/* ==========================================================================
   JavaScript universel — Vanilla JS
   Menu responsive, galerie accessible et formulaire d'inscription.
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initBurgerMenu();
    initGalleryLightbox();
    initEventRegistrationModal();
  });

  function initBurgerMenu() {
    var hamBtn = document.getElementById("ham");
    var navMenu = document.getElementById("lien");
    if (!hamBtn || !navMenu) return;

    function setMenu(open) {
      navMenu.classList.toggle("is-open", open);
      hamBtn.setAttribute("aria-expanded", String(open));
    }

    hamBtn.addEventListener("click", function () {
      setMenu(hamBtn.getAttribute("aria-expanded") !== "true");
    });

    navMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        setMenu(false);
        hamBtn.focus();
      }
    });

    // Keep the mobile menu state consistent when moving to desktop.
    window.addEventListener("resize", function () {
      if (window.matchMedia("(min-width: 768px)").matches) {
        setMenu(false);
      }
    });
  }

  function initGalleryLightbox() {
    var images = document.querySelectorAll(".gallery img");
    if (!images.length) return;

    var overlay = document.createElement("div");
    overlay.className = "js-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "Aperçu du projet");
    overlay.setAttribute("tabindex", "-1");
    overlay.style.cssText =
      "display:none;position:fixed;inset:0;overflow:auto;background:rgba(3,19,31,.92);z-index:999;padding:20px;text-align:center;";

    var box = document.createElement("div");
    box.style.cssText =
      "max-width:600px;margin: min(10vh,60px) auto 0;background:#09283d;border:2px solid #1a73e8;border-radius:12px;padding:20px;color:#fff;position:relative;";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    closeBtn.setAttribute("aria-label", "Fermer l'aperçu");
    closeBtn.style.cssText =
      "float:right;background:#1a73e8;color:#fff;border:none;border-radius:6px;padding:6px 12px;cursor:pointer;font-size:16px;";

    var previewImg = document.createElement("img");
    previewImg.style.cssText =
      "display:block;width:100%;max-height:65vh;object-fit:contain;margin:16px auto 12px;border-radius:8px;";

    var caption = document.createElement("p");
    caption.style.cssText = "font-size:15px;color:#d1d5db;";

    box.appendChild(closeBtn);
    box.appendChild(previewImg);
    box.appendChild(caption);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    var lastTrigger = null;

    function closeModal() {
      overlay.style.display = "none";
      if (lastTrigger) lastTrigger.focus();
    }

    function openModal(image) {
      lastTrigger = image;
      previewImg.src = image.src;
      previewImg.alt = image.alt;
      caption.textContent = image.alt || "Projet du Club Robotique";
      overlay.style.display = "block";
      closeBtn.focus();
    }

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (event) {
      if (event.target === overlay) closeModal();
    });

    document.addEventListener("keydown", function (event) {
      if (overlay.style.display !== "block") return;
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "Tab") {
        event.preventDefault();
        closeBtn.focus();
      }
    });

    images.forEach(function (image) {
      image.setAttribute("tabindex", "0");
      image.setAttribute("role", "button");
      image.setAttribute("aria-label", "Afficher : " + (image.alt || "projet"));
      image.addEventListener("click", function () {
        openModal(image);
      });
      image.addEventListener("keydown", function (event) {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          openModal(image);
        }
      });
    });
  }

  function initEventRegistrationModal() {
    var registerBtn = document.getElementById("sins");
    if (!registerBtn) return;

    var modal = document.createElement("div");
    modal.id = "registration-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "reg-modal-title");
    modal.setAttribute("tabindex", "-1");
    modal.style.cssText =
      "display:none;position:fixed;inset:0;overflow:auto;background:rgba(3,19,31,.92);z-index:1000;padding:20px;";

    var panel = document.createElement("div");
    panel.style.cssText =
      "max-width:440px;margin:min(10vh,70px) auto 0;background:#09283d;border:2px solid #1a73e8;border-radius:12px;padding:24px;color:#fff;";

    panel.innerHTML =
      '<div class="clearfix" style="margin-bottom:14px;">' +
      '<h3 id="reg-modal-title" style="float:left;color:#4da6ff;margin:0;font-size:18px;">Inscription — Portes Ouvertes</h3>' +
      '<button type="button" id="close-reg-modal" aria-label="Fermer" style="float:right;background:#1a73e8;color:#fff;border:none;border-radius:6px;padding:6px 12px;cursor:pointer;">✕</button>' +
      "</div>" +
      '<form id="event-reg-form" novalidate>' +
      '<div style="margin-bottom:12px;">' +
      '<label for="reg-name" style="display:block;margin-bottom:4px;font-size:14px;">Nom complet *</label>' +
      '<input type="text" id="reg-name" name="name" autocomplete="name" required maxlength="100" placeholder="Ex. Amira Ben Ali" style="width:100%;padding:10px;border-radius:6px;border:1px solid #4da6ff;background:#061b2b;color:#fff;" />' +
      "</div>" +
      '<div style="margin-bottom:14px;">' +
      '<label for="reg-email" style="display:block;margin-bottom:4px;font-size:14px;">Adresse e-mail *</label>' +
      '<input type="email" id="reg-email" name="email" autocomplete="email" required maxlength="254" placeholder="nom@exemple.tn" style="width:100%;padding:10px;border-radius:6px;border:1px solid #4da6ff;background:#061b2b;color:#fff;" />' +
      "</div>" +
      '<p id="reg-feedback" role="status" aria-live="polite" style="min-height:20px;margin-bottom:12px;font-size:13px;"></p>' +
      '<button type="submit" style="width:100%;padding:10px 16px;background:#1a73e8;color:#fff;border:none;border-radius:20px;font-weight:bold;cursor:pointer;">Vérifier mon inscription</button>' +
      "</form>";

    modal.appendChild(panel);
    document.body.appendChild(modal);

    var closeBtn = document.getElementById("close-reg-modal");
    var form = document.getElementById("event-reg-form");
    var nameInput = document.getElementById("reg-name");
    var emailInput = document.getElementById("reg-email");
    var feedback = document.getElementById("reg-feedback");
    var lastTrigger = null;

    function openModal() {
      lastTrigger = registerBtn;
      feedback.textContent = "";
      feedback.style.color = "#d1d5db";
      modal.style.display = "block";
      nameInput.focus();
    }

    function closeModal() {
      modal.style.display = "none";
      if (lastTrigger) lastTrigger.focus();
    }

    registerBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal();
    });

    document.addEventListener("keydown", function (event) {
      if (modal.style.display !== "block") return;
      if (event.key === "Escape") {
        closeModal();
      } else if (event.key === "Tab") {
        var focusable = [nameInput, emailInput, closeBtn, form.querySelector('button[type="submit"]')];
        var first = focusable[0];
        var last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    });

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameVal = nameInput.value.trim();
      var emailVal = emailInput.value.trim();
      var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

      if (!nameVal) {
        feedback.style.color = "#fca5a5";
        feedback.textContent = "Veuillez saisir votre nom complet.";
        nameInput.focus();
        return;
      }

      if (!emailPattern.test(emailVal)) {
        feedback.style.color = "#fca5a5";
        feedback.textContent = "Veuillez saisir une adresse e-mail valide.";
        emailInput.focus();
        return;
      }

      // No server endpoint exists in this project: do not claim the data was sent.
      feedback.style.color = "#86efac";
      feedback.textContent =
        "Formulaire vérifié pour " + nameVal +
        ". Aucune inscription n'a été envoyée : le site ne possède pas encore de serveur.";
    });
  }
})();
