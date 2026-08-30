import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';
import lenis from '../lenis-scroll/lenis';

gsap.registerPlugin(ScrollTrigger);

const titles = [
    'Bayview Residence',
    'Apartments',
    'Office Building',
    'KVM Montessori - School',
    'Commerical - Masterplan'
];

const packs = [{
        name: 'residence',
        path: '/wp-content/themes/arc/assets/images/residence/frame_',
        count: 445,
        modals: [{
                frame: 0,
                content: 'The project begins with a thoughtful integration of modern lines and natural surroundings, establishing an immediate connection to the landscape.'
            },
            {
                frame: 80,
                content: 'Open floor plans and seamless indoor-outdoor transitions define the core philosophy of the residence’s design.'
            },
            {
                frame: 300,
                content: 'Sustainable materials and innovative structural elements bring both elegance and resilience to the architectural vision.'
            },
        ]
    },
    {
        name: 'Apartments',
        path: '/wp-content/themes/arc/assets/images/ornelasResidence/frame_',
        count: 453,
        modals: [{
                frame: 0,
                content: 'The residence is made up of two buildings, thoughtfully positioned with a shared pool space in between. The layout feels open, bright, and calm.'
            },
            {
                frame: 130,
                content: 'Some apartments overlook the pool and courtyard, while others face the surrounding landscape — offering different atmospheres within one project.'
            },
            {
                frame: 400,
                content: 'The pool serves as the heart of the residence, connecting both buildings and creating a quiet, relaxed environment for everyday living.'
            },
        ]
    },
    {
        name: 'Office Building',
        path: '/wp-content/themes/arc/assets/images/officeBuilding/frame_',
        count: 450,
        modals: [{
                frame: 0,
                content: 'This modern office building combines functionality with a clean, professional look. Its compact form and thoughtful layout offer flexible solutions for a range of business needs.',
            },
            {
                frame: 130,
                content: 'Ground-floor units are ideal for retail or client-facing businesses, while upper levels provide private, well-lit workspaces designed for productivity and comfort.',
            },
            {
                frame: 400,
                content: 'A dedicated parking area and clear zoning of tenant spaces ensure convenience for both employees and visitors — making it a practical choice for modern enterprises.',
            },
        ]
    },
    {
        name: 'KVM Montessori - School',
        path: '/wp-content/themes/arc/assets/images/montessoriSchool/frame_',
        count: 449,
        modals: [{
                frame: 0,
                content: 'Kids Village Montessori School is designed to foster a nurturing and stimulating environment for young learners.With its welcoming façade featuring natural wood elements, large glass windows, and an open entryway, the school invites children and families into a vibrant educational space.',
            },
            {
                frame: 130,
                content: 'The architecture emphasizes connection to nature, promoting a sense of community while allowing ample natural light to enhance the learning experience.',
            },
            {
                frame: 300,
                content: 'Inside, thoughtfully designed classrooms support the Montessori method, encouraging exploration, creativity, and independence.The layout is conducive to collaborative learning and play, making Kids Village a perfect haven for holistic childhood development.',
            },
        ]
    },
    {
        name: 'Commerical - Masterplan',
        path: '/wp-content/themes/arc/assets/images/commericalMasterplan/frame_',
        count: 599,
        modals: [{
                frame: 0,
                content: 'This commercial masterplan brings together multiple standalone buildings, each designed with flexible layouts to suit retail, dining, or office use. The open format invites exploration and movement.',
            },
            {
                frame: 200,
                content: 'Each structure offers clear visibility and easy access from the central parking area. Varied façade styles give character to the site, while maintaining a cohesive visual identity.',
            },
            {
                frame: 450,
                content: 'Lush landscaping, wide walkways, and well-placed entrances contribute to a smooth and welcoming customer experience — encouraging foot traffic and long-term business potential.',
            },
        ]
    },
];

// === Переменные ===

const visualWrapper = document.querySelector('.visual__wrapper');
const isMultiPage = !!document.querySelector('.step-inside');
const isSinglePage = !!document.querySelector('.visualisation-btn');
const btnPrev = document.querySelector('.visual-btn-prev');
const btnNext = document.querySelector('.visual-btn-next');

let activePackIndex = 0;
let targetProgress = 0;
let currentProgress = 0;
let currentModalIndex = -1;
let isAnimating = false;
let touchStartY = null;
let isAnimatingTitle = false;

const image = document.createElement('img');
image.classList.add('visual-canvas');
document.querySelector('.visual__wrapper') ? .appendChild(image);

// --- Кэш изображений для текущего пакета ---
let imageCache = [];
let cacheLoadedCount = 0;

// === Функции ===

function toggleNavButtons(lock = true) {
    const val = lock ? 'none' : 'auto';
    if (btnPrev) btnPrev.style.pointerEvents = val;
    if (btnNext) btnNext.style.pointerEvents = val;
}

