(() => {
  const choice = document.querySelector('#ed-choice');
  const go = document.querySelector('#ed-go');
  if (!choice || !go) return;
  const page = go.getAttribute('href').split('#')[0];
  const update = () => {
    const item = choice.selectedOptions[0];
    if (!item) return;
    go.href = page + '#' + item.value;
    if (go.hasAttribute('data-cs-id')) go.dataset.csId = item.dataset.code;
    else go.dataset.course = item.value;
    go.setAttribute('aria-label','View plan for ' + item.dataset.code);
  };
  choice.addEventListener('change',update);
  choice.addEventListener('input',update);
  window.addEventListener('pageshow',update);
  update();
})();
