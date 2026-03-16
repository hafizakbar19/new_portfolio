const body = document.body;
const navMenu = document.getElementById("myNavMenu");
const menuToggle = document.getElementById("menu-toggle");
const toggleSwitch = document.getElementById("toggle-switch");
const sections = document.querySelectorAll(".section[id]");
const navLinks = document.querySelectorAll(".nav-link");
const form = document.getElementById("contact-form");
const formStatus = document.getElementById("form-status");
const yearEl = document.getElementById("year");

const projectGrid = document.getElementById("projects-grid");
const projectModal = document.getElementById("project-modal");
const closeModalBtn = document.getElementById("close-modal");
const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById("modal-description");
const modalVideo = document.getElementById("modal-video");
const modalGallery = document.getElementById("modal-gallery");

let screenshotViewer = null;
let screenshotViewerImage = null;

const EMAILJS_CONFIG = {
  publicKey: "QMhBNxJ1nJVhPntkH",
  serviceId: "service_ji4keno",
  templateId: "template_43jiwtd",
};

const projectsData = [
  {
    title: "Construction Management System",
    summary:
      "Role-based construction operations platform with centralized site monitoring and field reporting.",
    result:
      "Result: Centralized multi-site progress tracking and faster field updates",
    stack: ["Node.js", "Express", "MongoDB", "JWT", "bcrypt", "HTML", "CSS"],
    thumbnail: "./images/dndMainOverview.png",
    liveUrl: "https://dndpk.vercel.app/",
    repoUrl: "https://github.com/hafizakbar19",
    videoUrl: "https://youtu.be/WPuOsVBu58w",
    screenshots: [
      {
        src: "./images/dndMainOverview.png",
        title: "Main Overview Dashboard",
        description:
          "Primary overview screen showing key construction metrics and overall project status.",
      },
      {
        src: "./images/dndLogin.png",
        title: "Login Screen",
        description:
          "Authentication page for secure role-based access using JWT and bcrypt.",
      },
      {
        src: "./images/dndAdminDashboard.png",
        title: "Admin Dashboard",
        description:
          "Admin panel for centralized monitoring of all sites, reports and project details.",
      },
      {
        src: "./images/dndSupervisorDashboard.png",
        title: "Supervisor Dashboard",
        description:
          "Supervisor workspace for site-level operations, updates and daily reporting tasks.",
      },
      {
        src: "./images/dndQuickActionsAdmin.png",
        title: "Admin Quick Actions",
        description:
          "Fast action cards for management tasks, shortcuts and operational controls.",
      },
      {
        src: "./images/dndSites.png",
        title: "Sites Management",
        description:
          "Site listing and tracking view for monitoring progress across multiple locations.",
      },
      {
        src: "./images/dndSS2.png",
        title: "DND SS2 Module Screen",
        description:
          "Additional project module screen (dndSS2) used in the construction workflow.",
      },
    ],
    description:
      "Built a Construction Management System using Node.js and Express with secure authentication powered by JWT and bcrypt. The frontend uses simple HTML and CSS for fast and lightweight usage. It includes separate Admin and Supervisor dashboards: Supervisors can add expenses, materials and attendance records, while Admin can monitor all sites, review progress, and manage complete project details from one centralized panel.",
  },
  {
    title: "The Elevator Service Providers Website",
    summary:
      "Corporate service website for an elevator provider with clear service pages and contact-first user flow.",
    result: "Result: Improved service visibility and direct inquiry flow",
    stack: ["HTML", "CSS", "JavaScript"],
    thumbnail: "./images/elkoSS1.png",
    liveUrl: "https://www.elkoelevator.com",
    repoUrl: "https://hafizakbar19.github.io/elko",
    videoUrl: "https://youtu.be/-K497JAyfXw",
    screenshots: [
      {
        src: "./images/elkoSS1.png",
        title: "Homepage and Brand Positioning",
        description:
          "Hero section focused on elevator services with clear call-to-action and trust-oriented layout.",
      },
      {
        src: "./images/elkoSS2.png",
        title: "Services Overview",
        description:
          "Detailed service presentation for installation, maintenance and modernization offerings.",
      },
      {
        src: "./images/elkoSS3.png",
        title: "Company and Capability Highlights",
        description:
          "Content blocks designed to communicate expertise, reliability and customer value.",
      },
      {
        src: "./images/elkoSS4.png",
        title: "Contact and Inquiry Experience",
        description:
          "Conversion-focused contact flow for direct business inquiries and lead generation.",
      },
    ],
    description:
      "Developed a professional web presence for ELKO Elevator focused on elevator installation, maintenance, modernization and support services, with strong local business trust signals and clear contact pathways.",
  },
  {
    title: "Construction Site Expense Management System",
    summary:
      "Complete construction expense management platform for tracking project finances, stakeholders and receiving history.",
    result:
      "Result: Centralized expense, stakeholder and payment receiving management",
    stack: ["React", "Node.js", "Express", "MongoDB"],
    thumbnail: "./images/ceDashboard.png",
    liveUrl: "",
    repoUrl: "https://github.com/hafizakbar19",
    videoUrl: "https://youtu.be/p1dJ6eVDuO8",
    screenshots: [
      {
        src: "./images/ceDashboard.png",
        title: "Expense Dashboard",
        description:
          "Overview dashboard for project finances, summaries and expense management activity.",
      },
      {
        src: "./images/ceExpense.png",
        title: "Expense Records",
        description:
          "Expense entry and tracking module for day-to-day construction site spending.",
      },
      {
        src: "./images/ceStakeholdersContribution.png",
        title: "Stakeholders Contribution",
        description:
          "Stakeholder management view for recording project participants and contribution details.",
      },
      {
        src: "./images/ceReceivingAmounts.png",
        title: "Receiving History",
        description:
          "Payment receiving history showing incoming amounts from sales and stakeholders.",
      },
    ],
    description:
      "Built a complete expense management system for construction sites using the full MERN stack, with React on the frontend. Users can log in, add expenses, manage stakeholder details and their project contributions, track expenses, monitor stakeholders, and review full receiving history from both sales and stakeholder payments in one place.",
  },
];

