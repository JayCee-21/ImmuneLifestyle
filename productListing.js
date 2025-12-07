// Get product ID from URL
const params = new URLSearchParams(window.location.search);
const productId = parseInt(params.get("id"));

// Sample product data
const products = [
  { id: 1, name: "Paracetamol", category: "Pain Relief", description: "Paracetamol helps relieve mild to moderate pain such as headaches, toothaches, or muscle aches, and reduce fever", price: 800, image: "./Images/Paracetamol.jpg" },
  { id: 2, name: "Amoxicillin", category: "Pain Relief", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/Amocillin.jpg" },
  { id: 3, name: "Daravit", category: "Vitamin", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/Daravit.jpg" },
  { id: 4, name: "Hormone", category: "Vitamin", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/Hormone.jpg" },
  { id: 5, name: "Folic", category: "First Aid", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/Folic.jpg" },
  { id: 6, name: "Sunscreen", category: "First Aid", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/Sunscreen.jpg" },
  { id: 7, name: "Vitamin", category: "Pain Relief", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/Vitamin.jpg" },
  { id: 8, name: "Vitamin E", category: "First Aid", description: "Reduces inflammation and pain....", price: 1200, image: "./Images/VitaminE.jpg" }
];

// Find the clicked product
const product = products.find(p => p.id === productId);

// Display product details
if (product) {
  document.getElementById("product-name").textContent = product.namee;
  document.getElementById("product-category").textContent = `Category: ${product.category}`;
  document.getElementById("product-description").textContent = product.description;
  document.getElementById("product-price").textContent = ` ₦${product.price}`;
  document.getElementById("product-image").src = product.image;

  // Add to cart button
  document.getElementById("add-to-cart").addEventListener("click", () => {
    addToCart(product);
  });

  // Show related products (same category)
  const related = products.filter(p => p.category === product.category && p.id !== product.id);
  const relatedList = document.getElementById("related-list");
  related.forEach(r => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <a href="productDetails.html?id=${r.id}">
        <img src="${r.image}" alt="${r.name}">
        <p>${r.name}</p>
        <p>₦${r.price}</p>
      </a>
    `;
    relatedList.appendChild(div);
  });
} else {
  document.getElementById("product-detail").innerHTML = "<p>Product not found.</p>";
}

// Cart Logic
function addToCart(product) {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];

  const existingItem = cart.find(item => item.id === product.id);
  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    product.quantity = 1;
    cart.push(product);
  }

  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} has been added to your cart`);
  updateCartCounter();
}

// Update cart counter
function updateCartCounter() {
  let cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
}

// Run when page loads
window.onload = function () {
  updateCartCounter();
};
