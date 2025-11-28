// Contact form validation and submission

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');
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
                case 'name':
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
                    }
                    break;

                case 'message':
                    if (field.value.trim().length < 10) {
                        isValid = false;
                        message = 'Message must be at least 10 characters';
                    } else if (field.value.trim().length > 1000) {
                        isValid = false;
                        message = 'Message must be less than 1000 characters';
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
    const formFields = form.querySelectorAll('input, textarea');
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
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('contact-email').value.trim(),
            phone: document.getElementById('contact-phone').value.trim(),
            message: document.getElementById('message').value.trim()
        };

        // Log to console (in production, this would be sent to a server)
        console.log('Contact form submitted:', formData);

        // Show success message
        showSuccessMessage();
    });

    function showSuccessMessage() {
        // Hide form, show success
        document.getElementById('contact-form-container').style.display = 'none';
        document.getElementById('contact-success').style.display = 'block';

        // Scroll to success message
        document.getElementById('contact-success').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    // Send another message button
    const sendAnotherBtn = document.getElementById('send-another');
    if (sendAnotherBtn) {
        sendAnotherBtn.addEventListener('click', function() {
            // Reset form
            form.reset();
            
            // Clear all errors
            const formGroups = form.querySelectorAll('.form-group');
            formGroups.forEach(group => {
                group.classList.remove('error');
                group.querySelector('.error-message').textContent = '';
            });

            // Show form, hide success
            document.getElementById('contact-form-container').style.display = 'block';
            document.getElementById('contact-success').style.display = 'none';

            // Scroll to form
            document.getElementById('contact-form-container').scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    }
});
