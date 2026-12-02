(() => {
  const dialog = document.getElementById('ski-badge-preview');
  if (typeof dialog.showModal !== 'function') return;

  const preview = dialog.querySelector('img');
  document.querySelectorAll('#ski-badges a').forEach((badge) => {
    badge.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      preview.src = badge.href;
      preview.alt = badge.querySelector('img').alt.replace('View full-size ', '');
      dialog.showModal();
    });
  });
})();
