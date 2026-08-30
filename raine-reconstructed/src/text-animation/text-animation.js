import SplitType from 'split-type';
import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    let splitInstance;

    function updateSplit() {
        if (splitInstance) splitInstance.revert();

        splitInstance = new SplitType('.text-block p, .text-block h3', {
            types: 'lines',
            lineClass: 'line',
        });

        document.querySelectorAll('.line').forEach((line) => {
            const inner = document.createElement('span');
            inner.classList.add('line-inner');
            inner.innerHTML = line.innerHTML;
            line.innerHTML = '';
            line.appendChild(inner);
        });
    }

    function applyAnimations() {
        gsap.utils.toArray('.text-block').forEach((el) => {
            const lines = el.querySelectorAll('.line-inner');

            if (
                el.closest('.advantages') ||
                el.closest('.about') ||
                el.closest('.case-top') ||
                el.closest('.portfolio')
            ) {
                // Анимация внутри .advantages запускается только при наличии класса
                if (
                    el
                    .closest('.advantages-block') ?
                    .classList.contains('advantages-block-active')
                ) {
                    if (!el.classList.contains('animated')) {
                        el.classList.add('animated');
                        gsap.fromTo(
                            lines, {
                                yPercent: -100
                            }, {
                                yPercent: 0,
                                stagger: 0.1,
                                duration: 1,
                                delay: .5,
                                ease: 'power4.out',
                            }
                        );
                    }
                }
            } else {
                // Все остальные блоки — через ScrollTrigger
                gsap.fromTo(
                    lines, {
                        yPercent: -100
                    }, {
                        yPercent: 0,
                        stagger: 0.1,
                        duration: 1,
                        ease: 'power4.out',
                        scrollTrigger: {
                            trigger: el,
                            start: window.innerWidth > 1100 ? 'top 100%' : 'top 70%',
                            toggleActions: 'play none none reverse',
                            scrub: true,
                            scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                        },
                    }
                );
            }
        });
    }

    // Запуск при загрузке
    updateSplit();
    applyAnimations();

    // Перезапуск при ресайзе
    window.addEventListener('resize', () => {
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
        updateSplit();
        applyAnimations();
    });

    ScrollTrigger.refresh();
});