// ================= DYNAMIC CURSOR-INTERACTIVE LIQUID BACKGROUND =================
const orbs = document.querySelectorAll(".liquid-orb");
const cursorOrb = document.getElementById("cursorOrb");
const cursorOrbTrail = document.getElementById("cursorOrbTrail");
let targetX = 0;
let targetY = 0;
let currentX = 0;
let currentY = 0;
let cursorTargetX = window.innerWidth * 0.5;
let cursorTargetY = window.innerHeight * 0.4;
let cursorCurrentX = cursorTargetX;
let cursorCurrentY = cursorTargetY;
let trailX = cursorTargetX;
let trailY = cursorTargetY;

if (window.matchMedia("(pointer: fine)").matches) {
  window.addEventListener("pointermove", (e) => {
    targetX = (e.clientX / window.innerWidth - 0.5) * 2;
    targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    cursorTargetX = e.clientX;
    cursorTargetY = e.clientY;
    if (cursorOrb) cursorOrb.style.opacity = "0.55";
    if (cursorOrbTrail) cursorOrbTrail.style.opacity = "0.4";
  }, { passive: true });

  document.addEventListener("pointerleave", () => {
    if (cursorOrb) cursorOrb.style.opacity = "0";
    if (cursorOrbTrail) cursorOrbTrail.style.opacity = "0";
  });

  function animateBackground() {
    currentX += (targetX - currentX) * 0.16;
    currentY += (targetY - currentY) * 0.16;

    // Fast, subtle GPU-accelerated parallax across all 3 aurora orbs
    orbs.forEach((orb, idx) => {
      const depth = idx === 0 ? 28 : idx === 1 ? -32 : 22;
      orb.style.translate = `${(currentX * depth).toFixed(1)}px ${(currentY * depth).toFixed(1)}px`;
    });

    // Primary liquid orb: fast & subtle cursor glow
    if (cursorOrb) {
      cursorCurrentX += (cursorTargetX - cursorCurrentX) * 0.24;
      cursorCurrentY += (cursorTargetY - cursorCurrentY) * 0.24;
      cursorOrb.style.transform = `translate3d(${(cursorCurrentX - 210).toFixed(1)}px, ${(cursorCurrentY - 210).toFixed(1)}px, 0)`;
    }

    // Secondary subtle trailing droplet
    if (cursorOrbTrail) {
      trailX += (cursorCurrentX - trailX) * 0.16;
      trailY += (cursorCurrentY - trailY) * 0.16;
      cursorOrbTrail.style.transform = `translate3d(${(trailX - 180).toFixed(1)}px, ${(trailY - 180).toFixed(1)}px, 0)`;
    }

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

// ================= HERO EDITORIAL SLOGAN + CYBERPUNK GLITCH SWAP =================
const heroSlogans = [
  { top: "Build with intent.", bottom: "Ship with clarity.", mood: "radial-gradient(circle at 50% 42%, rgba(99, 102, 241, 0.16), transparent 65%)" },
  { top: "Clean interfaces,", bottom: "dependable logic.", mood: "radial-gradient(circle at 50% 42%, rgba(34, 211, 238, 0.14), transparent 65%)" },
  { top: "From architecture", bottom: "to live deployment.", mood: "radial-gradient(circle at 50% 42%, rgba(168, 85, 247, 0.16), transparent 65%)" },
  { top: "Code that scales,", bottom: "design that breathes.", mood: "radial-gradient(circle at 50% 42%, rgba(244, 114, 182, 0.14), transparent 65%)" },
  { top: "Engineering systems,", bottom: "crafted line by line.", mood: "radial-gradient(circle at 50% 42%, rgba(56, 189, 248, 0.15), transparent 65%)" },
];

let roleIdx = 0;
const heroSloganTop = document.getElementById("heroSloganTop");
const heroRole = document.getElementById("heroRole");
const heroMoodBg = document.getElementById("heroMoodBg");
const glitchChars = "!<>-_\\/[]{}â€”=+*^?#";

function glitchToText(newTop, newBottom, moodCss) {
  if (heroSloganTop) {
    heroSloganTop.style.opacity = "0";
    setTimeout(() => {
      heroSloganTop.textContent = newTop;
      heroSloganTop.style.opacity = "1";
    }, 180);
  }
  if (heroMoodBg && moodCss) {
    heroMoodBg.style.background = moodCss;
  }

  heroRole.setAttribute("data-text", newBottom);
  heroRole.classList.remove("glitch-active");
  void heroRole.offsetWidth;
  heroRole.classList.add("glitch-active");

  let frame = 0;
  const totalFrames = 12;
  const scrambleTimer = setInterval(() => {
    frame += 1;
    const progress = frame / totalFrames;
    const lockedCount = Math.floor(progress * newBottom.length);

    let output = "";
    for (let i = 0; i < newBottom.length; i += 1) {
      if (newBottom[i] === " ") {
        output += " ";
      } else if (i < lockedCount) {
        output += newBottom[i];
      } else {
        output += glitchChars[Math.floor(Math.random() * glitchChars.length)];
      }
    }

    heroRole.textContent = output;
    heroRole.setAttribute("data-text", output);

    if (frame >= totalFrames) {
      clearInterval(scrambleTimer);
      heroRole.textContent = newBottom;
      heroRole.setAttribute("data-text", newBottom);
      setTimeout(() => heroRole.classList.remove("glitch-active"), 180);
    }
  }, 28);
}

setInterval(() => {
  roleIdx = (roleIdx + 1) % heroSlogans.length;
  const item = heroSlogans[roleIdx];
  glitchToText(item.top, item.bottom, item.mood);
}, 4200);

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

// ================= RESUME MODAL (MAC GENIE + JELLY EFFECT) =================
const resumeModal = document.getElementById("resumeModal");
const modalPanel = resumeModal ? resumeModal.querySelector(".modal-panel") : null;
const openTriggers = [
  document.getElementById("openResumeNav"),
  document.getElementById("openResumeHero"),
  document.getElementById("openResumeContact"),
];
const closeBtn = document.getElementById("closeResumeModal");
let lastResumeTrigger = document.getElementById("openResumeNav");
let isClosingModal = false;

function setGenieOrigin(triggerEl) {
  if (!modalPanel || !triggerEl) return;
  const rect = triggerEl.getBoundingClientRect();
  const btnCenterX = rect.left + rect.width / 2;
  const btnCenterY = rect.top + rect.height / 2;
  const dx = btnCenterX - window.innerWidth / 2;
  const dy = btnCenterY - window.innerHeight / 2;
  modalPanel.style.setProperty("--genie-x", `${dx.toFixed(1)}px`);
  modalPanel.style.setProperty("--genie-y", `${dy.toFixed(1)}px`);
}

function pulseJelly(el) {
  if (!el) return;
  el.classList.remove("jelly-pop");
  void el.offsetWidth;
  el.classList.add("jelly-pop");
}

function openModal(triggerEl) {
  if (!resumeModal || !modalPanel) return;
  isClosingModal = false;
  if (triggerEl) lastResumeTrigger = triggerEl;

  setGenieOrigin(lastResumeTrigger);
  pulseJelly(lastResumeTrigger);

  modalPanel.classList.remove("genie-out");
  void modalPanel.offsetWidth;
  modalPanel.classList.add("genie-in");

  resumeModal.classList.add("open");
  resumeModal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  if (!resumeModal || !modalPanel || isClosingModal || !resumeModal.classList.contains("open")) return;
  isClosingModal = true;

  // Recalculate button position in case user scrolled while modal was open
  setGenieOrigin(lastResumeTrigger);

  modalPanel.classList.remove("genie-in");
  void modalPanel.offsetWidth;
  modalPanel.classList.add("genie-out");

  const finishClose = () => {
    if (!isClosingModal) return;
    isClosingModal = false;
    resumeModal.classList.remove("open");
    resumeModal.setAttribute("aria-hidden", "true");
    modalPanel.classList.remove("genie-out");
    pulseJelly(lastResumeTrigger);
  };

  modalPanel.addEventListener("animationend", finishClose, { once: true });
  setTimeout(finishClose, 700);
}

openTriggers.forEach((btn) => {
  if (btn) btn.addEventListener("click", () => openModal(btn));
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

// ================= FREE SLOW GRAVITY PENDULUM + MOBILE GYROSCOPE =================
const hangingId = document.getElementById("hangingId");
const idCard = document.getElementById("idCard");

if (hangingId && idCard) {
  let angle = 0.1;       // ~5.7 deg initial release
  let velocity = 0;
  let cardAngle = 0;
  let cardVelocity = 0;

  const gravity = 0.0011;
  const damping = 0.9965;
  const targetAmplitude = 0.105; // ~6 deg slow free dangle

  const isTouchDevice = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  let gyroOffsetRad = 0;

  if (isTouchDevice) {
    // Mobile: Reversed gyroscope tilt controls gravity equilibrium; no touch/hover reaction
    const handleOrientation = (e) => {
      if (typeof e.gamma === "number") {
        const clampedGamma = Math.max(-45, Math.min(45, e.gamma));
        gyroOffsetRad = (clampedGamma * Math.PI) / 180 * 0.55;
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
    // Slow, weighty free gravity pendulum (reacts only to gyroscope on mobile, never to mouse/touch)
    const accel = -gravity * Math.sin(angle - gyroOffsetRad);
    velocity = (velocity + accel) * damping;

    const energy = 0.5 * velocity * velocity + gravity * (1 - Math.cos(angle - gyroOffsetRad));
    const targetEnergy = gravity * (1 - Math.cos(targetAmplitude));
    if (energy < targetEnergy && Math.abs(velocity) > 0.00005) {
      velocity += Math.sign(velocity) * 0.000055;
    } else if (Math.abs(angle - gyroOffsetRad) < 0.01 && Math.abs(velocity) <= 0.00005) {
      velocity = 0.0035;
    }

    angle += velocity;

    // Secondary pivot at the metal clasp
    const targetCardAngle = -velocity * 18;
    const cardAccel = (targetCardAngle - cardAngle) * 0.06;
    cardVelocity = (cardVelocity + cardAccel) * 0.9;
    cardAngle += cardVelocity;

    const deg = (angle * 180) / Math.PI;
    const cardDeg = (cardAngle * 180) / Math.PI;

    hangingId.style.transform = `rotate(${deg.toFixed(3)}deg)`;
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

// ================= INTERACTIVE IDE TABS, CODE SNIPPETS & ATTENDFLOW SWITCHER =================
document.querySelectorAll(".ide-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-ide-tab");
    document.querySelectorAll(".ide-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".ide-pane").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    const pane = document.querySelector(`[data-ide-pane="${target}"]`);
    if (pane) pane.classList.add("active");
  });
});

document.querySelectorAll(".snippet-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-snippet");
    document.querySelectorAll(".snippet-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".snippet-pane").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    const pane = document.querySelector(`[data-snippet-pane="${target}"]`);
    if (pane) pane.classList.add("active");
  });
});

// AttendFlow Dashboard <-> Sign In preview switcher
const afUrl = document.getElementById("attendflowUrl");
const afDashShot = document.getElementById("afDashShot");
const afIndexShot = document.getElementById("afIndexShot");

document.querySelectorAll("[data-af-view]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const view = btn.getAttribute("data-af-view");
    document.querySelectorAll("[data-af-view]").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    if (view === "dashboard") {
      if (afDashShot) afDashShot.classList.add("active-shot");
      if (afIndexShot) afIndexShot.classList.remove("active-shot");
      if (afUrl) afUrl.textContent = "absoulute-attendflow.vercel.app/dashboard";
    } else {
      if (afDashShot) afDashShot.classList.remove("active-shot");
      if (afIndexShot) afIndexShot.classList.add("active-shot");
      if (afUrl) afUrl.textContent = "absoulute-attendflow.vercel.app/";
    }
  });
});

