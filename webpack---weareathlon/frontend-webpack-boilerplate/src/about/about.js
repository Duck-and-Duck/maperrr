import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';
import Swiper from 'swiper';
import 'swiper/css';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    const blocks = document.querySelectorAll('.about-approach__block');
    const team = document.querySelector('.team');
    const teamBlockImg = document.querySelectorAll('.team-block__img');
    const blocksTeam = document.querySelectorAll('.team-block');

    blocks.forEach((block) => {
        ScrollTrigger.create({
            trigger: block,
            start: 'top 30%',
            end: 'bottom center',
            scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
            onEnter: () => {
                blocks.forEach((el) =>
                    el.classList.remove('about-approach__block-active')
                );
                block.classList.add('about-approach__block-active');
            },
            onEnterBack: () => {
                blocks.forEach((el) =>
                    el.classList.remove('about-approach__block-active')
                );
                block.classList.add('about-approach__block-active');
            },
        });
    });

    if (window.innerWidth < 768 && team) {
        blocksTeam.forEach((e) => {
            e.classList.remove('team-block-active')
        })

        document
            .querySelector('.team__wrapper-content')
            .classList.add('swiper-wrapper');

        const teamBlock = document
            .querySelectorAll('.team-block')
            .forEach((e) => e.classList.add('swiper-slide'));

        const swiper = new Swiper('.team-swiper', {
            loop: true,
            slidesPerView: 1,
            spaceBetween: 20,
            // speed: 1500,
            on: {
                init: function() {
                    // Перейти к последнему слайду после инициализации
                    this.slideTo(this.slides.length - 1, 0); // 0 - без анимации
                },
            },
        });
    }

    if (window.innerWidth > 768) {

        function removeActiveClass() {
            blocksTeam.forEach((b) => b.classList.remove('team-block-active'));
        }

        blocksTeam.forEach((block) => {
            block.addEventListener('mouseenter', () => {
                removeActiveClass();
                block.classList.add('team-block-active');
            });
        });
    }
});