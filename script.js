// Subtle active-section highlight in the header nav
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          const isMatch = link.getAttribute('href') === `#${entry.target.id}`;
          link.style.color = isMatch ? '#f3f4f6' : '';
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);

sections.forEach((section) => observer.observe(section));

// Interactive Career Timeline (N R Crew)
const timelineNodes = document.querySelectorAll('.timeline-node');
const timelinePanels = document.querySelectorAll('.timeline-panel-content');

timelineNodes.forEach((node) => {
  node.addEventListener('click', () => {
    const target = node.getAttribute('data-project');

    timelineNodes.forEach((n) => {
      n.classList.remove('active');
      n.setAttribute('aria-selected', 'false');
    });
    node.classList.add('active');
    node.setAttribute('aria-selected', 'true');

    timelinePanels.forEach((panel) => {
      panel.classList.toggle('active', panel.getAttribute('data-panel') === target);
    });
  });
});
