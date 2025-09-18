// Mobile nav toggle
const navToggleButton = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');
if (navToggleButton && navLinks) {
  navToggleButton.addEventListener('click', () => {
    const isExpanded = navToggleButton.getAttribute('aria-expanded') === 'true';
    navToggleButton.setAttribute('aria-expanded', String(!isExpanded));
    navLinks.classList.toggle('show');
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('show');
      navToggleButton.setAttribute('aria-expanded', 'false');
    });
  });
}

// Active section highlighting
const sectionIds = ['about', 'experience', 'skills', 'projects', 'interests', 'contact'];
const anchors = new Map(
  sectionIds.map((id) => [id, document.querySelector(`.nav-links a[href="#${id}"]`)]),
);

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        anchors.forEach((a) => a && a.classList.remove('active'));
        const current = anchors.get(id);
        if (current) current.classList.add('active');
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px', threshold: [0, 0.5, 1] },
);

sectionIds.forEach((id) => {
  const el = document.getElementById(id);
  if (el) observer.observe(el);
});

// Current year in footer
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = String(new Date().getFullYear());

// Project dropdown functionality
function toggleProject(projectId) {
  const projectCard = document.querySelector(`[data-project="${projectId}"]`);
  const expandIcon = projectCard.querySelector('.expand-icon');
  const projectDetails = projectCard.querySelector('.project-details');
  
  if (projectDetails.style.maxHeight) {
    projectDetails.style.maxHeight = null;
    expandIcon.textContent = '+';
    expandIcon.style.transform = 'rotate(0deg)';
  } else {
    projectDetails.style.maxHeight = projectDetails.scrollHeight + 'px';
    expandIcon.textContent = '−';
    expandIcon.style.transform = 'rotate(180deg)';
  }
}




