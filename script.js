// Mobile menu toggle
function toggleMobileMenu() {
    const mobileMenu = document.querySelector('.mobile-menu');
    mobileMenu.classList.toggle('hidden');
}

// Form validation function
function validateForm(formId) {
    const form = document.getElementById(formId);
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^[\d\s-+()]*$/;

    const inputs = form.querySelectorAll('input, textarea');
    let isValid = true;

    inputs.forEach(input => {
        if (input.required && !input.value.trim()) {
            showError(input, 'This field is required');
            isValid = false;
        } else if (input.type === 'email' && !emailRegex.test(input.value)) {
            showError(input, 'Please enter a valid email address');
            isValid = false;
        } else if (input.type === 'tel' && !phoneRegex.test(input.value)) {
            showError(input, 'Please enter a valid phone number');
            isValid = false;
        } else {
            removeError(input);
        }
    });

    return isValid;
}

// Show error message
function showError(input, message) {
    const errorDiv = input.nextElementSibling?.classList.contains('error-message') 
        ? input.nextElementSibling 
        : document.createElement('div');
    
    if (!input.nextElementSibling?.classList.contains('error-message')) {
        errorDiv.classList.add('error-message', 'text-red-500', 'text-sm', 'mt-1');
        input.parentNode.insertBefore(errorDiv, input.nextSibling);
    }
    
    errorDiv.textContent = message;
    input.classList.add('border-red-500');
}

// Remove error message
function removeError(input) {
    const errorDiv = input.nextElementSibling;
    if (errorDiv?.classList.contains('error-message')) {
        errorDiv.remove();
    }
    input.classList.remove('border-red-500');
}

// Smooth scroll to section
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    if (section) {
        section.scrollIntoView({ behavior: 'smooth' });
    }
}

// Initialize AOS
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        once: true,
        offset: 100
    });
});

// Handle form submissions
function handleFormSubmit(event, formId) {
    event.preventDefault();
    
    if (validateForm(formId)) {
        const form = document.getElementById(formId);
        const formData = new FormData(form);
        
        // Here you would typically send the form data to your server
        // For demo purposes, we'll just show a success message
        showSuccessMessage(form);
        form.reset();
    }
}

// Show success message after form submission
function showSuccessMessage(form) {
    const successDiv = document.createElement('div');
    successDiv.classList.add('bg-green-100', 'text-green-700', 'p-4', 'rounded-lg', 'mt-4');
    successDiv.textContent = 'Thank you! Your message has been sent successfully.';
    
    form.appendChild(successDiv);
    
    setTimeout(() => {
        successDiv.remove();
    }, 5000);
}

// Portfolio filter functionality
function filterPortfolio(category) {
    const items = document.querySelectorAll('.portfolio-item');
    
    items.forEach(item => {
        if (category === 'all' || item.dataset.category === category) {
            item.style.display = 'block';
        } else {
            item.style.display = 'none';
        }
    });
}