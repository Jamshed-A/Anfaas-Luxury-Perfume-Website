// ========================================
// ANFAAS - PRODUCTS DATA & FUNCTIONS
// ========================================

// Sample product data - in a real implementation, this would come from an API
const sampleProducts = [
    {
        id: '1',
        name: 'Essence de Anfaas',
        price: 180,
        category: 'for-her',
        description: 'A delicate blend of jasmine and rose petals with a hint of vanilla.',
        sizes: ['50ml', '100ml'],
        notes: {
            top: 'Bergamot, Lemon',
            middle: 'Jasmine, Rose',
            base: 'Vanilla, Musk'
        },
        lastingHours: 10,
        image: 'images/products/essence-de-lumiere.svg',
        alt: 'Essence de Anfaas perfume bottle'
    },
    {
        id: '2',
        name: 'Midnight Elegance',
        price: 220,
        category: 'for-him',
        description: 'Bold and sophisticated with rich woody notes and leather accents.',
        sizes: ['50ml', '100ml', '200ml'],
        notes: {
            top: 'Black Pepper, Cardamom',
            middle: 'Leather, Tobacco',
            base: 'Sandalwood, Amber'
        },
        lastingHours: 12,
        image: 'images/products/noir-eclat.svg',
        alt: 'Midnight Elegance perfume bottle'
    },
    {
        id: '3',
        name: 'Royal Oud',
        price: 350,
        category: 'oud',
        description: 'Rare and precious oud wood combined with saffron and rose.',
        sizes: ['30ml', '50ml'],
        notes: {
            top: 'Saffron, Rose',
            middle: 'Agarwood, Patchouli',
            base: 'Vetiver, Musk'
        },
        lastingHours: 14,
        image: 'images/products/pure-oud.svg',
        alt: 'Royal Oud perfume bottle'
    },
    {
        id: '4',
        name: 'Timeless Grace',
        price: 195,
        category: 'for-her',
        description: 'Timeless elegance with white florals and soft musk.',
        sizes: ['50ml', '100ml'],
        notes: {
            top: 'Orange Blossom, Pear',
            middle: 'White Flowers, Peony',
            base: 'Cashmere Wood, Musk'
        },
        lastingHours: 9,
        image: 'images/products/eternelle.svg',
        alt: 'Timeless Grace perfume bottle'
    },
    {
        id: '5',
        name: 'Wild Dawn',
        price: 165,
        category: 'for-him',
        description: 'Fresh and invigorating with citrus and aromatic herbs.',
        sizes: ['50ml', '100ml'],
        notes: {
            top: 'Citrus, Mint',
            middle: 'Lavender, Sage',
            base: 'Oakmoss, Cedar'
        },
        lastingHours: 8,
        image: 'images/products/aube-sauvage.svg',
        alt: 'Wild Dawn perfume bottle'
    },
    {
        id: '6',
        name: 'Perfect Harmony',
        price: 175,
        category: 'unisex',
        description: 'Perfect balance of floral and woody notes for everyone.',
        sizes: ['50ml', '100ml'],
        notes: {
            top: 'Green Tea, Mandarin',
            middle: 'Lily, Geranium',
            base: 'Sandalwood, Amber'
        },
        lastingHours: 10,
        image: 'images/products/harmonie-unisexe.svg',
        alt: 'Perfect Harmony perfume bottle'
    },
    {
        id: '7',
        name: 'Eternal Rose',
        price: 210,
        category: 'floral',
        description: 'Rich rose fragrance with hints of bergamot and patchouli.',
        sizes: ['30ml', '50ml', '100ml'],
        notes: {
            top: 'Bergamot, Pink Pepper',
            middle: 'Turkish Rose, Damask Rose',
            base: 'Patchouli, Vanilla'
        },
        lastingHours: 11,
        image: 'images/products/rose-eternelle.svg',
        alt: 'Eternal Rose perfume bottle'
    },
    {
        id: '8',
        name: 'Ocean Mist',
        price: 145,
        category: 'fresh',
        description: 'Ocean breeze with marine accords and citrus notes.',
        sizes: ['50ml', '100ml'],
        notes: {
            top: 'Sea Salt, Citrus',
            middle: 'Marine Accord, Water Lily',
            base: 'Driftwood, Musk'
        },
        lastingHours: 7,
        image: 'images/products/brise-marine.svg',
        alt: 'Ocean Mist perfume bottle'
    }
];

