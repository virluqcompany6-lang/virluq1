// ============================================
// VIRLUQ - CORPORATE WEBSITE & 3D ENGINE
// Clean, modular, editable configuration
// ============================================

const VIRLUQ_CONFIG = {
  brandName: "VIRLUQ",
  tagline: "Innovating Today, Empowering Tomorrow.",
  // Editable service placeholders — update titles, categories, and descriptions anytime.
  services: [
    {
      tag: "01 / SERVICE PLACEHOLDER",
      title: "Web & Platform Engineering",
      description:
        "Responsive, high-performance websites and modern web applications tailored for clarity and speed.",
      icon: "code",
      cta: "Discuss Requirements"
    },
    {
      tag: "02 / SERVICE PLACEHOLDER",
      title: "AI & Smart Automation",
      description:
        "Exploring intelligent workflows and AI-assisted systems designed to streamline everyday operations.",
      icon: "ai",
      cta: "Discuss Requirements"
    },
    {
      tag: "03 / SERVICE PLACEHOLDER",
      title: "Digital Product Design",
      description:
        "Futuristic UI/UX architecture and interactive experiences built around real user needs.",
      icon: "layers",
      cta: "Discuss Requirements"
    }
  ]
};

const SERVICE_ICONS = {
  code: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  ai: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h6v6H9z"/></svg>',
  layers: '<svg viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2L2 7l10 5 10-5-10-5z"/><path d="M2 17l10 5 10-5"/><path d="M2 12l10 5 10-5"/></svg>'
};

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const canHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

// ============================================
// FOOTER YEAR & EDITABLE SERVICES RENDERER
// ============================================

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

function renderEditableServices() {
  const grid = document.getElementById("servicesGrid");
  if (!grid || !Array.isArray(VIRLUQ_CONFIG.services)) return;

  grid.innerHTML = "";
  VIRLUQ_CONFIG.services.forEach(function (service) {
    const card = document.createElement("article");
    card.className = "service-card tilt-card reveal";

    const iconWrap = document.createElement("div");
    iconWrap.className = "service-icon";
    iconWrap.setAttribute("aria-hidden", "true");
    iconWrap.innerHTML = SERVICE_ICONS[service.icon] || SERVICE_ICONS.code;

    const tag = document.createElement("small");
    tag.textContent = service.tag;

    const title = document.createElement("h3");
    title.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const link = document.createElement("a");
    link.href = "#contact";
    link.textContent = (service.cta || "Explore Service") + " ↗";

    card.append(iconWrap, tag, title, desc, link);
    grid.appendChild(card);
  });
}

renderEditableServices();

// ============================================
// CUSTOM PRELOADER
// ============================================

function hideLoader() {
  const loader = document.getElementById("loader");
  if (loader) loader.classList.add("hide");
}

window.addEventListener("load", function () {
  setTimeout(hideLoader, prefersReducedMotion ? 100 : 750);
});

setTimeout(hideLoader, 3500);

// ============================================
// STICKY NAVBAR, ACTIVE LINK & MOBILE MENU
// ============================================

const navbar = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = document.querySelectorAll("#navMenu .nav-link");

function setMenuOpen(isOpen) {
  if (!menuToggle || !navMenu) return;
  navMenu.classList.toggle("active", isOpen);
  menuToggle.classList.toggle("open", isOpen);
  menuToggle.setAttribute("aria-expanded", String(isOpen));
}

if (menuToggle && navMenu) {
  menuToggle.addEventListener("click", function () {
    setMenuOpen(!navMenu.classList.contains("active"));
  });

  navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      setMenuOpen(false);
    });
  });

  document.addEventListener("click", function (event) {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
      setMenuOpen(false);
    }
  });
}

function updateScrollState() {
  if (navbar) {
    navbar.classList.toggle("scrolled", window.scrollY > 30);
  }

  const scrollPos = window.scrollY + 140;
  navLinks.forEach(function (link) {
    const targetId = link.getAttribute("href");
    if (!targetId || !targetId.startsWith("#")) return;
    const section = document.querySelector(targetId);
    if (!section) return;

    const top = section.offsetTop;
    const bottom = top + section.offsetHeight;
    link.classList.toggle("active", scrollPos >= top && scrollPos < bottom);
  });
}

window.addEventListener("scroll", updateScrollState, { passive: true });
updateScrollState();

