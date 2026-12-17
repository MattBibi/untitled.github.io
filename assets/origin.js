const leaf = document.getElementById('origin');
const reveal = visible => leaf.setAttribute('aria-expanded', String(visible));

leaf.addEventListener('pointerenter', event => {
  if (event.pointerType === 'mouse') reveal(true);
});
leaf.addEventListener('pointerleave', event => {
  if (event.pointerType === 'mouse' && !leaf.matches(':focus-visible')) reveal(false);
});
leaf.addEventListener('focus', () => {
  if (leaf.matches(':focus-visible')) reveal(true);
});
leaf.addEventListener('blur', () => reveal(false));
leaf.addEventListener('click', event => {
  const mouseClick = event.pointerType === 'mouse' && event.detail > 0;
  reveal(mouseClick || leaf.getAttribute('aria-expanded') !== 'true');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') reveal(false);
});
document.addEventListener('pointerdown', event => {
  if (!leaf.contains(event.target)) reveal(false);
});
