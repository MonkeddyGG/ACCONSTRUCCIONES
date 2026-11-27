document.addEventListener('DOMContentLoaded', () => {

    // 1. Año dinámico en el Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // 2. Efecto Scroll en el Header y Resaltado de Enlace Activo
    const header = document.getElementById('header');
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Scrollspy para menú activo
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 140;
            if (window.scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${current}`) {
                link.classList.add('active');
            }
        });
    });

    // 3. Menú Responsivo (Hamburguesa en móviles)
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');

    hamburger.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburger.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburger.classList.remove('open');
        });
    });

    // 4. Filtro de Galería de Proyectos
    const filterButtons = document.querySelectorAll('.filter-btn');
    const galleryItems = document.querySelectorAll('.gallery-item');

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            filterButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            galleryItems.forEach(item => {
                const category = item.getAttribute('data-category');
                if (filterValue === 'all' || filterValue === category) {
                    item.classList.remove('hide');
                } else {
                    item.classList.add('hide');
                }
            });
        });
    });

    // 5. Lightbox para ampliar imágenes de proyectos
    const lightboxModal = document.getElementById('lightbox-modal');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxCaption = document.getElementById('lightbox-caption');
    const lightboxClose = document.getElementById('lightbox-close');
    const triggers = document.querySelectorAll('.lightbox-trigger');

    triggers.forEach(trigger => {
        trigger.addEventListener('click', (e) => {
            const card = e.target.closest('.gallery-item');
            const img = card.querySelector('img');
            const title = card.querySelector('h4').textContent;

            lightboxImg.src = img.src;
            lightboxCaption.textContent = title;
            lightboxModal.classList.add('open');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightboxModal.classList.remove('open');
    });

    lightboxModal.addEventListener('click', (e) => {
        if (e.target === lightboxModal) {
            lightboxModal.classList.remove('open');
        }
    });

    // 6. Formulario de Cotización con envío directo a WhatsApp de AC Construcciones
    const quoteForm = document.getElementById('quote-form');
    const formFeedback = document.getElementById('form-feedback');

    quoteForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nombre = document.getElementById('nombre').value.trim();
        const telefono = document.getElementById('telefono').value.trim();
        const servicio = document.getElementById('servicio').value;
        const superficie = document.getElementById('superficie').value.trim() || 'No especificada';
        const zona = document.getElementById('zona').value.trim() || 'Chihuahua, Chih.';
        const detalles = document.getElementById('detalles').value.trim();

        // Mensaje formateado para WhatsApp (6141297896)
        const mensaje = `Hola *AC Construcciones*, solicito una cotización desde su sitio web:%0A%0A` +
            `• *Nombre:* ${nombre}%0A` +
            `• *Teléfono:* ${telefono}%0A` +
            `• *Servicio:* ${servicio}%0A` +
            `• *Superficie aprox.:* ${superficie} m²%0A` +
            `• *Zona/Colonia:* ${zona}%0A` +
            `• *Detalles:* ${detalles}`;

        const whatsappURL = `https://wa.me/526141297896?text=${mensaje}`;

        formFeedback.textContent = `¡Gracias, ${nombre}! Redirigiendo a WhatsApp para enviar tu solicitud de ${servicio}...`;
        formFeedback.className = 'form-feedback success';

        setTimeout(() => {
            window.open(whatsappURL, '_blank', 'noopener');
            quoteForm.reset();
        }, 900);
    });

    // 7. Animaciones al hacer scroll (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.12
    });

    revealElements.forEach(el => revealObserver.observe(el));
});