// ============================================
// SCROLL REVEAL & 3D CARD TILT
// ============================================

const revealItems = document.querySelectorAll(".reveal");

if ("IntersectionObserver" in window && !prefersReducedMotion) {
  const revealObserver = new IntersectionObserver(
    function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.1 }
  );

  revealItems.forEach(function (item) {
    revealObserver.observe(item);
  });
} else {
  revealItems.forEach(function (item) {
    item.classList.add("visible");
  });
}

if (canHover && !prefersReducedMotion) {
  document.querySelectorAll(".tilt-card").forEach(function (card) {
    card.addEventListener("mousemove", function (event) {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;
      const rotateY = (x - 0.5) * 8;
      const rotateX = (0.5 - y) * 8;

      card.style.transform =
        "perspective(900px) rotateX(" +
        rotateX.toFixed(2) +
        "deg) rotateY(" +
        rotateY.toFixed(2) +
        "deg) translateY(-4px)";
    });

    card.addEventListener("mouseleave", function () {
      card.style.transform = "";
    });
  });
}

// ============================================
// CUSTOM DESKTOP CURSOR
// ============================================

function initCustomCursor() {
  if (!canHover || prefersReducedMotion || window.innerWidth < 821) return;

  const dot = document.getElementById("cursorDot");
  const ring = document.getElementById("cursorRing");
  if (!dot || !ring) return;

  let mouseX = -100;
  let mouseY = -100;
  let ringX = -100;
  let ringY = -100;
  let started = false;

  document.addEventListener(
    "pointermove",
    function (event) {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.left = mouseX + "px";
      dot.style.top = mouseY + "px";

      if (!started) {
        ringX = mouseX;
        ringY = mouseY;
        dot.classList.add("active");
        ring.classList.add("active");
        started = true;
      }

      const hoverTarget = event.target.closest(
        "a, button, input, textarea, select, .tilt-card"
      );
      ring.classList.toggle("hovering", Boolean(hoverTarget));
    },
    { passive: true }
  );

  document.addEventListener("mouseleave", function () {
    dot.classList.remove("active");
    ring.classList.remove("active");
    started = false;
  });

  function animateRing() {
    ringX += (mouseX - ringX) * 0.18;
    ringY += (mouseY - ringY) * 0.18;
    ring.style.left = ringX + "px";
    ring.style.top = ringY + "px";
    requestAnimationFrame(animateRing);
  }

  requestAnimationFrame(animateRing);
}

initCustomCursor();

// ============================================
// CONTACT FORM VALIDATION (PREVIEW MODE)
// ============================================

const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

const formFields = {
  name: {
    input: document.getElementById("name"),
    error: document.getElementById("nameError"),
    validate: function (val) {
      return val.trim().length >= 2 ? "" : "Please enter at least 2 characters.";
    }
  },
  email: {
    input: document.getElementById("email"),
    error: document.getElementById("emailError"),
    validate: function (val) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val.trim())
        ? ""
        : "Please enter a valid email address.";
    }
  },
  phone: {
    input: document.getElementById("phone"),
    error: document.getElementById("phoneError"),
    validate: function (val) {
      const cleaned = val.trim();
      const digits = cleaned.replace(/\D/g, "");
      if (!/^[+\d\s\-()]+$/.test(cleaned) || digits.length < 7 || digits.length > 15) {
        return "Please enter a valid phone number (7–15 digits).";
      }
      return "";
    }
  },
  subject: {
    input: document.getElementById("subject"),
    error: document.getElementById("subjectError"),
    validate: function (val) {
      return val ? "" : "Please choose a subject.";
    }
  },
  message: {
    input: document.getElementById("message"),
    error: document.getElementById("messageError"),
    validate: function (val) {
      return val.trim().length >= 10
        ? ""
        : "Please write at least 10 characters in your message.";
    }
  }
};

function validateField(fieldKey) {
  const field = formFields[fieldKey];
  if (!field || !field.input || !field.error) return true;

  const errorMessage = field.validate(field.input.value);
  field.error.textContent = errorMessage;
  field.input.classList.toggle("invalid", Boolean(errorMessage));
  return !errorMessage;
}

Object.keys(formFields).forEach(function (key) {
  const field = formFields[key];
  if (!field.input) return;
  field.input.addEventListener("input", function () {
    if (field.input.classList.contains("invalid")) {
      validateField(key);
    }
  });
  field.input.addEventListener("blur", function () {
    if (field.input.value.trim()) {
      validateField(key);
    }
  });
});

