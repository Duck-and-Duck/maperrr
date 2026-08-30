import * as THREE from 'three';
import {
    gsap
} from 'gsap';
import {
    ScrollTrigger
} from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

window.addEventListener('load', () => {
    if (window.innerWidth > 768) {
        const container = document.getElementById('planet');

        if (container) {
            // Сцена
            const scene = new THREE.Scene();
            scene.background = new THREE.Color(0xffffff);
            scene.fog = new THREE.Fog(0xffffff, 0.1, 0.7);

            // Камера
            const camera = new THREE.PerspectiveCamera(
                60,
                container.clientWidth / container.clientHeight,
                0.1,
                1000
            );

            // Базовая позиция камеры
            const baseCameraPosition = new THREE.Vector3(0.5, 0.8, 0.8);
            camera.position.copy(baseCameraPosition);
            camera.lookAt(scene.position);

            // Рендерер
            const renderer = new THREE.WebGLRenderer({
                antialias: true
            });
            renderer.setSize(container.clientWidth, container.clientHeight);
            renderer.setPixelRatio(window.devicePixelRatio);
            container.appendChild(renderer.domElement);

            // Группа планеты
            const planetGroup = new THREE.Group();
            scene.add(planetGroup);
            const planetGroupSecond = new THREE.Group();
            scene.add(planetGroupSecond);

            // Геометрия сферы
            const geometry = new THREE.SphereGeometry(1, 64, 64);

            // Материал планеты
            const material = new THREE.MeshStandardMaterial({
                color: 0xdde5f0,
                roughness: 1,
                metalness: 0.3,
            });
            const planet = new THREE.Mesh(geometry, material);

            planetGroup.add(planet);

            planetGroupSecond.add(planetGroup);
            planetGroupSecond.position.set(0, -0.9, 0.8);
            planetGroupSecond.rotation.set(-0.5, -1.5, 0.3);

            // Вайрфрейм
            const wireframeMaterial = new THREE.MeshBasicMaterial({
                color: 0x000000,
                wireframe: true,
            });
            const wireframe = new THREE.Mesh(geometry, wireframeMaterial);
            planetGroup.add(wireframe);

            // Добавляем точки на вершины
            const dotGeometry = new THREE.SphereGeometry(0.0015, 8, 8);
            const dotMaterial = new THREE.MeshBasicMaterial({
                color: 0x000000
            });
            const uniqueVertices = new Set();

            const pos = geometry.attributes.position.array;
            for (let i = 0; i < pos.length; i += 3) {
                const x = pos[i];
                const y = pos[i + 1];
                const z = pos[i + 2];
                const key = `${x.toFixed(5)}_${y.toFixed(5)}_${z.toFixed(5)}`;

                if (!uniqueVertices.has(key)) {
                    uniqueVertices.add(key);
                    const dot = new THREE.Mesh(dotGeometry, dotMaterial);
                    dot.position.set(x, y, z);
                    planetGroup.add(dot);
                }
            }

            // Свет
            const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
            scene.add(ambientLight);

            // Управление мышью
            let targetX = 0;
            let targetY = 0;

            container.addEventListener('mousemove', (e) => {
                const {
                    innerWidth,
                    innerHeight
                } = window;
                const x = (e.clientX / innerWidth - 0.5) * 2;
                const y = (e.clientY / innerHeight - 0.5) * 2;

                targetX = x * 0.03; // управление шириной
                targetY = y * 0.02; // управление высотой
            });

            setTimeout(() => {
                gsap.to(planetGroupSecond.position, {
                    y: -0.4,
                    ease: 'power4.inOut',
                    duration: 4,
                    scrollTrigger: {
                        trigger: '.form',
                        start: '-20% 0%',
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                });

                gsap.to(planetGroupSecond.rotation, {
                    y: 0,
                    ease: 'power4.inOut',
                    duration: 4,
                    scrollTrigger: {
                        trigger: '.form',
                        start: '-20% 0%',
                        scroller: window.innerWidth < 1100 ? '.scroll-container' : null,
                    },
                });
            }, 500);

            setTimeout(() => {
                ScrollTrigger.refresh();
            }, 500); // дашь ScrollTrigger время на осознание DOM

            // Анимация
            const animate = () => {
                requestAnimationFrame(animate);

                planetGroup.rotation.y += 0.0002;

                gsap.to(camera.position, {
                    x: baseCameraPosition.x - targetX,
                    y: baseCameraPosition.y + targetY,
                    z: baseCameraPosition.z,
                    duration: 1,
                    ease: 'power2.out',
                    overwrite: true,
                });

                camera.lookAt(scene.position);

                renderer.render(scene, camera);
            };

            animate();

            // Resize
            window.addEventListener('resize', () => {
                camera.aspect = container.clientWidth / container.clientHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(container.clientWidth, container.clientHeight);
            });
        }
    }
});