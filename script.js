// ----------------------
// Global variables
// ----------------------
let products = [
  { id:1, name:"iPhone 15", category:"Mobile", price:80000, img:"https://images.pexels.com/photos/18395319/pexels-photo-18395319.jpeg?auto=compress&cs=tinysrgb&w=500", description:"Latest Apple iPhone 15 with amazing camera." },
  { id:2, name:"Dell Laptop", category:"Laptop", price:60000, img:"https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=500", description:"Dell Inspiron Laptop for work and gaming." },
  { id:3, name:"Samsung S24", category:"Mobile", price:72000, img:"https://images.pexels.com/photos/6078120/pexels-photo-6078120.jpeg?auto=compress&cs=tinysrgb&w=500", description:"Samsung Galaxy S24, smooth display and performance." },
  { id:4, name:"Sony Headphones", category:"Headphones", price:15000, img:"https://images.pexels.com/photos/3394658/pexels-photo-3394658.jpeg?auto=compress&cs=tinysrgb&w=500", description:"Sony noise-cancelling headphones for immersive sound." }
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];
const productsContainer = document.getElementById("products");
const cartCount = document.getElementById("cartCount");
const searchBox = document.getElementById("searchBox");
const darkModeToggle = document.getElementById("darkModeToggle");
const categoryFilter = document.getElementById("categoryFilter");
const priceSort = document.getElementById("priceSort");

// ----------------------
// Initialize page
// ----------------------
cartCount.textContent = cart.length;
displayProducts(products);
highlightDealOfTheDay();

// ----------------------
// Display products
// ----------------------
function displayProducts(items){
  productsContainer.innerHTML = "";
  items.forEach((p, index) => {
    const div = document.createElement("div");
    div.classList.add("product-card");
    div.innerHTML = `
      <img src="${p.img}" alt="${p.name}">
      <h3>${p.name}</h3>
      <p>₹${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    `;
    productsContainer.appendChild(div);
  });
}

// ----------------------
// Add to cart
// ----------------------
function addToCart(id){
  const product = products.find(p => p.id === id);
  cart.push(product);
  cartCount.textContent = cart.length;
  localStorage.setItem("cart", JSON.stringify(cart));
  alert(`${product.name} added to cart!`);
}

// ----------------------
// Dark Mode
// ----------------------
darkModeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});

// ----------------------
// Search
// ----------------------
searchBox.addEventListener("input", (e) => {
  const searchTerm = e.target.value.toLowerCase();
  filterAndDisplay(searchTerm, categoryFilter.value, priceSort.value);
});

// ----------------------
// Filters & Sorting
// ----------------------
categoryFilter.addEventListener("change", () => filterAndDisplay(searchBox.value.toLowerCase(), categoryFilter.value, priceSort.value));
priceSort.addEventListener("change", () => filterAndDisplay(searchBox.value.toLowerCase(), categoryFilter.value, priceSort.value));

function filterAndDisplay(searchTerm, category, sortOrder){
  let filtered = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm) && (category === 'all' || p.category === category)
  );
  if(sortOrder === 'low') filtered.sort((a,b) => a.price - b.price);
  if(sortOrder === 'high') filtered.sort((a,b) => b.price - a.price);
  displayProducts(filtered);
  highlightDealOfTheDay(filtered);
}

// ----------------------
// Deal of the Day Highlight
// ----------------------
function highlightDealOfTheDay(list = products){
  if(list.length === 0) return;
  const randomIndex = Math.floor(Math.random() * list.length);
  const productCards = document.querySelectorAll(".product-card");
  productCards.forEach((card, idx) => {
    const existingBadge = card.querySelector(".deal");
    if(existingBadge) existingBadge.remove();
    if(idx === randomIndex){
      const badge = document.createElement("div");
      badge.classList.add("deal");
      badge.textContent = "Deal of the Day!";
      card.appendChild(badge);
    }
  });
}