if (contactForm && formStatus) {
  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    let allValid = true;
    Object.keys(formFields).forEach(function (key) {
      if (!validateField(key)) {
        allValid = false;
      }
    });

    if (!allValid) {
      formStatus.className = "form-note error";
      formStatus.textContent = "Please fix the highlighted fields before submitting.";
      return;
    }

    const senderName = formFields.name.input.value.trim();
    formStatus.className = "form-note success";
    formStatus.textContent =
      "Thank you, " +
      senderName +
      "! Validation succeeded (preview mode — connect a backend API to deliver emails).";

    contactForm.reset();
    Object.keys(formFields).forEach(function (key) {
      if (formFields[key].error) formFields[key].error.textContent = "";
      if (formFields[key].input) formFields[key].input.classList.remove("invalid");
    });
  });
}

// ============================================
// VIRLUQ ASSISTANT WIDGET
// ============================================

const chatLauncher = document.getElementById("chatLauncher");
const chatWindow = document.getElementById("chatWindow");
const chatClose = document.getElementById("chatClose");
const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");

function openChat() {
  if (!chatWindow) return;
  chatWindow.classList.add("open");
  chatWindow.setAttribute("aria-hidden", "false");
  if (chatInput) chatInput.focus();
}

function closeChat() {
  if (!chatWindow) return;
  chatWindow.classList.remove("open");
  chatWindow.setAttribute("aria-hidden", "true");
}

if (chatLauncher) {
  chatLauncher.addEventListener("click", function () {
    if (chatWindow && chatWindow.classList.contains("open")) {
      closeChat();
    } else {
      openChat();
    }
  });
}

if (chatClose) {
  chatClose.addEventListener("click", closeChat);
}

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    closeChat();
    closeLegalModal();
    setMenuOpen(false);
  }
});

// ============================================
// LEGAL MODAL (EDITABLE STARTER)
// ============================================

const LEGAL_CONTENT = {
  privacy: {
    title: "Privacy Policy (Editable Starter)",
    paragraphs: [
      "VIRLUQ values your privacy. Information entered into the Contact Portal on this preview site is validated locally in your browser and is not transmitted to any server until a backend endpoint is configured.",
      "Once your official business contact channels and email delivery integration are connected, replace this notice with your complete Privacy Policy including data retention and contact details."
    ]
  },
  terms: {
    title: "Terms of Use (Editable Starter)",
    paragraphs: [
      "Welcome to the VIRLUQ corporate website. All brand identity elements, layouts, and interactive components presented here are part of the VIRLUQ digital experience.",
      "Service descriptions and contact details marked as editable placeholders are subject to final updates. Replace this text with your official Terms of Use prior to public launch."
    ]
  }
};

const legalModal = document.getElementById("legalModal");
const legalBackdrop = document.getElementById("legalBackdrop");
const legalClose = document.getElementById("legalClose");
const legalModalTitle = document.getElementById("legalModalTitle");
const legalModalBody = document.getElementById("legalModalBody");

function openLegalModal(type) {
  const entry = LEGAL_CONTENT[type];
  if (!legalModal || !entry || !legalModalTitle || !legalModalBody) return;

  legalModalTitle.textContent = entry.title;
  legalModalBody.innerHTML = "";
  entry.paragraphs.forEach(function (text) {
    const p = document.createElement("p");
    p.textContent = text;
    legalModalBody.appendChild(p);
  });

  legalModal.classList.add("open");
  legalModal.setAttribute("aria-hidden", "false");
}

function closeLegalModal() {
  if (!legalModal) return;
  legalModal.classList.remove("open");
  legalModal.setAttribute("aria-hidden", "true");
}

document.querySelectorAll("[data-legal]").forEach(function (button) {
  button.addEventListener("click", function () {
    openLegalModal(button.getAttribute("data-legal"));
  });
});

if (legalClose) legalClose.addEventListener("click", closeLegalModal);
if (legalBackdrop) legalBackdrop.addEventListener("click", closeLegalModal);

