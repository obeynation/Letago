// Shared functionality for all pages

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (header) {
        if (window.scrollY > 20) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }
});

// Mobile menu toggle
function toggleMobileMenu() {
    const mobileNav = document.querySelector('.mobile-nav');
    if (mobileNav) {
        mobileNav.classList.toggle('active');
    }
}

// Dropdown menu functionality
function initDropdowns() {
    const dropdowns = document.querySelectorAll('.dropdown');
    
    dropdowns.forEach(dropdown => {
        const trigger = dropdown.querySelector('.dropdown-trigger');
        
        trigger.addEventListener('click', function(e) {
            e.preventDefault();
            dropdown.classList.toggle('active');
        });

        // Close dropdown when clicking outside
        document.addEventListener('click', function(e) {
            if (!dropdown.contains(e.target)) {
                dropdown.classList.remove('active');
            }
        });
    });
}

// Service navigation data
const services = [
    { name: 'Home Cleaning', slug: 'home-cleaning' },
    { name: 'Office Cleaning', slug: 'office-cleaning' },
    { name: 'Post-Construction Cleaning', slug: 'post-construction' },
    { name: 'Move-In/Move-Out Cleaning', slug: 'move-in-out' },
    { name: 'Deep Cleaning', slug: 'deep-cleaning' }
];

// Generate header HTML
function generateHeader() {
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    
    let servicesDropdownHTML = services.map(service => 
        `<a href="services.html?service=${service.slug}">${service.name}</a>`
    ).join('');

    let mobileServicesHTML = services.map(service => 
        `<a href="services.html?service=${service.slug}">${service.name}</a>`
    ).join('');

    return `
        <div class="container">
            <div class="header-content">
                <a href="index.html" class="logo">
                    <img src="assets/cl.webp" alt="Letago logo" class="logo-img" />
                    <span class="company-name">Letago</span>
                </a>

                <nav>
                    <a href="index.html">Home</a>
                    <a href="about.html">About</a>
                    <div class="dropdown">
                        <button class="dropdown-trigger">
                            Services
                            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <polyline points="6 9 12 15 18 9"></polyline>
                            </svg>
                        </button>
                        <div class="dropdown-menu">
                            ${servicesDropdownHTML}
                        </div>
                    </div>
                    <a href="booking.html">Booking</a>
                    <a href="contact.html">Contact</a>
                    <a href="booking.html" class="btn btn-primary">Book Now</a>
                </nav>

                <button class="mobile-menu-btn" onclick="toggleMobileMenu()">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="3" y1="12" x2="21" y2="12"></line>
                        <line x1="3" y1="6" x2="21" y2="6"></line>
                        <line x1="3" y1="18" x2="21" y2="18"></line>
                    </svg>
                </button>
            </div>

            <div class="mobile-nav">
                <a href="index.html">Home</a>
                <a href="about.html">About</a>
                <div>
                    <div style="padding: 0.75rem 0; font-weight: 500;">Services</div>
                    <div class="mobile-services">
                        ${mobileServicesHTML}
                    </div>
                </div>
                <a href="booking.html">Booking</a>
                <a href="contact.html">Contact</a>
                <a href="booking.html" class="btn btn-primary" style="margin-top: 1rem;">Book Now</a>
            </div>
        </div>
    `;
}

