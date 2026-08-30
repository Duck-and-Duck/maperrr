import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    const mainDescriptionSquareFirst = document.querySelector(
        '.main-description__squareFirst'
    );

    if (mainDescriptionSquareFirst) {
        gsap.to('.main-description__squareFirst', {
            top: '0%',
            left: '0%',
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: '.main-description',
                start: 'top 70%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                // toggleActions: 'play none none reverse',
            },
        });

        gsap.to('.main-description__squareSecond', {
            top: '0%',
            right: '0%',
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: '.main-description',
                start: 'top 70%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                // toggleActions: 'play none none reverse',
            },
        });

        gsap.to('.main-description__squareThird', {
            bottom: '0%',
            left: '0%',
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: '.main-description',
                start: 'top 70%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                // toggleActions: 'play none none reverse',
            },
        });

        gsap.to('.main-description__squareFour', {
            bottom: '0%',
            right: '0%',
            duration: 1.5,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: '.main-description',
                start: 'top 70%',
                scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                // toggleActions: 'play none none reverse',
            },
        });
    }
});