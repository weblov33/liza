const modal = document.getElementById('modal');
const talkButton = document.getElementById('talkButton');
const closeButton = document.getElementById('closeButton');

function toggleModal(open) {
  modal.classList.toggle('is-open', open);
  modal.setAttribute('aria-hidden', String(!open));
  document.body.style.overflow = open ? 'hidden' : '';
}

talkButton.addEventListener('click', () => toggleModal(true));
closeButton.addEventListener('click', () => toggleModal(false));
modal.addEventListener('click', (event) => {
  if (event.target === modal) toggleModal(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') toggleModal(false);
});
