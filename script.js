const pageLoader = document.getElementById('pageLoader');
const progressBar = document.getElementById('progressBar');
const themeToggle = document.getElementById('themeToggle');
const customCursor = document.getElementById('customCursor');
const cursorGlow = document.getElementById('cursorGlow');
const heroSlider = document.getElementById('heroSlider');
const slides = heroSlider.querySelectorAll('.slide');
const dynamicText = document.getElementById('dynamicText');
const certButtons = document.querySelectorAll('.cert-verify');
const certModal = document.getElementById('certModal');
const modalClose = document.getElementById('modalClose');
const modalText = document.getElementById('modalText');
const previewResume = document.getElementById('previewResume');
const resumeModal = document.getElementById('resumeModal');
const resumeModalClose = document.getElementById('resumeModalClose');
const downloadResume = document.getElementById('downloadResume');
const counters = document.querySelectorAll('.counter');
const themePreference = localStorage.getItem('portfolioTheme') || 'dark';

const heroPhrases = [
  'Crafting intelligent SaaS interfaces.',
  'Designing premium web experiences.',
  'Engineering with accessibility in mind.',
  'Blending frontend art with AI.',
  'Building modern product portfolios.'
];
let currentSlide = 0;
let dynamicIndex = 0;
let typingPosition = 0;
let forward = true;

const setTheme = (theme) => {
  document.documentElement.dataset.theme = theme;
  if (theme === 'light') {
    document.body.style.background = '#f4f5fb';
  } else {
    document.body.style.background = '';
  }
  localStorage.setItem('portfolioTheme', theme);
};

setTheme(themePreference);

themeToggle.addEventListener('click', () => {
  const current = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  setTheme(current);
});

window.addEventListener('scroll', () => {
  const scrollAmount = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollAmount / pageHeight) * 100;
  progressBar.style.width = `${progress}%`;
});

window.addEventListener('mousemove', (event) => {
  const { clientX, clientY } = event;
  customCursor.style.left = `${clientX}px`;
  customCursor.style.top = `${clientY}px`;
  cursorGlow.style.left = `${clientX}px`;
  cursorGlow.style.top = `${clientY}px`;
});

const rotateSlides = () => {
  slides[currentSlide].classList.remove('active');
  currentSlide = (currentSlide + 1) % slides.length;
  slides[currentSlide].classList.add('active');
};

const typeText = () => {
  const currentPhrase = heroPhrases[dynamicIndex];
  if (forward) {
    dynamicText.textContent = currentPhrase.slice(0, typingPosition++);
    if (typingPosition > currentPhrase.length) {
      forward = false;
      setTimeout(typeText, 1800);
      return;
    }
  } else {
    dynamicText.textContent = currentPhrase.slice(0, typingPosition--);
    if (typingPosition < 0) {
      forward = true;
      dynamicIndex = (dynamicIndex + 1) % heroPhrases.length;
    }
  }
  setTimeout(typeText, forward ? 80 : 40);
};

const initCounters = () => {
  counters.forEach((counter) => {
    const updateCount = () => {
      const target = +counter.dataset.target;
      const current = +counter.textContent;
      const increment = Math.ceil(target / 60);
      if (current < target) {
        counter.textContent = Math.min(current + increment, target);
        requestAnimationFrame(updateCount);
      }
    };
    updateCount();
  });
};

const showModal = (text) => {
  modalText.textContent = text;
  certModal.classList.add('active');
  certModal.setAttribute('aria-hidden', 'false');
};

const closeModal = (modal) => {
  modal.classList.remove('active');
  modal.setAttribute('aria-hidden', 'true');
};

certButtons.forEach((button) => {
  button.addEventListener('click', () => {
    const type = button.dataset.cert;
    const messages = {
      java: 'NPTEL Elite Certification verified for Programming in Java with 79% score.',
      forage: 'Forage Professionalism & Power Skills Job Simulation certification is verified.',
      skillcraft: 'SkillCraft Technology Prompt Engineering Internship certification is verified.'
    };
    showModal(messages[type] || 'Certification verification successful.');
  });
});

modalClose.addEventListener('click', () => closeModal(certModal));
resumeModalClose.addEventListener('click', () => closeModal(resumeModal));

previewResume.addEventListener('click', () => {
  resumeModal.classList.add('active');
  resumeModal.setAttribute('aria-hidden', 'false');
});

downloadResume.addEventListener('click', () => {
  const resumeContent = `CodeCraft Portfolio - Resume\n\nName: Dupati Pradeep\nRole: Frontend Developer | Prompt Engineer | AI Enthusiast\nEmail: pradeepdupati23@gmail.com\nPhone: +91 8374816621\nLocation: Addanki, Andhra Pradesh, India\n\nEducation:\n- VVITU, B.Tech Computer Science Engineering (CAI), 3rd Year, CGPA 8.0\n\nExperience:\n- Prompt Engineering Intern, SkillCraft Technology (June 2026 – July 2026)\n  Responsibilities: Prompt Engineering, AI Research, Prompt Optimization, Generative AI Applications, Problem Solving\n\nSkills:\n- HTML5, CSS3, JavaScript, Responsive Design\n- Python, Java\n- Prompt Engineering, ChatGPT, Generative AI\n- VS Code, Git, GitHub, Chrome DevTools\n\nProjects:\n- Image Gallery Website: 100+ Images, Category Filters, Search, Lightbox, Download Feature\n- Professional Calculator: Scientific Mode, History Panel, Dark Mode, Keyboard Support\n- CodeCraft Portfolio: Premium Portfolio, Responsive Design, Advanced Animations\n\nCertifications:\n- NPTEL Elite Certification – Programming in Java (79%)\n- Professionalism & Power Skills Job Simulation (Forage)\n- Prompt Engineering Internship (SkillCraft Technology)`;
  const blob = new Blob([resumeContent], { type: 'text/plain;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'CodeCraft_Portfolio_Resume.txt';
  document.body.appendChild(link);
  link.click();
  URL.revokeObjectURL(link.href);
  link.remove();
});

window.addEventListener('DOMContentLoaded', () => {
  setTimeout(() => {
    pageLoader.classList.add('hide');
  }, 900);
  slides[currentSlide].classList.add('active');
  setInterval(rotateSlides, 5500);
  typeText();
  AOS.init({ duration: 900, once: true, mirror: false });
  initCounters();

  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js').catch(() => {});
  }
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      gsap.fromTo(entry.target, { opacity: 0, y: 50 }, { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out' });
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll('.section, .hero-card, .resume-card, .contact-card, .hero-floating-panel').forEach((section) => observer.observe(section));

const scrollTop = document.getElementById('scrollTop');
window.addEventListener('scroll', () => {
  const scrollAmount = window.scrollY;
  const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = (scrollAmount / pageHeight) * 100;
  progressBar.style.width = `${progress}%`;
  if (scrollAmount > 450) {
    scrollTop.classList.add('show');
  } else {
    scrollTop.classList.remove('show');
  }
});

scrollTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

const clickableElements = document.querySelectorAll('button, a');
clickableElements.forEach((element) => {
  element.addEventListener('mouseenter', () => {
    customCursor.style.transform = 'translate(-50%, -50%) scale(1.8)';
    customCursor.style.borderColor = 'var(--accent)';
  });
  element.addEventListener('mouseleave', () => {
    customCursor.style.transform = 'translate(-50%, -50%) scale(1)';
    customCursor.style.borderColor = 'var(--text)';
  });
});
