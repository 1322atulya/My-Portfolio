  const word = roles[rIdx];

  if (deleting) {
    typedEl.textContent = word.substring(0, cIdx--);
  } else {
    typedEl.textContent = word.substring(0, cIdx++);
  }

  let speed = deleting ? 50 : 100;

  if (!deleting && cIdx === word.length) {
    deleting = true;
    speed = 1500; // pause at full word
  } else if (deleting && cIdx === 0) {
    deleting = false;
    rIdx = (rIdx + 1) % roles.length;
    speed = 500;
  }

  setTimeout(type, speed);
}

type();

/* ── 8. SCROLL REVEAL ANIMATION ── */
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

/* ── 9. BACK TO TOP BUTTON ── */
const backToTop = document.getElementById('backToTop');

window.addEventListener('scroll', () => {
  if (window.scrollY > 300) {
    backToTop?.classList.add('show');
  } else {
    backToTop?.classList.remove('show');
  }
});

backToTop?.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

/* ── 10. SMOOTH SCROLL FOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

/* ── 11. FORM SUBMISSION (BASIC FRONTEND) ── */
const form = document.getElementById('contactForm');

form?.addEventListener('submit', e => {
  e.preventDefault();

  const name = form.querySelector('[name="name"]')?.value;
  const email = form.querySelector('[name="email"]')?.value;
  const message = form.querySelector('[name="message"]')?.value;

  if (!name || !email || !message) {
    alert('Please fill all fields');
    return;
  }

  alert('Message sent successfully!');
  form.reset();
});