function addChatMessage(message, type) {
  if (!chatMessages) return;
  const bubble = document.createElement("div");
  bubble.className = type === "user" ? "user-message" : "bot-message";
  bubble.textContent = message;
  chatMessages.appendChild(bubble);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function getBotReply(question) {
  const q = question.toLowerCase().trim();

  if (q.includes("what is virluq") || q.includes("about")) {
    return "VIRLUQ is a technology-driven brand focused on modern web platforms, AI workflows, and digital innovation — Innovating Today, Empowering Tomorrow.";
  }

  if (q.includes("founder") || q.includes("owner")) {
    return "The founder of VIRLUQ is Virendra Luhar.";
  }

  if (q.includes("vision") || q.includes("mission")) {
    return "Our vision is to shape a smarter, connected digital future, and our mission is to turn emerging technology into reliable solutions people can trust.";
  }

  if (q.includes("service") || q.includes("offer") || q.includes("do")) {
    return "We feature editable service areas covering Web & Platform Engineering, AI & Smart Automation, and Digital Product Design.";
  }

  if (q.includes("contact") || q.includes("email") || q.includes("phone")) {
    return "You can test the Contact VIRLUQ form on this page. Official email and phone placeholders are marked editable until final details are added.";
  }

  if (q.includes("hello") || q.includes("hi") || q.includes("hey")) {
    return "Hello! Welcome to VIRLUQ. How can I assist you today?";
  }

  return "Thanks for asking! Explore our About, Services, Vision, or Contact sections above for more details.";
}

function sendChatMessage(message) {
  const clean = message.trim();
  if (!clean) return;
  addChatMessage(clean, "user");
  setTimeout(function () {
    addChatMessage(getBotReply(clean), "bot");
  }, 300);
}

if (chatForm && chatInput) {
  chatForm.addEventListener("submit", function (event) {
    event.preventDefault();
    sendChatMessage(chatInput.value);
    chatInput.value = "";
    chatInput.focus();
  });
}

document.querySelectorAll(".suggestion").forEach(function (button) {
  button.addEventListener("click", function () {
    sendChatMessage(button.textContent || "");
  });
});

// ============================================
// 2D FALLBACK CANVAS (WHEN OFFLINE / NO WEBGL)
// ============================================

function startFallbackCanvas() {
  const canvas = document.getElementById("fallback-canvas");
  if (!canvas) return;

  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  let width = 0;
  let height = 0;
  let particles = [];
  let frameId = null;

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    const count = width < 700 ? 45 : 85;
    particles = Array.from({ length: count }, function () {
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.8 + 0.6,
        cyan: Math.random() > 0.35
      };
    });
  }

  function draw() {
    ctx.clearRect(0, 0, width, height);

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];
      if (!prefersReducedMotion) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;
      }

      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fillStyle = p.cyan ? "rgba(0, 234, 255, 0.72)" : "rgba(135, 87, 255, 0.72)";
      ctx.fill();
    }

    if (!prefersReducedMotion) {
      frameId = requestAnimationFrame(draw);
    }
  }

  resize();
  draw();
  window.addEventListener("resize", resize);

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && frameId !== null) {
      cancelAnimationFrame(frameId);
      frameId = null;
    } else if (!document.hidden && !prefersReducedMotion && frameId === null) {
      draw();
    }
  });
}

// ============================================
// THREE.JS INTERACTIVE 3D UNIVERSE
// ============================================

async function startVIRLUQ3D() {
  const container = document.getElementById("three-container");
  const status = document.getElementById("loaderStatus");
  if (!container) return;

  try {
    const THREE = await import(
      "https://cdn.jsdelivr.net/npm/three@0.170.0/build/three.module.js"
    );
    create3DWorld(THREE, container);
    if (status) status.textContent = "3D UNIVERSE ONLINE";
  } catch (error) {
    console.warn("Three.js CDN unavailable, activating 2D ambient canvas:", error);
    startFallbackCanvas();
    if (status) status.textContent = "AMBIENT ENGINE ONLINE";
  }
}

