let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartItemsDiv = document.getElementById("cartItems");
const totalPriceH3 = document.getElementById("totalPrice");
const checkoutBtn = document.getElementById("checkoutBtn");
const checkoutContainer = document.getElementById("checkoutContainer");

// Display Cart items
function displayCart(){
  cartItemsDiv.innerHTML = "";
  if(cart.length === 0){
    cartItemsDiv.innerHTML = "<p>Your cart is empty!</p>";
    totalPriceH3.textContent = "";
    return;
  }
  cart.forEach((item, index) => {
    const div = document.createElement("div");
    div.classList.add("cart-item");
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div>
        <h4>${item.name}</h4>
        <p>Price: ₹${item.price}</p>
        <label>Qty: <input type="number" min="1" value="1" id="qty-${index}"></label>
        <button id="remove-${index}">Remove</button>
      </div>
    `;
    cartItemsDiv.appendChild(div);

    // Quantity change
    const qtyInput = document.getElementById(`qty-${index}`);
    qtyInput.addEventListener("change", updateTotal);

    // Remove item
    document.getElementById(`remove-${index}`).addEventListener("click", () => {
      cart.splice(index, 1);
      localStorage.setItem("cart", JSON.stringify(cart));
      displayCart();
      updateTotal();
    });
  });
  updateTotal();
}

// Update total price
function updateTotal(){
  let total = 0;
  cart.forEach((item, index) => {
    const qty = parseInt(document.getElementById(`qty-${index}`)?.value) || 1;
    total += item.price * qty;
  });
  totalPriceH3.textContent = `Total: ₹${total}`;
}

// Checkout button
checkoutBtn.addEventListener("click", () => {
  if(cart.length === 0){
    alert("Cart is empty!");
    return;
  }
  checkoutContainer.style.display = "block";
});

// Place order demo
const placeOrderBtn = document.getElementById("placeOrderBtn");
if(placeOrderBtn){
  placeOrderBtn.addEventListener("click", () => {
    alert("Order Placed Successfully! (Demo only)");
    cart = [];
    localStorage.setItem("cart", JSON.stringify(cart));
    displayCart();
    checkoutContainer.style.display = "none";
  });
}

// Initial display
displayCart();