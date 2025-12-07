const products = [
  { id: 1, name: "Paracetamol", price: 500, image: "./Images/Paracetamol.jpg" },
  { id: 2, name: "Amoxicillin", price: 800, image: "./Images/Amocillin.jpg" },
  { id: 3, name: "Daravit", price: 1500, image: "./Images/Daravit.jpg" },
  { id: 4, name: "Hormone", price: 2000, image: "./Images/Hormone.jpg" },
  { id: 5, name: "Folic", price: 1000, image: "./Images/Folic.jpg" },
  { id: 6, name: "Sunscreen", price: 2500, image: "./Images/Sunscreen.jpg" },
  { id: 7, name: "Vitamin", price: 500, image: "./Images/Vitamin.jpg" },
  { id: 8, name: "Vitamin E", price: 500, image: "./Images/VitaminE.jpg" }
];

let currentPage = 1;
const itemsPerPage = 3;

// Display products
function displayProducts(productList, page = 1) {
  const productContainer = document.getElementById("product-list");
  productContainer.innerHTML = "";

  const start = (page - 1) * itemsPerPage;
  const end = start + itemsPerPage;
  const paginatedProducts = productList.slice(start, end);

  paginatedProducts.forEach(product => {
    const card = document.createElement("div");
    card.classList.add("product-card");

    card.innerHTML = `
      <a href="productDetails.html?id=${product.id}" target="_blank">
        <img src="${product.image}" alt="${product.name}">
        <h3>${product.name}</h3>
        <p class="price">₦${product.price}</p>
      </a>
      <button onclick='addToCart(${JSON.stringify(product)})'>Add to Cart</button>
    `;

    productContainer.appendChild(card);
  });

  setupPagination(productList);
}

// Setup pagination
function setupPagination(productList) {
  const pagination = document.getElementById("pagination");
  pagination.innerHTML = "";
  const pageCount = Math.ceil(productList.length / itemsPerPage);

  const prevBtn = document.createElement("button");
  prevBtn.textContent = "Prev";
  prevBtn.disabled = currentPage === 1;
  prevBtn.addEventListener("click", () => { if (currentPage > 1) { currentPage--; updatePage(); } });
  pagination.appendChild(prevBtn);

  for (let i = 1; i <= pageCount; i++) {
    const pageBtn = document.createElement("button");
    pageBtn.textContent = i;
    if (i === currentPage) pageBtn.classList.add("active");
    pageBtn.addEventListener("click", () => { currentPage = i; updatePage(); });
    pagination.appendChild(pageBtn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Next";
  nextBtn.disabled = currentPage === pageCount;
  nextBtn.addEventListener("click", () => { if (currentPage < pageCount) { currentPage++; updatePage(); } });
  pagination.appendChild(nextBtn);
}

function updatePage() {
  displayProducts(products, currentPage);
}

// Add to cart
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
  const cart = JSON.parse(localStorage.getItem("cart")) || [];
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.getElementById("cart-count").textContent = totalItems;
}


// Cart sidebar toggle
document.addEventListener("DOMContentLoaded", () => {
  displayProducts(products, currentPage);
  updateCartCounter();

  document.getElementById("view-cart-btn").addEventListener("click", () => {
    document.getElementById("cart-sidebar").classList.add("open");
  });

  const closeCartBtn = document.getElementById("close-cart");
  if (closeCartBtn) {
    closeCartBtn.addEventListener("click", () => {
      document.getElementById("cart-sidebar").classList.remove("open");
    });
  }
});