function create3DWorld(THREE, container) {
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x03050c, 0.035);

  const camera = new THREE.PerspectiveCamera(
    55,
    window.innerWidth / window.innerHeight,
    0.1,
    100
  );
  camera.position.set(0, 0, 8);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: "high-performance"
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;
  container.appendChild(renderer.domElement);

  const ambientLight = new THREE.AmbientLight(0x8299ff, 1.4);
  const cyanLight = new THREE.PointLight(0x00eaff, 36, 18);
  cyanLight.position.set(3, 2, 4);
  const purpleLight = new THREE.PointLight(0x8757ff, 44, 20);
  purpleLight.position.set(-4, -2, 3);
  scene.add(ambientLight, cyanLight, purpleLight);

  const world = new THREE.Group();
  scene.add(world);

  const coreGroup = new THREE.Group();
  world.add(coreGroup);

  const core = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.05, 2),
    new THREE.MeshPhysicalMaterial({
      color: 0x071c45,
      metalness: 0.75,
      roughness: 0.19,
      emissive: 0x003d75,
      emissiveIntensity: 0.8,
      clearcoat: 1
    })
  );

  const wireSphere = new THREE.Mesh(
    new THREE.IcosahedronGeometry(1.13, 2),
    new THREE.MeshBasicMaterial({
      color: 0x00eaff,
      wireframe: true,
      transparent: true,
      opacity: 0.6
    })
  );

  const knot = new THREE.Mesh(
    new THREE.TorusKnotGeometry(0.52, 0.13, 140, 16, 2, 3),
    new THREE.MeshStandardMaterial({
      color: 0x8c62ff,
      metalness: 0.8,
      roughness: 0.2,
      emissive: 0x3510a0,
      emissiveIntensity: 0.65
    })
  );
  knot.rotation.x = 0.7;

  // 3D Extruded V Emblem
  const vShape = new THREE.Shape();
  vShape.moveTo(-0.65, 0.65);
  vShape.lineTo(-0.3, 0.65);
  vShape.lineTo(0, -0.15);
  vShape.lineTo(0.3, 0.65);
  vShape.lineTo(0.65, 0.65);
  vShape.lineTo(0.12, -0.72);
  vShape.lineTo(-0.12, -0.72);
  vShape.closePath();

  const vLogo = new THREE.Mesh(
    new THREE.ExtrudeGeometry(vShape, {
      depth: 0.18,
      bevelEnabled: true,
      bevelSegments: 3,
      steps: 1,
      bevelSize: 0.035,
      bevelThickness: 0.035
    }),
    new THREE.MeshStandardMaterial({
      color: 0x00eaff,
      metalness: 0.7,
      roughness: 0.2,
      emissive: 0x006caa,
      emissiveIntensity: 1.25
    })
  );
  vLogo.scale.set(0.72, 0.72, 0.72);
  vLogo.position.set(0, 0, 0.82);

  coreGroup.add(core, wireSphere, knot, vLogo);

  const ringOne = new THREE.Mesh(
    new THREE.TorusGeometry(1.65, 0.018, 12, 140),
    new THREE.MeshBasicMaterial({ color: 0x00eaff, transparent: true, opacity: 0.85 })
  );
  ringOne.rotation.set(1.15, 0.25, 0);

  const ringTwo = new THREE.Mesh(
    new THREE.TorusGeometry(2.0, 0.012, 10, 140),
    new THREE.MeshBasicMaterial({ color: 0x8757ff, transparent: true, opacity: 0.78 })
  );
  ringTwo.rotation.set(0.7, 1.0, 0);

  const ringThree = new THREE.Mesh(
    new THREE.TorusGeometry(2.35, 0.008, 8, 140),
    new THREE.MeshBasicMaterial({ color: 0x5b8dff, transparent: true, opacity: 0.45 })
  );
  ringThree.rotation.set(1.4, -0.5, 0);

  world.add(ringOne, ringTwo, ringThree);

  const orbitObjects = [];
  const smallGeo = new THREE.OctahedronGeometry(0.085, 0);
  for (let i = 0; i < 8; i++) {
    const obj = new THREE.Mesh(
      smallGeo,
      new THREE.MeshStandardMaterial({
        color: i % 2 === 0 ? 0x00eaff : 0x9865ff,
        metalness: 0.7,
        roughness: 0.2,
        emissive: i % 2 === 0 ? 0x005577 : 0x351077,
        emissiveIntensity: 1
      })
    );
    obj.userData.angle = (i / 8) * Math.PI * 2;
    obj.userData.radius = 2.15 + (i % 3) * 0.28;
    obj.userData.speed = 0.25 + (i % 3) * 0.08;
    world.add(obj);
    orbitObjects.push(obj);
  }

  const particleCount = window.innerWidth < 600 ? 400 : 780;
  const particlePositions = new Float32Array(particleCount * 3);
  const particleColors = new Float32Array(particleCount * 3);

  for (let i = 0; i < particleCount; i++) {
    const idx = i * 3;
    particlePositions[idx] = (Math.random() - 0.5) * 34;
    particlePositions[idx + 1] = (Math.random() - 0.5) * 24;
    particlePositions[idx + 2] = (Math.random() - 0.5) * 24 - 3;

    const isPurple = Math.random() > 0.65;
    particleColors[idx] = isPurple ? 0.55 : 0.0;
    particleColors[idx + 1] = isPurple ? 0.3 : 0.8;
    particleColors[idx + 2] = 1.0;
  }

  const particleGeo = new THREE.BufferGeometry();
  particleGeo.setAttribute("position", new THREE.BufferAttribute(particlePositions, 3));
  particleGeo.setAttribute("color", new THREE.BufferAttribute(particleColors, 3));

  const stars = new THREE.Points(
    particleGeo,
    new THREE.PointsMaterial({
      size: 0.035,
      vertexColors: true,
      transparent: true,
      opacity: 0.8,
      sizeAttenuation: true
    })
  );
  scene.add(stars);

  let targetX = 0;
  let targetY = 0;
  let pointerX = 0;
  let pointerY = 0;
  let scrollProgress = 0;

  window.addEventListener(
    "pointermove",
    function (event) {
      pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
      pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
    },
    { passive: true }
  );

  window.addEventListener(
    "scroll",
    function () {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      scrollProgress = maxScroll > 0 ? window.scrollY / maxScroll : 0;
    },
    { passive: true }
  );

  window.addEventListener("resize", function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  const clock = new THREE.Clock();
  let animationId = null;

  function renderFrame() {
    const elapsed = clock.getElapsedTime();

    targetX += (pointerX - targetX) * 0.03;
    targetY += (pointerY - targetY) * 0.03;

    if (!prefersReducedMotion) {
      core.rotation.y = elapsed * 0.12;
      core.rotation.x = Math.sin(elapsed * 0.2) * 0.12;
      wireSphere.rotation.y = -elapsed * 0.16;
      wireSphere.rotation.x = elapsed * 0.08;
      knot.rotation.x = elapsed * 0.22;
      knot.rotation.y = elapsed * 0.32;
      vLogo.rotation.y = Math.sin(elapsed * 0.5) * 0.12;

      ringOne.rotation.z = elapsed * 0.12;
      ringTwo.rotation.z = -elapsed * 0.09;
      ringThree.rotation.z = elapsed * 0.06;

      orbitObjects.forEach(function (obj) {
        const angle = obj.userData.angle + elapsed * obj.userData.speed;
        obj.position.x = Math.cos(angle) * obj.userData.radius;
        obj.position.y = Math.sin(angle * 1.3) * 0.55;
        obj.position.z = Math.sin(angle) * obj.userData.radius * 0.55;
        obj.rotation.x = elapsed * 0.7;
        obj.rotation.y = elapsed * 0.9;
      });

      stars.rotation.y = elapsed * 0.008;
      stars.rotation.x = Math.sin(elapsed * 0.04) * 0.025;
      cyanLight.intensity = 32 + Math.sin(elapsed * 1.5) * 8;
      purpleLight.intensity = 38 + Math.cos(elapsed * 1.2) * 9;
    }

    world.rotation.y += (targetX * 0.24 - world.rotation.y) * 0.03;
    world.rotation.x += (-targetY * 0.14 - world.rotation.x) * 0.03;

    const isMobile = window.innerWidth < 820;
    const desiredCamY = -scrollProgress * 1.1;
    const desiredCamX = isMobile ? 0 : -scrollProgress * 0.35;
    camera.position.y += (desiredCamY - camera.position.y) * 0.04;
    camera.position.x += (desiredCamX - camera.position.x) * 0.03;

    const scale = isMobile ? 0.72 : 1;
    world.scale.setScalar(scale);

    renderer.render(scene, camera);
  }

  function animate() {
    animationId = requestAnimationFrame(animate);
    renderFrame();
  }

  if (prefersReducedMotion) {
    renderFrame();
  } else {
    animate();
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden && animationId !== null) {
      cancelAnimationFrame(animationId);
      animationId = null;
    } else if (!document.hidden && !prefersReducedMotion && animationId === null) {
      animate();
    }
  });
}

startVIRLUQ3D();
