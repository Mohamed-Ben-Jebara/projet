/* ==========================================================================
   JavaScript universel (Vanilla JS) — Partagé entre V1, V2, V3 et V4
   Fonctionnalités :
   1. Menu burger responsive avec gestion d'état ARIA
   2. Galerie interactive avec fenêtre modale (lightbox)
   3. Formulaire d'inscription à l'événement avec validation et messages d'erreur
   ========================================================================== */

(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    initBurgerMenu();
    initGalleryLightbox();
    initEventRegistrationModal();
  });

  /**
   * 1. Menu burger responsive
   */
  function initBurgerMenu() {
    var hamBtn = document.getElementById("ham");
    var navMenu = document.getElementById("lien");

    if (!hamBtn || !navMenu) return;

    hamBtn.addEventListener("click", function () {
      var isOpen = navMenu.classList.toggle("is-open");
      hamBtn.setAttribute("aria-expanded", String(isOpen));
    });

    // Ferme le menu mobile après clic sur un lien
    var navLinks = navMenu.querySelectorAll("a");
    for (var i = 0; i < navLinks.length; i++) {
      navLinks[i].addEventListener("click", function () {
        navMenu.classList.remove("is-open");
        hamBtn.setAttribute("aria-expanded", "false");
      });
    }
  }

  /**
   * 2. Galerie avec modale d'aperçu
   */
  function initGalleryLightbox() {
    var images = document.querySelectorAll(".gallery img");
    if (!images.length) return;

    var overlay = document.createElement("div");
    overlay.className = "js-modal-overlay";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.style.cssText =
      "display:none;position:fixed;inset:0;background:rgba(3,19,31,0.88);z-index:999;padding:20px;text-align:center;";

    var box = document.createElement("div");
    box.style.cssText =
      "max-width:600px;margin:60px auto 0;background:#09283d;border:2px solid #1a73e8;border-radius:12px;padding:20px;color:#fff;position:relative;";

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "✕";
    closeBtn.setAttribute("aria-label", "Fermer l'aperçu");
    closeBtn.style.cssText =
      "float:right;background:#1a73e8;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;font-size:16px;";

    var previewImg = document.createElement("img");
    previewImg.style.cssText =
      "display:block;width:100%;max-height:360px;object-fit:contain;margin:16px auto 12px;border-radius:8px;";

    var caption = document.createElement("p");
    caption.style.cssText = "font-size:15px;color:#d1d5db;";

    box.appendChild(closeBtn);
    box.appendChild(previewImg);
    box.appendChild(caption);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    function closeModal() {
      overlay.style.display = "none";
    }

    closeBtn.addEventListener("click", closeModal);
    overlay.addEventListener("click", function (e) {
      if (e.target === overlay) closeModal();
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && overlay.style.display === "block") {
        closeModal();
      }
    });

    for (var i = 0; i < images.length; i++) {
      images[i].addEventListener("click", function () {
        previewImg.src = this.src;
        previewImg.alt = this.alt;
        caption.textContent = this.alt || "Projet du Club Robotique";
        overlay.style.display = "block";
      });
    }
  }

  /**
   * 3. Modale d'inscription à l'événement avec validation de formulaire
   */
  function initEventRegistrationModal() {
    var registerBtn = document.getElementById("sins");
    if (!registerBtn) return;

    var modal = document.createElement("div");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "reg-modal-title");
    modal.style.cssText =
      "display:none;position:fixed;inset:0;background:rgba(3,19,31,0.88);z-index:1000;padding:20px;";

    var panel = document.createElement("div");
    panel.style.cssText =
      "max-width:440px;margin:70px auto 0;background:#09283d;border:2px solid #1a73e8;border-radius:12px;padding:24px;color:#fff;";

    panel.innerHTML =
      '<div class="clearfix" style="margin-bottom:14px;">' +
      '<h3 id="reg-modal-title" style="float:left;color:#4da6ff;margin:0;font-size:18px;">Inscription — Portes Ouvertes</h3>' +
      '<button type="button" id="close-reg-modal" aria-label="Fermer" style="float:right;background:#1a73e8;color:#fff;border:none;border-radius:6px;padding:4px 10px;cursor:pointer;">✕</button>' +
      "</div>" +
      '<form id="event-reg-form" novalidate>' +
      '<div style="margin-bottom:12px;">' +
      '<label for="reg-name" style="display:block;margin-bottom:4px;font-size:14px;">Nom complet *</label>' +
      '<input type="text" id="reg-name" name="name" placeholder="Ex. Amira Ben Ali" style="width:100%;padding:8px 10px;border-radius:6px;border:1px solid #4da6ff;background:#061b2b;color:#fff;" />' +
      "</div>" +
      '<div style="margin-bottom:14px;">' +
      '<label for="reg-email" style="display:block;margin-bottom:4px;font-size:14px;">Adresse e-mail *</label>' +
      '<input type="email" id="reg-email" name="email" placeholder="nom@exemple.tn" style="width:100%;padding:8px 10px;border-radius:6px;border:1px solid #4da6ff;background:#061b2b;color:#fff;" />' +
      "</div>" +
      '<p id="reg-feedback" role="alert" style="min-height:20px;margin-bottom:12px;font-size:13px;color:#fca5a5;"></p>' +
      '<button type="submit" style="width:100%;padding:10px 16px;background:#1a73e8;color:#fff;border:none;border-radius:20px;font-weight:bold;cursor:pointer;">Confirmer mon inscription</button>' +
      "</form>";

    modal.appendChild(panel);
    document.body.appendChild(modal);

    var closeBtn = document.getElementById("close-reg-modal");
    var form = document.getElementById("event-reg-form");
    var nameInput = document.getElementById("reg-name");
    var emailInput = document.getElementById("reg-email");
    var feedback = document.getElementById("reg-feedback");

    function openModal() {
      feedback.textContent = "";
      feedback.style.color = "#fca5a5";
      modal.style.display = "block";
      nameInput.focus();
    }

    function closeModal() {
      modal.style.display = "none";
    }

    registerBtn.addEventListener("click", openModal);
    closeBtn.addEventListener("click", closeModal);
    modal.addEventListener("click", function (e) {
      if (e.target === modal) closeModal();
    });

    form.addEventListener("submit", function (e) {
      e.preventDefault();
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

      feedback.style.color = "#86efac";
      feedback.textContent =
        "Inscription enregistrée pour " + nameVal + " (" + emailVal + ").";
      form.reset();
    });
  }
})();
