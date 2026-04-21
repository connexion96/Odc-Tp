// ========== GESTION DES PRODUITS ==========
class ProductManager {
    constructor() {
        this.products = this.loadProducts();
        this.cart = this.loadCart();
        this.currentCategory = 'all';
        this.searchTerm = '';
    }

    // Produits par défaut
    getDefaultProducts() {
        return [
            {
                id: 1,
                name: 'Riz Parfumé Thaï',
                category: 'riz',
                price: 2500,
                promoPrice: 2000,
                description: 'Riz parfumé de qualité supérieure',
                image: 'images/bella.jpeg',
                weights: [25, 50]
            },
            {
                id: 2,
                name: 'Mil Bio',
                category: 'mil',
                price: 1800,
                promoPrice: null,
                description: 'Mil biologique cultivé localement',
                image: 'images/gambiaka.jpeg',
                weights: [25, 50]
            },
            {
                id: 3,
                name: 'Maïs Grain',
                category: 'mais',
                price: 1500,
                promoPrice: 1200,
                description: 'Maïs grain de première qualité',
                image: 'images/mais-grain.jpg',
                weights: [25, 50]
            },
            {
                id: 4,
                name: 'Blé Dur',
                category: 'ble',
                price: 2000,
                promoPrice: null,
                description: 'Blé dur pour pâtes et couscous',
                image: 'images/waraba.jpg',
                weights: [25, 50]
            },
            {
                id: 5,
                name: 'Riz Basmati',
                category: 'riz',
                price: 3000,
                promoPrice: 2500,
                description: 'Riz basmati long grain',
                image: 'images/riz-basmati.jpg',
                weights: [25, 50]
            },
            {
                id: 6,
                name: 'Sorgho Rouge',
                category: 'autres',
                price: 1600,
                promoPrice: 1400,
                description: 'Sorgho rouge riche en nutriments',
                image: 'images/sewa.jpeg',
                weights: [25, 50]
            }
        ];
    }

    loadProducts() {
        const saved = localStorage.getItem('products');
        let products = saved ? JSON.parse(saved) : this.getDefaultProducts();
        
        console.log('Loaded products from storage:', products.length);
        
        // Ensure all products have weights field
        products = products.map(product => ({
            ...product,
            weights: product.weights || [25, 50]
        }));
        
        console.log('Products after ensuring weights:', products);
        
        return products;
    }

    saveProducts() {
        localStorage.setItem('products', JSON.stringify(this.products));
    }

    loadCart() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    getProducts() {
        let filtered = this.products;

        if (this.currentCategory !== 'all') {
            filtered = filtered.filter(p => p.category === this.currentCategory);
        }

        if (this.searchTerm) {
            filtered = filtered.filter(p => 
                p.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
                p.description.toLowerCase().includes(this.searchTerm.toLowerCase())
            );
        }

        return filtered;
    }

    addToCart(productId, quantity = 1, weight = 25) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        // Calculate price based on weight (assuming base price is for 25kg)
        const basePrice = product.promoPrice || product.price;
        const adjustedPrice = weight === 50 ? basePrice * 2 : basePrice;

        const cartItemId = `${productId}-${weight}`;
        const existingItem = this.cart.find(item => item.cartItemId === cartItemId);
        
        if (existingItem) {
            existingItem.quantity += quantity;
        } else {
            this.cart.push({
                ...product,
                quantity: quantity,
                weight: weight,
                adjustedPrice: adjustedPrice,
                cartItemId: cartItemId
            });
        }

        this.saveCart();
        this.showNotification('Produit ajouté au panier');
    }

    removeFromCart(productId) {
        this.cart = this.cart.filter(item => item.id !== productId);
        this.saveCart();
    }

    updateCartQuantity(productId, quantity) {
        const item = this.cart.find(item => item.id === productId);
        if (item) {
            item.quantity = Math.max(1, quantity);
            this.saveCart();
        }
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => {
            return total + (item.adjustedPrice * item.quantity);
        }, 0);
    }

    getCartCount() {
        return this.cart.reduce((count, item) => count + item.quantity, 0);
    }

    updateCartCount() {
        const countElements = document.querySelectorAll('#cartCount');
        const count = this.getCartCount();
        countElements.forEach(el => el.textContent = count);
    }

    showNotification(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }
}

// ========== RENDERER ==========
class ProductRenderer {
    constructor(manager) {
        this.manager = manager;
    }

