document.querySelectorAll('[data-menu-btn]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const menu = document.querySelector('[data-mobile-menu]');
    if (menu) menu.classList.toggle('open');
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add('show');
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

const animateCounter = (el) => {
  const target = Number(el.dataset.target || 0);
  const suffix = el.dataset.suffix || '';
  let value = 0;
  const step = Math.max(1, Math.floor(target / 70));
  const timer = setInterval(() => {
    value += step;
    if (value >= target) {
      value = target;
      clearInterval(timer);
    }
    el.textContent = `${value.toLocaleString('en-IN')}${suffix}`;
  }, 25);
};

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting && !entry.target.dataset.done) {
      animateCounter(entry.target);
      entry.target.dataset.done = 'true';
    }
  });
}, { threshold: 0.35 });

document.querySelectorAll('[data-counter]').forEach((el) => statObserver.observe(el));
