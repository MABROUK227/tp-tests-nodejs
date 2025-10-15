// Importation des fonctions à tester
const {
    Basket,
    addToBasket,
    removeFromBasket,
    transactionAllowed,
    payBasket
} = require("../src/appEcommerce");

// Question 1 — Test unitaire : testAdd()
function testAdd() {
    const basket = new Basket();
    const item = { name: "Carte mère", price: 100 };
    
    addToBasket(basket, item);
    
    // Vérifier que basket.totalPrice vaut 100 après l’ajout.
    return basket.totalPrice === 100;
}

// Question 2 — Test unitaire : testRemove()
function testRemove() {
    const basket = new Basket();
    const item = { name: "Carte mère", price: 100 };
    
    addToBasket(basket, item);
    removeFromBasket(basket, item);
    
    // Vérifier que le panier est de nouveau vide et que basket.totalPrice vaut 0.
    return basket.items.length === 0 && basket.totalPrice === 0;
}

// Question 3 — Test factorisé : testAddRemove()
function testAddRemove() {
    const basket = new Basket();
    const item = { name: "Carte graphique", price: 300 };
    
    // 1. Test de l'ajout
    addToBasket(basket, item);
    if (basket.totalPrice !== 300) {
        return false;
    }
    
    // 2. Test de la suppression
    removeFromBasket(basket, item);
    if (basket.items.length !== 0 || basket.totalPrice !== 0) {
        return false;
    }
    
    return true;
}

// Question 4 — Test unitaire : testTransactionAllowed()
function testTransactionAllowed() {
    const user = { name: 'TestUser', balance: 500 };
    
    // 1. Vérifier qu’une transaction de 400 € est autorisée (balance > priceToPay)
    const allowed = transactionAllowed(user, 400);
    
    // 2. Vérifier qu’une transaction de 600 € est refusée (balance < priceToPay)
    const refused = !transactionAllowed(user, 600);
    
    // 3. Vérifier qu'une transaction de 500 € est autorisée (balance == priceToPay)
    const equalAllowed = transactionAllowed(user, 500);
    
    return allowed && refused && equalAllowed;
}

// Question 5 — Test fonctionnel : testPayBasket()
function testPayBasket() {
    // Créer un utilisateur avec un solde de 500 €.
    const user = { name: 'Perceval', balance: 500 };
    // Créer un panier avec un produit coûtant 300 €.
    const basket = new Basket();
    const item = { name: 'Produit Test', price: 300 };
    addToBasket(basket, item); // Total: 300
    
    // 1. Effectuer le paiement une première fois : la transaction doit réussir et le solde passer à 200 €.
    payBasket(user, basket);
    if (user.balance !== 200) {
        return false;
    }
    
    // 2. Tenter un second paiement : la transaction doit échouer et le solde rester à 200 €.
    payBasket(user, basket);
    if (user.balance !== 200) {
        return false;
    }
    
    return true;
}

// Question 6 — Fonction principale : testAppEcommerce()
function testAppEcommerce() {
    console.log("Lancement des tests...");
    
    const tests = {
        "Test Add": testAdd(),
        "Test Remove": testRemove(),
        "Test Add/Remove Factorisé": testAddRemove(),
        "Test Transaction Allowed": testTransactionAllowed(),
        "Test Pay Basket (Fonctionnel)": testPayBasket()
    };

    let allSuccess = true;
    for (const [testName, result] of Object.entries(tests)) {
        console.log(`${testName}: ${result ? 'OK' : 'ERREUR'}`);
        if (!result) {
            allSuccess = false;
        }
    }

    console.log("--- Résultat Final ---");
    if (allSuccess) {
        console.log("OK");
    } else {
        console.log("ERREUR");
    }
    
    return allSuccess;
}

// Exécution de la fonction principale pour lancer les tests
testAppEcommerce();
