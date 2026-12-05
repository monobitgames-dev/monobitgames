const galleryDialog = document.querySelector('dialog');
const screenshot = document.querySelector('#shot-image');
const caption = document.querySelector('#shot-title');

if (typeof galleryDialog.showModal === 'function') {
  document.querySelectorAll('.shots a').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      screenshot.src = link.href;
      screenshot.alt = link.querySelector('img').alt;
      caption.textContent = link.dataset.caption;
      galleryDialog.showModal();
    });
  });

  galleryDialog.addEventListener('click', (event) => {
    if (event.target === galleryDialog) galleryDialog.close();
  });
}