function toScreenshotObject(screenshot, index) {
  if (typeof screenshot === "string") {
    return {
      src: screenshot,
      title: "Screenshot " + (index + 1),
      description: "Project interface preview",
    };
  }

  return {
    src: screenshot.src,
    title: screenshot.title || "Screenshot " + (index + 1),
    description: screenshot.description || "Project interface preview",
  };
}

function myMenuFunction() {
  navMenu.classList.toggle("responsive");
}

function applyTheme(theme) {
  if (theme === "dark") {
    body.classList.add("dark");
  } else {
    body.classList.remove("dark");
  }
}

function initializeTheme() {
  const storedTheme = localStorage.getItem("theme");
  if (storedTheme) {
    applyTheme(storedTheme);
    return;
  }

  const prefersDark =
    window.matchMedia &&
    window.matchMedia("(prefers-color-scheme: dark)").matches;
  applyTheme(prefersDark ? "dark" : "light");
}

function initializeTypingEffect() {
  if (typeof Typed === "undefined") {
    return;
  }

  new Typed(".typedText", {
    strings: [
      "Conversion-focused websites",
      "Modern React web apps",
      "Fast and responsive UI",
    ],
    loop: true,
    typeSpeed: 50,
    backSpeed: 30,
    backDelay: 1700,
  });
}

function initializeRevealAnimation() {
  if (typeof ScrollReveal === "undefined") {
    return;
  }

  const sr = ScrollReveal({
    origin: "bottom",
    distance: "45px",
    duration: 900,
    reset: false,
  });

  sr.reveal(".featured-text", { delay: 120 });
  sr.reveal(".featured-image", { delay: 200 });
  sr.reveal(".about-info, .skill", { interval: 120 });
  sr.reveal(".project-card, .service-card", { interval: 100 });
  sr.reveal(".contact-info, .form-control", { interval: 120 });
}

function scrollActive() {
  const scrollY = window.scrollY + 120;

  sections.forEach((section) => {
    const sectionTop = section.offsetTop;
    const sectionHeight = section.offsetHeight;
    const sectionId = section.getAttribute("id");
    const activeLink = document.querySelector(
      ".nav-menu a[href='#" + sectionId + "']",
    );

    if (!activeLink) {
      return;
    }

    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      navLinks.forEach((link) => link.classList.remove("active-link"));
      activeLink.classList.add("active-link");
    }
  });
}

