# 🛒 Prompt — Site E-Commerce Gros Prises Connectées Meross

> Prompt destiné à une IA de codage (Cursor, Bolt.new, GitHub Copilot Workspace, etc.)  
> Marché cible : Côte d'Ivoire / Afrique de l'Ouest — Devise : FCFA

---

## 🎯 Contexte du projet

Tu es un expert en développement web full-stack. Crée un site e-commerce complet de vente en gros de prises connectées Meross pour le marché africain (prix : 3 000 à 36 000 FCFA).

---

## ⚙️ Stack Technique

| Couche | Technologie | Coût |
|---|---|---|
| Frontend | React.js + Tailwind CSS | Gratuit |
| Backend | Node.js + Express.js | Gratuit |
| Base de données | PostgreSQL via Supabase | Gratuit |
| Auth | Supabase Auth (JWT) | Gratuit |
| Paiement | CinetPay ou Wave CI | Commission |
| Deploy Frontend | Vercel | Gratuit |
| Deploy Backend | Render.com ou Railway | Gratuit |
| Emails | Resend.com | Gratuit |

---

## 📄 Pages Publiques (sans compte)

### 1. Page d'accueil
- Hero section avec slogan + CTA "Commander"
- Présentation des prises connectées Meross
- Avantages : contrôle à distance, économie d'énergie, compatible Google Home / Alexa
- Tableau des prix selon la quantité commandée :
  - 1–5 unités → 36 000 FCFA/unité
  - 6–20 unités → prix dégressif
  - 21–100 unités → prix dégressif
  - 100+ unités → 3 000 FCFA/unité (prix gros)
- Section FAQ
- Footer avec contacts (WhatsApp, Email)

### 2. Page Produit détaillée
- Photos du produit (galerie)
- Spécifications techniques complètes
- Tableau de prix par palier de quantité
- Bouton "Ajouter au panier" (redirige vers inscription si non connecté)
- Avis clients

