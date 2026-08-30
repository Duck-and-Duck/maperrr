import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    const stats = document.querySelector('.stats');

    if (stats) {
        gsap.fromTo(
            '.design', {
                x: window.innerWidth > 1100 ? '40%' : '45%'
            }, {
                x: 0,
                delay: 0.5,
                ease: 'power4.inOut',
                duration: 1,
                scrollTrigger: {
                    trigger: '.stats__title',
                    start: 'top 40%',
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );

        gsap.fromTo(
            '.and', {
                y: '-100%'
            }, {
                y: 0,
                delay: 0.2,
                ease: 'power4.inOut',
                duration: 1,
                scrollTrigger: {
                    trigger: '.stats__title',
                    start: 'top 40%',
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );

        gsap.fromTo(
            '.building', {
                x: '0%'
            }, {
                x: 0,
                ease: 'power4.inOut',
                duration: 1,
                scrollTrigger: {
                    trigger: '.stats__title',
                    start: 'top 40%',
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );

        gsap.to('.two-first', {
            y: '100%',
            ease: 'power4.inOut',
            duration: 1.3,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.four-first', {
            y: '100%',
            ease: 'power4.inOut',
            delay: 0.1,
            duration: 1.3,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.three-first', {
            y: '0%',
            ease: 'power4.inOut',
            duration: 1.3,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.five-first', {
            y: '0%',
            ease: 'power4.inOut',
            delay: 0.1,
            duration: 1.3,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.seven-second', {
            y: '100%',
            ease: 'power4.inOut',
            duration: 2,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.eight-second', {
            y: '0%',
            ease: 'power4.inOut',
            duration: 2,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.one-third', {
            y: '100%',
            ease: 'power4.inOut',
            duration: 1.5,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.two-third', {
            y: '0%',
            ease: 'power4.inOut',
            duration: 1.5,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.four-third', {
            y: '100%',
            ease: 'power4.inOut',
            duration: 1.5,
            delay: 0.1,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.five-third', {
            y: '0%',
            ease: 'power4.inOut',
            duration: 1.5,
            delay: 0.1,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.six-third', {
            y: '100%',
            ease: 'power4.inOut',
            duration: 1.5,
            delay: 0.2,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });

        gsap.to('.seven-third', {
            y: '0%',
            ease: 'power4.inOut',
            duration: 1.5,
            delay: 0.2,
            scrollTrigger: {
                trigger: '.stats__grid',
                start: 'top 40%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            },
        });
    }
});