function createProjectCard(project, index) {
  const stackBadges = project.stack
    .map((item) => "<span>" + item + "</span>")
    .join("");
  const liveDemoButton = project.liveUrl
    ? "<a class='project-link' href='" +
      project.liveUrl +
      "' target='_blank' rel='noopener noreferrer'>Live Demo</a>"
    : "";
  const card = document.createElement("article");
  card.className = "project-card";
  card.innerHTML =
    "<img class='project-thumb' src='" +
    project.thumbnail +
    "' alt='" +
    project.title +
    " thumbnail'>" +
    "<div class='project-content'>" +
    "<h3>" +
    project.title +
    "</h3>" +
    "<p>" +
    project.summary +
    "</p>" +
    "<span class='project-result'>" +
    project.result +
    "</span>" +
    "<div class='stack-list'>" +
    stackBadges +
    "</div>" +
    "<div class='project-actions'>" +
    liveDemoButton +
    "<button class='preview-btn secondary' type='button' data-project-index='" +
    index +
    "'>Video and Screenshots</button>" +
    "</div></div>";

  return card;
}

function renderProjects() {
  if (!projectGrid) {
    return;
  }

  projectGrid.innerHTML = "";
  projectsData.forEach((project, index) => {
    projectGrid.appendChild(createProjectCard(project, index));
  });
}

function openProjectModal(index) {
  const project = projectsData[index];
  if (!project) {
    return;
  }

  modalTitle.textContent = project.title;
  modalDescription.textContent = project.description;
  modalVideo.innerHTML = "";
  modalGallery.innerHTML = "";

  if (project.videoUrl) {
    const shortYoutubeMatch = project.videoUrl.match(
      /youtu\.be\/([A-Za-z0-9_-]{6,})/,
    );
    const normalizedVideoUrl = shortYoutubeMatch
      ? "https://www.youtube.com/embed/" + shortYoutubeMatch[1]
      : project.videoUrl;

    const isEmbed =
      normalizedVideoUrl.includes("youtube.com") ||
      normalizedVideoUrl.includes("vimeo.com");
    if (isEmbed) {
      modalVideo.innerHTML =
        "<iframe src='" +
        normalizedVideoUrl +
        "' title='" +
        project.title +
        " video' allow='accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share' allowfullscreen></iframe>";
    } else {
      modalVideo.innerHTML =
        "<video controls src='" + project.videoUrl + "'></video>";
    }
  }

  project.screenshots.forEach((rawScreenshot, index) => {
    const screenshot = toScreenshotObject(rawScreenshot, index);
    const figure = document.createElement("figure");
    figure.className = "modal-shot";

    const img = document.createElement("img");
    img.src = screenshot.src;
    img.alt = project.title + " - " + screenshot.title;
    img.className = "modal-clickable-shot";
    img.loading = "lazy";

    const caption = document.createElement("figcaption");
    caption.className = "modal-shot-meta";
    caption.innerHTML =
      "<strong>" +
      screenshot.title +
      "</strong><span>" +
      screenshot.description +
      "</span>";

    figure.appendChild(img);
    figure.appendChild(caption);
    modalGallery.appendChild(figure);
  });

  projectModal.classList.add("show");
  projectModal.setAttribute("aria-hidden", "false");
}

function closeProjectModal() {
  projectModal.classList.remove("show");
  projectModal.setAttribute("aria-hidden", "true");
}

function initializeScreenshotViewer() {
  screenshotViewer = document.createElement("div");
  screenshotViewer.className = "screenshot-viewer";
  screenshotViewer.id = "screenshot-viewer";
  screenshotViewer.setAttribute("aria-hidden", "true");
  screenshotViewer.innerHTML =
    "<button type='button' class='screenshot-viewer-close' aria-label='Close screenshot preview'>&times;</button>" +
    "<img class='screenshot-viewer-image' alt='Project screenshot preview'>";

  document.body.appendChild(screenshotViewer);
  screenshotViewerImage = screenshotViewer.querySelector(
    ".screenshot-viewer-image",
  );

  const closeButton = screenshotViewer.querySelector(
    ".screenshot-viewer-close",
  );
  closeButton.addEventListener("click", closeScreenshotViewer);

  screenshotViewer.addEventListener("click", (event) => {
    if (event.target === screenshotViewer) {
      closeScreenshotViewer();
    }
  });
}

