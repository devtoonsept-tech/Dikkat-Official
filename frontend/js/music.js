/* Filter the static music catalogue without network requests. */
(function () {
    'use strict';

    const input = document.getElementById('track-search');
    const wrap = document.querySelector('[data-search-wrap]');
    const cards = Array.from(document.querySelectorAll('[data-track]'));
    const empty = document.getElementById('no-results');

    if (!input || !wrap || !empty) {
        return;
    }

    wrap.hidden = false;
    input.addEventListener('input', () => {
        const query = input.value.trim().toLowerCase();
        let count = 0;

        cards.forEach((card) => {
            const matches = card.dataset.track.includes(query);
            card.hidden = !matches;
            if (matches) {
                count += 1;
            }
        });

        empty.hidden = count > 0;
    });
})();
