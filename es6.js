// A simple example of an ES6 module for cart functionality

class ShoppingCart {
    constructor() {
        this.cartItems = [];
        this.cartTotalElement = document.querySelector('.cart-total span:last-child');
        this.addToCartButtons = document.querySelectorAll('.add-to-cart');
        this.attachEventListeners();
    }

    attachEventListeners() {
        this.addToCartButtons.forEach(button => {
            button.addEventListener('click', this.addItemToCart.bind(this));
        });
    }

    addItemToCart(event) {
        const productCard = event.target.closest('.product-card');
        const productName = productCard.querySelector('h3').textContent;
        const productPrice = parseFloat(productCard.querySelector('.price').textContent.replace('$', ''));
        
        const item = {
            name: productName,
            price: productPrice
        };
        
        this.cartItems.push(item);
        this.updateCartDisplay();
        this.updateTotal();
    }

    updateCartDisplay() {
        // This function would dynamically add items to the cart section in the HTML
        // For a simple example, we'll just log to the console.
        console.log('Cart Items:', this.cartItems);
    }

    updateTotal() {
        const total = this.cartItems.reduce((sum, item) => sum + item.price, 0);
        this.cartTotalElement.textContent = `$${total}`;
    }
}

// Initialize the shopping cart logic
document.addEventListener('DOMContentLoaded', () => {
    new ShoppingCart();
});