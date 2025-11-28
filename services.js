
const servicesData = [
    {
        slug: 'home-cleaning',
        title: 'Home Cleaning',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                <polyline points="9 22 9 12 15 12 15 22"></polyline>
            </svg>`,
        shortDesc: 'Regular maintenance and deep cleaning for your home',
        fullDescription: 'Our home cleaning service ensures your living space remains fresh, healthy, and welcoming. We understand that your home is your sanctuary, and we treat it with the care and respect it deserves.',
        included: [
            'Dusting all surfaces and furniture',
            'Vacuuming and mopping floors',
            'Kitchen cleaning and sanitization',
            'Bathroom deep cleaning',
            'Trash removal',
            'Window cleaning (interior)',
            'Appliance exterior cleaning',
            'Detailed attention to high-touch areas'
        ],
        tools: [
            'HEPA filter vacuums',
            'Eco-friendly cleaning solutions',
            'Microfiber cleaning cloths',
            'Professional-grade equipment'
        ],
        pricing: 'Depending on House Size'
        ,
    },
    {
        slug: 'office-cleaning',
        title: 'Office Cleaning',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="3" y="3" width="18" height="18" rx="2"></rect>
                <path d="M3 9h18M9 21V9"></path>
            </svg>`,
        shortDesc: 'Professional cleaning for productive work environments',
        fullDescription: 'A clean office is essential for employee productivity and creating positive impressions. Our office cleaning service is designed to maintain professional spaces that inspire focus and success.',
        included: [
            'Workstation and desk cleaning',
            'Conference room sanitization',
            'Break room and kitchen cleaning',
            'Bathroom maintenance',
            'Floor care (vacuuming, mopping)',
            'Trash and recycling removal',
            'Dusting and surface wiping',
            'Reception area detailing'
        ],
        tools: [
            'Commercial-grade vacuums',
            'Anti-bacterial cleaners',
            'Floor care equipment',
            'Disinfecting solutions'
        ],
        pricing: 'Custom quotes based on office size'
        ,
    },
    {
        slug: 'post-construction',
        title: 'Post-Construction Cleaning',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"></path>
            </svg>`,
        shortDesc: 'Thorough cleaning after construction or renovation',
        fullDescription: 'Construction projects leave behind dust, debris, and materials that require specialized cleaning. Our post-construction service transforms your newly built or renovated space into a pristine, ready-to-use environment.',
        included: [
            'Dust and debris removal',
            'Window and frame cleaning',
            'Floor scrubbing and polishing',
            'Paint splatter removal',
            'Fixture and hardware cleaning',
            'Cabinet interior/exterior cleaning',
            'Air vent cleaning',
            'Final detail inspection'
        ],
        tools: [
            'Heavy-duty vacuums',
            'Specialized cleaning solutions',
            'Floor polishing equipment',
            'Safety equipment'
        ],
        pricing: 'Project will determine final price'
        ,
    },
    {
        slug: 'move-in-out',
        title: 'Move-In/Move-Out Cleaning',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <rect x="1" y="3" width="15" height="13"></rect>
                <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                <circle cx="5.5" cy="18.5" r="2.5"></circle>
                <circle cx="18.5" cy="18.5" r="2.5"></circle>
            </svg>`,
        shortDesc: 'Complete cleaning for property transitions',
        fullDescription: 'Moving is stressful enough without worrying about cleaning. Our move-in/move-out service ensures properties are spotless for new occupants or to secure your deposit return.',
        included: [
            'Deep clean all rooms',
            'Inside cabinets and drawers',
            'Appliance cleaning (inside/out)',
            'Baseboard and trim wiping',
            'Light fixture cleaning',
            'Closet cleaning',
            'Garage/basement sweeping',
            'Final walkthrough'
        ],
        tools: [
            'Deep cleaning equipment',
            'Multi-surface cleaners',
            'Specialized tools',
            'Detail brushes and tools'
        ],
        pricing: 'Based on property size'
        ,

    },
    {
        slug: 'deep-cleaning',
        title: 'Deep Cleaning',
        icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M12 2.69l5.66 5.66a8 8 0 1 1-11.31 0z"></path>
            </svg>`,
        shortDesc: 'Intensive cleaning for every corner of your space',
        fullDescription: 'Our deep cleaning service goes beyond regular maintenance to tackle built-up grime, neglected areas, and hard-to-reach spaces. Perfect for seasonal cleaning or preparing for special events.',
        included: [
            'Detailed cleaning of all surfaces',
            'Behind and under furniture',
            'Inside appliances',
            'Grout and tile scrubbing',
            'Baseboard cleaning',
            'Light fixture detailing',
            'Vent and fan cleaning',
            'Window sill and track cleaning'
        ],
        tools: [
            'Steam cleaners',
            'Deep cleaning solutions',
            'Scrubbing equipment',
            'Specialized tools for tough jobs'
        ],
        pricing: 'Price varies by space size and condition'
        ,
    }
];

function renderServiceOverview() {
    const overviewSection = document.getElementById('services-overview');
    const grid = overviewSection.querySelector('.services-grid-large');
    
    grid.innerHTML = servicesData.map((service, index) => `
        <div class="service-card animate-fade-in-up" style="animation-delay: ${index * 0.1}s">
            <div class="service-icon">
                ${service.icon}
            </div>
            <h3>${service.title}</h3>
            <p class="text-muted">${service.shortDesc}</p>
            <a href="services.html?service=${service.slug}" class="btn-link">Learn More →</a>
        </div>
    `).join('');
}

function renderServiceDetail(slug) {
    const service = servicesData.find(s => s.slug === slug);
    if (!service) return false;

    // Hide overview, show detail
    document.getElementById('services-overview').style.display = 'none';
    document.getElementById('services-cta').style.display = 'none';
    document.getElementById('service-detail').style.display = 'block';

    // Populate header
    const header = document.getElementById('service-header');
    header.innerHTML = `
        <div class="service-icon">
            ${service.icon}
        </div>
        <h2>${service.title}</h2>
    `;

    // Populate description
    document.getElementById('service-full-desc').textContent = service.fullDescription;

    // Populate included items
    const includedList = document.getElementById('service-included');
    includedList.innerHTML = service.included.map(item => `
        <li>${item}</li>
    `).join('');

    // Populate tools
    const toolsList = document.getElementById('service-tools');
    toolsList.innerHTML = service.tools.map(tool => `
        <li>${tool}</li>
    `).join('');

    // Populate pricing
    document.getElementById('service-price').textContent = service.pricing;

    // Populate before/after gallery (if available)
    const galleryContainer = document.getElementById('before-after-gallery');
    const gallerySection = document.getElementById('service-gallery');
    if (service.gallery && galleryContainer) {
        gallerySection.style.display = 'block';

        // try to use an HTML <template> embedded in services.html so all image URLs are stored in markup
        const tpl = document.getElementById(`gallery-${service.slug}`);
        if (tpl && tpl.content) {
            galleryContainer.innerHTML = '';
            galleryContainer.appendChild(tpl.content.cloneNode(true));
        } else {
            // fallback to generating from service.gallery array
            galleryContainer.innerHTML = service.gallery.map((pair, i) => `
                <div class="ba-card" data-before="${pair.before}" data-after="${pair.after}">
                    <div class="ba-image-wrap">
                        <img class="ba-img" src="${pair.before}" alt="${service.title} — before ${i+1}" loading="lazy" decoding="async">
                    </div>
                    <div class="ba-meta">
                        <button class="ba-toggle">Show After</button>
                    </div>
                </div>
            `).join('');
        }

        // attach toggles to any static or templated ba-cards
        setTimeout(() => {
            const cards = galleryContainer.querySelectorAll('.ba-card');
            cards.forEach(card => {
                const img = card.querySelector('.ba-img');
                const btn = card.querySelector('.ba-toggle');
                const beforeSrc = card.getAttribute('data-before');
                const afterSrc = card.getAttribute('data-after');
                let showingBefore = true;

                function updateState() {
                    if (showingBefore) {
                        if (beforeSrc) img.src = beforeSrc;
                        if (btn) btn.textContent = 'Show After';
                        if (img && img.alt) img.alt = img.alt.replace('after', 'before');
                    } else {
                        if (afterSrc) img.src = afterSrc;
                        if (btn) btn.textContent = 'Show Before';
                        if (img && img.alt) img.alt = img.alt.replace('before', 'after');
                    }
                }

                if (btn) btn.addEventListener('click', () => {
                    showingBefore = !showingBefore;
                    updateState();
                });

                // allow tapping the image to toggle as well (mobile-friendly)
                if (img) img.addEventListener('click', () => {
                    showingBefore = !showingBefore;
                    updateState();
                });
            });
        }, 0);
    } else if (gallerySection) {
        gallerySection.style.display = 'none';
    }

    return true;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Check if we're on the services page
    if (!document.getElementById('services-overview')) return;

    // Get service from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const serviceSlug = urlParams.get('service');

    if (serviceSlug) {
        // Show service detail
        const found = renderServiceDetail(serviceSlug);
        if (!found) {
            // Service not found, show overview
            renderServiceOverview();
        }
    } else {
        // Show overview
        renderServiceOverview();
    }
});
