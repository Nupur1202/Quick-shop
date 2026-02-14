const products = [
    {
        id: 1,
        name: "Organic Bananas",
        category: "fruits",
        price: 1.99,
        image: "🍌"
    },
    {
        id: 2,
        name: "Fresh Spinach",
        category: "vegetables",
        price: 2.49,
        image: "🥬"
    },
    {
        id: 3,
        name: "Whole Milk",
        category: "dairy",
        price: 3.99,
        image: "🥛"
    },
    {
        id: 4,
        name: "Sourdough Bread",
        category: "bakery",
        price: 4.50,
        image: "🍞"
    },
    {
        id: 5,
        name: "Red Apples",
        category: "fruits",
        price: 2.99,
        image: "🍎"
    },
    {
        id: 6,
        name: "Carrots",
        category: "vegetables",
        price: 1.49,
        image: "🥕"
    },
    {
        id: 7,
        name: "Cheddar Cheese",
        category: "dairy",
        price: 5.99,
        image: "🧀"
    },
    {
        id: 8,
        name: "Croissants",
        category: "bakery",
        price: 3.99,
        image: "🥐"
    },
    {
        id: 9,
        name: "Avocado",
        category: "vegetables",
        price: 1.99,
        image: "🥑"
    },
    {
        id: 10,
        name: "Strawberries",
        category: "fruits",
        price: 3.49,
        image: "🍓"
    },
    {
        id: 11,
        name: "Greek Yogurt",
        category: "dairy",
        price: 1.29,
        image: "🍶"
    },
    {
        id: 12,
        name: "Bagel",
        category: "bakery",
        price: 1.00,
        image: "🥯"
    }
];

let cart = [];

const productsGrid = document.getElementById('products-grid');
const cartModal = document.querySelector('.cart-modal');
const overlay = document.querySelector('.overlay');
const cartBtn = document.getElementById('cart-btn');
const closeCartBtn = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartTotalElement = document.getElementById('cart-total-price');
const cartCountElement = document.querySelector('.cart-count');
const cartItemsCountElement = document.getElementById('cart-items-count');
const filterBtns = document.querySelectorAll('.filter-btn');

// Initialize the app
function init() {
    renderProducts(products);
    setupEventListeners();
}

function renderProducts(productsToRender) {
    productsGrid.innerHTML = '';
    productsToRender.forEach(product => {
        const productCard = document.createElement('div');
        productCard.classList.add('product-card');
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div>
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-title">${product.name}</h3>
                    <div class="product-price">$${product.price.toFixed(2)}</div>
                </div>
                <button class="add-to-cart-btn" onclick="addToCart(${product.id})">
                    <i class="fa-solid fa-cart-plus"></i> Add to Cart
                </button>
            </div>
        `;
        productsGrid.appendChild(productCard);
    });
}

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCartUI();
    openCart();
}

function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) {
            removeFromCart(productId);
        } else {
            updateCartUI();
        }
    }
}

function updateCartUI() {
    // Update Cart Count
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCountElement.textContent = totalItems;
    cartItemsCountElement.textContent = `(${totalItems})`;

    // Update Cart Items HTML
    cartItemsContainer.innerHTML = '';

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-cart-message" style="text-align: center; color: #7f8c8d; margin-top: 2rem;">Your cart is empty.</div>';
    } else {
        cart.forEach(item => {
            const cartItem = document.createElement('div');
            cartItem.classList.add('cart-item');
            cartItem.innerHTML = `
                <div style="font-size: 2rem; margin-right: 1rem;">${item.image}</div>
                <div class="cart-item-details">
                    <div class="cart-item-title">${item.name}</div>
                    <div class="cart-item-price">$${item.price.toFixed(2)}</div>
                    <div class="cart-item-quantity">
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                        <span>${item.quantity}</span>
                        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    </div>
                </div>
                <div class="remove-item" onclick="removeFromCart(${item.id})">
                    <i class="fa-solid fa-trash"></i>
                </div>
            `;
            cartItemsContainer.appendChild(cartItem);
        });
    }

    // Update Total Price
    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotalElement.textContent = `$${total.toFixed(2)}`;
}

function openCart() {
    cartModal.style.right = '0';
    overlay.style.display = 'block';
    setTimeout(() => {
        overlay.style.opacity = '1';
    }, 10);
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
}

function closeCart() {
    cartModal.style.right = '-400px'; // Hide off-screen
    overlay.style.opacity = '0';
    setTimeout(() => {
        overlay.style.display = 'none';
    }, 300);
    document.body.style.overflow = '';
}

function setupEventListeners() {
    // Filter Tabs
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            // Remove active class from all
            filterBtns.forEach(b => b.classList.remove('active'));
            // Add active to clicked
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');

            if (filterValue === 'all') {
                renderProducts(products);
            } else {
                const filtered = products.filter(p => p.category === filterValue);
                renderProducts(filtered);
            }
        });
    });

    // Cart Toggle
    cartBtn.addEventListener('click', openCart);
    closeCartBtn.addEventListener('click', closeCart);
    overlay.addEventListener('click', closeCart);
}

// Global functions for onclick events in HTML
window.addToCart = addToCart;
window.updateQuantity = updateQuantity;
window.removeFromCart = removeFromCart;

// Start
init();
