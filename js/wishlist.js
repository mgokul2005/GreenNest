const WISHLIST_KEY = "greennest_wishlist";

function getWishlist() {
  const saved = getData(WISHLIST_KEY, []);
  if (!Array.isArray(saved)) return [];
  return [...new Set(saved.filter(id => Number.isInteger(id)))];
}

function saveWishlist(list) {
  if (!saveData(WISHLIST_KEY, list)) return false;
  updateWishlistCount();
  refreshHeartButtons();
  renderWishlist();
  return true;
}

function isInWishlist(productId) {
  return getWishlist().includes(productId);
}

function toggleWishlist(productId) {
  if (!products.some(product => product.id === productId)) return false;

  const list = getWishlist();
  const next = list.includes(productId)
    ? list.filter(id => id !== productId)
    : [...list, productId];
  return saveWishlist(next);
}

function updateWishlistCount() {
  const badge = document.getElementById("wishlist-count");
  if (badge) badge.textContent = getWishlist().length;
}

function refreshHeartButtons() {
  const list = getWishlist();

  document.querySelectorAll(".wish-btn").forEach(function (button) {
    const id = Number(button.dataset.id);
    const saved = list.includes(id);
    const product = products.find(item => item.id === id);
    const name = product ? product.name : "this plant";
    const icon = button.querySelector("i");

    button.classList.toggle("active", saved);
    button.setAttribute("aria-pressed", String(saved));
    button.setAttribute("aria-label", (saved ? "Remove " : "Add ") + name + (saved ? " from wishlist" : " to wishlist"));
    if (icon) icon.className = saved ? "bi bi-heart-fill" : "bi bi-heart";
  });
}

function createWishlistCard(product) {
  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card product-card position-relative">
        <img src="${product.image}" class="card-img-top" alt="${product.name}"
             onerror="this.onerror=null;this.src='assets/placeholder.svg'">
        <button class="wish-btn active" data-id="${product.id}" aria-pressed="true"
                aria-label="Remove ${product.name} from wishlist">
          <i class="bi bi-heart-fill"></i>
        </button>
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${product.name}</h3>
          <div class="category mb-2">${product.category}</div>
          <p class="card-text small text-secondary">${product.description}</p>
          <div class="d-flex justify-content-between align-items-center mt-auto gap-2">
            <span class="price">${formatPrice(product.price)}</span>
            <button class="btn btn-gn btn-sm add-cart-btn" data-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>`;
}

function renderWishlist() {
  const grid = document.getElementById("wishlist-grid");
  if (!grid) return;

  const emptyBox = document.getElementById("wishlist-empty");
  const summary = document.getElementById("wishlist-summary");
  const saved = getWishlist()
    .map(id => products.find(product => product.id === id))
    .filter(Boolean);

  grid.innerHTML = saved.map(createWishlistCard).join("");
  emptyBox.classList.toggle("d-none", saved.length > 0);
  summary.textContent = saved.length === 1 ? "1 plant saved" : `${saved.length} plants saved`;
  summary.classList.toggle("d-none", saved.length === 0);
}

document.addEventListener("click", function (event) {
  if (!(event.target instanceof Element)) return;

  const heart = event.target.closest(".wish-btn");
  if (heart) toggleWishlist(Number(heart.dataset.id));
});

window.addEventListener("storage", function (event) {
  if (event.key === WISHLIST_KEY) {
    updateWishlistCount();
    refreshHeartButtons();
    renderWishlist();
  }
});

updateWishlistCount();
refreshHeartButtons();
renderWishlist();