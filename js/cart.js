// Name: Alishba Aftab | Reg No: 2603410 | Date: 13th December,2026 | Description: Shopping cart logic with localStorage

// Load existing cart from localStorage, or start with an empty array
let cart = JSON.parse(localStorage.getItem("cart")) || [];

// Formats a number into Pakistani Rupees (e.g., 4500 -> "Rs. 4,500")
const money = (n) => "Rs. " + n.toLocaleString();

// Finds a product object from the products array using its ID
const findProduct = (id) => products.find(p => p.id === id);

// Creates and displays a product card for every item in the products array
function showProducts() {
  const container = document.getElementById("products");
  container.innerHTML = "";

  products.forEach(p => {
    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = p.img;
    img.alt = p.name;

    const title = document.createElement("h4");
    title.textContent = p.name;

    const price = document.createElement("p");
    price.className = "price";
    price.textContent = money(p.price);

    const btn = document.createElement("button");
    btn.textContent = "Add to Cart";
    btn.addEventListener("click", () => addToCart(p.id));

    card.append(img, title, price, btn);
    container.appendChild(card);
  });
}

// Adds a product to the cart or increases its quantity if it is already there
function addToCart(id) {
  const item = cart.find(c => c.id === id);
  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  saveAndShow();
}

// Increases or decreases an item's quantity, removing it if quantity hits 0
function changeQty(id, step) {
  const index = cart.findIndex(c => c.id === id);
  if (index !== -1) {
    cart[index].qty += step;
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    saveAndShow();
  }
}

// Saves the current cart to localStorage and updates the cart display
function saveAndShow() {
  localStorage.setItem("cart", JSON.stringify(cart));
  showCart();
}

// Draws the cart table, updates the total price, and updates the header badge
function showCart() {
  const tbody = document.getElementById("cartBody");
  const totalEl = document.getElementById("cartTotal");
  const badgeEl = document.getElementById("cartBadge");
  const emptyMsg = document.getElementById("emptyMsg");
  const cartTable = document.getElementById("cartTable");

  tbody.innerHTML = "";
  let totalAmount = 0;
  let totalItems = 0;

  if (cart.length === 0) {
    emptyMsg.style.display = "block";
    cartTable.style.display = "none";
  } else {
    emptyMsg.style.display = "none";
    cartTable.style.display = "table";

    cart.forEach(item => {
      const product = findProduct(item.id);
      if (!product) return;

      const lineAmount = product.price * item.qty;
      totalAmount += lineAmount;
      totalItems += item.qty;

      const tr = document.createElement("tr");

      // Product name cell
      const nameTd = document.createElement("td");
      nameTd.textContent = product.name;

      // Quantity controls cell (- qty +)
      const qtyTd = document.createElement("td");
      const minusBtn = document.createElement("button");
      minusBtn.textContent = "−";
      minusBtn.className = "qty-btn";
      minusBtn.addEventListener("click", () => changeQty(item.id, -1));

      const qtySpan = document.createElement("span");
      qtySpan.textContent = " " + item.qty + " ";

      const plusBtn = document.createElement("button");
      plusBtn.textContent = "+";
      plusBtn.className = "qty-btn";
      plusBtn.addEventListener("click", () => changeQty(item.id, 1));

      qtyTd.append(minusBtn, qtySpan, plusBtn);

      // Line amount cell
      const amountTd = document.createElement("td");
      amountTd.textContent = money(lineAmount);

      // Remove button cell (✕)
      const removeTd = document.createElement("td");
      const delBtn = document.createElement("button");
      delBtn.textContent = "✕";
      delBtn.className = "del-btn";
      delBtn.addEventListener("click", () => changeQty(item.id, -item.qty));
      removeTd.appendChild(delBtn);

      tr.append(nameTd, qtyTd, amountTd, removeTd);
      tbody.appendChild(tr);
    });
  }

  totalEl.textContent = "Total: " + money(totalAmount);
  badgeEl.textContent = totalItems;
}

// Empties the entire cart when the Empty cart button is clicked
document.getElementById("emptyBtn").addEventListener("click", () => {
  cart = [];
  saveAndShow();
});

// Displays checkout alert with total or empty message
document.getElementById("checkoutBtn").addEventListener("click", () => {
  if (cart.length === 0) {
    alert("Your cart is empty");
  } else {
    const totalText = document.getElementById("cartTotal").textContent;
    alert("Thank you for your order! " + totalText);
  }
});

// Run both functions when the page loads
showProducts();
showCart();