const productGrid    = document.getElementById("product-grid");
const resultCount    = document.getElementById("result-count");
const noResults      = document.getElementById("no-results");
const noResultsText  = noResults.querySelector("p");

const searchInput    = document.getElementById("search-input");
const categorySelect = document.getElementById("category-select");
const minPriceInput  = document.getElementById("min-price");
const maxPriceInput  = document.getElementById("max-price");
const sortSelect     = document.getElementById("sort-select");
const clearButton    = document.getElementById("clear-filters");

const DEFAULT_NO_RESULTS_TEXT = noResultsText.textContent;


/* ---------- 2. Display functions (from step 3, unchanged) ---------- */

/* Builds the HTML for ONE product card */
function createProductCard(product) {
  const badge = product.bestSeller ? '<span class="badge-best">Best seller</span>' : "";
  const saved = isInWishlist(product.id);

  return `
    <div class="col-6 col-md-4 col-lg-3">
      <div class="card product-card position-relative">
        ${badge}
        <img src="${product.image}" class="card-img-top" alt="${product.name}"
             onerror="this.onerror=null;this.src='assets/placeholder.svg'">
        <button class="wish-btn ${saved ? "active" : ""}" data-id="${product.id}"
                aria-pressed="${saved}" aria-label="${saved ? "Remove " : "Add "}${product.name}${saved ? " from wishlist" : " to wishlist"}">
          <i class="bi ${saved ? "bi-heart-fill" : "bi-heart"}"></i>
        </button>
        <div class="card-body d-flex flex-column">
          <h3 class="card-title">${product.name}</h3>
          <div class="category mb-2">${product.category}</div>
          <p class="card-text small text-secondary">${product.description}</p>
          <div class="d-flex justify-content-between align-items-center mt-auto">
            <span class="price">${formatPrice(product.price)}</span>
            <button class="btn btn-gn btn-sm add-cart-btn" data-id="${product.id}">Add to Cart</button>
          </div>
        </div>
      </div>
    </div>`;
}

/* Draws a list of products and shows/hides the "no results" message */
function renderProducts(list, message) {
  productGrid.innerHTML = list.map(createProductCard).join("");
  resultCount.textContent = "Showing " + list.length + " of " + products.length + " plants";

  if (list.length === 0) {
    noResultsText.textContent = message || DEFAULT_NO_RESULTS_TEXT;
    noResults.classList.remove("d-none");     // show the message
  } else {
    noResults.classList.add("d-none");        // hide the message
  }
}


/* ---------- 3. Filtering logic ---------- */

/* Fills the category dropdown from the products array, so a new
   category in data.js appears here automatically. */
function populateCategories() {
  // map() takes just the category names, Set() removes duplicates
  const categories = [...new Set(products.map(p => p.category))];

  categories.forEach(function (category) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categorySelect.appendChild(option);
  });
}

/* Reads a price box. Returns a number, or null if the box is empty. */
function readPrice(input) {
  const text = input.value.trim();
  return text === "" ? null : Number(text);
}

/* THE CORE FUNCTION. Takes the current filter values and returns the
   matching products, already sorted. It does not touch the page, so it
   is easy to test. Each step below works on the result of the one before. */
function getFilteredProducts(filters) {
  // Start with a COPY of the full array so sorting never changes the original order in data.js
  let result = [...products];

  // Step 1: search by name (case-insensitive, matches part of the name)
  const text = filters.search.trim().toLowerCase();
  if (text !== "") {
    result = result.filter(p => p.name.toLowerCase().includes(text));
  }

  // Step 2: category ("all" means no category filter)
  if (filters.category !== "all") {
    result = result.filter(p => p.category === filters.category);
  }

  // Step 3: minimum price (null means the box was empty, so skip it)
  if (filters.minPrice !== null) {
    result = result.filter(p => p.price >= filters.minPrice);
  }

  // Step 4: maximum price
  if (filters.maxPrice !== null) {
    result = result.filter(p => p.price <= filters.maxPrice);
  }

  // Step 5: sort. Subtracting two prices gives a negative, zero or positive number,
  // which is how sort() decides the order.
  if (filters.sort === "low-high") {
    result.sort((a, b) => a.price - b.price);
  } else if (filters.sort === "high-low") {
    result.sort((a, b) => b.price - a.price);
  }

  return result;
}

/* Reads EVERY control, filters, and redraws. All controls call this one
   function, which is why the filters work together and never break each other. */
function applyFilters() {
  const filters = {
    search:   searchInput.value,
    category: categorySelect.value,
    minPrice: readPrice(minPriceInput),
    maxPrice: readPrice(maxPriceInput),
    sort:     sortSelect.value
  };

  // Special case: a range that can never match gets a clearer message
  if (filters.minPrice !== null && filters.maxPrice !== null && filters.minPrice > filters.maxPrice) {
    renderProducts([], "The minimum price is higher than the maximum price. Please adjust the range.");
    return;
  }

  renderProducts(getFilteredProducts(filters));
}

/* Puts every control back to its starting value, then redraws */
function clearFilters() {
  searchInput.value    = "";
  categorySelect.value = "all";
  minPriceInput.value  = "";
  maxPriceInput.value  = "";
  sortSelect.value     = "default";
  applyFilters();
}

/* If the URL is products.html?category=Indoor (from the homepage tiles),
   select that category before the first draw. */
function applyCategoryFromUrl() {
  const wanted = new URLSearchParams(window.location.search).get("category");
  const exists = products.some(p => p.category === wanted);
  if (exists) {
    categorySelect.value = wanted;
  }
}


/* ---------- 4. Connect controls to the function ---------- */
searchInput.addEventListener("input", applyFilters);      // runs on every keystroke
minPriceInput.addEventListener("input", applyFilters);
maxPriceInput.addEventListener("input", applyFilters);
categorySelect.addEventListener("change", applyFilters);  // runs when a dropdown choice changes
sortSelect.addEventListener("change", applyFilters);
clearButton.addEventListener("click", clearFilters);


/* ---------- 5. Start-up ---------- */
populateCategories();
applyCategoryFromUrl();
applyFilters();
