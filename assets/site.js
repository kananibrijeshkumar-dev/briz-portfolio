document.addEventListener('DOMContentLoaded', () => {
    // 1. Mobile Navigation Drawer
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');
    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            const isOpen = navLinks.classList.toggle('open');
            menuToggle.setAttribute('aria-expanded', String(isOpen));
            menuToggle.innerHTML = isOpen
                ? '<i class="ph ph-x"></i>'
                : '<i class="ph ph-list"></i>';
        });

        navLinks.querySelectorAll('a').forEach((link) => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('open');
                menuToggle.setAttribute('aria-expanded', 'false');
                menuToggle.innerHTML = '<i class="ph ph-list"></i>';
            });
        });
    }

    // 2. Cursor Glow Effect
    const glow = document.getElementById('cursor-glow');
    if (glow) {
        document.addEventListener('mousemove', (e) => {
            if (window.innerWidth > 768 && glow.parentElement) {
                const rect = glow.parentElement.getBoundingClientRect();
                glow.style.left = (e.clientX - rect.left) + 'px';
                glow.style.top = (e.clientY - rect.top) + 'px';
            }
        });
    }

    // 3. Scroll Reveal Observer
    const revealElements = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('active');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        revealElements.forEach((el) => el.classList.add('active'));
    }

    // 4. Smart Navbar Hide/Show on Scroll
    let lastScroll = 0;
    const nav = document.querySelector('.site-nav');
    if (nav) {
        window.addEventListener('scroll', () => {
            if (navLinks && navLinks.classList.contains('open')) return;
            const currentScroll = window.pageYOffset;
            if (currentScroll <= 0) {
                nav.style.transform = 'translateY(0)';
            } else if (currentScroll > lastScroll && currentScroll > 120) {
                nav.style.transform = 'translateY(-100%)';
            } else {
                nav.style.transform = 'translateY(0)';
            }
            lastScroll = currentScroll;
        }, { passive: true });
    }

    // 5. Project Category Filter (Projects Page)
    const filterPills = document.querySelectorAll('.filter-pill');
    const catalogCards = document.querySelectorAll('.catalog-card');
    if (filterPills.length && catalogCards.length) {
        filterPills.forEach((pill) => {
            pill.addEventListener('click', () => {
                filterPills.forEach((p) => p.classList.remove('active'));
                pill.classList.add('active');
                const filter = pill.getAttribute('data-filter');
                catalogCards.forEach((card) => {
                    const cats = (card.getAttribute('data-category') || '').split(' ');
                    if (filter === 'all' || cats.includes(filter)) {
                        card.classList.remove('hide');
                    } else {
                        card.classList.add('hide');
                    }
                });
            });
        });
    }

    // 6. FAQ Accordion
    document.querySelectorAll('.faq-question').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            if (item) {
                item.classList.toggle('open');
            }
        });
    });

    // 7. AJAX Contact Form Submission (Formspree)
    const form = document.getElementById('portfolio-form');
    if (form) {
        form.addEventListener('submit', async (event) => {
            event.preventDefault();
            const data = new FormData(form);
            const button = form.querySelector('button[type="submit"]');
            const originalText = button ? button.innerHTML : 'Submit';
            if (button) {
                button.disabled = true;
                button.innerHTML = 'Sending...';
            }

            try {
                const response = await fetch(form.action, {
                    method: form.method,
                    body: data,
                    headers: { 'Accept': 'application/json' }
                });

                if (response.ok) {
                    form.innerHTML = `
                        <div style="text-align: center; padding: 3.5rem 1rem; animation: fadeInScale 0.55s cubic-bezier(0.16, 1, 0.3, 1) forwards;">
                            <div style="display: inline-flex; align-items: center; justify-content: center; width: 76px; height: 76px; border-radius: 50%; background: rgba(37, 211, 102, 0.12); border: 2px solid #25D366; margin-bottom: 1.5rem; color: #25D366;">
                                <i class="ph ph-check" style="font-size: 2.6rem;"></i>
                            </div>
                            <h3 style="font-size: 1.85rem; color: #FFF; margin-bottom: 0.6rem;">Message Received!</h3>
                            <p style="color: #a1a1aa; font-size: 1.05rem; line-height: 1.6;">Thank you for reaching out to Briz AiWeb Studio.<br>I'll review your brief and respond shortly.</p>
                        </div>
                    `;
                } else {
                    alert('There was an issue sending your message. Please reach out directly via WhatsApp or email.');
                    if (button) {
                        button.disabled = false;
                        button.innerHTML = originalText;
                    }
                }
            } catch (err) {
                alert('Network error submitting the form. Please message me on WhatsApp (+91 8799036132) or email contact@brizpatel.online.');
                if (button) {
                    button.disabled = false;
                    button.innerHTML = originalText;
                }
            }
        });
    }

    // 8. Voiceflow AI Chatbot Widget
    (function (d, t) {
        const v = d.createElement(t);
        const s = d.getElementsByTagName(t)[0];
        v.onload = function () {
            if (window.voiceflow && window.voiceflow.chat) {
                window.voiceflow.chat.load({
                    verify: { projectID: '6a9bbe4f1c51b3ea5d92b751' },
                    url: 'https://general-runtime.voiceflow.com',
                    voice: { url: 'https://runtime-api.voiceflow.com' },
                    autostart: false
                }).then(() => {
                    window.voiceflow.chat.proactive.push({
                        type: 'text',
                        payload: { message: "Hi! I am Briz Patel's AI Assistant. How can I help you today?" }
                    });
                });
            }
        };
        v.src = 'https://cdn.voiceflow.com/widget-next/bundle.mjs';
        v.type = 'text/javascript';
        s.parentNode.insertBefore(v, s);
    })(document, 'script');
});
