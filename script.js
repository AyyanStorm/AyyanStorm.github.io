(function () {
  "use strict";

  /* ---------- 1. Dark / Light Theme Toggle ---------- */
  const root = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = root.getAttribute("data-theme") === "light" ? "light" : "dark";
      const next = current === "dark" ? "light" : "dark";
      root.setAttribute("data-theme", next);
      try {
        localStorage.setItem("theme", next);
      } catch {
        /* ignore storage restrictions */
      }
    });
  }

  /* ---------- 2. Mobile Navigation Drawer ---------- */
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksContainer = document.getElementById("nav-links");
  const navLinks = document.querySelectorAll(".nav-link");

  function closeMenu() {
    if (!menuToggle || !navLinksContainer) return;
    navLinksContainer.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinksContainer) {
    menuToggle.addEventListener("click", () => {
      const isOpen = navLinksContainer.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (e) => {
      if (
        navLinksContainer.classList.contains("open") &&
        !navLinksContainer.contains(e.target) &&
        !menuToggle.contains(e.target)
      ) {
        closeMenu();
      }
    });
  }

  /* ---------- 3. Active Scroll-Spy ---------- */
  const sections = document.querySelectorAll("main section[id]");

  function setActiveNav(id) {
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
    });
  }

  if ("IntersectionObserver" in window && sections.length) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.getAttribute("id"));
          }
        });
      },
      { rootMargin: "-25% 0px -45% 0px" }
    );

    sections.forEach((sec) => spyObserver.observe(sec));

    window.addEventListener(
      "scroll",
      () => {
        const atBottom =
          window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;
        if (atBottom) {
          setActiveNav(sections[sections.length - 1].getAttribute("id"));
        } else if (window.scrollY < 100) {
          navLinks.forEach((link) => link.classList.remove("active"));
        }
      },
      { passive: true }
    );
  }

  /* ---------- 4. Scroll-Reveal Animations ---------- */
  const revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window && revealEls.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );

    revealEls.forEach((el) => revealObserver.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add("visible"));
  }

  /* ---------- 5. Toast Helper ---------- */
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  /* ---------- 6. Copy Email Button ---------- */
  const copyEmailBtn = document.getElementById("copy-email-btn");

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener("click", async () => {
      const email = copyEmailBtn.getAttribute("data-email");
      try {
        if (navigator.clipboard && window.isSecureContext) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          temp.style.position = "fixed";
          temp.style.opacity = "0";
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        showToast("Email copied to clipboard!");
      } catch {
        showToast("Email: " + email);
      }
    });
  }

  /* ---------- 7. Interactive Project Modal ---------- */
  const PROJECTS_DATA = {
    aqi: {
      category: "Data & ML Systems",
      title: "Pearls AQI Predictor",
      context: "Built during 10Pearls Data Science Internship",
      overview:
        "Designed and built an end-to-end air quality index (AQI) prediction system structured with production ML engineering practices rather than standalone notebooks.",
      architecture: [
        "Feature Pipeline: Automated ingestion, cleaning, and feature engineering for air quality indicators.",
        "Feature Store: Centralized storage layer ensuring training and inference pipelines consume consistent features.",
        "Training Pipeline: Automated model training and evaluation workflow.",
        "Model Registry: Versioned tracking of trained models for reproducible deployment."
      ],
      tags: ["Python", "Pandas", "NumPy", "Machine Learning", "Feature Store", "Model Registry"],
      github: "https://github.com/AyyanStorm"
    },
    notes: {
      category: "Full-Stack Engineering",
      title: "Notes App",
      context: "Full-Stack Web Application with Automated QA",
      overview:
        "A full-stack notes management application pairing a responsive React client with a structured Node.js + MySQL backend and engineering quality gates.",
      architecture: [
        "Frontend: Component-based React interface for creating, updating, and managing notes.",
        "Backend & Storage: RESTful Node.js / Express API backed by a relational MySQL database.",
        "Observability: Structured application logging for easier debugging and request tracing.",
        "Quality & Testing: Automated test coverage using Jest alongside static code quality analysis via SonarQube."
      ],
      tags: ["React", "Node.js", "Express", "MySQL", "Jest", "SonarQube"],
      github: "https://github.com/AyyanStorm"
    },
    seo: {
      category: "Automation Tooling",
      title: "SEO Auto-Fix System",
      context: "Built during Tria Tech Solutions SEO Engineering Internship",
      overview:
        "An automated auditing and remediation tool built to detect common technical SEO issues across heterogeneous client tech stacks and apply fixes automatically where possible.",
      architecture: [
        "Multi-Platform Scanner: Crawls and audits websites across WordPress, Shopify, and custom HTML/CSS/JS builds.",
        "Issue Classification: Flags metadata, structural, and technical SEO gaps per page.",
        "Auto-Remediation Engine: Automatically applies safe fixes where supported, reducing manual client audit time."
      ],
      tags: ["JavaScript", "Technical SEO", "Automation", "WordPress", "Shopify"],
      github: "https://github.com/AyyanStorm"
    }
  };

  const modalBackdrop = document.getElementById("project-modal");
  const modalDialog = document.getElementById("modal-dialog");
  const modalCategory = document.getElementById("modal-category");
  const modalTitle = document.getElementById("modal-title");
  const modalContext = document.getElementById("modal-context");
  const modalOverview = document.getElementById("modal-overview");
  const modalArchitecture = document.getElementById("modal-architecture");
  const modalTags = document.getElementById("modal-tags");
  const modalGithub = document.getElementById("modal-github");
  const modalCloseBtn = document.getElementById("modal-close");
  const modalCloseSecondary = document.getElementById("modal-close-secondary");
  const projectTriggers = document.querySelectorAll(".project-trigger");
  let lastFocusedEl = null;

  function openProjectModal(key) {
    const data = PROJECTS_DATA[key];
    if (!data || !modalBackdrop) return;

    lastFocusedEl = document.activeElement;
    modalCategory.textContent = data.category;
    modalTitle.textContent = data.title;
    modalContext.textContent = data.context;
    modalOverview.textContent = data.overview;

    modalArchitecture.innerHTML = "";
    data.architecture.forEach((step) => {
      const li = document.createElement("li");
      li.textContent = step;
      modalArchitecture.appendChild(li);
    });

    modalTags.innerHTML = "";
    data.tags.forEach((tag) => {
      const span = document.createElement("span");
      span.className = "pill";
      span.textContent = tag;
      modalTags.appendChild(span);
    });

    modalGithub.setAttribute("href", data.github);
    modalBackdrop.hidden = false;
    if (modalDialog) modalDialog.scrollTop = 0;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedEl && typeof lastFocusedEl.focus === "function") {
      lastFocusedEl.focus();
    }
  }

  function trapModalFocus(e) {
    if (!modalBackdrop || modalBackdrop.hidden || e.key !== "Tab" || !modalDialog) return;
    const focusable = modalDialog.querySelectorAll(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    if (!focusable.length) return;

    const first = focusable[0];
    const last = focusable[focusable.length - 1];

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  projectTriggers.forEach((btn) => {
    btn.addEventListener("click", () => {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeProjectModal);
  if (modalCloseSecondary) modalCloseSecondary.addEventListener("click", closeProjectModal);

  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeProjectModal();
    });
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeProjectModal();
      closeMenu();
    } else {
      trapModalFocus(e);
    }
  });

  /* ---------- 8. Interactive Contact Form ---------- */
  const contactForm = document.getElementById("contact-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm) {
    contactForm.addEventListener("input", () => {
      if (formStatus && formStatus.classList.contains("error")) {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }
    });

    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("sender-name").value.trim();
      const email = document.getElementById("sender-email").value.trim();
      const subject = document.getElementById("sender-subject").value.trim();
      const message = document.getElementById("sender-message").value.trim();

      if (!name || !email || !subject || !message) {
        formStatus.textContent = "Please fill in all fields.";
        formStatus.className = "form-status error";
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        formStatus.textContent = "Please enter a valid email address.";
        formStatus.className = "form-status error";
        return;
      }

      const body = `Hi Ayyan,\n\n${message}\n\nFrom: ${name} (${email})`;
      const mailtoUrl = `mailto:ayanamir904@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

      window.location.href = mailtoUrl;
      formStatus.textContent = "Opening your email app with your message pre-filled!";
      formStatus.className = "form-status success";
      showToast("Email draft ready!");
    });
  }
})();