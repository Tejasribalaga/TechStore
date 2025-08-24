// Toggle Mobile Menu
function toggleMobileMenu() {
  const nav = document.getElementById("mobile-nav");
  nav.style.display = nav.style.display === "flex" ? "none" : "flex";
}

// Cart logic
let cart = [];

function toggleCart() {
  const modal = document.getElementById("cart-modal");
  modal.style.display = modal.style.display === "block" ? "none" : "block";
  updateCart();
}

function addToCart(name, price) {
  cart.push({ name, price });
  document.getElementById("cart-count").textContent = cart.length;
  updateCart();
}

function updateCart() {
  const cartItems = document.getElementById("cart-items");
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item, index) => {
    total += item.price;
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <p>${item.name} - $${item.price.toFixed(2)}</p>
      <button onclick="removeFromCart(${index})">Remove</button>
    `;
    cartItems.appendChild(div);
  });

  document.getElementById("cart-total").textContent = total.toFixed(2);
  document.getElementById("checkout-total").textContent = total.toFixed(2);
}

function removeFromCart(index) {
  cart.splice(index, 1);
  document.getElementById("cart-count").textContent = cart.length;
  updateCart();
}

function clearCart() {
  cart = [];
  document.getElementById("cart-count").textContent = 0;
  updateCart();
}

// Checkout
function showCheckout() {
  document.getElementById("checkout-modal").style.display = "block";
  document.getElementById("cart-modal").style.display = "none";
}

function closeCheckout() {
  document.getElementById("checkout-modal").style.display = "none";
}

function processCheckout(event) {
  event.preventDefault();
  alert("✅ Thank you for your purchase!");
  clearCart();
  closeCheckout();
}

// Feedback
function showFeedback() {
  document.getElementById("feedback-modal").style.display = "block";
}

function closeFeedback() {
  document.getElementById("feedback-modal").style.display = "none";
}

function submitFeedback(event) {
  event.preventDefault();
  const name = document.getElementById("customer-name").value;
  const rating = document.querySelector("input[name='rating']:checked")?.value;
  const comment = document.getElementById("comment").value;

  if (!rating) {
    alert("Please select a rating!");
    return;
  }

  const div = document.createElement("div");
  div.classList.add("feedback-item");
  div.innerHTML = `<strong>${name}</strong> ⭐${rating}<br><p>${comment}</p>`;
  document.getElementById("feedback-items").appendChild(div);

  document.getElementById("feedback-form").reset();
}

// Product Filters
function filterProducts() {
  const search = document.getElementById("search-input").value.toLowerCase();
  const category = document.getElementById("category-filter").value;
  const priceRange = document.getElementById("price-filter").value;

  const products = document.querySelectorAll(".products-grid .product-card");

  products.forEach(product => {
    const name = product.querySelector("h3").textContent.toLowerCase();
    const prodCategory = product.getAttribute("data-category");
    const prodPrice = parseFloat(product.getAttribute("data-price"));

    let show = true;
    const products = [
  {
    name: "iPhone 14 Pro",
    description: "128GB, A16 Bionic Chip",
    price: 999,
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/iphone-14-pro-finish-select-202209-6-1inch-deeppurple?wid=940&hei=1112&fmt=png-alpha&.v=1663703840278"
  },
  {
    name: "Samsung Galaxy S23",
    description: "128GB, Snapdragon 8 Gen 2",
    price: 799,
    image: "https://images.samsung.com/is/image/samsung/p6pim/in/sm-s911bzgcins/gallery/in-galaxy-s23-s911-sm-s911bzgcins-534192393?$650_519_PNG$"
  },
  {
    name: "Asus ROG Strix",
    description: "Gaming Laptop, Ryzen 9, RTX 4070",
    price: 1499,
    image: "https://dlcdnwebimgs.asus.com/gain/4e6c34a6-57e9-4b08-b22e-39fb5d7b37c2/"
  },
  {
    name: "Dell XPS 15",
    description: "Intel i7, 16GB RAM",
    price: 1299,
    image: "https://i.dell.com/sites/imagecontent/products/PublishingImages/xps-15-9530-laptop/xps-15-9530-laptop-campaign-hero-504x350-ng.psd"
  },
  {
    name: "AirPods Pro 2",
    description: "Noise Cancelling, Wireless",
    price: 249,
    image: "https://store.storeimages.cdn-apple.com/4668/as-images.apple.com/is/MQD83_AV1?wid=2000&hei=2000&fmt=jpeg&qlt=95&.v=1660803961748"
  },
  {
    name: "Sony WH-1000XM5",
    description: "Noise Cancelling Wireless Headphones",
    price: 399,
    image: "https://m.media-amazon.com/images/I/61Q49vxC5hL._AC_SL1500_.jpg"
  },
  {
    name: "Canon EOS R6",
    description: "Full-frame Mirrorless Camera",
    price: 2499,
    image: "https://m.media-amazon.com/images/I/81cXjE3Ck2L._AC_SL1500_.jpg"
  }
];

    // Search filter
    if (search && !name.includes(search)) show = false;

    // Category filter
    if (category && prodCategory !== category) show = false;

    // Price filter
    if (priceRange) {
      if (priceRange.includes("-")) {
        const [min, max] = priceRange.split("-").map(Number);
        if (prodPrice < min || prodPrice > max) show = false;
      } else if (priceRange.includes("+")) {
        const min = parseInt(priceRange);
        if (prodPrice < min) show = false;
      }
    }

    product.style.display = show ? "block" : "none";
  });
}

function sortProducts() {
  const sortBy = document.getElementById("sort-filter").value;
  const grid = document.getElementById("products-grid");
  const products = Array.from(grid.querySelectorAll(".product-card"));

  products.sort((a, b) => {
    const priceA = parseFloat(a.getAttribute("data-price"));
    const priceB = parseFloat(b.getAttribute("data-price"));
    const ratingA = parseFloat(a.getAttribute("data-rating"));
    const ratingB = parseFloat(b.getAttribute("data-rating"));

    if (sortBy === "price-low") return priceA - priceB;
    if (sortBy === "price-high") return priceB - priceA;
    if (sortBy === "rating") return ratingB - ratingA;
    return 0; // newest = default order
  });

  grid.innerHTML = "";
  products.forEach(p => grid.appendChild(p));
}

// Scroll to products
function scrollToProducts() {
  document.getElementById("products").scrollIntoView({ behavior: "smooth" });
}

// Close Product Modal (placeholder if you add later)
function closeProductModal() {
  document.getElementById("product-modal").style.display = "none";
}

// Attach Add to Cart functionality
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".product-card .btn-primary").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const card = e.target.closest(".product-card");
      const name = card.querySelector("h3").textContent;
      const price = parseFloat(card.getAttribute("data-price"));
      addToCart(name, price);
    });
  });
});
