// ========== GESTION ADMIN ==========
class AdminManager {
    constructor() {
        this.products = this.loadProducts();
        this.isAuthenticated = false;
        this.editingProductId = null;
        this.init();
    }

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
            }
        ];
    }

    loadProducts() {
        const saved = localStorage.getItem('products');
        let products = saved ? JSON.parse(saved) : this.getDefaultProducts();
        
        // Ensure all products have weights field
        products = products.map(product => ({
            ...product,
            weights: product.weights || [25, 50]
        }));
        
        return products;
    }

    saveProducts() {
        localStorage.setItem('products', JSON.stringify(this.products));
        this.updateStats();
        this.renderProductsList();
    }

    init() {
        // Gestion du login
        document.getElementById('loginForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.login();
        });

        // Gestion du formulaire produit
        document.getElementById('productForm').addEventListener('submit', (e) => {
            e.preventDefault();
            this.saveProduct();
        });

        // Bouton annuler
        document.getElementById('cancelEditBtn').addEventListener('click', () => {
            this.resetForm();
        });

        // Déconnexion
        document.getElementById('logoutBtn').addEventListener('click', () => {
            this.logout();
        });

        // Vérifier si déjà connecté
        const savedAuth = localStorage.getItem('adminAuth');
        if (savedAuth === 'true') {
            this.showDashboard();
        }
    }

    login() {
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;

        if (username === 'admin' && password === 'admin123') {
            this.isAuthenticated = true;
            localStorage.setItem('adminAuth', 'true');
            this.showDashboard();
        } else {
            alert('Identifiants incorrects');
        }
    }

    logout() {
        this.isAuthenticated = false;
        localStorage.removeItem('adminAuth');
        document.getElementById('dashboard').style.display = 'none';
        document.getElementById('loginContainer').style.display = 'flex';
    }

    showDashboard() {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('dashboard').style.display = 'block';
        this.updateStats();
        this.renderProductsList();
    }

    updateStats() {
        document.getElementById('totalProducts').textContent = this.products.length;
        const promoCount = this.products.filter(p => p.promoPrice && p.promoPrice < p.price).length;
        document.getElementById('promoProducts').textContent = promoCount;
        
        const orders = JSON.parse(localStorage.getItem('orders') || '[]');
        document.getElementById('totalOrders').textContent = orders.length;
    }

    saveProduct() {
        const fileInput = document.getElementById('productImage');
        const file = fileInput.files[0];

        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                const productData = {
                    id: this.editingProductId || Date.now(),
                    name: document.getElementById('productName').value,
                    category: document.getElementById('productCategory').value,
                    price: parseFloat(document.getElementById('productPrice').value),
                    promoPrice: document.getElementById('productPromoPrice').value ? 
                        parseFloat(document.getElementById('productPromoPrice').value) : null,
                    description: document.getElementById('productDescription').value,
                    weights: this.getSelectedWeights(),
                    image: e.target.result // data URL
                };

                this.saveProductData(productData);
            };
            reader.readAsDataURL(file);
        } else {
            // Si pas de nouveau fichier, garder l'image existante ou utiliser la valeur par défaut
            let imageUrl = 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400'; // default
            if (this.editingProductId) {
                const existingProduct = this.products.find(p => p.id === this.editingProductId);
                if (existingProduct && existingProduct.image) {
                    imageUrl = existingProduct.image;
                }
            }

            const productData = {
                id: this.editingProductId || Date.now(),
                name: document.getElementById('productName').value,
                category: document.getElementById('productCategory').value,
                price: parseFloat(document.getElementById('productPrice').value),
                promoPrice: document.getElementById('productPromoPrice').value ? 
                    parseFloat(document.getElementById('productPromoPrice').value) : null,
                description: document.getElementById('productDescription').value,
                weights: this.getSelectedWeights(),
                image: imageUrl
            };

            this.saveProductData(productData);
        }
    }

    saveProductData(productData) {
        if (this.editingProductId) {
            // Modification d'un produit existant
            const index = this.products.findIndex(p => p.id === this.editingProductId);
            if (index !== -1) {
                this.products[index] = productData;
            }
        } else {
            // Ajout d'un nouveau produit
            this.products.push(productData);
        }

        this.saveProducts();
        this.showNotification(this.editingProductId ? 'Produit modifié avec succès' : 'Produit ajouté avec succès');
        this.resetForm();
    }

    getSelectedWeights() {
        const weights = [];
        if (document.getElementById('weight25').checked) weights.push(25);
        if (document.getElementById('weight50').checked) weights.push(50);
        return weights.length > 0 ? weights : [25, 50]; // default to both if none selected
    }

    editProduct(productId) {
        const product = this.products.find(p => p.id === productId);
        if (!product) return;

        this.editingProductId = productId;
        document.getElementById('formTitle').textContent = 'Modifier le produit';
        document.getElementById('productId').value = productId;
        document.getElementById('productName').value = product.name;
        document.getElementById('productCategory').value = product.category;
        document.getElementById('productPrice').value = product.price;
        document.getElementById('productPromoPrice').value = product.promoPrice || '';
        document.getElementById('productDescription').value = product.description || '';

        // Définir les poids
        const weights = product.weights || [25, 50];
        document.getElementById('weight25').checked = weights.includes(25);
        document.getElementById('weight50').checked = weights.includes(50);

        // Afficher l'image actuelle
        if (product.image) {
            document.getElementById('currentImage').src = product.image;
            document.getElementById('currentImagePreview').style.display = 'block';
        } else {
            document.getElementById('currentImagePreview').style.display = 'none';
        }

        document.querySelector('.product-form-section').scrollIntoView({ behavior: 'smooth' });
    }

    deleteProduct(productId) {
        if (confirm('Êtes-vous sûr de vouloir supprimer ce produit ?')) {
            this.products = this.products.filter(p => p.id !== productId);
            this.saveProducts();
            this.showNotification('Produit supprimé');
        }
    }

    resetForm() {
        this.editingProductId = null;
        document.getElementById('formTitle').textContent = 'Ajouter un produit';
        document.getElementById('productForm').reset();
        document.getElementById('productId').value = '';
        document.getElementById('currentImagePreview').style.display = 'none';
        
        // Réinitialiser les poids
        document.getElementById('weight25').checked = true;
        document.getElementById('weight50').checked = true;
    }

    renderProductsList() {
        const tbody = document.getElementById('adminProductsList');
        
        tbody.innerHTML = this.products.map(product => {
            const hasPromo = product.promoPrice && product.promoPrice < product.price;
            const discount = hasPromo ? 
                Math.round(((product.price - product.promoPrice) / product.price) * 100) : 0;

            return `
                <tr>
                    <td>
                        <img src="${product.image}" alt="${product.name}">
                    </td>
                    <td>
                        <strong>${product.name}</strong>
                        ${hasPromo ? '<br><span class="badge badge-promo">-' + discount + '%</span>' : ''}
                    </td>
                    <td>${product.category}</td>
                    <td>
                        ${hasPromo ? `
                            <span style="text-decoration: line-through; color: #999;">${product.price} F</span><br>
                            <span style="color: #e74c3c; font-weight: bold;">${product.promoPrice} F</span>
                        ` : `
                            <span style="font-weight: bold;">${product.price} F</span>
                        `}
                    </td>
                    <td>
                        ${hasPromo ? '<i class="fas fa-check-circle" style="color: #2ecc71;"></i>' : 
                                    '<i class="fas fa-times-circle" style="color: #95a5a6;"></i>'}
                    </td>
                    <td>${(product.weights || [25, 50]).join(', ')}kg</td>
                    <td>
                        <div class="table-actions">
                            <button class="btn-icon edit" onclick="adminManager.editProduct(${product.id})">
                                <i class="fas fa-edit"></i>
                            </button>
                            <button class="btn-icon delete" onclick="adminManager.deleteProduct(${product.id})">
                                <i class="fas fa-trash"></i>
                            </button>
                        </div>
                    </td>
                </tr>
            `;
        }).join('');
    }

    showNotification(message) {
        const toast = document.getElementById('toast');
        const toastMessage = document.getElementById('toastMessage');
        
        toastMessage.textContent = message;
        toast.style.display = 'flex';
        toast.classList.add('show');
        
        // Masquer après 3 secondes
        setTimeout(() => {
            toast.classList.remove('show');
            setTimeout(() => {
                toast.style.display = 'none';
            }, 300);
        }, 3000);
    }
}

// Initialisation
let adminManager;
document.addEventListener('DOMContentLoaded', () => {
    adminManager = new AdminManager();
    window.adminManager = adminManager;
});