function updateTitle() {
    if (isAnimatingTitle || !isMultiPage) return;

    isAnimatingTitle = true;
    toggleNavButtons(true); // 🔒 заблокировали кнопки

    const titleEl = document.querySelector('.visual__inside-title');
    const current = titleEl.querySelector('span');
    const nextSpan = document.createElement('span');

    nextSpan.textContent = titles[activePackIndex];
    nextSpan.style.position = 'absolute';
    nextSpan.style.top = 0;
    nextSpan.style.left = 0;
    nextSpan.style.width = '100%';
    nextSpan.style.transform = 'translateY(-100%)';
    nextSpan.style.display = 'inline-block';

    titleEl.appendChild(nextSpan);

    gsap.timeline({
            onComplete() {
                current.remove();
                nextSpan.style.position = '';
                isAnimatingTitle = false;
                toggleNavButtons(false); // 🔓 разблокировали кнопки
            }
        })
        .to(current, {
            y: '100%',
            duration: .8,
            ease: 'power4.inOut'
        }, 0)
        .fromTo(nextSpan, {
            y: '-100%'
        }, {
            y: '0%',
            duration: .8,
            ease: 'power4.inOut'
        }, 0);
}

function updatePreview() {
    const pack = packs[activePackIndex];

    // Сбросим старый кэш, чтобы не путаться
    imageCache = [];
    cacheLoadedCount = 0;

    // Подгрузим первый кадр пакета для превью
    const firstImg = new Image();
    firstImg.src = `${pack.path}${String(1).padStart(4, '0')}.webp`;
    firstImg.onload = () => {
        image.src = firstImg.src;
        imageCache[0] = firstImg;
    };
    firstImg.onerror = () => {
        // Если ошибка, покажем сразу без кэша
        image.src = `${pack.path}${String(1).padStart(4, '0')}.webp`;
    };

    const modalEl = document.querySelector('.visual-modal');
    gsap.to(modalEl, {
        opacity: 0,
        duration: 0.5
    });
    currentModalIndex = -1;
}

function updateModal(content) {
    const modalEl = document.querySelector('.visual-modal');
    gsap.to(modalEl, {
        opacity: 0,
        duration: 0.3,
        onComplete: () => {
            modalEl.querySelector('.modal-content').textContent = content;
            gsap.to(modalEl, {
                opacity: 1,
                duration: 0.5
            });
        }
    });
}

// === Кэширование изображений (прелоадинг) ===
function preloadImagesCached(pack, onProgress, onComplete) {
    imageCache = [];
    cacheLoadedCount = 0;
    const total = pack.count;

    for (let i = 1; i <= total; i++) {
        const img = new Image();
        img.src = `${pack.path}${String(i).padStart(4, '0')}.webp`;
        img.onload = () => {
            cacheLoadedCount++;
            onProgress(cacheLoadedCount / total);
            if (cacheLoadedCount === total) onComplete();
        };
        img.onerror = () => {
            // даже при ошибке считаем, чтобы не зависало
            cacheLoadedCount++;
            if (cacheLoadedCount === total) onComplete();
        };
        imageCache.push(img);
    }
}

// === Рендер по кэшу ===
function render() {
    if (!isAnimating) return;

    currentProgress += (targetProgress - currentProgress) * 0.1;

    const pack = packs[activePackIndex];
    const frameIndex = Math.min(pack.count - 1, Math.floor(currentProgress * pack.count));

    // Используем картинку из кэша
    if (imageCache[frameIndex]) {
        image.src = imageCache[frameIndex].src;
    }

    // Работа с модалями
    let newModalIndex = -1;
    for (let i = 0; i < pack.modals.length; i++) {
        if (frameIndex >= pack.modals[i].frame) newModalIndex = i;
    }

    if (newModalIndex !== currentModalIndex && newModalIndex !== -1) {
        updateModal(pack.modals[newModalIndex].content);
        currentModalIndex = newModalIndex;
    } else if (newModalIndex === -1 && currentModalIndex !== -1) {
        gsap.to(document.querySelector('.visual-modal'), {
            opacity: 0,
            duration: 0.5
        });
        currentModalIndex = -1;
    }

    requestAnimationFrame(render);
}

function onWheel(e) {
    if (!isAnimating) return;
    e.preventDefault();
    targetProgress += e.deltaY * 0.00013;
    targetProgress = Math.min(1, Math.max(0, targetProgress));
}

function onTouchStart(e) {
    if (!isAnimating) return;
    if (e.touches ? .length) touchStartY = e.touches[0].clientY;
}

function onTouchMove(e) {
    if (!isAnimating || touchStartY === null) return;
    e.preventDefault();
    const delta = touchStartY - e.touches[0].clientY;
    touchStartY = e.touches[0].clientY;
    targetProgress += delta * 0.0015;
    targetProgress = Math.min(1, Math.max(0, targetProgress));
}

function stopAnimation() {
    if (!isAnimating) return;
    isAnimating = false;
    lenis.start();
    window.removeEventListener('wheel', onWheel);
    window.removeEventListener('touchstart', onTouchStart);
    window.removeEventListener('touchmove', onTouchMove);
}

