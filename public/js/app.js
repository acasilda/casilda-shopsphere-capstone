
const productsContainer = document.getElementById("products");
const searchInput = document.getElementById("search");
const categorySelect = document.getElementById("category");
const sortSelect = document.getElementById("sort");
const cartCount = document.getElementById("cart-count");

let products = [];
let cart = JSON.parse(localStorage.getItem("shopsphere-cart") || "[]");

function updateCart() {
  cartCount.textContent = cart.reduce(
    (total, item) => total + item.quantity, 0
  );
  localStorage.setItem("shopsphere-cart", JSON.stringify(cart));
}

async function loadProducts() {
  productsContainer.textContent = "Loading products...";

  try {
    const response = await fetch("/api/products");

    if (!response.ok) {
      throw new Error("Unable to load products");
    }

    const data = await response.json();
    products = Array.isArray(data) ? data : data.products || [];
    renderProducts();
  } catch (error) {
    productsContainer.textContent =
      "Could not load products. Please refresh the page.";
    console.error(error);
  }
}

function renderProducts() {
  let filtered = [...products];

  const search = searchInput.value.toLowerCase();
  const category = categorySelect.value;
  const sort = sortSelect.value;

  filtered = filtered.filter(product =>
    product.name.toLowerCase().includes(search) &&
    (category === "all" || product.category === category)
  );

  if (sort === "low") {
    filtered.sort((a, b) => a.price - b.price);
  } else if (sort === "high") {
    filtered.sort((a, b) => b.price - a.price);
  }

  productsContainer.innerHTML = "";

  if (!filtered.length) {
    productsContainer.textContent = "No products found.";
    return;
  }

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product";

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = `₹${product.price}`;

    const button = document.createElement("button");
    button.textContent = "Add to Cart";
    button.addEventListener("click", () => addToCart(product));

    card.append(image, name, price, button);
    productsContainer.appendChild(card);
  });
}

function addToCart(product) {
  const existing = cart.find(item => item.id === product.id);

  if (existing) {
    existing.quantity++;
  } else {
    cart.push({ ...product, quantity: 1 });
  }

  updateCart();
  alert("Product added to cart!");
}

searchInput.addEventListener("input", renderProducts);
categorySelect.addEventListener("change", renderProducts);
sortSelect.addEventListener("change", renderProducts);

updateCart();
loadProducts();
