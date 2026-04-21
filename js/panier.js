// ========== GESTION DU PANIER ==========
class CartManager {
    constructor() {
        this.cart = this.loadCart();
        this.initEmailJS();
        this.renderCart();
        this.initEvents();
    }

    initEmailJS() {
        // Initialiser EmailJS - Remplacez YOUR_USER_ID par votre ID utilisateur EmailJS
        // Obtenez votre ID sur https://www.emailjs.com/
        emailjs.init("BmtigXxh0fUEjozTA");
    }

    loadCart() {
        const saved = localStorage.getItem('cart');
        return saved ? JSON.parse(saved) : [];
    }

    saveCart() {
        localStorage.setItem('cart', JSON.stringify(this.cart));
        this.updateCartCount();
    }

    loadProducts() {
        const saved = localStorage.getItem('products');
        return saved ? JSON.parse(saved) : [];
    }

    getCartTotal() {
        return this.cart.reduce((total, item) => {
            return total + (item.adjustedPrice * item.quantity);
        }, 0);
    }

    getOriginalTotal() {
        return this.cart.reduce((total, item) => {
            return total + (item.price * item.quantity * (item.weight / 25));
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

    removeItem(cartItemId) {
        this.cart = this.cart.filter(item => item.cartItemId !== cartItemId);
        this.saveCart();
        this.renderCart();
        this.showNotification('Produit retiré du panier');
    }

    updateQuantity(cartItemId, quantity) {
        const item = this.cart.find(item => item.cartItemId === cartItemId);
        if (item) {
            item.quantity = Math.max(1, parseInt(quantity) || 1);
            this.saveCart();
            this.renderCart();
        }
    }

    clearCart() {
        if (confirm('Voulez-vous vraiment vider le panier ?')) {
            this.cart = [];
            this.saveCart();
            this.renderCart();
            this.showNotification('Panier vidé');
        }
    }

    renderCart() {
        const cartItems = document.getElementById('cartItems');
        const cartEmpty = document.getElementById('cartEmpty');
        const cartSummary = document.getElementById('cartSummary');

        if (this.cart.length === 0) {
            cartItems.innerHTML = '';
            cartEmpty.style.display = 'block';
            cartSummary.style.display = 'none';
            return;
        }

        cartEmpty.style.display = 'none';
        cartSummary.style.display = 'block';

        // Rendu des articles
        cartItems.innerHTML = this.cart.map(item => {
            const price = item.adjustedPrice;
            const itemTotal = price * item.quantity;
            const hasPromo = item.promoPrice && item.promoPrice < item.price;

            return `
                <div class="cart-item">
                    <img src="${item.image}" alt="${item.name}" class="cart-item-image">
                    <div class="cart-item-info">
                        <h3>${item.name} (${item.weight}kg)</h3>
                        <div class="cart-item-price">
                            ${hasPromo ? `
                                <span style="text-decoration: line-through; color: #999;">${item.price * (item.weight / 25)} F</span>
                                <span style="color: #e74c3c; margin-left: 10px;">${price} F</span>
                            ` : `
                                <span>${price} F</span>
                            `}
                        </div>
                    </div>
                    <div class="cart-item-quantity">
                        <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.cartItemId}', ${item.quantity - 1})">
                            <i class="fas fa-minus"></i>
                        </button>
                        <input type="number" class="quantity-input" value="${item.quantity}" 
                               min="1" onchange="cartManager.updateQuantity('${item.cartItemId}', this.value)">
                        <button class="quantity-btn" onclick="cartManager.updateQuantity('${item.cartItemId}', ${item.quantity + 1})">
                            <i class="fas fa-plus"></i>
                        </button>
                    </div>
                    <div class="cart-item-total">
                        ${itemTotal} F
                    </div>
                    <div class="remove-item" onclick="cartManager.removeItem('${item.cartItemId}')">
                        <i class="fas fa-trash"></i>
                    </div>
                </div>
            `;
        }).join('');

        // Mise à jour du résumé
        const total = this.getCartTotal();
        const originalTotal = this.getOriginalTotal();
        const discount = originalTotal - total;

        document.getElementById('subtotal').textContent = `${originalTotal} FCFA`;
        document.getElementById('discount').textContent = discount > 0 ? `-${discount} FCFA` : '0 FCFA';
        document.getElementById('total').textContent = `${total} FCFA`;
    }

    validateOrder() {
        const name = document.getElementById('customerName').value;
        const phone = document.getElementById('customerPhone').value;
        const address = document.getElementById('customerAddress').value;

        if (!name || !phone || !address) {
            this.showNotification('Veuillez remplir tous les champs', 'error');
            return false;
        }

        if (this.cart.length === 0) {
            this.showNotification('Votre panier est vide', 'error');
            return false;
        }

        return { name, phone, address };
    }

    generateOrderMessage(customerInfo) {
        let message = `*NOUVELLE COMMANDE - RIZ & CÉRÉALES*\n\n`;
        message += `*Client:* ${customerInfo.name}\n`;
        message += `*Téléphone:* ${customerInfo.phone}\n`;
        message += `*Adresse:* ${customerInfo.address}\n\n`;
        message += `*PRODUITS COMMANDÉS:*\n`;

        this.cart.forEach(item => {
            const price = item.adjustedPrice;
            message += `- ${item.quantity}x ${item.name} (${item.weight}kg) = ${price * item.quantity} FCFA\n`;
        });

        message += `\n*TOTAL:* ${this.getCartTotal()} FCFA\n`;
        message += `\nMerci pour votre confiance ! 🙏`;

        return message;
    }

    async sendOrderViaWhatsApp() {
        const customerInfo = this.validateOrder();
        if (!customerInfo) return;

        const message = this.generateOrderMessage(customerInfo);
        const phoneNumber = '22376741496'; // Numéro WhatsApp du magasin
        
        window.open(`https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`, '_blank');
        
        this.saveOrder(customerInfo);
        this.showConfirmation();
    }

    async sendOrderViaEmail() {
        const customerInfo = this.validateOrder();
        if (!customerInfo) return;

        // Préparer les données pour EmailJS
        const nomClient = customerInfo.name;
        const telephone = customerInfo.phone;
        const adresse = customerInfo.address;
        
        // Créer la liste des produits
        const listeProduits = this.cart.map(item => {
            const price = item.adjustedPrice;
            return `${item.quantity}x ${item.name} (${item.weight}kg) - ${price * item.quantity} FCFA`;
        }).join('\n');
        
        const totalCommande = this.getCartTotal();

        try {
            // Envoyer l'email avec EmailJS
            // Remplacez "service_id" et "template_id" par vos vrais identifiants EmailJS
            await emailjs.send("service_cp8rllm", "template_ao8cslk", {
                name: nomClient,
                phone: telephone,
                address: adresse,
                products: listeProduits,
                total: totalCommande,
                time: new Date().toLocaleString()
            });
            
            this.saveOrder(customerInfo);
            this.showConfirmation();
            this.showNotification('Commande envoyée par email avec succès !');
        } catch (error) {
            console.error('Erreur d\'envoi:', error);
            this.showNotification('Erreur lors de l\'envoi de l\'email', 'error');
        }
    }

    saveOrder(customerInfo) {
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        
        const order = {
            id: Date.now(),
            date: new Date().toISOString(),
            customer: customerInfo,
            items: this.cart,
            total: this.getCartTotal()
        };

        orders.push(order);
        localStorage.setItem('orders', JSON.stringify(orders));
        
        // Sauvegarde temporaire de la dernière commande
        localStorage.setItem('lastOrder', JSON.stringify(order));
        
        // Vider le panier
        this.cart = [];
        this.saveCart();
        this.renderCart();
    }

    showConfirmation() {
        const modal = document.getElementById('confirmationModal');
        modal.classList.add('show');
    }

    showNotification(message, type = 'success') {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        toastMessage.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    initEvents() {
        // Bouton WhatsApp
        document.getElementById('orderWhatsApp').addEventListener('click', () => {
            this.sendOrderViaWhatsApp();
        });

        // Bouton Email
        document.getElementById('orderEmail').addEventListener('click', () => {
            this.sendOrderViaEmail();
        });

        // Vider le panier
        document.getElementById('clearCartBtn').addEventListener('click', () => {
            this.clearCart();
        });

        // Fermer le modal
        document.getElementById('closeModalBtn').addEventListener('click', () => {
            document.getElementById('confirmationModal').classList.remove('show');
            window.location.href = 'index.html';
        });
    }
}

// Initialisation
let cartManager;
document.addEventListener('DOMContentLoaded', () => {
    cartManager = new CartManager();
    window.cartManager = cartManager;
});