
// Online Shopping System - JavaScript
// Candidate B: Object-Oriented Programming

class ShoppingSystem {
    constructor() {
        this.products = {
            1: { name: "Laptop", price: 80000, stock: 5 },
            2: { name: "Headphones", price: 5000, stock: 10 },
            3: { name: "Keyboard", price: 3000, stock: 8 }
        };

        this.cart = {};
        this.orders = [];
    }

    validateNumber(value) {
        return Number.isSafeInteger(value) && value >= 0;
    }

    displayProducts() {
        console.log("\nAvailable Products");

        for (const [id, product] of Object.entries(this.products)) {
            console.log(
                id,
                product.name,
                "$" + (product.price / 100).toFixed(2),
                "Stock:",
                product.stock
            );
        }
    }

    addToCart(productId, quantity) {
        const product = this.products[productId];

        if (!product) {
            throw new Error("Product does not exist");
        }

        if (!this.validateNumber(quantity) || quantity === 0) {
            throw new Error("Quantity must be a positive whole number");
        }

        if (quantity > product.stock) {
            throw new Error("Not enough inventory");
        }

        this.cart[productId] =
            (this.cart[productId] || 0) + quantity;
    }

    updateCart(productId, quantity) {
        if (!this.cart[productId]) {
            throw new Error("Product is not in cart");
        }

        if (!this.validateNumber(quantity)) {
            throw new Error("Quantity must be a whole number");
        }

        if (quantity > this.products[productId].stock) {
            throw new Error("Not enough inventory");
        }

        if (quantity === 0) {
            delete this.cart[productId];
        } else {
            this.cart[productId] = quantity;
        }
    }

    calculateTotal() {
        let total = 0;

        for (const [id, quantity] of Object.entries(this.cart)) {
            total += this.products[id].price * quantity;
        }

        return total;
    }

    checkout() {
        if (Object.keys(this.cart).length === 0) {
            throw new Error("Shopping cart is empty");
        }

        for (const [id, quantity] of Object.entries(this.cart)) {
            if (quantity > this.products[id].stock) {
                throw new Error("Not enough inventory");
            }
        }

        const order = {
            orderId: this.orders.length + 1,
            items: { ...this.cart },
            total: this.calculateTotal()
        };

        for (const [id, quantity] of Object.entries(this.cart)) {
            this.products[id].stock -= quantity;
        }

        this.orders.push(order);
        this.cart = {};

        return order;
    }
}


// Run the shopping system
const shop = new ShoppingSystem();

shop.displayProducts();

shop.addToCart(1, 1);
shop.addToCart(2, 2);

console.log("\nShopping Cart:", shop.cart);
console.log(
    "Total: $",
    (shop.calculateTotal() / 100).toFixed(2)
);

const completedOrder = shop.checkout();

console.log("\nOrder Completed!");
console.log("Order ID:", completedOrder.orderId);
console.log(
    "Total Paid: $",
    (completedOrder.total / 100).toFixed(2)
);

shop.displayProducts();
