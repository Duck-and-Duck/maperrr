/* eslint-disable */
import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

// =============== STYLE ===============
import './styles/index.scss';
import './styles/Contact/contact.scss';
import './styles/About/about.scss';
import './styles/404/404.scss';
import './styles/case/case.scss';
import './styles/portfolio/portfolio.scss';
import './styles/visualisation/visualisation.scss';
// =============== STYLE ===============

import './lenis-scroll/lenis.js';
import './form/form-canvas.js';
import './text-animation/text-animation.js';
import './main-square/main-square.js';
import './ceo-animation/ceo-animation.js';
import './designBuilding-animation/designBuilding-animation.js';
import './services-animation/services-animation.js';
import './form/form-animation.js';
import './Hero-header/header-animation.js';
import './swiper/projects-slider.js';
import './loader/loader.js';
import './visualisation/visualisation.js';

// =============== PAGES ===============
import './about/about.js';
import './case/case.js';
import './portfolio/portfolio.js';
import {
    initCustomCursor
} from './case/case.js';
// =============== PAGES ===============

// =============== ADVANTAGES ===============
const advantageBlocks = document.querySelectorAll('.advantages-block');

const observer = new IntersectionObserver(
    (entries) => {
        entries.forEach((entry) => {
            if (entry.isIntersecting) {
                const block = entry.target;
                block.classList.add('advantages-block-active');

                // Запустить анимацию внутри блока
                const textBlock = block.querySelector('.text-block');
                if (textBlock) {
                    applyAnimations(); // применит только если .advantages-block-active
                }
            }
        });
    }, {
        threshold: 1, // половина блока в зоне видимости
    }
);

advantageBlocks.forEach((block) => observer.observe(block));
// =============== ADVANTAGES ===============

const hero = document.querySelector('.hero');
const contact = document.querySelector('.contact');
const about = document.querySelector('.about');
const caseSection = document.querySelector('.case-top');

window.addEventListener('load', () => {
    initCustomCursor(['.prev-case', '.next-case', '.projects-block']);

    if (hero || contact || about || caseSection) {
        gsap.fromTo(
            '.parallax-image', {
                yPercent: -12,
                ease: 'none'
            }, {
                yPercent: 12,
                ease: 'none',
                scrollTrigger: {
                    trigger: '.parallax-container',
                    scrub: true,
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );
    }

    // =============== PROJECT SHOWCASE ===============

    let projectShowcase = document.querySelector('.project-showcase');

    if (projectShowcase) {
        if (window.innerWidth > 768) {
            const projects = document.querySelectorAll('.project');
            const metas = document.querySelectorAll('.project-meta');
            const descriptions = document.querySelectorAll('.project-description');
            const cwWr = document.querySelector('.cw-wr');
            const scroller = window.innerWidth < 1100 ? '.scroll-container' : null;

            let currentIndex = 0;
            const positions = ['-33.5%', '0%']; // позиции для второго и третьего проектов

            // Показываем начальное описание (первое)
            gsap.set([metas[0], descriptions[0]], {
                opacity: 1,
                display: 'block'
            });

            // Добавляем scrollTrigger для второго и третьего проектов
            projects.forEach((project, index) => {
                if (index === 0) {
                    // Добавляем ScrollTrigger для возврата к первому
                    ScrollTrigger.create({
                        trigger: project,
                        start: window.innerWidth > 1300 ? '-20% center' : '15% 40%',
                        end: 'bottom center',
                        scroller: scroller,
                        onEnterBack: () => switchMeta(0),
                    });
                    return;
                }

                const tl = gsap.timeline({
                    scrollTrigger: {
                        trigger: project,
                        start: window.innerWidth > 1300 ? '-20% center' : '15% 40%',
                        end: 'bottom center',

                        scrub: 1,
                        scroller: scroller,
                        onEnter: () => switchMeta(index),
                        onEnterBack: () => switchMeta(index),
                    }
                });

                tl.to(cwWr, {
                    y: positions[index - 1],
                    ease: 'none',
                });

                tl.to({}, {
                    duration: 0.3
                }); // пауза
            });

            function switchMeta(newIndex) {
                if (newIndex === currentIndex || newIndex >= metas.length) return;

                gsap.killTweensOf([
                    metas[currentIndex],
                    descriptions[currentIndex],
                    metas[newIndex],
                    descriptions[newIndex],
                ]);

                // Прячем текущие
                gsap.to([metas[currentIndex], descriptions[currentIndex]], {
                    opacity: 0,
                    display: 'none',
                    duration: 0.4,
                });

                // Показываем новые
                gsap.to([metas[newIndex], descriptions[newIndex]], {
                    opacity: 1,
                    display: 'block',
                    delay: 0.5,
                    duration: 0.4,
                });

                currentIndex = newIndex;
            }
        }

    }
});

// =============== PROJECT SHOWCASE ===============

// =============== PAGES ANIMATION ===============
window.addEventListener('DOMContentLoaded', () => {
    const scrollContainer = document.querySelector('.scroll-container');
    const links = document.querySelectorAll('a');

    requestAnimationFrame(() => {
        scrollContainer.classList.add('loaded');
    });



    links.forEach((link) => {
        const href = link.getAttribute('href');
        const isInternal = link.hostname === location.hostname;

        if (!href ||
            href.startsWith('mailto:') ||
            href.startsWith('tel:') ||
            !isInternal
        )
            return;

        link.addEventListener('click', function(e) {
            const hasHash = href.includes('#');
            const [path, hash] = href.split('#');

            const isSamePage = path === window.location.pathname;

            if (!isSamePage) {
                // gsap.to(
                //   'section',
                //   {
                //     yPercent: '8%',
                //     duration: 1.3,
                //     ease: 'power4.inOut',

                //   }
                // );

                gsap.fromTo(
                    '.page-transition', {
                        y: '-100%'
                    }, {
                        y: '100%',
                        duration: 1.5,
                        ease: 'power4.inOut',

                    }
                );

                gsap.fromTo(
                    '.page-transition-second', {
                        y: '-100%'
                    }, {
                        y: '100%',
                        delay: .1,
                        duration: 1.5,
                        ease: 'power4.inOut',

                    }
                );

                gsap.fromTo(
                    'section', {
                        opacity: 1
                    }, {
                        opacity: 0,
                        delay: .4,
                        duration: .5,
                        ease: 'power4.inOut',

                    }
                );
            }

            // Если ссылка на эту же страницу и есть якорь
            if (isSamePage && hash) {
                e.preventDefault();
                const target = document.querySelector(`#${hash}`);

                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
                return;
            }

            // Если внешняя или обычная внутренняя ссылка
            e.preventDefault();

            if (hasHash && hash) {
                sessionStorage.setItem('scrollToHash', `#${hash}`);
            } else {
                sessionStorage.removeItem('scrollToHash');
            }

            scrollContainer.classList.remove('loaded');
            scrollContainer.classList.add('fade-out');

            setTimeout(() => {
                window.location.href = href;

            }, 1350);
        });
    });
});
// =============== PAGES ANIMATION ===============