function openScreenshotViewer(src, alt) {
  if (!screenshotViewer || !screenshotViewerImage) {
    return;
  }

  screenshotViewerImage.src = src;
  screenshotViewerImage.alt = alt;
  screenshotViewer.classList.add("show");
  screenshotViewer.setAttribute("aria-hidden", "false");
}

function closeScreenshotViewer() {
  if (!screenshotViewer || !screenshotViewerImage) {
    return;
  }

  screenshotViewer.classList.remove("show");
  screenshotViewer.setAttribute("aria-hidden", "true");
  screenshotViewerImage.src = "";
}

function initializeProjects() {
  renderProjects();
  initializeScreenshotViewer();

  projectGrid.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLElement)) {
      return;
    }

    const button = target.closest("[data-project-index]");
    if (!button) {
      return;
    }

    const index = Number(button.getAttribute("data-project-index"));
    openProjectModal(index);
  });

  closeModalBtn.addEventListener("click", closeProjectModal);

  modalGallery.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof HTMLImageElement)) {
      return;
    }

    if (!target.classList.contains("modal-clickable-shot")) {
      return;
    }

    openScreenshotViewer(target.src, target.alt);
  });

  projectModal.addEventListener("click", (event) => {
    if (event.target === projectModal) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeScreenshotViewer();
    }
  });
}

function isEmailJsConfigured() {
  return (
    EMAILJS_CONFIG.publicKey &&
    EMAILJS_CONFIG.serviceId &&
    EMAILJS_CONFIG.templateId
  );
}

function initializeEmailJs() {
  if (!isEmailJsConfigured()) {
    return;
  }

  if (typeof emailjs === "undefined") {
    return;
  }

  emailjs.init({
    publicKey: EMAILJS_CONFIG.publicKey,
  });
}

function fallbackToMailto(formData) {
  const subject = encodeURIComponent(
    formData.get("subject") || "New project inquiry",
  );
  const message = encodeURIComponent(
    "Name: " +
      (formData.get("form_name") || "") +
      "\n" +
      "Email: " +
      (formData.get("form_email") || "") +
      "\n" +
      "Budget: " +
      (formData.get("budget") || "") +
      "\n" +
      "Timeline: " +
      (formData.get("timeline") || "") +
      "\n\n" +
      (formData.get("message") || ""),
  );

  window.location.href =
    "mailto:akbar.developer786@gmail.com?subject=" +
    subject +
    "&body=" +
    message;
}

function handleFormSubmit(event) {
  event.preventDefault();

  if (!form.checkValidity()) {
    formStatus.textContent = "Please fill all required fields correctly.";
    return;
  }

  const formData = new FormData(form);
  formStatus.textContent = "Sending your message...";

  if (!isEmailJsConfigured() || typeof emailjs === "undefined") {
    formStatus.textContent =
      "EmailJS is not configured yet. Opening your email app instead.";
    fallbackToMailto(formData);
    return;
  }

  emailjs
    .sendForm(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, form)
    .then(() => {
      formStatus.textContent = "Message sent successfully. Thank you.";
      form.reset();
    })
    .catch(() => {
      formStatus.textContent =
        "Message failed to send. Please try again or email directly.";
    });
}

function initializeBaseUi() {
  menuToggle.addEventListener("click", myMenuFunction);

  document.querySelectorAll(".nav-link").forEach((link) => {
    link.addEventListener("click", () =>
      navMenu.classList.remove("responsive"),
    );
  });

  toggleSwitch.addEventListener("click", () => {
    const nextTheme = body.classList.contains("dark") ? "light" : "dark";
    applyTheme(nextTheme);
    localStorage.setItem("theme", nextTheme);
  });

  window.addEventListener("scroll", scrollActive);
  scrollActive();
}

function initializeSite() {
  initializeTheme();
  initializeBaseUi();
  initializeTypingEffect();
  initializeRevealAnimation();
  initializeProjects();
  initializeEmailJs();

  form.addEventListener("submit", handleFormSubmit);
  yearEl.textContent = new Date().getFullYear().toString();
}

initializeSite();
