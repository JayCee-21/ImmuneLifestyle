// Get cart items from localStorage or initialize empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Select DOM elements
const cartItems = document.getElementById("cart-items");
const subtotalElement = document.getElementById("subtotal");
const totalElement = document.getElementById("total");

// Helper function to format numbers with commas
function formatPrice(price) {
    return price.toLocaleString();
}

// Display cart items in the table
function displayCart() {
    cartItems.innerHTML = "";
    let subtotal = 0;

    if (cart.length === 0) {
        cartItems.innerHTML = `<tr><td colspan="5">No items in cart</td></tr>`;
        subtotalElement.textContent = "0";
        totalElement.textContent = "0";
        return;
    }

    cart.forEach((item, index) => {
        const total = item.price * item.quantity;
        subtotal += total;

        const row = document.createElement("tr");
        row.innerHTML = `
            <td>
                <img src="${item.image}" alt="${item.name}" />
                <p>${item.name}</p>
            </td>
            <td>₦${formatPrice(item.price)}</td>
            <td>
                <button class="quantity-btn" aria-label="Decrease quantity" onclick="changeQuantity(${index}, -1)">-</button>
                ${item.quantity}
                <button class="quantity-btn" aria-label="Increase quantity" onclick="changeQuantity(${index}, 1)">+</button>
            </td>
            <td>₦${formatPrice(total)}</td>
            <td>
                <button class="quantity-btn" aria-label="Remove item" onclick="removeItem(${index})">X</button>
            </td>
        `;
        cartItems.appendChild(row);
    });

    subtotalElement.textContent = formatPrice(subtotal);
    totalElement.textContent = formatPrice(subtotal);
}

// Change quantity of an item
function changeQuantity(index, amount) {
    cart[index].quantity += amount;

    if (cart[index].quantity <= 0) {
        cart.splice(index, 1); // Remove item if quantity <= 0
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCounter();
}

// Remove an item from the cart
function removeItem(index) {
    cart.splice(index, 1);
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    updateCartCounter();
}

// Update the cart counter in the header
function updateCartCounter() {
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById("cart-count").textContent = totalItems;
}

// Initialize cart display on page load
window.onload = function() {
    displayCart();
    updateCartCounter();
};
