const scrollTopButton = document.getElementById('scrollTopButton');

function updateScrollTopButton() {
  scrollTopButton.classList.toggle('is-visible', window.scrollY > 400);
}

window.addEventListener('scroll', updateScrollTopButton, { passive: true });
updateScrollTopButton();

scrollTopButton.addEventListener('click', () => {
  window.scrollTo({ top: 0 });
});