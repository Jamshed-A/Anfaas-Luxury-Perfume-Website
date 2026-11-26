// ========================================
// ANFAAS - MAIN JAVASCRIPT
// ========================================

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeHamburgerMenu();
    initializeImageUploadSystem();
    initializeSmoothScrolling();
    initializeAccessibilityFeatures();
});

// Navigation Initialization
function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            // Add active class to clicked link
            this.classList.add('active');
        });
    });
}

// Hamburger Menu
function initializeHamburgerMenu() {
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');

    if (hamburger && navMenu) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking on a link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function() {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', function(e) {
            if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }
}

// Smooth Scrolling
function initializeSmoothScrolling() {
    // Add smooth scrolling to anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();

            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Accessibility Features
function initializeAccessibilityFeatures() {
    // Add keyboard navigation support
    document.addEventListener('keydown', function(e) {
        // Skip to main content
        if (e.key === 'Tab' && e.shiftKey && e.target.matches('.nav-link')) {
            const skipLink = document.createElement('a');
            skipLink.href = '#main-content';
            skipLink.textContent = 'Skip to main content';
            skipLink.style.cssText = `
                position: absolute;
                top: -40px;
                left: 6px;
                background: ${getComputedStyle(document.documentElement).getPropertyValue('--accent-gold')};
                color: white;
                padding: 8px;
                text-decoration: none;
                z-index: 1000;
            `;
            document.body.insertBefore(skipLink, document.body.firstChild);

            skipLink.focus();
            skipLink.addEventListener('blur', () => {
                skipLink.remove();
            });
        }
    });

    // Ensure focus visibility
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
}

// Image Upload System
function initializeImageUploadSystem() {
    // Create admin panel for image management
    createAdminPanel();

    // Initialize image upload functionality
    setupImageUploads();
}

// Admin Panel Creation
function createAdminPanel() {
    // Only create admin panel for authorized users
    // In a real implementation, this would check for admin privileges

    const adminPanel = document.createElement('div');
    adminPanel.id = 'admin-panel';
    adminPanel.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: var(--accent-gold);
        color: white;
        padding: 10px 15px;
        border-radius: 5px;
        cursor: pointer;
        z-index: 1000;
        display: none;
    `;
    adminPanel.textContent = 'Admin Panel';

    // Show admin panel if user has admin privileges (demo implementation)
    // In real app, this would check user role/permissions
    if (localStorage.getItem('isAdmin') === 'true') {
        adminPanel.style.display = 'block';
    }

    document.body.appendChild(adminPanel);

    adminPanel.addEventListener('click', function() {
        showImageManagementModal();
    });
}

// Image Management Modal
function showImageManagementModal() {
    // Create modal overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0,0,0,0.8);
        display: flex;
        align-items: center;
        justify-content: center;
        z-index: 1001;
    `;

    // Create modal content
    const modal = document.createElement('div');
    modal.style.cssText = `
        background: white;
        padding: 20px;
        border-radius: 10px;
        max-width: 600px;
        width: 90%;
        max-height: 80vh;
        overflow-y: auto;
    `;

    modal.innerHTML = `
        <h2>Image Management</h2>
        <div class="upload-section">
            <h3>Upload New Images</h3>
            <div>
                <label>Image Type:</label>
                <select id="image-type">
                    <option value="products">Product Images</option>
                    <option value="hero">Hero Images</option>
                    <option value="brand">Brand Images</option>
                    <option value="categories">Category Images</option>
                </select>
            </div>
            <div style="margin-top: 10px;">
                <label for="image-upload">Choose Image:</label>
                <input type="file" id="image-upload" accept="image/*">
            </div>
            <button id="upload-btn" style="margin-top: 10px; padding: 10px 20px; background: var(--accent-gold); color: white; border: none; border-radius: 5px; cursor: pointer;">Upload</button>
        </div>
        <div style="margin-top: 20px;">
            <button id="close-modal" style="padding: 10px 20px; background: #ccc; border: none; border-radius: 5px; cursor: pointer;">Close</button>
        </div>
    `;

    overlay.appendChild(modal);
    document.body.appendChild(overlay);

    // Close modal
    document.getElementById('close-modal').addEventListener('click', function() {
        overlay.remove();
    });

    // Upload functionality
    document.getElementById('upload-btn').addEventListener('click', function() {
        const fileInput = document.getElementById('image-upload');
        const imageType = document.getElementById('image-type').value;

        if (fileInput.files.length === 0) {
            alert('Please select an image to upload.');
            return;
        }

        const file = fileInput.files[0];
        const reader = new FileReader();

        reader.onload = function(e) {
            // In a real implementation, this would upload to server
            // For demo, we'll just show success message
            alert(`Image uploaded successfully to ${imageType} folder!`);

            // Clear file input
            fileInput.value = '';
        };

        reader.readAsDataURL(file);
    });
}

// Setup Image Uploads
function setupImageUploads() {
    // This function would normally handle actual image upload functionality
    // In a real implementation, this would connect to backend API
}

// Utility Functions
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Scroll to top functionality
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Format currency
function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
    }).format(amount);
}

// Check if element is in viewport
function isInViewport(element) {
    const rect = element.getBoundingClientRect();
    return (
        rect.top >= 0 &&
        rect.left >= 0 &&
        rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
        rect.right <= (window.innerWidth || document.documentElement.clientWidth)
    );
}

// Lazy loading for images
function initializeLazyLoading() {
    const images = document.querySelectorAll('img[loading="lazy"]');

    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                // Image is already loaded via HTML, so we just observe
                observer.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

// Initialize lazy loading after DOM content loads
if ('IntersectionObserver' in window) {
    initializeLazyLoading();
}

// Add to cart functionality (will be extended by products.js)
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({
            ...product,
            quantity: 1
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    // Show notification
    showNotification(`${product.name} added to cart!`);
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: var(--accent-gold);
        color: white;
        padding: 15px 20px;
        border-radius: 5px;
        z-index: 1002;
        animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;

    document.body.appendChild(notification);

    // Remove after 3 seconds
    setTimeout(() => {
        notification.remove();
    }, 3000);
}

// Newsletter subscription
function initializeNewsletter() {
    const newsletterForm = document.querySelector('.newsletter-form');

    if (newsletterForm) {
        newsletterForm.addEventListener('submit', function(e) {
            e.preventDefault();

            const email = this.querySelector('input[type="email"]').value;

            // In real implementation, send to backend
            alert(`Thank you for subscribing with ${email}!`);

            this.reset();
        });
    }
}

// Initialize newsletter if form exists
initializeNewsletter();

// Export functions for use in other scripts
window.addToCart = addToCart;
window.formatCurrency = formatCurrency;
window.showNotification = showNotification;