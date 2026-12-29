const searchField = document.querySelector('#search-input');
const results = document.querySelector('#search-results');
const entries = window.medicineNotes.map((note) => ({
  ...note,
  titleKey: note.title.toLowerCase(),
  bodyKey: note.body.toLowerCase(),
}));

function updateSearch() {
  const terms = searchField.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
  results.replaceChildren();
  results.hidden = terms.length === 0;
  if (!terms.length) return;

  const matches = entries
    .filter((note) => terms.every((term) => note.titleKey.includes(term) || note.bodyKey.includes(term) || note.group.includes(term)))
    .sort((a, b) => terms.filter((term) => b.titleKey.includes(term)).length - terms.filter((term) => a.titleKey.includes(term)).length)
    .slice(0, 12);

  if (!matches.length) {
    const message = document.createElement('p');
    message.setAttribute('role', 'status');
    message.textContent = '没有找到相关笔记';
    results.append(message);
    return;
  }

  for (const note of matches) {
    const link = document.createElement('a');
    link.href = note.path;
    link.textContent = note.title;
    const group = document.createElement('small');
    group.textContent = note.group;
    link.append(group);
    results.append(link);
  }
}

searchField.addEventListener('input', updateSearch);
searchField.addEventListener('focus', updateSearch);
searchField.addEventListener('keydown', (event) => {
  const first = results.querySelector('a');
  if (results.hidden || !first) return;
  if (event.key === 'Enter') first.click();
  if (event.key === 'ArrowDown') {
    event.preventDefault();
    first.focus();
  }
});
document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape' || results.hidden) return;
  if (results.contains(document.activeElement)) searchField.focus();
  results.hidden = true;
});
document.addEventListener('focusin', (event) => {
  if (!event.target.closest('.search')) results.hidden = true;
});
document.addEventListener('pointerdown', (event) => {
  if (!event.target.closest('.search')) results.hidden = true;
});
