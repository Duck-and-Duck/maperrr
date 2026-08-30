import Swiper from 'swiper';
import 'swiper/css';

const projectShowcase = document.querySelector('.project-showcase');

if (window.innerWidth < 768 && projectShowcase) {
    const swiper = new Swiper('.swiper-container', {
        loop: true,
        slidesPerView: 1,
        spaceBetween: 20,
        // speed: 1500,
        on: {
            init: function() {
                updateCounter(this);
            },
            slideChange: function() {
                updateCounter(this);
            },
        },
    });

    function updateCounter(swiper) {
        const current = swiper.realIndex + 1;
        const total = swiper.slides.length;
        const percent = (current / total) * 100;

        document.querySelector('.custom-counter .current').textContent = current
            .toString()
            .padStart(2, '0');
        document.querySelector('.custom-counter .total').textContent = total
            .toString()
            .padStart(2, '0');
        document.querySelector('.custom-progress__bar').style.width = percent + '%';
    }
}