// Get all products
function getProducts() {
    // In a real implementation, this would fetch from an API
    // For now, return the sample data
    return sampleProducts;
}

// Get product by ID
function getProductById(id) {
    const products = getProducts();
    return products.find(product => product.id === id);
}

// Get related products
function getRelatedProducts(currentProductId, category) {
    const products = getProducts();

    // Get products from the same category, excluding current product
    return products
        .filter(product =>
            product.category === category &&
            product.id !== currentProductId
        )
        .slice(0, 4); // Limit to 4 related products
}

// Render products to a container
function renderProducts(products, container) {
    if (!container) return;

    // Clear container
    container.innerHTML = '';

    if (products.length === 0) {
        container.innerHTML = '<p class="no-products">No products found.</p>';
        return;
    }

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';

        productCard.innerHTML = `
            <div class="product-image">
                <img src="${product.image}" alt="${product.alt}" loading="lazy" onerror="this.onerror=null;this.src='images/products/placeholder.svg'">
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <p class="product-price">$${product.price.toFixed(2)}</p>
                <a href="product-detail.html?id=${product.id}" class="view-details">View Details</a>
            </div>
        `;

        container.appendChild(productCard);
    });
}

// Render product detail
function renderProductDetail(product) {
    if (!product) return;

    // Update product detail page elements
    document.getElementById('product-title').textContent = `${product.name} | Anfaas`;
    document.getElementById('product-description').content = `Discover ${product.name} - ${product.description}`;

    if (document.getElementById('main-product-image')) {
        document.getElementById('main-product-image').src = product.image;
        document.getElementById('main-product-image').alt = product.alt;
    }

    if (document.getElementById('product-name')) {
        document.getElementById('product-name').textContent = product.name;
    }

    if (document.getElementById('product-price')) {
        document.getElementById('product-price').textContent = `$${product.price.toFixed(2)}`;
    }

    if (document.getElementById('product-description-text')) {
        document.getElementById('product-description-text').textContent = product.description;
    }

    // Update fragrance notes
    if (document.getElementById('top-notes')) {
        document.getElementById('top-notes').textContent = product.notes.top || 'Not specified';
    }
    if (document.getElementById('middle-notes')) {
        document.getElementById('middle-notes').textContent = product.notes.middle || 'Not specified';
    }
    if (document.getElementById('base-notes')) {
        document.getElementById('base-notes').textContent = product.notes.base || 'Not specified';
    }

    // Update lasting hours
    if (document.getElementById('lasting-hours')) {
        document.getElementById('lasting-hours').textContent = `${product.lastingHours} hours`;
    }

    // Update size options
    if (document.getElementById('size-options')) {
        const sizeOptionsDiv = document.getElementById('size-options');
        sizeOptionsDiv.innerHTML = '';
        product.sizes.forEach(size => {
            const sizeBtn = document.createElement('button');
            sizeBtn.className = 'size-option';
            sizeBtn.textContent = size;
            sizeBtn.onclick = () => {
                // Remove active class from all buttons
                document.querySelectorAll('.size-option').forEach(btn => {
                    btn.classList.remove('active');
                });
                // Add active class to clicked button
                sizeBtn.classList.add('active');
            };
            sizeOptionsDiv.appendChild(sizeBtn);
        });

        // Set first size as active
        if (sizeOptionsDiv.firstChild) {
            sizeOptionsDiv.firstChild.classList.add('active');
        }
    }
}

// Filter products by category
function filterProductsByCategory(products, category) {
    if (!category) return products;
    return products.filter(product => product.category === category);
}

// Filter products by price range
function filterProductsByPrice(products, minPrice, maxPrice) {
    if (minPrice === undefined && maxPrice === undefined) return products;

    return products.filter(product => {
        if (minPrice !== undefined && maxPrice !== undefined) {
            return product.price >= minPrice && product.price <= maxPrice;
        } else if (minPrice !== undefined) {
            return product.price >= minPrice;
        } else if (maxPrice !== undefined) {
            return product.price <= maxPrice;
        }
        return true;
    });
}

// Search products by name or description
function searchProducts(products, searchTerm) {
    if (!searchTerm) return products;

    const term = searchTerm.toLowerCase();
    return products.filter(product =>
        product.name.toLowerCase().includes(term) ||
        product.description.toLowerCase().includes(term)
    );
}

