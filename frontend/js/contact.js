/* Prepare an enquiry locally; no submission or personal-data storage. */
(function () {
    'use strict';

    const form = document.getElementById('enquiry-form');
    if (!form) {
        return;
    }

    form.hidden = false;

    const type = document.getElementById('type');
    const panel = document.getElementById('draft-panel');
    const draft = document.getElementById('draft');
    const status = document.getElementById('copy-status');
    const send = document.getElementById('send-message');
    const copy = document.getElementById('copy-message');
    const profiles = {
        production: 'https://www.instagram.com/dikkat.shoots/',
        writing: 'https://www.instagram.com/dikkat.writes/',
        default: 'https://www.instagram.com/dikkat.official/'
    };

    const requestedType = new URLSearchParams(location.search).get('type');
    if ([...type.options].some((option) => option.value === requestedType)) {
        type.value = requestedType;
    }

    form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = form.elements.name.value.trim();
        const message = form.elements.message.value.trim();
        if (!name || !message) {
            status.textContent = 'Please provide your name and project details.';
            panel.hidden = false;
            return;
        }

        draft.value = [
            'Hi Dikkat,',
            '',
            `My name is ${name}.`,
            `Enquiry: ${type.selectedOptions[0].textContent}`,
            '',
            message,
            '',
            'Looking forward to connecting.'
        ].join('\n');

        send.href = profiles[type.value] || profiles.default;
        panel.hidden = false;
        status.textContent = 'Message prepared. Copy it, open Instagram and send it manually.';
        draft.focus();
    });

    copy.addEventListener('click', async () => {
        try {
            await navigator.clipboard.writeText(draft.value);
            status.textContent = 'Message copied. Open Instagram to send it.';
        } catch {
            draft.focus();
            draft.select();
            status.textContent = 'Press Ctrl+C or use your device’s Copy command.';
        }
    });
})();
