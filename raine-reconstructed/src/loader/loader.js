import {
    gsap
} from 'gsap';
import lenis from '../lenis-scroll/lenis';

const squares = document.querySelectorAll('.square-loader');
const loaderNumbers = document.querySelector('.loader-numbers');
const loaderCount = document.querySelector('.loader-count');
const loaderWrapper = document.querySelector('.loader');
const scrollContainer = document.querySelector('.scroll-container');

// Проверка: первый визит или обновление страницы
const isReload =
    performance.navigation.type === performance.navigation.TYPE_RELOAD ||
    performance.getEntriesByType('navigation')[0] ? .type === 'reload';

const isFirstVisit =
    document.referrer === '' ||
    !document.referrer.startsWith(window.location.origin);

const shouldShowLoader = isFirstVisit || isReload;

if (shouldShowLoader) {
    lenis.stop();

    const tl = gsap.timeline({
        defaults: {
            ease: 'power2.out'
        }
    });

    // Анимация квадратов с 20rem к 0
    tl.to(squares[0], {
        top: '0rem',
        left: '0rem',
        duration: 1,
        delay: 0.9
    }, 0);
    tl.to(squares[1], {
        top: '0rem',
        right: '0rem',
        duration: 1,
        delay: 0.9
    }, 0);
    tl.to(
        squares[2], {
            bottom: '0rem',
            left: '0rem',
            duration: 1,
            delay: 0.9
        },
        0
    );
    tl.to(
        squares[3], {
            bottom: '0rem',
            right: '0rem',
            duration: 1,
            delay: 0.9
        },
        0
    );

    // Анимация появления чисел (вылет вверх)
    tl.to(
        '.loader-numbers', {
            y: '0%',
            ease: 'power4.out',
            delay: window.innerWidth > 1100 ? 1.1 : 2,
            duration: 1.2,
        },
        0
    );

    // Счётчик от 0 до 100
    let countCompleted = false;

    tl.fromTo(
        loaderNumbers, {
            innerText: 0
        }, {
            innerText: 100,
            duration: 7,
            delay: 0.5,
            snap: {
                innerText: 1
            },
            ease: 'power4.out',
            onUpdate: function() {
                const value = Math.round(this.targets()[0].innerText);
                loaderNumbers.textContent = `${value}`;

                if (value === 100 && !countCompleted) {
                    countCompleted = true;

                    gsap.to('.loader-numbers', {
                        y: '100%',
                        // delay: 0.5,
                        ease: 'power4.inOut',
                        duration: 1.2,
                        onComplete() {
                            lenis.start();
                            if (window.innerWidth < 1100) {
                                scrollContainer.style.overflowY = 'auto';
                            }
                        },
                    });

                    gsap.to('.header, section, .footer', {
                        opacity: 1,
                        pointerEvents: 'auto',
                        delay: .8,
                        ease: 'power4.inOut',
                        duration: 0.9,
                    });

                    // Активация .hero__grid-cell
                    const gridCells = gsap.utils.toArray('.hero__grid-cell');
                    gridCells.forEach((cell, index) => {
                        gsap.delayedCall(1 + index * 0.1, () => {
                            cell.classList.add('hero__grid-cell-active');
                        });
                    });

                    // Активация experience-line
                    gsap.delayedCall(1, () => {
                        const experienceSection = document.querySelector('.experience');
                        if (experienceSection && window.innerWidth > 1100) {
                            experienceSection.classList.add('experience-line');
                        }
                    });
                }
            },
        },
        0
    );

    // Линия загрузки
    tl.to(
        loaderCount, {
            width: '95%',
            duration: 3,
            delay: 1,
            ease: 'power4.inOut',
            onComplete: function() {
                squares.forEach((e) => e.classList.add('squares-loader-dis'));
            },
        },
        0
    );

    tl.fromTo(
        '.innovative-word, .architecture-word, .design-word, .timeless-word', {
            opacity: '0'
        }, {
            opacity: 1,
            duration: 1.3,
            delay: 2,
            ease: 'power4.inOut'
        },
        0
    );

    // Анимация слов
    tl.fromTo(
        '.innovative-word', {
            x: window.innerWidth > 1100 ? '-60%' : '0%'
        }, {
            x: 0,
            duration: 1.3,
            delay: 3.8,
            ease: 'power4.inOut'
        },
        0
    );
    tl.fromTo(
        '.innovative-word', {
            y: '-100%'
        }, {
            y: 0,
            duration: 1.3,
            delay: 4.6,
            ease: 'power4.inOut'
        },
        0
    );
    tl.fromTo(
        '.design-word', {
            y: window.innerWidth > 1100 ? '100%' : '0%',
            x: window.innerWidth > 1100 ? '0%' : '-40%',
        }, {
            y: 0,
            duration: 1.3,
            delay: 3,
            ease: 'power4.inOut',
            x: 0,
            duration: 1.3,
            delay: 3,
            ease: 'power4.inOut',
        },
        0
    );
    tl.fromTo(
        '.timeless-word', {
            x: window.innerWidth > 1100 ? '100%' : '45%'
        }, {
            x: 0,
            duration: 1.3,
            delay: 3.7,
            ease: 'power4.inOut'
        },
        0
    );
    tl.fromTo(
        '.timeless-word', {
            y: window.innerWidth > 1100 ? '-100%' : '0%'
        }, {
            y: 0,
            duration: 1.3,
            delay: 4.6,
            ease: 'power4.inOut'
        },
        0
    );
    tl.fromTo(
        '.architecture-word', {
            x: window.innerWidth > 1100 ? '-60%' : '0%'
        }, {
            x: 0,
            duration: 1.5,
            delay: 3.2,
            ease: 'power4.inOut'
        },
        0
    );
} else {
    // Без лоадера — сразу показать контент
    loaderWrapper.style.display = 'none';

    if (window.innerWidth < 1100) {
        scrollContainer.style.overflowY = 'auto';
    }

    gsap.to('.header, section, .footer', {
        opacity: 1,
        pointerEvents: 'auto',
        delay: .8,
        ease: 'power4.inOut',
        duration: 0.9,
    });

    // Активация .hero__grid-cell
    const gridCells = gsap.utils.toArray('.hero__grid-cell');
    gridCells.forEach((cell, index) => {
        gsap.delayedCall(0 + index * 0.1, () => {
            cell.classList.add('hero__grid-cell-active');
        });
    });

    // Активация experience-line
    gsap.delayedCall(0, () => {
        const experienceSection = document.querySelector('.experience');
        if (experienceSection && window.innerWidth > 1100) {
            experienceSection.classList.add('experience-line');
        }
    });

    gsap.to(
        '.innovative-word, .architecture-word, .design-word, .timeless-word', {
            opacity: '1'
        }
    );

    document.querySelector('.header').style.opacity = 1;
    document.querySelector('.footer').style.opacity = 1;
    document.querySelectorAll('section').forEach((s) => {
        s.style.opacity = 1;
    });

    lenis.start();
}