    renderProducts() {
        const grid = document.getElementById('productsGrid');
        const products = this.manager.getProducts();

        console.log('Rendering products:', products.length);

        if (products.length === 0) {
            grid.innerHTML = '<p class="no-products">Aucun produit trouvé</p>';
            return;
        }

        grid.innerHTML = products.map(product => this.createProductCard(product)).join('');
        this.attachAddToCartEvents();
    }

    createProductCard(product) {
        const hasPromo = product.promoPrice && product.promoPrice < product.price;
        const basePrice = hasPromo ? product.promoPrice : product.price;
        const discount = hasPromo ? Math.round(((product.price - product.promoPrice) / product.price) * 100) : 0;

        const weightOptions = (product.weights || [25, 50]).map(weight => 
            `<option value="${weight}">${weight}kg</option>`
        ).join('');

        return `
            <div class="product-card" data-category="${product.category}">
                ${hasPromo ? '<span class="product-badge">Promotion -' + discount + '%</span>' : ''}
                <img src="${product.image}" alt="${product.name}" class="product-image">
                <div class="product-info">
                    <div class="product-category">${product.category}</div>
                    <h3 class="product-name">${product.name}</h3>
                    <p class="product-description">${product.description}</p>
                    <div class="weight-selector">
                        <label for="weight-${product.id}">Poids:</label>
                        <select id="weight-${product.id}" class="weight-select" data-id="${product.id}">
                            ${weightOptions}
                        </select>
                    </div>
                    <div class="product-price" id="price-${product.id}">
                        ${hasPromo ? `
                            <span class="old-price">${product.price} FCFA</span>
                            <span class="promo-price">${basePrice} FCFA</span>
                        ` : `
                            <span class="regular-price">${basePrice} FCFA</span>
                        `}
                    </div>
                    <button class="add-to-cart-btn" data-id="${product.id}">
                        <i class="fas fa-cart-plus"></i> Ajouter au panier
                    </button>
                </div>
            </div>
        `;
    }

    attachAddToCartEvents() {
        document.querySelectorAll('.add-to-cart-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const productId = parseInt(btn.dataset.id);
                const weightSelect = document.getElementById(`weight-${productId}`);
                const weight = weightSelect ? parseInt(weightSelect.value) : 25;
                this.manager.addToCart(productId, 1, weight);
            });
        });

        // Attach weight change events
        document.querySelectorAll('.weight-select').forEach(select => {
            select.addEventListener('change', (e) => {
                const productId = parseInt(e.target.dataset.id);
                const weight = parseInt(e.target.value);
                this.updatePriceDisplay(productId, weight);
            });
        });
    }

    updatePriceDisplay(productId, weight) {
        const product = this.manager.products.find(p => p.id === productId);
        if (!product) return;

        const hasPromo = product.promoPrice && product.promoPrice < product.price;
        const basePrice = hasPromo ? product.promoPrice : product.price;
        const adjustedPrice = weight === 50 ? basePrice * 2 : basePrice;
        const oldPrice = weight === 50 ? product.price * 2 : product.price;

        const priceDiv = document.getElementById(`price-${productId}`);
        priceDiv.innerHTML = hasPromo ? `
            <span class="old-price">${oldPrice} FCFA</span>
            <span class="promo-price">${adjustedPrice} FCFA</span>
        ` : `
            <span class="regular-price">${adjustedPrice} FCFA</span>
        `;
    }
}

// ========== INITIALISATION ==========
document.addEventListener('DOMContentLoaded', () => {
    console.log('DOM loaded, initializing...');
    const manager = new ProductManager();
    const renderer = new ProductRenderer(manager);

    console.log('Manager created, products:', manager.products.length);
    
    // Rendu initial
    renderer.renderProducts();
    manager.updateCartCount();

    // Filtres par catégorie
    document.querySelectorAll('.category-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            manager.currentCategory = btn.dataset.category;
            renderer.renderProducts();
        });
    });

    // Recherche
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        searchTimeout = setTimeout(() => {
            manager.searchTerm = e.target.value;
            renderer.renderProducts();
        }, 300);
    });

    // Menu mobile
    const menuBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    menuBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
    });

    // WhatsApp Order
    document.getElementById('whatsappOrderBtn').addEventListener('click', (e) => {
        e.preventDefault();
        const phone = '22376741496';
        const message = 'Bonjour, je souhaite passer une commande de céréales.';
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
    });

    // Smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
});