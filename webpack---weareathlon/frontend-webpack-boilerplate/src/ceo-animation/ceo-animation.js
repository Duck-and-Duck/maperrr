import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    const ceo = document.querySelector('.ceo');

    if (ceo) {
        gsap.fromTo(
            '.ceo-img', {
                scale: 0.8
            }, {
                scale: 1,
                ease: 'power3.out',
                scrollTrigger: {
                    trigger: '.ceo-img',
                    start: 'top 80%',
                    scrub: 1.2,
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );

        if (window.innerWidth > 768) {
            // Первый параграф — влево
            gsap.fromTo(
                '.ceo-top .ceo-left', {
                    x: 0
                }, {
                    x: window.innerWidth > 1100 ? '-145%' : '-80%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2, // делает движение плавным и связанным со скроллом
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            // Второй параграф — вправо
            gsap.fromTo(
                '.ceo-top .ceo-right', {
                    x: 0
                }, {
                    x: window.innerWidth > 1100 ? '195%' : '100%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            // Первый параграф — влево
            gsap.fromTo(
                '.ceo-middle .ceo-left', {
                    x: 0
                }, {
                    x: '-35%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2, // делает движение плавным и связанным со скроллом
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            // Второй параграф — вправо
            gsap.fromTo(
                '.ceo-middle .ceo-right', {
                    x: 0
                }, {
                    x: '120%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            gsap.fromTo(
                '.ceo-anim-top', {
                    x: -150
                }, {
                    x: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-bottom',
                        start: 'top 100%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            gsap.fromTo(
                '.ceo-anim-middle', {
                    x: -150
                }, {
                    x: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-bottom',
                        start: 'top 120%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            gsap.fromTo(
                '.ceo-anim-bottom', {
                    x: -150
                }, {
                    x: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-bottom',
                        start: 'top 140%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );
        } else {
            // Первый параграф — влево
            gsap.fromTo(
                '.ceo-top .ceo-left', {
                    x: '130%'
                }, {
                    x: '0%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2, // делает движение плавным и связанным со скроллом
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            // Второй параграф — вправо
            gsap.fromTo(
                '.ceo-top .ceo-right', {
                    x: '150%'
                }, {
                    x: '0%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            // Первый параграф — влево
            gsap.fromTo(
                '.ceo-middle .ceo-left', {
                    x: '-130%'
                }, {
                    x: '-40%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2, // делает движение плавным и связанным со скроллом
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            // Второй параграф — вправо
            gsap.fromTo(
                '.ceo-middle .ceo-right', {
                    x: '-150%'
                }, {
                    x: '0%',
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-text',
                        start: 'top 80%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            gsap.fromTo(
                '.ceo-anim-top', {
                    x: -50
                }, {
                    x: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-bottom',
                        start: 'top 100%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            gsap.fromTo(
                '.ceo-anim-middle', {
                    x: -50
                }, {
                    x: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-bottom',
                        start: 'top 120%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );

            gsap.fromTo(
                '.ceo-anim-bottom', {
                    x: -50
                }, {
                    x: 0,
                    ease: 'power3.out',
                    scrollTrigger: {
                        trigger: '.ceo-bottom',
                        start: 'top 140%',
                        scrub: 1.2,
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                }
            );
        }
    }
});