// Sort products
function sortProducts(products, sortBy) {
    switch (sortBy) {
        case 'price-low':
            return [...products].sort((a, b) => a.price - b.price);
        case 'price-high':
            return [...products].sort((a, b) => b.price - a.price);
        case 'name-asc':
            return [...products].sort((a, b) => a.name.localeCompare(b.name));
        case 'name-desc':
            return [...products].sort((a, b) => b.name.localeCompare(a.name));
        case 'newest':
            // In a real implementation, this would sort by creation date
            return [...products];
        default:
            return products;
    }
}

// Get unique categories
function getCategories(products) {
    const categories = new Set();
    products.forEach(product => {
        categories.add(product.category);
    });
    return Array.from(categories);
}

// Get price range
function getPriceRange(products) {
    if (products.length === 0) return { min: 0, max: 0 };

    const prices = products.map(p => p.price);
    return {
        min: Math.min(...prices),
        max: Math.max(...prices)
    };
}

// Add to cart functionality
function addToCart(product, quantity = 1) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

    // Check if product already exists in cart
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({
            ...product,
            quantity: quantity
        });
    }

    localStorage.setItem('cart', JSON.stringify(cart));

    // Show notification
    if (window.showNotification) {
        window.showNotification(`${product.name} added to cart!`);
    } else {
        alert(`${product.name} added to cart!`);
    }

    // Update cart count in header
    updateCartCount();
}

// Update cart count in header
function updateCartCount() {
    const cart = JSON.parse(localStorage.getItem('cart')) || [];
    const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

    const cartIcon = document.querySelector('.nav-icon:last-child');
    if (cartIcon) {
        // Remove existing badge
        const existingBadge = cartIcon.querySelector('.cart-badge');
        if (existingBadge) {
            existingBadge.remove();
        }

        // Add new badge if there are items
        if (totalItems > 0) {
            const badge = document.createElement('span');
            badge.className = 'cart-badge';
            badge.textContent = totalItems;
            badge.style.cssText = `
                position: absolute;
                top: -5px;
                right: -5px;
                background: var(--accent-gold);
                color: white;
                border-radius: 50%;
                width: 20px;
                height: 20px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 0.7rem;
                font-weight: bold;
            `;
            cartIcon.style.position = 'relative';
            cartIcon.appendChild(badge);
        }
    }
}

// Get cart items
function getCartItems() {
    return JSON.parse(localStorage.getItem('cart')) || [];
}

// Remove item from cart
function removeFromCart(productId) {
    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    cart = cart.filter(item => item.id !== productId);
    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
}

// Update item quantity in cart
function updateCartItemQuantity(productId, quantity) {
    if (quantity <= 0) {
        removeFromCart(productId);
        return;
    }

    let cart = JSON.parse(localStorage.getItem('cart')) || [];
    const item = cart.find(item => item.id === productId);

    if (item) {
        item.quantity = quantity;
        localStorage.setItem('cart', JSON.stringify(cart));
        updateCartCount();
    }
}

// Calculate cart total
function calculateCartTotal() {
    const cart = getCartItems();
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
}

// Calculate cart item count
function calculateCartItemCount() {
    const cart = getCartItems();
    return cart.reduce((total, item) => total + item.quantity, 0);
}

// Empty cart
function emptyCart() {
    localStorage.removeItem('cart');
    updateCartCount();
}

// Initialize cart functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    updateCartCount();
});

// Export functions for use in other scripts
window.getProducts = getProducts;
window.getProductById = getProductById;
window.getRelatedProducts = getRelatedProducts;
window.renderProducts = renderProducts;
window.renderProductDetail = renderProductDetail;
window.filterProductsByCategory = filterProductsByCategory;
window.filterProductsByPrice = filterProductsByPrice;
window.searchProducts = searchProducts;
window.sortProducts = sortProducts;
window.getCategories = getCategories;
window.getPriceRange = getPriceRange;
window.addToCart = addToCart;
window.updateCartCount = updateCartCount;
window.getCartItems = getCartItems;
window.removeFromCart = removeFromCart;
window.updateCartItemQuantity = updateCartItemQuantity;
window.calculateCartTotal = calculateCartTotal;
window.calculateCartItemCount = calculateCartItemCount;
window.emptyCart = emptyCart;

// Add sample data to localStorage if not exists (for demo purposes)
if (!localStorage.getItem('sampleDataInitialized')) {
    localStorage.setItem('sampleDataInitialized', 'true');
    localStorage.setItem('products', JSON.stringify(sampleProducts));
}