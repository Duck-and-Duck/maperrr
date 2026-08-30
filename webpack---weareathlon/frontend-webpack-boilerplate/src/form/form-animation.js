import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    const get = document.querySelector('.get');

    if (get) {
        gsap.fromTo(
            '.get', {
                x: '-145%'
            }, {
                x: 0,
                ease: 'power4.inOut',
                duration: 1.5,
                scrollTrigger: {
                    trigger: '.form',
                    start: 'top 40%',
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );

        gsap.fromTo(
            '.lets', {
                y: '100%'
            }, {
                y: 0,
                delay: 0.35,
                ease: 'power4.inOut',
                duration: 1.5,
                scrollTrigger: {
                    trigger: '.form',
                    start: 'top 40%',
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
            }
        );
    }
});