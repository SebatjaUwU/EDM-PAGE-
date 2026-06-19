/* ==================== INIT ==================== */
document.addEventListener('DOMContentLoaded', () => {
    AOS.init({ duration: 800, offset: 80, once: true, easing: 'ease-out' });
    initNavbar();
    initHamburger();
    initParallax();
    initCountdowns();
    initFAQ();
    initPolicyTabs();
    initForms();
    initSmoothScroll();
});

/* ==================== NAVBAR ==================== */
function initNavbar() {
    const nav = document.getElementById('navbar');
    const update = () => nav.classList.toggle('scrolled', window.scrollY > 40);
    window.addEventListener('scroll', update, { passive: true });
    update();
}

/* ==================== HAMBURGER ==================== */
function initHamburger() {
    const btn = document.getElementById('hamburger');
    const menu = document.getElementById('navMenu');

    btn.addEventListener('click', () => {
        btn.classList.toggle('active');
        menu.classList.toggle('open');
    });

    menu.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            btn.classList.remove('active');
            menu.classList.remove('open');
        });
    });
}

/* ==================== PARALLAX EFFECT ==================== */
function initParallax() {
    const hero = document.querySelector('.hero-bg');
    if (!hero) return;

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const heroHeight = document.querySelector('.hero').offsetHeight;

        if (scrollY < heroHeight) {
            const offset = scrollY * 0.5;
            hero.style.transform = `translateY(${offset}px)`;
        }
    }, { passive: true });
}

/* ==================== COUNTDOWN TIMERS ==================== */
function initCountdowns() {
    const elements = document.querySelectorAll('.countdown');
    if (!elements.length) return;

    function update() {
        const now = Date.now();
        elements.forEach(el => {
            const diff = new Date(el.dataset.date).getTime() - now;
            const days = el.querySelector('.count-days');
            const hours = el.querySelector('.count-hours');
            const mins = el.querySelector('.count-mins');
            const secs = el.querySelector('.count-secs');

            if (diff <= 0) {
                [days, hours, mins, secs].forEach(e => { if (e) e.textContent = '00'; });
                return;
            }

            const pad = n => String(n).padStart(2, '0');
            if (days) days.textContent = pad(Math.floor(diff / 86400000));
            if (hours) hours.textContent = pad(Math.floor((diff % 86400000) / 3600000));
            if (mins) mins.textContent = pad(Math.floor((diff % 3600000) / 60000));
            if (secs) secs.textContent = pad(Math.floor((diff % 60000) / 1000));
        });
    }

    update();
    setInterval(update, 1000);
}

/* ==================== FAQ ACCORDION ==================== */
function initFAQ() {
    document.querySelectorAll('.faq-item').forEach(item => {
        item.querySelector('.faq-question').addEventListener('click', () => {
            const isOpen = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isOpen) item.classList.add('active');
        });
    });
}

/* ==================== POLICY TABS ==================== */
function initPolicyTabs() {
    const tabs = document.querySelectorAll('.policy-tab');
    const contents = document.querySelectorAll('.policy-content');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            tabs.forEach(t => t.classList.remove('active'));
            contents.forEach(c => c.classList.remove('active'));
            tab.classList.add('active');
            const target = document.getElementById(`tab-${tab.dataset.tab}`);
            if (target) target.classList.add('active');
        });
    });
}

/* ==================== FORMS ==================== */
function initForms() {
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', e => {
            e.preventDefault();
            toast('¡Mensaje enviado! Te contactaremos pronto. 🎵');
            contactForm.reset();
        });
    }

    const subForm = document.getElementById('subscribeForm');
    if (subForm) {
        subForm.addEventListener('submit', e => {
            e.preventDefault();
            toast('¡Suscripción exitosa! Bienvenido a la familia FAN TRIBUTE. ❤️');
            subForm.reset();
        });
    }

    const footerForm = document.getElementById('footerForm');
    if (footerForm) {
        footerForm.addEventListener('submit', e => {
            e.preventDefault();
            toast('¡Suscripción exitosa! 🎆');
            footerForm.reset();
        });
    }
}

/* ==================== TOAST NOTIFICATION ==================== */
function toast(msg) {
    const existing = document.querySelector('.toast');
    if (existing) existing.remove();

    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    document.body.appendChild(el);

    requestAnimationFrame(() => {
        requestAnimationFrame(() => el.classList.add('show'));
    });

    setTimeout(() => {
        el.classList.remove('show');
        setTimeout(() => el.remove(), 420);
    }, 3500);
}

/* ==================== SMOOTH SCROLL ==================== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(a => {
        a.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            const offset = document.getElementById('navbar').offsetHeight;
            window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - offset, behavior: 'smooth' });
        });
    });
}
