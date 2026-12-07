document.querySelectorAll('[data-filter]').forEach(button => {
  button.addEventListener('click', () => {
    document.querySelectorAll('[data-filter]').forEach(item => {
      const selected = item === button;
      item.classList.toggle('active', selected);
      item.setAttribute('aria-pressed', String(selected));
    });
    document.querySelectorAll('.project-grid [data-category]').forEach(card => {
      const categories = card.dataset.category.split(/\s+/);
      card.hidden = button.dataset.filter !== 'all' && !categories.includes(button.dataset.filter);
    });
  });
});

// Mark the current section for visual orientation and assistive technology.
const currentPage = location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.navlinks a').forEach(link => {
  const target = link.getAttribute('href').split('#')[0].split('/').pop();
  if (target === currentPage && !link.getAttribute('href').includes('#')) link.setAttribute('aria-current', 'page');
});
