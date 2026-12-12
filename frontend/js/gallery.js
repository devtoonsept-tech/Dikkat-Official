/* Native image lightbox, with normal image links as fallback. */
(function () {
    'use strict';

    const dialog = document.getElementById('gallery-dialog');
    if (!dialog || typeof dialog.showModal !== 'function') {
        return;
    }

    const image = dialog.querySelector('img');
    const close = dialog.querySelector('.lightbox-close');
    let previousLink = null;

    document.querySelectorAll('[data-gallery]').forEach((link) => {
        link.addEventListener('click', (event) => {
            if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) {
                return;
            }
            event.preventDefault();
            previousLink = link;
            image.src = link.href;
            dialog.showModal();
        });
    });

    close.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', (event) => {
        if (event.target === dialog) {
            dialog.close();
        }
    });
    dialog.addEventListener('close', () => previousLink?.focus());
})();
