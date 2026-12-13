// ================= DYNAMIC RESPONSIVE LIQUID PARALLAX =================
const orbs = document.querySelectorAll(".liquid-orb");
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 80;
    targetY = (e.clientY / window.innerHeight - 0.5) * 80;
  });

  function animateBackground() {
    currentX += (targetX - currentX) * 0.05;
    currentY += (targetY - currentY) * 0.05;

    orbs.forEach((orb) => {
      const speed = parseFloat(orb.getAttribute("data-parallax")) || 0.02;
      orb.style.marginLeft = `${currentX * speed * 12}px`;
      orb.style.marginTop = `${currentY * speed * 12}px`;
    });

    requestAnimationFrame(animateBackground);
  }
  animateBackground();
}

// ================= SPECULAR SHINE & FLUID TILT ON GLASS CARDS =================
const tiltCards = document.querySelectorAll(".tilt-card");

if (window.matchMedia("(pointer: fine)").matches) {
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty("--mx", `${x}px`);
      card.style.setProperty("--my", `${y}px`);

      const rotateX = ((y / rect.height) - 0.5) * -5;
      const rotateY = ((x / rect.width) - 0.5) * 5;
      card.style.transform = `perspective(900px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
    });

    card.addEventListener("pointerleave", () => {
      card.style.transform = "";
    });
  });
}

// ================= HERO ROLE GLITCH TRANSITION =================
const roles = [
  "Crafting fluid web experiences.",
  "Turning CS theory into real software.",
  "Designing clean, responsive interfaces.",
  "Computer Science Student",
];

let roleIdx = 0;
const heroRole = document.getElementById("heroRole");
const glitchChars = "!<>-_\\/[]{}—=+*^?#";

function glitchToText(newText) {
  heroRole.setAttribute("data-text", newText);
  heroRole.classList.remove("glitch-active");
  void heroRole.offsetWidth; // restart CSS glitch keyframes
  heroRole.classList.add("glitch-active");

  let frame = 0;
  const totalFrames = 12;
  const scrambleTimer = setInterval(() => {
    frame += 1;
    const progress = frame / totalFrames;
    const lockedCount = Math.floor(progress * newText.length);

    let output = "";
    for (let i = 0; i < newText.length; i += 1) {
      if (newText[i] === " ") {
        output += " ";
      } else if (i < lockedCount) {
        output += newText[i];
      } else {
        output += glitchChars[Math.floor(Math.random() * glitchChars.length)];
      }
    }

    heroRole.textContent = output;
    heroRole.setAttribute("data-text", output);

    if (frame >= totalFrames) {
      clearInterval(scrambleTimer);
      heroRole.textContent = newText;
      heroRole.setAttribute("data-text", newText);
      setTimeout(() => heroRole.classList.remove("glitch-active"), 180);
    }
  }, 28);
}

setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  glitchToText(roles[roleIdx]);
}, 4000);

// ================= NAVBAR SCROLL STATE =================
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
  navbar.classList.toggle("scrolled", window.scrollY > 24);
});

// ================= LIGHT / DARK THEME TOGGLE =================
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

const savedTheme = localStorage.getItem("liquid-glass-theme") || "dark";
root.setAttribute("data-theme", savedTheme);
themeToggle.textContent = savedTheme === "dark" ? "Light" : "Dark";

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
  localStorage.setItem("liquid-glass-theme", next);
  themeToggle.textContent = next === "dark" ? "Light" : "Dark";
});

// ================= PROJECT CATEGORY FILTER =================
const filterButtons = document.querySelectorAll(".filter-pill");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.getAttribute("data-filter");
    projectCards.forEach((card) => {
      const matches = filter === "all" || card.getAttribute("data-category") === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// ================= RESUME MODAL =================
const resumeModal = document.getElementById("resumeModal");
const openTriggers = [
  document.getElementById("openResumeNav"),
  document.getElementById("openResumeHero"),
  document.getElementById("openResumeContact"),
];
const closeBtn = document.getElementById("closeResumeModal");

function openModal() {
  resumeModal.classList.add("open");
  resumeModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  resumeModal.classList.remove("open");
  resumeModal.setAttribute("aria-hidden", "true");
}

openTriggers.forEach((btn) => {
  if (btn) btn.addEventListener("click", openModal);
});

closeBtn.addEventListener("click", closeModal);

resumeModal.addEventListener("click", (e) => {
  if (e.target === resumeModal) closeModal();
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && resumeModal.classList.contains("open")) {
    closeModal();
  }
});

// ================= FLUENT SCROLL REVEAL =================
const revealElements = document.querySelectorAll(".reveal-up");
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

revealElements.forEach((el) => revealObserver.observe(el));

// ================= ELASTIC PULL + NATURAL GRAVITY PENDULUM FOR ID CARD =================
const hangingId = document.getElementById("hangingId");
const idCard = document.getElementById("idCard");
const lanyardStrap = document.querySelector(".lanyard-strap");

if (hangingId && idCard) {
  let angle = 0.11;       // ~6.3 deg initial release
  let velocity = 0;
  let cardAngle = 0;
  let cardVelocity = 0;

  // Elastic 2D pull state (stretch & snap-back)
  let pullX = 0;
  let pullY = 0;
  let pullVelX = 0;
  let pullVelY = 0;

  let isDragging = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let lastPointerX = 0;

  const gravity = 0.0014;
  const damping = 0.996;
  const targetAmplitude = 0.11;
  const baseStrapHeight = 56;

  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  let gyroOffsetRad = 0;

  if (!isTouchDevice) {
    // Desktop: Elastic pull + hover swing
    hangingId.addEventListener("pointerdown", (e) => {
      e.preventDefault();
      isDragging = true;
      dragStartX = e.clientX - pullX * 1.4;
      dragStartY = e.clientY - pullY * 1.4;
      lastPointerX = e.clientX;
      hangingId.setPointerCapture(e.pointerId);
    });

    window.addEventListener("pointermove", (e) => {
      if (!isDragging) return;
      const rawX = (e.clientX - dragStartX) * 0.72;
      const rawY = (e.clientY - dragStartY) * 0.65;

      // Soft rubber-band clamp so it feels elastic
      pullX = Math.max(-140, Math.min(140, rawX));
      pullY = Math.max(-30, Math.min(130, rawY));

      const dx = e.clientX - lastPointerX;
      lastPointerX = e.clientX;
      velocity -= dx * 0.0012;
    });

    window.addEventListener("pointerup", () => {
      if (!isDragging) return;
      isDragging = false;
      // Convert sideways pull into natural swing momentum on release
      velocity -= pullX * 0.00055;
    });

    hangingId.addEventListener("pointerenter", (e) => {
      if (isDragging) return;
      const rect = hangingId.getBoundingClientRect();
      const side = e.clientX < rect.left + rect.width / 2 ? -1 : 1;
      velocity += side * 0.007;
    });
  } else {
    // Mobile: Gyroscope tilt controls gravity equilibrium; no touch/hover reaction
    const handleOrientation = (e) => {
      if (typeof e.gamma === "number") {
        // Clamp tilt to +-45 deg and map to natural pendulum angle
        const clampedGamma = Math.max(-45, Math.min(45, e.gamma));
        gyroOffsetRad = (-clampedGamma * Math.PI) / 180 * 0.55;
      }
    };

    if (typeof DeviceOrientationEvent !== "undefined" && typeof DeviceOrientationEvent.requestPermission === "function") {
      const requestGyro = () => {
        DeviceOrientationEvent.requestPermission()
          .then((state) => {
            if (state === "granted") {
              window.addEventListener("deviceorientation", handleOrientation, { passive: true });
            }
          })
          .catch(() => {});
      };
      window.addEventListener("touchstart", requestGyro, { once: true, passive: true });
    } else if ("DeviceOrientationEvent" in window) {
      window.addEventListener("deviceorientation", handleOrientation, { passive: true });
    }
  }

  function stepPendulum() {
    if (!isDragging) {
      // Elastic spring snap-back for pullX / pullY
      const springK = 0.12;
      const springDamp = 0.82;
      pullVelX = (pullVelX - pullX * springK) * springDamp;
      pullVelY = (pullVelY - pullY * springK) * springDamp;
      pullX += pullVelX;
      pullY += pullVelY;

      // Slow, weighty gravity pendulum (reacts to gyroOffsetRad on mobile)
      const accel = -gravity * Math.sin(angle - gyroOffsetRad);
      velocity = (velocity + accel) * damping;

      const energy = 0.5 * velocity * velocity + gravity * (1 - Math.cos(angle - gyroOffsetRad));
      const targetEnergy = gravity * (1 - Math.cos(targetAmplitude));
      if (energy < targetEnergy && Math.abs(velocity) > 0.00005) {
        velocity += Math.sign(velocity) * 0.00007;
      } else if (Math.abs(angle - gyroOffsetRad) < 0.01 && Math.abs(velocity) <= 0.00005) {
        velocity = 0.004;
      }

      angle += velocity;
    } else {
      // Lean card naturally toward the pull direction
      const targetPullAngle = -pullX * 0.0028;
      angle += (targetPullAngle - angle) * 0.22;
      velocity *= 0.8;
    }

    // Secondary pivot at the metal clasp
    const targetCardAngle = -velocity * 18 - pullVelX * 0.004;
    const cardAccel = (targetCardAngle - cardAngle) * 0.07;
    cardVelocity = (cardVelocity + cardAccel) * 0.88;
    cardAngle += cardVelocity;

    const deg = (angle * 180) / Math.PI;
    const cardDeg = (cardAngle * 180) / Math.PI;

    // Stretch black lanyard strap dynamically based on vertical pull
    if (lanyardStrap) {
      const stretchedHeight = Math.max(36, baseStrapHeight + pullY * 0.85);
      lanyardStrap.style.height = `${stretchedHeight.toFixed(1)}px`;
    }

    hangingId.style.transform = `translate3d(${(pullX * 0.45).toFixed(1)}px, 0, 0) rotate(${deg.toFixed(3)}deg)`;
    idCard.style.transform = `rotate(${cardDeg.toFixed(3)}deg)`;

    requestAnimationFrame(stepPendulum);
  }

  requestAnimationFrame(stepPendulum);
}

// ================= 3-SECOND SVG SPLASH REDIRECT (GITHUB & LINKEDIN) =================
const githubSplash = document.getElementById("githubSplash");
const ghSplashImg = document.getElementById("ghSplashImg");
const ghTargetLabel = document.getElementById("ghTargetLabel");
const ghCountdown = document.getElementById("ghCountdown");
const ghCancelBtn = document.getElementById("ghCancelBtn");
let ghRedirectTimer = null;
let ghInterval = null;

function cancelGithubSplash() {
  clearTimeout(ghRedirectTimer);
  clearInterval(ghInterval);
  githubSplash.classList.remove("open", "is-linkedin", "is-github");
  githubSplash.setAttribute("aria-hidden", "true");
}

function triggerSplashRedirect(link, mode) {
  const targetUrl = link.getAttribute("href");
  cancelGithubSplash();

  const splashConfig = {
    github: {
      src: "anirudh-code-matrix-fixed.svg",
      label: "GitHub",
      isLinkedin: false,
    },
    linkedin: {
      src: "anirudh-linkedin-matrix.svg",
      label: "LinkedIn",
      isLinkedin: true,
    },
    padam: {
      src: "anirudh-padam-matrix.svg",
      label: "Absolute Padam",
      isLinkedin: false,
    },
  }[mode];

  if (ghSplashImg) {
    ghSplashImg.src = splashConfig.src;
  }
  if (ghTargetLabel) {
    const finalLabel = splashConfig.label;
    let glyphFrame = 0;
    const totalGlyphFrames = 10;
    const glyphTimer = setInterval(() => {
      glyphFrame += 1;
      const locked = Math.floor((glyphFrame / totalGlyphFrames) * finalLabel.length);
      let out = "";
      for (let i = 0; i < finalLabel.length; i += 1) {
        if (finalLabel[i] === " ") {
          out += " ";
        } else if (i < locked) {
          out += finalLabel[i];
        } else {
          out += glitchChars[Math.floor(Math.random() * glitchChars.length)];
        }
      }
      ghTargetLabel.textContent = out;
      if (glyphFrame >= totalGlyphFrames) {
        clearInterval(glyphTimer);
        ghTargetLabel.textContent = finalLabel;
      }
    }, 35);
  }
  githubSplash.classList.toggle("is-linkedin", mode === "linkedin");
  githubSplash.classList.toggle("is-github", mode === "github");

  const dotSteps = ["...", "..", "."];
  let stepIdx = 0;
  ghCountdown.textContent = dotSteps[0];
  githubSplash.classList.add("open");
  githubSplash.setAttribute("aria-hidden", "false");

  ghInterval = setInterval(() => {
    stepIdx += 1;
    if (stepIdx < dotSteps.length) {
      ghCountdown.textContent = dotSteps[stepIdx];
    }
  }, 500);

  ghRedirectTimer = setTimeout(() => {
    window.open(targetUrl, "_blank", "noopener,noreferrer");
    cancelGithubSplash();
  }, 1500);
}

if (githubSplash && ghCountdown) {
  document.querySelectorAll('a[href*="github.com"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      triggerSplashRedirect(link, "github");
    });
  });

  document.querySelectorAll('a[href*="linkedin.com"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      triggerSplashRedirect(link, "linkedin");
    });
  });

  document.querySelectorAll('a[href*="absolute-padam.vercel.app"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      triggerSplashRedirect(link, "padam");
    });
  });

  if (ghCancelBtn) {
    ghCancelBtn.addEventListener("click", cancelGithubSplash);
  }

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && githubSplash.classList.contains("open")) {
      cancelGithubSplash();
    }
  });
}

// ================= FOOTER YEAR =================
document.getElementById("year").textContent = new Date().getFullYear();