### 3. Page Inscription / Connexion
- Formulaire : Nom, Prénom, Email, Téléphone, Mot de passe
- Champ optionnel : "Code parrain" (code de parrainage d'un autre utilisateur)
- Connexion par Email / mot de passe

---

## 🔐 Espace Client (après connexion)

Dashboard principal avec 4 sections :

### Section 1 — Mes Commandes
- Liste de toutes les commandes passées
- Statuts : `En attente` → `Confirmée` → `Expédiée` → `Livrée`
- Détail par commande : produits, quantités, montant, date
- Bouton "Suivre ma commande"

### Section 2 — Mon Portefeuille
- Solde disponible affiché en FCFA
- Bouton "Recharger" → intégration CinetPay / Wave
- Historique des transactions :
  - Recharges effectuées
  - Paiements de commandes
  - Gains de parrainage reçus
- Le solde peut être utilisé pour payer tout ou partie d'une commande

### Section 3 — Mon Programme de Parrainage
- Mon code parrain unique (ex: `MEROSS-AB123`) — copier en 1 clic
- Lien d'invitation personnalisé à partager
- Tableau de bord parrainage :
  - Nombre total de filleuls inscrits
  - Nombre de filleuls ayant acheté (parrainage validé)
  - Gains totaux générés (en FCFA)
  - Gains en attente vs disponibles
- Liste des filleuls :

| Nom | Date inscription | Statut achat | Gain |
|---|---|---|---|
| Jean K. | 12/03/2025 | ✅ Acheté | 2 000 FCFA |
| Marie T. | 18/03/2025 | ⏳ En attente | 0 FCFA |

- Règle affichée clairement : *"Tu gagnes 2 000 FCFA dès que ton filleul effectue son premier achat"*
- Les gains sont crédités automatiquement dans le portefeuille

### Section 4 — Mon Profil
- Modifier : Nom, Prénom, Téléphone, Adresse de livraison
- Changer mot de passe
- Voir mon code parrain

---

## 💡 Logique Métier — Système de Parrainage

### Règles à implémenter côté backend

1. **Lors de l'inscription avec un code parrain :**
   - Enregistrer la relation parrain / filleul en base de données
   - Statut du parrainage : `en_attente`

2. **Lors du premier achat confirmé du filleul :**
   - Déclencher automatiquement un crédit de **2 000 FCFA** dans le portefeuille du parrain
   - Passer le statut du parrainage à `validé`
   - Envoyer une notification email au parrain :
     > *"Félicitations ! [Nom filleul] a effectué son premier achat. 2 000 FCFA ont été crédités sur votre portefeuille."*

3. Un parrain peut parrainer un **nombre illimité** de personnes
4. Le gain ne se déclenche qu'**une seule fois** par filleul (au premier achat uniquement)

---

## 🗄️ Structure Base de Données (Supabase / PostgreSQL)

### Table `users`
```sql
id, nom, prenom, email, telephone, mot_de_passe_hash,
code_parrain (unique, généré auto),
parrain_id (FK → users.id, nullable),
solde_portefeuille (decimal, défaut 0),
created_at
```

### Table `products`
```sql
id, nom, description, images_urls (array),
specifications (JSON), stock_disponible, created_at
```

### Table `pricing_tiers` (paliers de prix)
```sql
id, product_id (FK), quantite_min, quantite_max, prix_unitaire
```

### Table `orders`
```sql
id, user_id (FK), statut,
montant_total, montant_portefeuille_utilise,
adresse_livraison, notes, created_at, updated_at
```

### Table `order_items`
```sql
id, order_id (FK), product_id (FK),
quantite, prix_unitaire_applique
```

### Table `wallet_transactions`
```sql
id, user_id (FK),
type (recharge | paiement | gain_parrainage),
montant, description, created_at
```

### Table `referrals`
```sql
id, parrain_id (FK → users.id), filleul_id (FK → users.id),
statut (en_attente | valide),
gain_credite (decimal), date_validation
```

---

## 🔧 API Backend — Endpoints Express.js

### Auth
```
POST /api/auth/register     → inscription + gestion code parrain
POST /api/auth/login        → connexion + JWT
GET  /api/auth/me           → profil connecté
```

### Produits
```
GET  /api/products          → liste produits + paliers de prix
GET  /api/products/:id      → détail produit
```

### Commandes
```
POST /api/orders            → créer commande (calcul prix auto selon qté)
GET  /api/orders            → mes commandes
GET  /api/orders/:id        → détail commande
```

### Portefeuille
```
GET  /api/wallet            → solde + historique transactions
POST /api/wallet/recharge   → initier paiement CinetPay / Wave
```

### Parrainage
```
GET  /api/referrals         → mes filleuls + gains
GET  /api/referrals/stats   → statistiques parrainage
```

### Admin (protégé)
```
GET  /api/admin/orders      → toutes les commandes
PUT  /api/admin/orders/:id  → changer statut commande
GET  /api/admin/users       → liste utilisateurs
GET  /api/admin/stats       → chiffres d'affaires, taux de conversion
```

---

## 🚀 Déploiement — Étapes

### Étape 1 — Base de données (Supabase)
1. Créer un projet sur [supabase.com](https://supabase.com) (gratuit)
2. Exécuter les scripts SQL des tables ci-dessus
3. Activer l'authentification Supabase (optionnel)
4. Copier : URL du projet + clé `anon` + clé `service_role`

### Étape 2 — Backend (Render.com)
1. Pousser le code backend sur GitHub
2. Créer un "Web Service" sur [render.com](https://render.com)
3. Variables d'environnement à configurer :
```env
DATABASE_URL=...
SUPABASE_URL=...
SUPABASE_KEY=...
JWT_SECRET=...
CINETPAY_API_KEY=...
RESEND_API_KEY=...
```
4. Deploy automatique à chaque push GitHub

### Étape 3 — Frontend (Vercel)
1. Pousser le code React sur GitHub
2. Importer le repo sur [vercel.com](https://vercel.com)
3. Variable d'environnement :
```env
VITE_API_URL=https://ton-backend.onrender.com
```
4. Deploy automatique à chaque push

### Étape 4 — Tests
- [ ] Tester inscription avec / sans code parrain
- [ ] Tester un achat complet avec portefeuille
- [ ] Vérifier crédit automatique de 2 000 FCFA au parrain
- [ ] Tester les emails de notification (Resend.com)
- [ ] Vérifier les paliers de prix selon quantité

---

## 📦 Structure des Livrables

```
/frontend
  /src
    /pages        → Home, Product, Login, Register, Dashboard
    /components   → Navbar, ProductCard, PricingTable, WalletCard,
                    ReferralDashboard, OrderList
    /context      → AuthContext, CartContext
    /api          → instance Axios configurée

/backend
  /routes         → auth, products, orders, wallet, referrals, admin
  /middlewares    → authMiddleware, adminMiddleware
  /services       → referralService (logique crédit parrainage)
                    walletService (gestion solde)
                    emailService (notifications Resend)
  /db             → connexion Supabase + migrations SQL

README.md         → guide d'installation et déploiement complet
```

---

## 🎨 Directives Design

- **Couleurs** : Blanc + Vert émeraude `#10B981` + Gris foncé `#1F2937`
- **Style** : Moderne, professionnel, mobile-first (responsive)
- **Langue** : Français
- **Devise** : FCFA affiché partout
- **Logo** : Placeholder "Meross Gros CI" (à remplacer)
- **Typographie** : Police sans-serif moderne, lisible sur mobile

---

## 🛠️ IA de codage recommandées

| Outil | Lien | Usage |
|---|---|---|
| Bolt.new | [bolt.new](https://bolt.new) | Génération front + back intégrée |
| Cursor AI | [cursor.com](https://cursor.com) | Édition intelligente du code |
| GitHub Copilot Workspace | [github.com](https://github.com) | Collaboration + génération |
| v0.dev | [v0.dev](https://v0.dev) | Génération de composants React |

---

*Prompt rédigé pour la création d'un site e-commerce B2B de prises connectées Meross — Marché Côte d'Ivoire*
