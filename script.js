// FAQ Accordion
const accordionBtns = document.querySelectorAll(".accordion-btn");

accordionBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        const content = btn.nextElementSibling;
        const icon = btn.querySelector(".icon");

        if (content.style.maxHeight) {
            content.style.maxHeight = null;
            icon.textContent = "+";
        } else {
            document.querySelectorAll(".accordion-content").forEach(c => c.style.maxHeight = null);
            document.querySelectorAll(".accordion-btn .icon").forEach(i => i.textContent = "+");

            content.style.maxHeight = content.scrollHeight + "px";
            icon.textContent = "-";
        }
    });
});


// Cart Logic
function addToCart(product) {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    // Check if product exists
    const existingItem = cart.find(item => item.name === product.name);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        product.quantity = 1;
        cart.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    // show message
    alert(`${product.name} has been added to your cart`);

    // update counter
    updateCartCounter();
}


// Update cart counter
function updateCartCounter() {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    document.getElementById("cart-count").textContent = totalItems;
}


// Run on page load
document.addEventListener("DOMContentLoaded", updateCartCounter);
