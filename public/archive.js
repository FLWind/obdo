const exhibits = Array.from(document.querySelectorAll('.card'), (card) => ({
  id: card.id,
  image: card.querySelector('img'),
  date: card.querySelector('.era').textContent,
  title: card.querySelector('h3').textContent,
  description: card.querySelector('.mechanism').textContent,
}));

const display = document.querySelector('.showcase');
const displayImage = display.querySelector('#show-image');
const displayTitle = display.querySelector('[data-show-title]');
const displayDate = display.querySelector('[data-show-date]');
const displayDescription = display.querySelector('[data-show-desc]');
let current = exhibits.findIndex((exhibit) => exhibit.id === 'pince');

document.querySelector('#change-frame').addEventListener('click', () => {
  current = (current + 1) % exhibits.length;
  const exhibit = exhibits[current];
  displayImage.src = exhibit.image.src;
  displayImage.alt = exhibit.image.alt;
  displayTitle.textContent = exhibit.title;
  displayDate.textContent = exhibit.date;
  displayDescription.textContent = exhibit.description;
});
display.querySelector('.show-switch').hidden = false;
