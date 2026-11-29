const discoveries = {
  plant: 'A little green in the corner. This one seems to be doing fine.',
  computer: 'The cursor is waiting. There is probably another tab open somewhere.',
  book: 'A few pages, a few notes, and a bookmark that keeps moving.'
};
const found = new Set();
const output = document.getElementById('discovery');
const progress = document.getElementById('progress');
document.querySelectorAll('.hotspot').forEach(button => button.addEventListener('click', () => {
  found.add(button.dataset.object);
  button.classList.add('found');
  progress.textContent = `${found.size} / 3 FOUND`;
  output.textContent = discoveries[button.dataset.object] + (found.size === 3 ? ' You found all three.' : '');
}));
const grid = document.getElementById('note-grid');
const cards = [...grid.querySelectorAll('.note-card')];
cards.sort((a,b) => b.dataset.date.localeCompare(a.dataset.date)).forEach(card => grid.append(card));
document.querySelectorAll('#filter-buttons button').forEach(button => button.addEventListener('click', () => {
  document.querySelectorAll('#filter-buttons button').forEach(item => {
    const selected = item === button;
    item.classList.toggle('selected', selected);
    item.setAttribute('aria-pressed', String(selected));
  });
  cards.forEach(card => { card.hidden = button.dataset.tag !== 'all' && !card.dataset.tags.split('|').includes(button.dataset.tag); });
}));
