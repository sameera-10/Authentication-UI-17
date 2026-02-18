// Tabs toggle
const loginTab = document.getElementById("login-tab");
const registerTab = document.getElementById("register-tab");
const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const shopContainer = document.querySelector(".shop-container");

// Switch between login/register tabs
loginTab.addEventListener("click", () => {
  loginTab.classList.add("active");
  registerTab.classList.remove("active");
  loginForm.classList.add("active");
  registerForm.classList.remove("active");
});

registerTab.addEventListener("click", () => {
  registerTab.classList.add("active");
  loginTab.classList.remove("active");
  registerForm.classList.add("active");
  loginForm.classList.remove("active");
});

// Register user
registerForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("register-name").value.trim();
  const email = document.getElementById("register-email").value.trim();
  const password = document.getElementById("register-password").value.trim();

  if (name && email && password.length >= 6) {
    localStorage.setItem("user", JSON.stringify({ name, email, password }));
    alert("Registration successful! You can now log in.");
    registerForm.reset();
    // Switch back to login tab
    loginTab.click();
  } else {
    alert("Password must be at least 6 characters.");
  }
});

// Login user
loginForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value.trim();
  const user = JSON.parse(localStorage.getItem("user"));

  if (user && user.email === email && user.password === password) {
    alert(`Welcome back, ${user.name}!`);
    document.querySelector(".auth-container").classList.add("hidden");
    shopContainer.classList.remove("hidden");
    loadProducts();
    loadCart();
  } else {
    alert("Invalid credentials. Please try again.");
  }
});

// Product data
const products = [
  { id: 1, name: "Stylish Jacket", category: "fashion" },
  { id: 2, name: "Smartphone", category: "tech" },
  { id: 3, name: "Coffee Maker", category: "home" },
  { id: 4, name: "Sneakers", category: "fashion" },
  { id: 5, name: "Laptop", category: "tech" },
  { id: 6, name: "Wall Clock", category: "home" }
];

const productList = document.getElementById("product-list");
const filterCategory = document.getElementById("filter-category");

// Load products with filter
function loadProducts(filter = "all") {
  productList.innerHTML = "";
  products
    .filter(p => filter === "all" || p.category === filter)
    .forEach(p => {
      const div = document.createElement("div");
      div.classList.add("product");
      div.innerHTML = `
        <h4>${p.name}</h4>
        <p>Category: ${p.category}</p>
        <button onclick="addToCart(${p.id})">Add to Cart</button>
      `;
      productList.appendChild(div);
    });
}

filterCategory.addEventListener("change", (e) => {
  loadProducts(e.target.value);
});

// Cart logic
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartList = document.getElementById("cart-list");

function addToCart(id) {
  const product = products.find(p => p.id === id);
  cart.push(product);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

function loadCart() {
  cartList.innerHTML = "";
  if (cart.length === 0) {
    cartList.innerHTML = "<li>Your cart is empty.</li>";
    return;
  }
  cart.forEach((item, index) => {
    const li = document.createElement("li");
    li.textContent = item.name;
    // Add remove button
    const removeBtn = document.createElement("button");
    removeBtn.textContent = "❌";
    removeBtn.style.marginLeft = "10px";
    removeBtn.style.border = "none";
    removeBtn.style.background = "transparent";
    removeBtn.style.cursor = "pointer";
    removeBtn.onclick = () => removeFromCart(index);
    li.appendChild(removeBtn);
    cartList.appendChild(li);
  });
}

function removeFromCart(index) {
  cart.splice(index, 1);
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
}

document.getElementById("clear-cart").addEventListener("click", () => {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
  loadCart();
});