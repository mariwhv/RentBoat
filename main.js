document.addEventListener('DOMContentLoaded', function () {
    initMenu();
    initFilters();
    initBooking();
    initGallery();
    initRequest();
});
function initMenu() {
    const burger = document.querySelector('.header__burger');
    const nav = document.querySelector('.header__nav');
    const headerButton = document.querySelector('.header__button');
    const header = document.querySelector('.header');

    if (!burger || !nav) return;

    function setMenuOpen(open) {
        burger.classList.toggle('is-open', open);
        nav.classList.toggle('is-open', open);
        document.body.classList.toggle('no-scroll', open);

        if (headerButton) {
            headerButton.classList.toggle('is-open', open);
        }
        burger.setAttribute('aria-expanded', String(open));
        burger.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
    }
    burger.addEventListener('click', function () {
        setMenuOpen(!burger.classList.contains('is-open'));
    });
    nav.querySelectorAll('a').forEach(function (link) {
        link.addEventListener('click', function () {
            setMenuOpen(false);
        });
    });
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape') {
            setMenuOpen(false);
        }
    });
    document.addEventListener('click', function (event) {
        if (header && !header.contains(event.target) && burger.classList.contains('is-open')) {
            setMenuOpen(false);
        }
    });
    window.addEventListener('resize', function () {
        if (window.innerWidth > 768) {
            setMenuOpen(false);
        }
    });
}
function initFilters() {
    const button = document.querySelector('.yachts__filter-button');
    const filters = document.querySelector('#yachts-filters');
    const sort = document.querySelector('#price-sort');
    const list = document.querySelector('.yachts__list');

    if (!filters || !list || !button) return;

    const cards = Array.from(list.querySelectorAll('.yachts-card'));
    const checkboxes = filters.querySelectorAll('input[type="checkbox"]');
    const reset = filters.querySelector('.yachts__filter-reset');

    button.onclick = function () {
        filters.hidden = !filters.hidden;
        button.setAttribute('aria-expanded', !filters.hidden);
    };

    function filterCards() {
        const selected = [];
        for (const checkbox of checkboxes) {
            if (checkbox.checked) {
                selected.push(checkbox.value);
            }
        }
        for (const card of cards) {
            if (selected.length === 0 || selected.includes(card.dataset.capacity)) {
                card.style.display = '';
            } else {
                card.style.display = 'none';
            }
        }
    }

    function sortCards() {
        const sorted = cards.slice();

        if (sort.value === 'asc') {
            sorted.sort(function (a, b) {
                return a.dataset.price - b.dataset.price;
            });
        }

        if (sort.value === 'desc') {
            sorted.sort(function (a, b) {
                return b.dataset.price - a.dataset.price;
            });
        }

        for (const card of sorted) {
            list.append(card);
        }
    }

    for (const checkbox of checkboxes) {
        checkbox.onchange = filterCards;
    }
    sort.onchange = sortCards;

    reset.onclick = function () {
        for (const checkbox of checkboxes) {
            checkbox.checked = false;
        }
        sort.value = 'default';
        filterCards();
        sortCards();
    };
}

function initBooking() {
    const modal = document.querySelector('#booking-dialog');
    const successModal = document.querySelector('#success-dialog');

    if (!modal || !successModal) return;

    const closeButton = modal.querySelector('.booking-modal__close');
    const yachtName = modal.querySelector('.booking-modal__yacht');
    const bookingForm = modal.querySelector('.booking-modal__form');

    const buttons = document.querySelectorAll(
        '.yachts-card__button, .yacht-details__button, .route-details__button'
    );

    if (!closeButton || !yachtName || !bookingForm) return;


    for (const button of buttons) {
        button.addEventListener('click', function (event) {
            event.preventDefault();

            const card = button.closest('.yachts-card');
            let title;

            if (card) {
                title = card.querySelector('h3');
            } else if (button.classList.contains('route-details__button')) {
                title = document.querySelector('.route-details h1');
            } else {
                title = document.querySelector('.yacht-details__info h1');
            }

            if (!title) return;

            yachtName.textContent = title.innerText.trim();

            bookingForm.reset();
            modal.showModal();
        });
    }
    closeButton.addEventListener('click', function () {
        modal.close();
    });
    modal.addEventListener('click', function (event) {
        if (event.target === modal) {
            modal.close();
        }
    });
    bookingForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!bookingForm.reportValidity()) return;

        modal.close();
        bookingForm.reset();
        successModal.showModal();
    });
    const successButtons = successModal.querySelectorAll(
        '.success-modal__close, .success-modal__button'
    );

    for (const button of successButtons) {
        button.addEventListener('click', function () {
            successModal.close();
        });
    }
}
function initGallery() {
    const mainImage = document.querySelector('.yacht-details__main-image');
    const thumbnails = document.querySelectorAll('.yacht-details__thumbnails img');

    if (!mainImage) return;

    for (const image of thumbnails) {
        image.addEventListener('click', function () {
            mainImage.src = image.src;
            mainImage.alt = image.alt;
        });
    }
}


// Форма заявки на главной странице

function initRequest() {
    const requestForm = document.querySelector('#request-form');
    const successModal = document.querySelector('#success-dialog');

    if (!requestForm || !successModal) return;

    requestForm.addEventListener('submit', function (event) {
        event.preventDefault();

        if (!requestForm.reportValidity()) return;

        requestForm.reset();
        successModal.showModal();
    });

    const closeButtons = successModal.querySelectorAll(
        '.success-modal__close, .success-modal__button'
    );

    for (const button of closeButtons) {
        button.addEventListener('click', function () {
            successModal.close();
        });
    }
}