// ================= TYPEWRITER BIO & COUNT-UP METRICS =================
const typewriterEl = document.getElementById("typewriterLine");
if (typewriterEl) {
  const fullText = typewriterEl.getAttribute("data-text") || "";
  let charIdx = 0;
  let startedTypewriter = false;

  const typeObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting && !startedTypewriter) {
          startedTypewriter = true;
          const timer = setInterval(() => {
            charIdx += 1;
            typewriterEl.textContent = fullText.slice(0, charIdx);
            if (charIdx >= fullText.length) clearInterval(timer);
          }, 26);
          typeObserver.unobserve(typewriterEl);
        }
      });
    },
    { threshold: 0.3 }
  );
  typeObserver.observe(typewriterEl);
}

const metricNums = document.querySelectorAll(".metric-num");
if (metricNums.length) {
  const countObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const targetVal = parseInt(el.getAttribute("data-count"), 10) || 0;
        const suffix = el.getAttribute("data-suffix") || "";
        const duration = 900;
        const start = performance.now();

        function tick(now) {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(targetVal * eased)}${suffix}`;
          if (progress < 1) requestAnimationFrame(tick);
        }
        requestAnimationFrame(tick);
        countObserver.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );
  metricNums.forEach((m) => countObserver.observe(m));
}

// ================= SUBTLE MAGNETIC BUTTONS =================
if (window.matchMedia("(pointer: fine)").matches) {
  document.querySelectorAll(".magnetic-btn").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.18;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.22;
      btn.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "";
    });
  });
}

// ================= SCROLL PROGRESS BAR =================
const scrollProgress = document.getElementById("scrollProgress");
if (scrollProgress) {
  window.addEventListener("scroll", () => {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const pct = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    scrollProgress.style.width = `${pct.toFixed(1)}%`;
  }, { passive: true });
}

// ================= INTERACTIVE SKILL FILTER HIGHLIGHTS =================
document.querySelectorAll(".skill-cat-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".skill-cat-btn").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    const cat = btn.getAttribute("data-skill-cat");
    document.querySelectorAll(".skill-pill").forEach((pill) => {
      const match = cat === "all" || pill.getAttribute("data-cat") === cat;
      pill.classList.toggle("dimmed", !match);
      pill.classList.toggle("highlighted", cat !== "all" && match);
    });
  });
});

// ================= INTERACTIVE STAGE DECK (PROJECTS) =================
document.querySelectorAll(".stage-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const target = tab.getAttribute("data-stage");
    document.querySelectorAll(".stage-tab").forEach((t) => t.classList.remove("active"));
    document.querySelectorAll(".stage-panel").forEach((p) => p.classList.remove("active"));
    tab.classList.add("active");
    const panel = document.querySelector(`[data-stage-panel="${target}"]`);
    if (panel) panel.classList.add("active");
  });
});

// ================= LIVE BINARY SEARCH VISUALIZER =================
const runAlgoBtn = document.getElementById("runAlgoDemo");
const algoCells = document.querySelectorAll("#algoCells .algo-cell");
const algoStatus = document.getElementById("algoStatus");
let algoRunning = false;

if (runAlgoBtn && algoCells.length) {
  runAlgoBtn.addEventListener("click", () => {
    if (algoRunning) return;
    algoRunning = true;
    const vals = Array.from(algoCells).map((c) => parseInt(c.textContent, 10));
    const target = 35;
    let low = 0;
    let high = vals.length - 1;

    algoCells.forEach((c) => c.classList.remove("is-dim", "is-mid", "is-found"));

    function stepSearch() {
      if (low > high) {
        algoRunning = false;
        return;
      }
      const mid = Math.floor((low + high) / 2);
      algoCells.forEach((c, idx) => {
        c.classList.toggle("is-dim", idx < low || idx > high);
        c.classList.toggle("is-mid", idx === mid);
      });

      if (vals[mid] === target) {
        algoCells[mid].classList.remove("is-mid");
        algoCells[mid].classList.add("is-found");
        if (algoStatus) algoStatus.textContent = `Found 35 at index ${mid} in O(log n)!`;
        algoRunning = false;
        return;
      }

      if (algoStatus) {
        algoStatus.textContent = `Checking mid[${mid}] = ${vals[mid]} (< ${target} -> search right)`;
      }
      if (vals[mid] < target) low = mid + 1;
      else high = mid - 1;
      setTimeout(stepSearch, 650);
    }

    stepSearch();
  });
}

// ================= COPY EMAIL PILL =================
const copyEmailHero = document.getElementById("copyEmailHero");
if (copyEmailHero) {
  copyEmailHero.addEventListener("click", () => {
    const email = copyEmailHero.getAttribute("data-copy");
    navigator.clipboard?.writeText(email).catch(() => {});
    const orig = copyEmailHero.textContent;
    copyEmailHero.textContent = "copied! ✓";
    setTimeout(() => { copyEmailHero.textContent = orig; }, 1600);
  });
}

// ================= COMMAND PALETTE (CTRL+K) =================
const cmdModal = document.getElementById("cmdModal");
const openCmdBtn = document.getElementById("openCmdPalette");
const closeCmdBtn = document.getElementById("closeCmdModal");
const cmdInput = document.getElementById("cmdInput");
const cmdItems = document.querySelectorAll(".cmd-item");

function openCmd() {
  if (!cmdModal) return;
  cmdModal.classList.add("open");
  cmdModal.setAttribute("aria-hidden", "false");
  if (cmdInput) {
    cmdInput.value = "";
    cmdItems.forEach((i) => { i.style.display = "flex"; });
    setTimeout(() => cmdInput.focus(), 60);
  }
}

function closeCmd() {
  if (!cmdModal) return;
  cmdModal.classList.remove("open");
  cmdModal.setAttribute("aria-hidden", "true");
}

if (openCmdBtn) openCmdBtn.addEventListener("click", openCmd);
if (closeCmdBtn) closeCmdBtn.addEventListener("click", closeCmd);
if (cmdModal) {
  cmdModal.addEventListener("click", (e) => {
    if (e.target === cmdModal) closeCmd();
  });
}

document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    if (cmdModal && cmdModal.classList.contains("open")) closeCmd();
    else openCmd();
  } else if (e.key === "Escape" && cmdModal && cmdModal.classList.contains("open")) {
    closeCmd();
  }
});

if (cmdInput) {
  cmdInput.addEventListener("input", () => {
    const q = cmdInput.value.trim().toLowerCase();
    cmdItems.forEach((item) => {
      item.style.display = item.textContent.toLowerCase().includes(q) ? "flex" : "none";
    });
  });
}

cmdItems.forEach((item) => {
  item.addEventListener("click", () => {
    const action = item.getAttribute("data-cmd") || "";
    closeCmd();
    if (action.startsWith("scroll:")) {
      const target = document.querySelector(action.slice(7));
      if (target) target.scrollIntoView({ behavior: "smooth" });
    } else if (action === "resume") {
      openModal(openResumeNav);
    } else if (action === "theme") {
      if (themeToggle) themeToggle.click();
    } else if (action.startsWith("copy:")) {
      navigator.clipboard?.writeText(action.slice(5)).catch(() => {});
    } else if (action.startsWith("link:")) {
      window.open(action.slice(5), "_blank", "noopener,noreferrer");
    }
  });
});

// ================= IN-APP LIVE PROJECT PREVIEW MODAL =================
const appPreviewModal = document.getElementById("appPreviewModal");
const appPreviewTitle = document.getElementById("appPreviewTitle");
const appPreviewExternal = document.getElementById("appPreviewExternal");
const appPreviewFrame = document.getElementById("appPreviewFrame");
const closeAppPreview = document.getElementById("closeAppPreview");

function closeAppModal() {
  if (!appPreviewModal) return;
  appPreviewModal.classList.remove("open");
  appPreviewModal.setAttribute("aria-hidden", "true");
  if (appPreviewFrame) appPreviewFrame.src = "about:blank";
}

if (appPreviewModal) {
  document.querySelectorAll(".launchable-viewport").forEach((vp) => {
    vp.addEventListener("click", () => {
      const url = vp.getAttribute("data-launch-url");
      const title = vp.getAttribute("data-launch-title") || "Live Preview";
      if (appPreviewTitle) appPreviewTitle.textContent = title;
      if (appPreviewExternal) appPreviewExternal.href = url;
      if (appPreviewFrame) appPreviewFrame.src = url;
      appPreviewModal.classList.add("open");
      appPreviewModal.setAttribute("aria-hidden", "false");
    });
  });

  if (closeAppPreview) closeAppPreview.addEventListener("click", closeAppModal);
  appPreviewModal.addEventListener("click", (e) => {
    if (e.target === appPreviewModal) closeAppModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && appPreviewModal.classList.contains("open")) {
      closeAppModal();
    }
  });
}

// ================= FOOTER YEAR =================
document.getElementById("year").textContent = new Date().getFullYear();

