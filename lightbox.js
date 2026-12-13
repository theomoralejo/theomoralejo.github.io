const dialog = document.createElement('dialog');
dialog.setAttribute('aria-label', 'Screenshot');
dialog.innerHTML = '<form><button type="button" class="button">Close</button></form><img alt="">';
document.body.append(dialog);
const big = dialog.querySelector('img');

for (const button of document.querySelectorAll('figure button')) {
  button.addEventListener('click', () => {
    const small = button.querySelector('img');
    big.src = small.getAttribute('src');
    big.alt = small.alt;
    dialog.showModal();
  });
}

dialog.addEventListener('click', (event) => {
  if (event.target !== big) dialog.close();
});
