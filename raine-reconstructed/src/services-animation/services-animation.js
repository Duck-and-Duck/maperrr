import {
    gsap
} from 'gsap';

window.addEventListener('load', () => {
    const list = document.querySelector('.services-list');

    if (window.innerWidth > 1100) {
        if (list) {
            const items = list.querySelectorAll('.services-list li');
            const bg = list.querySelector('.hover-bg');

            items.forEach((item) => {
                item.addEventListener('mouseenter', () => {
                    const {
                        top,
                        height,
                        width
                    } = item.getBoundingClientRect();
                    const listTop = list.getBoundingClientRect().top;
                    const offsetTop = top - listTop;

                    // Показываем фон
                    bg.style.top = `${offsetTop}px`;
                    bg.style.height = `${height}px`;
                    bg.style.width = `${width}px`;
                    bg.style.opacity = 1;
                    bg.style.transform = 'translateX(0)';
                });
            });

            // Когда уводим курсор со списка
            list.addEventListener('mouseleave', () => {
                bg.style.transform = 'translateX(-100%)';
                bg.style.width = '0px';
            });

            const listItems = document.querySelectorAll('.services-list li');
            const blocks = document.querySelectorAll('.services__description-block');
            const servicesSection = document.querySelector('.services');
            const servicesWr = document.querySelector('.services-wr');
            const descriptionContainer = document.querySelector(
                '.services__description'
            );

            let currentBlock = null;

            // Удалить active у всех блоков
            const removeAllActive = () => {
                blocks.forEach((block) => block.classList.remove('service-active'));
                currentBlock = null;
            };

            listItems.forEach((item) => {
                const index = item.dataset.index;

                item.addEventListener('mouseenter', () => {
                    removeAllActive();
                    const targetBlock = document.querySelector(
                        `.services__description-block[data-index="${index}"]`
                    );
                    targetBlock.classList.add('service-active');
                    currentBlock = targetBlock;
                });
            });

            servicesSection.addEventListener('mousemove', (e) => {
                if (!currentBlock) return;

                const rect = servicesSection.getBoundingClientRect();
                const y = e.clientY - rect.top;

                gsap.to(currentBlock, {
                    y: y - 900, // подстройка под позицию
                    duration: 0.7,
                    ease: 'power2.out',
                });
            });

            servicesWr.addEventListener('mouseleave', () => {
                removeAllActive();
            });
        }
    }

    const isMobile = window.matchMedia('(max-width: 1100px)').matches;
    const faqItems = document.querySelectorAll('.services-list li');

    if (isMobile && list) {
        faqItems.forEach((item) => {
            item.addEventListener('click', () => {
                const isActive = item.classList.contains('faq-li-active');

                faqItems.forEach((el) => el.classList.remove('faq-li-active'));

                if (!isActive) {
                    item.classList.add('faq-li-active');
                }
            });
        });
    }

    const descriptionBlocks = document.querySelectorAll(
        '.services__description-block'
    );
    const listItems = document.querySelectorAll('.services-list > li');
    const moreBtn = document.querySelector('.services-btn');

    const visibleCount = 5;

    // Скрываем все блоки, кроме первых 5
    descriptionBlocks.forEach((block, index) => {
        if (index >= visibleCount) block.classList.add('hidden-services');
    });

    listItems.forEach((item, index) => {
        if (index >= visibleCount) item.classList.add('hidden-services');
    });

    // Показываем по клику
    moreBtn ? .addEventListener('click', () => {
        descriptionBlocks.forEach((block) =>
            block.classList.remove('hidden-services')
        );
        listItems.forEach((item) => item.classList.remove('hidden-services'));
        moreBtn.style.display = 'none';
    });
});