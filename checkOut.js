// Get cart items from localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// DOM elements
const orderItemsContainer = document.getElementById("orderItems");
const subtotalEl = document.getElementById("subtotalAmount");
const deliveryFeeEl = document.getElementById("deliveryFee");
const totalEl = document.getElementById("totalAmount");

const stateSelect = document.getElementById("stateSelect");

const cardDetails = document.getElementById("cardDetails");
const transferDetails = document.getElementById("transferDetails");

const placeOrderBtn = document.getElementById("placeOrderBtn");
const confirmationPopup = document.getElementById("confirmationPopup");
const trackingNumberElement = document.getElementById("trackingNumber");
const backHomeBtn = document.getElementById("backHomeBtn");

// Default state delivery fees (temporary — you will replace them)
const deliveryFees = {
    "Lagos": 2000,
    "Abuja": 2500,
    "Rivers": 2200,
    "Delta": 1500,
    "Ogun": 1200,
    "Oyo": 1300,
    "Kaduna": 2000,
    "Edo": 1800,
    "Imo": 1500,
    "Anambra": 1600,
    "Enugu": 1500,
    "Kano": 2500,
    "Borno": 3500,
    "Adamawa": 3000,
    "Bayelsa": 2000,
    "Benue": 1700,
    "Cross River": 2100,
    "Akwa Ibom": 2000,
    "Taraba": 3000,
    "Kogi": 1700,
    "Kwara": 1600,
    "Gombe": 2800,
    "Bauchi": 2500,
    "Plateau": 1900,
    "Osun": 1300,
    "Ondo": 1400,
    "Ekiti": 1300,
    "Nasarawa": 1800,
    "Ebonyi": 1500,
    "Abia": 1500,
    "Jigawa": 2700,
    "Zamfara": 3500,
    "Katsina": 3000,
    "Kebbi": 3200,
    "Sokoto": 3500,
    "Yobe": 3000,
    "Niger": 1600
};

// Function to calculate subtotal
function calculateSubtotal() {
    let subtotal = 0;
    cart.forEach(item => {
        subtotal += item.price * item.quantity;
    });
    return subtotal;
}

// Display items in order summary
function displayOrderSummary() {
    orderItemsContainer.innerHTML = "";

    if (cart.length === 0) {
        orderItemsContainer.innerHTML = "<p>Your cart is empty.</p>";
        return;
    }

    cart.forEach(item => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("item");
        itemDiv.innerHTML = `
            <span>${item.name} (x${item.quantity})</span>
            <span>₦${item.price * item.quantity}</span>
        `;
        orderItemsContainer.appendChild(itemDiv);
    });

    updateTotals();
}

// Update subtotal, delivery fee & total
function updateTotals() {
    const subtotal = calculateSubtotal();
    const selectedState = stateSelect.value;

    let deliveryFee = 0;
    if (selectedState && deliveryFees[selectedState]) {
        deliveryFee = deliveryFees[selectedState];
    }

    subtotalEl.textContent = "₦" + subtotal;
    deliveryFeeEl.textContent = "₦" + deliveryFee;
    totalEl.textContent = "₦" + (subtotal + deliveryFee);
}

// State dropdown change event
stateSelect.addEventListener("change", updateTotals);

// PAYMENT METHOD TOGGLE (Card vs Transfer)
document.querySelectorAll('input[name="payment"]').forEach(paymentInput => {
    paymentInput.addEventListener("change", function () {
        if (this.value === "card") {
            cardDetails.style.display = "block";
            transferDetails.style.display = "none";
        } else if (this.value === "transfer") {
            cardDetails.style.display = "none";
            transferDetails.style.display = "block";
        }
    });
});

// PLACE ORDER BUTTON
placeOrderBtn.addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    if (stateSelect.value === "") {
        alert("Please select your state for delivery fee calculation.");
        return;
    }

    // Generate tracking number
    const tracking = "TRK" + Math.floor(Math.random() * 900000 + 100000);
    trackingNumberElement.textContent = tracking;

    // Show popup
    confirmationPopup.style.display = "flex";

    // Clear cart
    localStorage.removeItem("cart");
});

// BACK TO HOME
backHomeBtn.addEventListener("click", () => {
    window.location.href = "index.html";
});

// Initialize
window.onload = function () {
    displayOrderSummary();
    updateTotals();
};
