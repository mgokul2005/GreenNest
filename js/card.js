const CART_KEY = "greennest_cart";

function getCart() {
  const saved = getData(CART_KEY, []);
  if (!Array.isArray(saved)) return [];

  return saved.filter(line =>
    line &&
    Number.isInteger(line.id) &&
    Number.isInteger(line.quantity) &&
    line.quantity > 0
  );
}

function saveCart(cart) {
  if (!saveData(CART_KEY, cart)) return false;
  updateCartCount();
  renderCart();
  return true;
}

function addToCart(productId) {
  if (!products.some(product => product.id === productId)) return false;

  const cart = getCart();
  const existing = cart.find(line => line.id === productId);

  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id: productId, quantity: 1 });
  }
  return saveCart(cart);
}

function changeQuantity(productId, change) {
  const cart = getCart();
  const line = cart.find(item => item.id === productId);
  if (!line) return;

  line.quantity = Math.max(1, line.quantity + change);
  saveCart(cart);
}

function removeFromCart(productId) {
  saveCart(getCart().filter(line => line.id !== productId));
}

function getCartItems() {
  return getCart().reduce((items, line) => {
    const product = products.find(item => item.id === line.id);
    if (product) {
      items.push({
        product,
        quantity: line.quantity,
        lineTotal: product.price * line.quantity
      });
    }
    return items;
  }, []);
}

function getCartCount() {
  return getCartItems().reduce((sum, item) => sum + item.quantity, 0);
}

function getSubtotal() {
  return getCartItems().reduce((sum, item) => sum + item.lineTotal, 0);
}

function updateCartCount() {
  const badge = document.getElementById("cart-count");
  if (badge) badge.textContent = getCartCount();
}

function createCartItem(item) {
  const product = item.product;

  return `
    <div class="cart-item">
      <img src="${product.image}" alt="${product.name}" class="cart-thumb"
           onerror="this.onerror=null;this.src='assets/placeholder.svg'">
      <div class="cart-info">
        <h3 class="h6 mb-0">${product.name}</h3>
        <div class="small text-secondary">${product.category} · ${formatPrice(product.price)} each</div>
        <button class="btn btn-link btn-sm text-danger p-0 mt-1" data-action="remove" data-id="${product.id}">
          <i class="bi bi-trash"></i> Remove
        </button>
      </div>
      <div class="qty-control" role="group" aria-label="Quantity for ${product.name}">
        <button class="btn btn-outline-secondary btn-sm" data-action="decrease" data-id="${product.id}"
                aria-label="Decrease quantity" ${item.quantity === 1 ? "disabled" : ""}>−</button>
        <span class="qty-number">${item.quantity}</span>
        <button class="btn btn-outline-secondary btn-sm" data-action="increase" data-id="${product.id}"
                aria-label="Increase quantity">+</button>
      </div>
      <div class="cart-line-total">${formatPrice(item.lineTotal)}</div>
    </div>`;
}

function renderCart() {
  const list = document.getElementById("cart-items");
  if (!list) return;

  const emptyBox = document.getElementById("cart-empty");
  const content = document.getElementById("cart-content");
  const items = getCartItems();

  if (items.length === 0) {
    emptyBox.classList.remove("d-none");
    content.classList.add("d-none");
    return;
  }

  emptyBox.classList.add("d-none");
  content.classList.remove("d-none");
  list.innerHTML = items.map(createCartItem).join("");
  document.getElementById("summary-count").textContent = getCartCount();
  document.getElementById("summary-subtotal").textContent = formatPrice(getSubtotal());
  document.getElementById("summary-total").textContent = formatPrice(getSubtotal());
}

document.addEventListener("click", function (event) {
  if (!(event.target instanceof Element)) return;

  const addButton = event.target.closest(".add-cart-btn");
  if (addButton) {
    const added = addToCart(Number(addButton.dataset.id));
    const originalText = addButton.textContent;
    addButton.textContent = added ? "Added ✓" : "Unable to add";
    addButton.disabled = true;
    setTimeout(function () {
      addButton.textContent = originalText;
      addButton.disabled = false;
    }, 900);
    return;
  }

  const actionButton = event.target.closest("[data-action]");
  if (actionButton && document.getElementById("cart-items")) {
    const id = Number(actionButton.dataset.id);
    const action = actionButton.dataset.action;

    if (action === "increase") changeQuantity(id, 1);
    if (action === "decrease") changeQuantity(id, -1);
    if (action === "remove") removeFromCart(id);
  }
});

window.addEventListener("storage", function (event) {
  if (event.key === CART_KEY) {
    updateCartCount();
    renderCart();
  }
});

updateCartCount();
renderCart();