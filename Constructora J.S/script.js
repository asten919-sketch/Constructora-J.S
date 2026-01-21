document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Control del Header al hacer Scroll
    const header = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // 2. Animación de "Revelar" elementos al bajar
    const revealElements = () => {
        const reveals = document.querySelectorAll('.reveal');
        reveals.forEach(el => {
            const windowHeight = window.innerHeight;
            const elementTop = el.getBoundingClientRect().top;
            const elementVisible = 100;
            
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('active');
            }
        });
    };

    window.addEventListener('scroll', revealElements);

    // 3. Contador de Estadísticas Animado
    const stats = document.querySelectorAll('.stat-number');
    let started = false;

    const startCounter = () => {
        stats.forEach(stat => {
            const target = parseInt(stat.getAttribute('data-target'));
            let count = 0;
            const speed = target / 50; // Velocidad proporcional al número

            const updateCount = () => {
                if (count < target) {
                    count += Math.ceil(speed);
                    stat.innerText = count > target ? target + "+" : count + "+";
                    setTimeout(updateCount, 40);
                }
            };
            updateCount();
        });
    };

    // Detectar cuando el usuario llega a la sección de estadísticas
    window.addEventListener('scroll', () => {
        const statsSection = document.querySelector('.stats-section');
        if (statsSection) {
            const pos = statsSection.getBoundingClientRect().top;
            if (pos < window.innerHeight && !started) {
                startCounter();
                started = true;
            }
        }
    });

    // 4. Suavizado de enlaces internos (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
});