function loadPackAndStartScroll(pack) {
    const hintEl = document.querySelector('.visual-hint');
    hintEl ? .classList.add('show');

    window.addEventListener('wheel', () => hintEl.classList.remove('show'), {
        once: true
    });
    setTimeout(() => hintEl.classList.remove('show'), 6000);

    lenis.stop();
    isAnimating = true;
    currentModalIndex = -1;

    window.addEventListener('wheel', onWheel, {
        passive: false
    });
    window.addEventListener('touchstart', onTouchStart, {
        passive: false
    });
    window.addEventListener('touchmove', onTouchMove, {
        passive: false
    });

    document.querySelector('.visual').scrollIntoView({
        behavior: 'smooth'
    });

    requestAnimationFrame(render);
}

function startVisualisation(pack) {
    // === Сразу скроллим к верху visual ===
    document.querySelector('.visual') ? .scrollIntoView({
        behavior: 'smooth'
    });

    // Остановить скроллинг Lenis сразу
    lenis.stop();

    // Показать прелоадер
    document.querySelector('.loader-img') ? .classList.remove('hidden');

    preloadImagesCached(pack, progress => {
        document.querySelector('.progress-img').textContent = `${Math.round(progress * 100)}%`;
    }, () => {
        document.querySelector('.loader-img') ? .classList.add('hidden');
        visualWrapper ? .classList.add('disable-visual');

        gsap.to('.header', {
            opacity: 0,
            pointerEvents: 'none',
            duration: .5
        });
        gsap.to('.visual__inside-title span', {
            y: '100%',
            duration: 1.2,
            ease: 'power4.inOut'
        });
        gsap.to('.visual-canvas', {
            width: window.innerWidth,
            height: window.innerHeight,
            duration: 1.8,
            delay: .1,
            ease: 'power4.inOut',
            onComplete: () => {
                gsap.to('.visual-back', {
                    opacity: 1,
                    pointerEvents: 'auto',
                    duration: .5
                });
                gsap.to('.visual-modal', {
                    opacity: 1,
                    pointerEvents: 'auto',
                    duration: .5
                });
            }
        });

        loadPackAndStartScroll(pack);
    });
}

// === EVENTS ===

btnPrev ? .addEventListener('click', () => {
    if (btnPrev.style.pointerEvents === 'none') return; // уже заблокировано
    toggleNavButtons(true); // 🔒 сразу
    stopAnimation();
    activePackIndex = (activePackIndex - 1 + packs.length) % packs.length;
    updatePreview();
    updateTitle(); // кнопки откроются внутри
    targetProgress = currentProgress = 0;
});

btnNext ? .addEventListener('click', () => {
    if (btnNext.style.pointerEvents === 'none') return;
    toggleNavButtons(true); // 🔒 сразу
    stopAnimation();
    activePackIndex = (activePackIndex + 1) % packs.length;
    updatePreview();
    updateTitle();
    targetProgress = currentProgress = 0;
});

// === Step Inside (multi-page)
if (isMultiPage) {
    document.querySelector('.step-inside') ? .addEventListener('click', () => {
        const pack = packs[activePackIndex];
        lenis.stop();
        gsap.to('.visual-btn-prev', {
            opacity: 0,
            pointerEvents: 'none',
            duration: .3
        });
        gsap.to('.visual-btn-next', {
            opacity: 0,
            pointerEvents: 'none',
            duration: .3
        });
        gsap.to('.step-inside', {
            opacity: 0,
            pointerEvents: 'none',
            duration: .3
        });

        startVisualisation(pack);
    });
}

let visualisationBtn = document.querySelector('.visualisation-btn');

// === View 3D (single page)
if (isSinglePage) {
    document.querySelector('.visualisation-btn') ? .addEventListener('click', () => {
        const pack = packs[0];
        startVisualisation(pack);
        lenis.stop();
        gsap.to(visualisationBtn, {
            opacity: 0,
            pointerEvents: 'none',
            duration: 1
        });
    });
}

// === Back Button ===
document.querySelector('.visual-back') ? .addEventListener('click', () => {
    stopAnimation();

    document.querySelector('.visual-hint') ? .classList.remove('show');

    gsap.to('.visual-back', {
        opacity: 0,
        pointerEvents: 'none',
        duration: 1
    });

    gsap.to('.visual-canvas', {
        width: window.innerWidth > 600 ? '1400rem' : '90%',
        height: window.innerWidth > 600 ? '630rem' : '300px',
        duration: 1.8,
        ease: 'power4.inOut'
    });
    gsap.to(visualisationBtn, {
        opacity: 1,
        pointerEvents: 'auto',
        delay: 1,
        duration: 1
    });
    gsap.to('.header', {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 1,
        delay: 1
    });
    gsap.to('.visual-btn', {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 1,
        delay: 1
    });
    gsap.to('.step-inside', {
        opacity: 1,
        pointerEvents: 'auto',
        duration: 1,
        delay: 1
    });
    gsap.to('.visual__inside-title span', {
        y: '0%',
        duration: 1.2,
        delay: 1,
        ease: 'power4.inOut'
    });
    gsap.to('.visual-modal', {
        opacity: 0,
        pointerEvents: 'none',
        duration: .5
    });
});

// === Init preview
updatePreview();