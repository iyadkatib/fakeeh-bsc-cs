document.querySelectorAll('.iyears').forEach(group => {
  const years = group.querySelectorAll('[data-year]');
  const cards = group.nextElementSibling.querySelectorAll('[data-yr]');
  years.forEach(choice => choice.addEventListener('click', () => {
    const year = choice.dataset.year;
    years.forEach(item => item.setAttribute('aria-pressed', String(item === choice)));
    cards.forEach(card => { card.hidden = year !== '0' && year !== card.dataset.yr; });
  }));
});
