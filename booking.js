// Booking form validation and submission

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    // Form validation
    function validateField(field) {
        const formGroup = field.closest('.form-group');
        const errorMessage = formGroup.querySelector('.error-message');
        let isValid = true;
        let message = '';

        // Clear previous error
        formGroup.classList.remove('error');
        errorMessage.textContent = '';

        // Check if field is empty
        if (!field.value.trim()) {
            isValid = false;
            message = 'This field is required';
        } else {
            // Specific validations
            switch(field.name) {
                case 'fullName':
                    if (field.value.trim().length < 2) {
                        isValid = false;
                        message = 'Name must be at least 2 characters';
                    } else if (field.value.trim().length > 100) {
                        isValid = false;
                        message = 'Name must be less than 100 characters';
                    }
                    break;

                case 'email':
                    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                    if (!emailRegex.test(field.value)) {
                        isValid = false;
                        message = 'Invalid email address';
                    }
                    break;

                case 'phone':
                    const phoneDigits = field.value.replace(/\D/g, '');
                    if (phoneDigits.length < 10) {
                        isValid = false;
                        message = 'Phone number must be at least 10 digits';
                    } else if (phoneDigits.length > 20) {
                        isValid = false;
                        message = 'Phone number must be less than 20 characters';
                    }
                    break;

                case 'address':
                    if (field.value.trim().length < 5) {
                        isValid = false;
                        message = 'Address must be at least 5 characters';
                    } else if (field.value.trim().length > 200) {
                        isValid = false;
                        message = 'Address must be less than 200 characters';
                    }
                    break;
            }
        }

        if (!isValid) {
            formGroup.classList.add('error');
            errorMessage.textContent = message;
        }

        return isValid;
    }

    // Add blur validation to all form fields
    const formFields = form.querySelectorAll('input, select, textarea');
    formFields.forEach(field => {
        field.addEventListener('blur', function() {
            validateField(field);
        });

        // Clear error on input
        field.addEventListener('input', function() {
            const formGroup = field.closest('.form-group');
            formGroup.classList.remove('error');
            formGroup.querySelector('.error-message').textContent = '';
        });
    });

    // Form submission
    form.addEventListener('submit', function(e) {
        e.preventDefault();

        // Validate all fields
        let isFormValid = true;
        formFields.forEach(field => {
            if (!validateField(field)) {
                isFormValid = false;
            }
        });

        if (!isFormValid) {
            // Scroll to first error
            const firstError = form.querySelector('.form-group.error');
            if (firstError) {
                firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
            return;
        }

        // Get form data
        const formData = {
            fullName: document.getElementById('fullName').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            service: document.getElementById('service').value,
            date: document.getElementById('date').value,
            time: document.getElementById('time').value,
            address: document.getElementById('address').value.trim()
        };

        // Log to console (in production, this would be sent to a server)
        console.log('Booking submitted:', formData);

        // Show success message
        showSuccessMessage(formData);
    });

    function showSuccessMessage(data) {
        // Hide form, show success
        document.getElementById('booking-form-container').style.display = 'none';
        document.getElementById('booking-success').style.display = 'block';

        // Populate summary
        const summary = document.getElementById('booking-summary');
        summary.innerHTML = `
            <p><strong>Name:</strong> ${data.fullName}</p>
            <p><strong>Email:</strong> ${data.email}</p>
            <p><strong>Service:</strong> ${data.service}</p>
            <p><strong>Date:</strong> ${data.date}</p>
            <p><strong>Time:</strong> ${data.time}</p>
        `;

        // Scroll to success message
        document.getElementById('booking-success').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Book another service button
    const bookAnotherBtn = document.getElementById('book-another');
    if (bookAnotherBtn) {
        bookAnotherBtn.addEventListener('click', function() {
            // Reset form
            form.reset();
            
            // Clear all errors
            const formGroups = form.querySelectorAll('.form-group');
            formGroups.forEach(group => {
                group.classList.remove('error');
                group.querySelector('.error-message').textContent = '';
            });

            // Show form, hide success
            document.getElementById('booking-form-container').style.display = 'block';
            document.getElementById('booking-success').style.display = 'none';

            // Scroll to form
            document.getElementById('booking-form-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
});

/* --------------------------
   Booking page service cards
   -------------------------- */
document.addEventListener('DOMContentLoaded', function() {
    // If there is no servicesData (services.js not loaded), skip
    if (typeof servicesData === 'undefined') return;

    const container = document.getElementById('booking-services');
    if (!container) return;

    // If cards already exist in the DOM (static HTML), don't inject — just wire up listeners.
    const existingCards = container.querySelectorAll('.booking-card');
    if (existingCards && existingCards.length) {
        // attach booking button handlers to static cards
        container.querySelectorAll('.card-book').forEach(btn => {
            btn.addEventListener('click', function(e) {
                const card = e.currentTarget.closest('.booking-card');
                const serviceName = card.getAttribute('data-service');
                const serviceSelect = document.getElementById('service');
                if (serviceSelect) {
                    let option = Array.from(serviceSelect.options).find(o => o.value === serviceName || o.text === serviceName);
                    if (!option) {
                        option = document.createElement('option');
                        option.value = serviceName;
                        option.text = serviceName;
                        serviceSelect.appendChild(option);
                    }
                    serviceSelect.value = option.value;
                }

                const formEl = document.getElementById('booking-form-container');
                if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            });
        });
        return; // done, don't render new cards
    }

    // Render up to 10 cards by cycling available services
    const maxCards = 10;
    const cards = [];

    for (let i = 0; i < maxCards; i++) {
        const service = servicesData[i % servicesData.length];
        // choose representative image: use first gallery after image if present
        let img = '';
        if (service.gallery && service.gallery[0] && service.gallery[0].after) img = service.gallery[0].after;
        else img = 'assets/card-home-cleaning.svg';

        const tools = service.tools.slice(0, 4).map(t => `<li>${t}</li>`).join('');

        cards.push(`
            <article class="booking-card animate-fade-in-up" data-service="${service.title}">
                <div class="card-media">
                    <img src="${img}" alt="${service.title}" loading="lazy" decoding="async">
                    <div class="price-badge">${service.pricing}</div>
                </div>
                <div class="card-body">
                    <h4>${service.title}</h4>
                    <p class="card-desc">${service.shortDesc}</p>
                    <ul class="card-tools">${tools}</ul>
                    <div class="card-actions">
                        <button class="btn btn-primary btn-sm card-book">Book</button>
                        <a href="services.html?service=${service.slug}" class="btn btn-ghost btn-sm">Learn More</a>
                    </div>
                </div>
            </article>
        `);
    }

    container.innerHTML = cards.join('');

    // Wire booking buttons to prefill the booking form and scroll
    container.querySelectorAll('.card-book').forEach(btn => {
        btn.addEventListener('click', function(e) {
            const card = e.currentTarget.closest('.booking-card');
            const serviceName = card.getAttribute('data-service');
            const serviceSelect = document.getElementById('service');
            if (serviceSelect) {
                // find a matching option; if not found, create one
                let option = Array.from(serviceSelect.options).find(o => o.value === serviceName || o.text === serviceName);
                if (!option) {
                    option = document.createElement('option');
                    option.value = serviceName;
                    option.text = serviceName;
                    serviceSelect.appendChild(option);
                }
                serviceSelect.value = option.value;
            }

            const formEl = document.getElementById('booking-form-container');
            if (formEl) formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });
});
