// customCursor.js

import {
    gsap
} from 'gsap';

const caseImgWrapper = document.querySelectorAll('.case-img__wrapper img');
const caseWrapper = document.querySelectorAll('.case-img__wrapper');

if (caseWrapper) {
    caseImgWrapper.forEach((e, i) => {
        gsap.fromTo(
            e, {
                clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)',
            }, {
                clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)',
                scrollTrigger: {
                    trigger: e,
                    start: 'top 80%',
                    end: 'bottom top',
                    toggleActions: 'play none none none',
                    scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                },
                ease: 'power4.inOut',
                duration: 2.3,
            }
        );
    });
}

export function initCustomCursor(targetSelectors = []) {
    if (window.innerWidth <= 1100) return;

    const cursor = document.querySelector('.cursor-follow');
    const cursorText = document.querySelector('.cursor-text');

    if (!cursor || !cursorText) return;

    let mouse = {
        x: 0,
        y: 0
    };
    let pos = {
        x: 0,
        y: 0
    };
    let lastX = 0;
    let rotation = 0;

    document.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    gsap.ticker.add(() => {
        const deltaX = mouse.x - lastX;
        lastX = mouse.x;

        pos.x += (mouse.x - pos.x) * 0.1;
        pos.y += (mouse.y - pos.y) * 0.1;

        rotation = gsap.utils.clamp(-10, 10, deltaX * 0.5);

        gsap.set(cursor, {
            x: pos.x - cursor.offsetWidth / 2,
            y: pos.y - cursor.offsetHeight / 2,
            rotation: rotation,
        });
    });

    const targets = document.querySelectorAll(targetSelectors.join(', '));
    targets.forEach((el) => {
        el.addEventListener('mouseenter', () => {
            if (el.classList.contains('prev-case')) {
                cursorText.textContent = 'prev';
            } else if (el.classList.contains('next-case')) {
                cursorText.textContent = 'next';
            } else if (el.classList.contains('projects-block')) {
                cursorText.textContent = 'view';
            }

            gsap.to(cursor, {
                scale: 1,
                duration: 0.3,
                ease: 'power2.out',
            });
        });

        el.addEventListener('mouseleave', () => {
            gsap.to(cursor, {
                scale: 0,
                duration: 0.3,
                ease: 'power2.in',
                onComplete: () => {
                    gsap.set(cursor, {
                        rotation: 0
                    });
                },
            });
        });
    });
}