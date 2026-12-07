(function () {
    'use strict';

    var lightbox = document.getElementById('screenshot-lightbox');
    var cards = Array.prototype.slice.call(document.querySelectorAll('[data-lightbox-src]'));

    if (!lightbox || !cards.length) {
        return;
    }

    var image = document.getElementById('lightbox-image');
    var caption = document.getElementById('lightbox-caption');
    var counter = document.getElementById('lightbox-counter');
    var closeButton = lightbox.querySelector('[data-lightbox-close]');
    var prevButton = lightbox.querySelector('[data-lightbox-prev]');
    var nextButton = lightbox.querySelector('[data-lightbox-next]');
    var current = 0;

    function altFor(card) {
        var thumbnail = card.querySelector('img');
        return thumbnail ? thumbnail.alt : '';
    }

    function render(index) {
        current = (index + cards.length) % cards.length;

        var card = cards[current];
        var alt = altFor(card);

        image.src = card.getAttribute('data-lightbox-src');
        image.alt = alt;
        caption.textContent = alt;
        counter.textContent = (current + 1) + ' / ' + cards.length;
    }

    function isOpen() {
        return lightbox.hasAttribute('open');
    }

    function open(index) {
        render(index);

        if (typeof lightbox.showModal === 'function') {
            lightbox.showModal();
        } else {
            lightbox.setAttribute('open', '');
        }

        document.body.classList.add('lightbox-open');

        if (closeButton) {
            closeButton.focus();
        }
    }

    function close() {
        if (typeof lightbox.close === 'function') {
            lightbox.close();
        } else {
            lightbox.removeAttribute('open');
            document.body.classList.remove('lightbox-open');
        }
    }

    cards.forEach(function (card, index) {
        card.addEventListener('click', function () {
            open(index);
        });
    });

    if (closeButton) {
        closeButton.addEventListener('click', close);
    }

    if (prevButton) {
        prevButton.addEventListener('click', function () {
            render(current - 1);
        });
    }

    if (nextButton) {
        nextButton.addEventListener('click', function () {
            render(current + 1);
        });
    }

    lightbox.addEventListener('click', function (event) {
        if (event.target === lightbox) {
            close();
        }
    });

    lightbox.addEventListener('close', function () {
        document.body.classList.remove('lightbox-open');
    });

    lightbox.addEventListener('cancel', function () {
        document.body.classList.remove('lightbox-open');
    });

    document.addEventListener('keydown', function (event) {
        if (!isOpen()) {
            return;
        }

        if (event.key === 'ArrowLeft') {
            event.preventDefault();
            render(current - 1);
        } else if (event.key === 'ArrowRight') {
            event.preventDefault();
            render(current + 1);
        }
    });
})();
