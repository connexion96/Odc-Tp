# Cahier des Charges - Site Web Riz & Céréales

## 1. Présentation du Projet

### 1.1 Contexte
Le projet consiste à développer un site web de commerce électronique pour une épicerie spécialisée dans la vente de céréales (riz, mil, maïs, blé, etc.) au Mali. Le site permettra aux clients de découvrir les produits, les ajouter à un panier virtuel et passer des commandes via WhatsApp.

### 1.2 Objectifs
- Créer une présence en ligne pour l'épicerie Riz & Céréales
- Faciliter l'achat de produits céréaliers
- Offrir une interface utilisateur intuitive et responsive
- Permettre la gestion des produits via un panneau d'administration
- Intégrer un système de commande simple via WhatsApp

## 2. Public Cible

### 2.1 Utilisateurs finaux
- Clients particuliers au Mali
- Acheteurs de produits céréaliers
- Utilisateurs d'Internet avec smartphones et ordinateurs
- Public francophone

### 2.2 Administrateurs
- Propriétaire de l'épicerie
- Personnel autorisé à gérer les produits

## 3. Fonctionnalités Requises

### 3.1 Page d'accueil (index.html)
- **Navigation** : Menu avec liens vers Accueil, Produits, Contact, Admin
- **Section Hero** : Présentation de l'épicerie avec call-to-action
- **Filtres de catégories** : Boutons pour filtrer par type de céréale (Tous, Riz, Mil, Maïs, Blé, Autres)
- **Section Produits** : Grille de produits avec images, noms, prix, descriptions
- **Recherche** : Barre de recherche pour trouver des produits
- **Panier** : Icône avec compteur d'articles, lien vers la page panier
- **Section Contact** : Informations de contact (téléphone, adresse, horaires)
- **Bouton WhatsApp** : Pour passer commande directement

### 3.2 Page Panier (panier.html)
- **Affichage du panier** : Liste des articles avec quantités, prix unitaires, totaux
- **Modification du panier** : Ajouter/retirer des articles, changer quantités
- **Résumé de commande** : Total général, frais de livraison (si applicable)
- **Validation de commande** : Bouton pour finaliser via WhatsApp

### 3.3 Page Administration (admin.html)
- **Authentification** : Login avec nom d'utilisateur et mot de passe (admin/admin123)
- **Dashboard** : Vue d'ensemble des produits
- **Gestion des produits** : Ajouter, modifier, supprimer des produits
- **Gestion des catégories** : Organisation des produits par catégories

## 4. Conception et Ergonomie

### 4.1 Design
- **Couleurs** : Vert principal (#2ecc71), orange secondaire (#e67e22)
- **Typographie** : Police moderne (Segoe UI)
- **Icônes** : Font Awesome pour une cohérence visuelle
- **Images** : Photos des produits dans le dossier images/

### 4.2 Responsive Design
- Adaptation aux mobiles, tablettes et ordinateurs
- Menu hamburger pour mobile
- Grille de produits adaptative

### 4.3 Accessibilité
- Contraste des couleurs suffisant
- Navigation au clavier
- Texte alternatif pour les images

## 5. Technologies Utilisées

### 5.1 Frontend
- **HTML5** : Structure des pages
- **CSS3** : Styles et responsive design avec variables CSS
- **JavaScript (ES6+)** : Interactivité et gestion des données
- **LocalStorage** : Stockage local du panier

### 5.2 Bibliothèques externes
- **Font Awesome** : Icônes
- **Google Fonts** (implicite via CSS)

### 5.3 Architecture
- Pages statiques HTML
- JavaScript modulaire avec classes (ProductManager, CartManager)
- Séparation des préoccupations (HTML/CSS/JS)

## 6. Structure des Fichiers

```
/
├── index.html          # Page d'accueil
├── panier.html         # Page du panier
├── admin.html          # Page d'administration
├── css/
│   └── style.css       # Styles principaux
├── js/
│   ├── script.js       # Logique principale
│   ├── panier.js       # Gestion du panier
│   └── admin.js        # Gestion admin
└── images/             # Images des produits
```

## 7. Données des Produits

### 7.1 Structure d'un produit
- ID unique
- Nom
- Catégorie (riz, mil, mais, ble, autres)
- Prix normal
- Prix promotionnel (optionnel)
- Description
- Image
- Poids disponibles (25kg, 50kg)

### 7.2 Produits par défaut
- Riz Parfumé Thaï
- Mil Bio
- Maïs Grain
- Blé Dur
- Et autres céréales locales

## 8. Contraintes Techniques

### 8.1 Compatibilité
- Navigateurs modernes (Chrome, Firefox, Safari, Edge)
- Versions mobiles iOS et Android récentes

### 8.2 Performance
- Temps de chargement < 3 secondes
- Images optimisées
- Code JavaScript non bloquant

### 8.3 Sécurité
- Authentification basique pour l'admin
- Validation des entrées utilisateur
- Protection contre les attaques XSS de base

## 9. Livrables

### 9.1 Code source
- Fichiers HTML, CSS, JavaScript complets
- Images des produits
- Documentation technique

### 9.2 Fonctionnalités implémentées
- Toutes les fonctionnalités listées dans la section 3
- Design responsive
- Compatibilité cross-browser

### 9.3 Tests
- Tests manuels sur différents appareils
- Validation du responsive design
- Vérification des fonctionnalités JavaScript

## 10. Maintenance et Évolution

### 10.1 Mises à jour
- Possibilité d'ajouter de nouveaux produits
- Modification des prix et descriptions
- Ajout de nouvelles catégories

### 10.2 Améliorations futures possibles
- Système de paiement en ligne
- Base de données pour persister les données
- Interface mobile native
- Système de notifications

## 11. Planning Prévisionnel

### Phase 1 : Analyse et conception (1 jour)
- Définition des besoins
- Maquettage de l'interface

### Phase 2 : Développement frontend (3-4 jours)
- Création des pages HTML
- Styles CSS
- JavaScript pour l'interactivité

### Phase 3 : Tests et optimisation (1-2 jours)
- Tests fonctionnels
- Optimisation performance
- Corrections de bugs

### Phase 4 : Déploiement (1 jour)
- Mise en ligne du site
- Configuration du domaine

## 12. Budget Estimé

- Développement : Selon complexité et expérience du développeur
- Hébergement : Service d'hébergement web basique
- Domaine : Enregistrement d'un nom de domaine .ml ou similaire
- Maintenance : Mises à jour régulières

---

**Date de création** : 21 avril 2026  
**Version** : 1.0  
**Auteur** : Équipe de développement