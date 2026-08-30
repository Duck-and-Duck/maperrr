import lenis from '../lenis-scroll/lenis';

window.addEventListener('load', () => {
    const filters = document.querySelectorAll('.filter-item');
    const groups = document.querySelectorAll('.projects-group');
    const wrapper = document.querySelector('.projects-wrap');
    let activeGroup = null;

    // Инициализация: показать первую группу
    groups.forEach((group, index) => {
        if (index === 0) {
            group.style.display = 'block';
            group.classList.add('fade-in');
            activeGroup = group;
        } else {
            group.style.display = 'none';
            group.classList.remove('fade-in');
        }
    });

    filters.forEach((filter) => {
        filter.addEventListener('click', () => {
            const category = filter.getAttribute('data-category');
            const newGroup = [...groups].find(
                (group) => group.dataset.category === category
            );

            if (!newGroup || newGroup === activeGroup) return;

            lenis.stop();
            // ⬆️ Плавный скролл к началу projects-wrap
            wrapper.scrollIntoView({
                behavior: 'smooth',
                block: 'start',
            });
            lenis.start();
            // Обновить активный фильтр
            filters.forEach((el) => el.classList.remove('active'));
            filter.classList.add('active');

            // Переключение групп
            if (activeGroup) {
                activeGroup.classList.remove('fade-in');

                setTimeout(() => {
                    activeGroup.style.display = 'none';

                    newGroup.style.display = 'block';
                    requestAnimationFrame(() => {
                        newGroup.classList.add('fade-in');
                        activeGroup = newGroup;
                    });
                }, 800); // соответствует transition: opacity 0.8s
            }
        });
    });
});