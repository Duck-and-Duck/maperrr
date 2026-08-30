let lastScroll = 0;
const header = document.querySelector('.header');
const scroller = document.querySelector('.scroll-container');

function getScrollSource() {
    return window.innerWidth > 1100 ? window : scroller;
}

function getScrollTop() {
    return window.innerWidth > 1100 ? window.pageYOffset : scroller.scrollTop;
}

function onScroll() {
    const currentScroll = getScrollTop();

    if (currentScroll > lastScroll && currentScroll > 100) {
        header.classList.add('header-hidden');
    } else {
        header.classList.remove('header-hidden');
    }

    lastScroll = currentScroll;
}

// Изначально подписываемся
let currentSource = getScrollSource();
currentSource.addEventListener('scroll', onScroll);

// При ресайзе экрана — переключаем слушатель
window.addEventListener('resize', () => {
    const newSource = getScrollSource();
    if (newSource !== currentSource) {
        currentSource.removeEventListener('scroll', onScroll);
        newSource.addEventListener('scroll', onScroll);
        lastScroll = getScrollTop(); // сбросим позицию
        currentSource = newSource;
    }
});

// =============== BURGER ===============
const burger = document.querySelector('.header-burger-menu');
const menu = document.querySelector('.header__menu');
const expertiseLink = document.querySelector('.expertise-link');

expertiseLink.addEventListener('click', () => {
    menu.classList.remove('menu-active');
    burger.classList.remove('burger-active');
})

burger.addEventListener('click', () => {
    menu.classList.toggle('menu-active');
    burger.classList.toggle('burger-active');
});
// =============== BURGER ===============