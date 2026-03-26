/* ================================
   1. CUSTOM CURSOR
================================ */
const dot = document.getElementById("cursorDot");
const outline = document.getElementById("cursorOutline");

if (dot && outline) {
  window.addEventListener("mousemove", (e) => {
    const x = e.clientX;
    const y = e.clientY;

    dot.style.left = x + "px";
    dot.style.top = y + "px";

    outline.style.left = x + "px";
    outline.style.top = y + "px";
  });

  document.addEventListener("mousedown", () => {
    outline.classList.add("clicked");
  });

  document.addEventListener("mouseup", () => {
    outline.classList.remove("clicked");
  });
}

/* SOCIAL ICON CLICK FEEDBACK */
const socialIcons = document.querySelectorAll('.social-icon');

socialIcons.forEach(icon => {
  icon.addEventListener('click', () => {
    icon.style.transform = "scale(0.9)";
    setTimeout(() => {
      icon.style.transform = "";
    }, 150);
  });
});

/* ================================
   2. DARK MODE (with localStorage)
================================ */
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");

// Load saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme) {
  document.documentElement.setAttribute("data-theme", savedTheme);

  if (savedTheme === "dark") {
    themeIcon?.classList.remove("fa-moon");
    themeIcon?.classList.add("fa-sun");
  }
}

// Toggle theme
themeToggle?.addEventListener("click", () => {
  const html = document.documentElement;
  const current = html.getAttribute("data-theme");

  const newTheme = current === "dark" ? "light" : "dark";
  html.setAttribute("data-theme", newTheme);
  localStorage.setItem("theme", newTheme);

  themeIcon?.classList.toggle("fa-moon");
  themeIcon?.classList.toggle("fa-sun");
});

/* ================================
   3. TYPING EFFECT
================================ */
const typedEl = document.getElementById("typedText");

const roles = ["Full Stack Developer",
  "Machine Learning Engineer",
  "AI Enthusiast",
  "Problem Solver"];
let rIdx = 0;
let cIdx = 0;
let deleting = false;

function type() {
  if (!typedEl) return;

  const word = roles[rIdx];

  if (!deleting) {
    typedEl.textContent = word.substring(0, cIdx);
    cIdx++;
  } else {
    typedEl.textContent = word.substring(0, cIdx);
    cIdx--;
  }

  let speed = deleting ? 50 : 100;

  // when word fully typed
  if (cIdx === word.length + 1 && !deleting) {
    deleting = true;
    speed = 1200; // pause AFTER full word
  }

  // when fully deleted
  if (cIdx === 0 && deleting) {
    deleting = false;
    rIdx = (rIdx + 1) % roles.length;
    speed = 400;
  }

  setTimeout(type, speed);
}
type();



/* ================================
   4. SCROLL REVEAL
================================ */
const revealEls = document.querySelectorAll('.reveal');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealEls.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;

    if (boxTop < triggerBottom) {
      el.classList.add('active');
    } else {
      el.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

/* ================================
   5. SMOOTH SCROLL
================================ */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ================================
   6. FORM HANDLING (FIXED)
================================ */
const form = document.getElementById('contactForm');

form?.addEventListener('submit', (e) => {
  e.preventDefault();

  const name = document.getElementById("c-name").value.trim();
  const email = document.getElementById("c-email").value.trim();
  const message = document.getElementById("c-message").value.trim();

  if (!name || !email || !message) {
    alert('Please fill all fields');
    return;
  }

  alert('Message sent successfully!');
  form.reset();
});

/* ── SKILLS TAB SWITCHING ── */
const tabs = document.querySelectorAll(".skill-tab");
const panels = document.querySelectorAll(".skills-panel");

tabs.forEach(tab => {
  tab.addEventListener("click", () => {
    
    // remove active from all tabs
    tabs.forEach(t => t.classList.remove("active"));
    
    // add active to clicked tab
    tab.classList.add("active");

    const target = tab.getAttribute("data-tab");

    // hide all panels
    panels.forEach(panel => {
      panel.classList.remove("active");
    });

    // show selected panel
    document.getElementById(target).classList.add("active");
  });
});
