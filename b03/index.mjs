import {
  produits,
  nomsProduits,
  produitsEnRupture,
  trouverProduit,
  valeurStock,
  produitsParCategorie
} from './catalogue.mjs';

// 1. Afficher les noms de tous les produits
console.log('Noms :', nomsProduits(produits));

// 2. Afficher les produits en rupture
console.log('En rupture :', nomsProduits(produitsEnRupture(produits)));

// 3. Rechercher le produit savon
console.log('Produit trouvé :', trouverProduit(produits, 'savon'));

// 4. Tester une recherche inconnue
console.log('Recherche inconnue :', trouverProduit(produits, 'lait'));

// 5. Afficher la valeur totale du stock
console.log('Valeur du stock :', valeurStock(produits), 'FCFA');

// 6. Afficher les produits de la catégorie Épicerie
console.log('Épicerie :', nomsProduits(produitsParCategorie(produits, 'Épicerie')));