(() => {
    const images = Array.from(document.querySelectorAll('[data-dashboard-preview]'));
    const buttons = Array.from(document.querySelectorAll('[data-preview-toggle]'));
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let animationsVisible = false;

    function setAnimationsVisible(visible) {
        animationsVisible = visible;
        images.forEach(img => {
            const container = img.parentElement;
            const message = container.querySelector('[data-preview-message]');
            const poster = container.querySelector('[data-preview-poster]');
            if (visible) {
                img.src = img.dataset.src;
            } else {
                // Unload GIFs instead of leaving invisible animations running.
                img.removeAttribute('src');
            }
            img.hidden = !visible;
            if (poster) {
                // Keep static cover visible while GIF loads and when animations are off.
                poster.hidden = false;
                if (visible) {
                    poster.setAttribute('aria-hidden', 'true');
                } else {
                    poster.removeAttribute('aria-hidden');
                }
                if (message) message.hidden = true;
            } else if (message) {
                message.hidden = visible;
            }
        });
        buttons.forEach(button => {
            button.hidden = false;
            button.textContent = visible ? 'Ocultar animações' : 'Mostrar animações';
            button.setAttribute('aria-pressed', String(visible));
        });
    }

    images.forEach(img => {
        img.addEventListener('error', () => {
            if (!animationsVisible) return;
            img.hidden = true;
            const container = img.parentElement;
            const poster = container.querySelector('[data-preview-poster]');
            const message = container.querySelector('[data-preview-message]');
            if (poster) {
                poster.hidden = false;
                poster.removeAttribute('aria-hidden');
                if (message) message.hidden = true;
                return;
            }
            if (message) {
                message.textContent = 'Não foi possível carregar a prévia. Você pode abrir o relatório no Power BI.';
                message.hidden = false;
            }
        });
    });
    buttons.forEach(button => {
        button.addEventListener('click', () => setAnimationsVisible(!animationsVisible));
    });
    motion.addEventListener('change', event => {
        if (event.matches) setAnimationsVisible(false);
    });
    setAnimationsVisible(!motion.matches);
})();
