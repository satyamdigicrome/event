document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const wasOpen = item.classList.contains('open');
    item.closest('.faq-category')?.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

document.querySelectorAll('.faq-tab').forEach(tab => {
  tab.addEventListener('click', () => {
    const target = tab.dataset.category;
    document.querySelectorAll('.faq-tab').forEach(t => t.classList.toggle('active', t === tab));
    document.querySelectorAll('.faq-category').forEach(c => {
      c.classList.toggle('active', c.dataset.category === target);
    });
  });
});

document.querySelectorAll('.nav-dropdown-trigger').forEach(trigger => {
  trigger.addEventListener('click', (e) => {
    if (window.innerWidth <= 768) {
      e.preventDefault();
      const dropdown = trigger.closest('.nav-dropdown');
      document.querySelectorAll('.nav-dropdown.open').forEach(d => {
        if (d !== dropdown) d.classList.remove('open');
      });
      dropdown.classList.toggle('open');
    }
  });
});