// Generate footer HTML
function generateFooter() {
    let servicesHTML = services.map(service => 
        `<a href="services.html?service=${service.slug}">${service.name}</a>`
    ).join('');

    return `
        <div class="footer-content">
            <div class="container">
                <div class="footer-grid">
                    <div class="footer-section">
                        <div style="display: flex; align-items: center; gap: 0.5rem; margin-bottom: 1rem;">
                                <img src="assets/cl.webp" alt="Letago logo" class="footer-logo-img" />
                                <span class="company-name">Letago</span>
                            </div>
                        <p style="color: var(--muted-foreground); font-size: 0.875rem;">
                            Your trusted partner for professional cleaning services. Making your space sparkle.
                        </p>
                    </div>

                    <div class="footer-section">
                        <h4>Quick Links</h4>
                        <a href="index.html">Home</a>
                        <a href="about.html">About</a>
                        <a href="services.html">Services</a>
                        <a href="booking.html">Booking</a>
                    </div>

                    <div class="footer-section">
                        <h4>Our Services</h4>
                        ${servicesHTML}
                    </div>

                    <div class="footer-section">
                        <h4>Contact Us</h4>
                        <p style="color: var(--muted-foreground); font-size: 0.875rem;">
                            16  high street<br>
                            Skelmersdale Lancashire<br>
                            Phone: +447799 349723<br>
                            Email: Letago@gmail.com
                        </p>
                    </div>
                </div>
            </div>
        </div>
        <div class="footer-bottom">
            <div class="container">
                <p>&copy; ${new Date().getFullYear()} Letago. All rights reserved.</p>
            </div>
        </div>
    `;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Inject header
    const headerElement = document.getElementById('main-header');
    if (headerElement) {
        headerElement.innerHTML = generateHeader();
        initDropdowns();
    }

    // Inject footer
    const footerElement = document.getElementById('main-footer');
    if (footerElement) {
        footerElement.innerHTML = generateFooter();
    }

    // Set minimum date for date inputs (today)
    const dateInputs = document.querySelectorAll('input[type="date"]');
    if (dateInputs.length > 0) {
        const today = new Date().toISOString().split('T')[0];
        dateInputs.forEach(input => {
            input.setAttribute('min', today);
        });
    }

    /* FAQ accordion behavior (index.html) */
    const faqList = document.getElementById('faq-list');
    if (faqList) {
        const buttons = faqList.querySelectorAll('.faq-question');

        function collapseAnswer(btn, answer) {
            btn.setAttribute('aria-expanded', 'false');
            answer.setAttribute('aria-hidden', 'true');

            // animate collapse: set explicit height then switch to 0
            answer.style.maxHeight = answer.scrollHeight + 'px';
            requestAnimationFrame(() => answer.style.maxHeight = '0');
            answer.classList.remove('open');

            // when transition ends, hide and clear inline styles
            const handleEnd = (e) => {
                if (e.propertyName !== 'max-height') return;
                answer.hidden = true;
                // clear max-height so it can be measured again when expanding
                answer.style.maxHeight = '';
                answer.removeEventListener('transitionend', handleEnd);
            };
            answer.addEventListener('transitionend', handleEnd);
        }

        function expandAnswer(btn, answer) {
            btn.setAttribute('aria-expanded', 'true');
            answer.hidden = false; // ensure visible so scrollHeight is measurable
            answer.setAttribute('aria-hidden', 'false');
            answer.classList.add('open');

            // force fresh measurement then animate to its height
            const height = answer.scrollHeight + 'px';
            answer.style.maxHeight = '0';
            requestAnimationFrame(() => answer.style.maxHeight = height);

            // clear maxHeight at end so content can grow naturally
            const handler = (e) => {
                if (e.propertyName === 'max-height') {
                    answer.style.maxHeight = 'none';
                    answer.removeEventListener('transitionend', handler);
                }
            };
            answer.addEventListener('transitionend', handler);
        }

        buttons.forEach(btn => {
            const answer = btn.nextElementSibling;
            if (!answer) return;

            // initial state ensure collapsed
            answer.style.maxHeight = '0';

            btn.addEventListener('click', () => {
                const expanded = btn.getAttribute('aria-expanded') === 'true';
                if (expanded) collapseAnswer(btn, answer);
                else expandAnswer(btn, answer);
            });

            btn.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    btn.click();
                }
            });
        });
    }

    /* Animated stat counters (homepage) - trigger when the stats section is visible */
    (function() {
        const statNumbers = document.querySelectorAll('.stat-number[data-target]');
        if (!statNumbers || !statNumbers.length) return;

        // the container that holds the stats (closest ancestor with stats-grid)
        const statsSection = document.querySelector('.stats-grid');
        if (!statsSection) return;

        let animated = false; // whether counters are currently animated or have been run

        const duration = 1400; // ms (tweakable)

        function animateCounters() {
            if (animated) return;
            animated = true;

            statNumbers.forEach(el => {
                const rawTarget = el.getAttribute('data-target');
                const suffix = el.getAttribute('data-suffix') || '';
                const decimals = parseInt(el.getAttribute('data-decimals')) || (rawTarget && rawTarget.includes('.') ? 1 : 0);
                const target = parseFloat(rawTarget) || 0;
                const start = target > 1 ? 1 : 0; // start from 1 per request

                let startTime = null;

                function step(timestamp) {
                    if (!startTime) startTime = timestamp;
                    const progress = Math.min((timestamp - startTime) / duration, 1);
                    const value = start + (target - start) * progress;
                    if (decimals > 0) el.textContent = value.toFixed(decimals) + suffix;
                    else el.textContent = Math.round(value) + suffix;

                    if (progress < 1) requestAnimationFrame(step);
                    else {
                        // finalize exact value
                        if (decimals > 0) el.textContent = target.toFixed(decimals) + suffix;
                        else el.textContent = Math.round(target) + suffix;
                    }
                }

                requestAnimationFrame(step);
            });
        }

        // Use IntersectionObserver to trigger animation when the stats section is visible.
        if ('IntersectionObserver' in window) {
            const io = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                            if (entry.isIntersecting) {
                                // if not currently animating, start the animation
                                if (!animated) animateCounters();
                            } else {
                                // when stats leave view, allow re-run next time and reset visible values
                                animated = false;
                                statNumbers.forEach(el => {
                                    const rawTarget = el.getAttribute('data-target');
                                    const suffix = el.getAttribute('data-suffix') || '';
                                    const decimals = parseInt(el.getAttribute('data-decimals')) || (rawTarget && rawTarget.includes('.') ? 1 : 0);
                                    const target = parseFloat(rawTarget) || 0;
                                    const start = target > 1 ? 1 : 0;
                                    if (decimals > 0) el.textContent = start.toFixed(decimals) + suffix;
                                    else el.textContent = Math.round(start) + suffix;
                                });
                            }
                });
            }, { threshold: 0.25 }); // start when ~25% visible

            io.observe(statsSection);
        } else {
            // fallback: animate immediately if IO not available
            animateCounters();
        }
    })();
});
