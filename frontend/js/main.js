/* Shared navigation and footer behaviour. No dependencies. */
(function () {
    'use strict';

    const toggle = document.querySelector('.menu-toggle');
    const navigation = document.querySelector('#navigation');
    const mobile = window.matchMedia('(max-width: 1050px)');

    document.documentElement.classList.add('js-enabled');

    document.querySelectorAll('[data-year]').forEach((element) => {
        element.textContent = new Date().getFullYear();
    });

    if (!toggle || !navigation) {
        return;
    }

    toggle.hidden = false;

    function setMenu(open) {
        navigation.classList.toggle('is-open', open);
        toggle.setAttribute('aria-expanded', String(open));
    }

    toggle.addEventListener('click', () => {
        setMenu(toggle.getAttribute('aria-expanded') !== 'true');
    });

    navigation.addEventListener('click', (event) => {
        if (event.target.closest('a')) {
            setMenu(false);
        }
    });

    document.addEventListener('click', (event) => {
        if (!navigation.contains(event.target) && !toggle.contains(event.target)) {
            setMenu(false);
        }
    });

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navigation.classList.contains('is-open')) {
            setMenu(false);
            toggle.focus();
        }
    });

    if (mobile.addEventListener) {
        mobile.addEventListener('change', () => setMenu(false));
    }
})();
