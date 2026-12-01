const LAST_ORDER_KEY = "greennest_last_order";
const DELIVERY_FEE = 49;
const FREE_DELIVERY_MIN = 999;

function getDeliveryCharge(subtotal) {
  if (subtotal === 0) return 0;
  return subtotal >= FREE_DELIVERY_MIN ? 0 : DELIVERY_FEE;
}

function getGrandTotal() {
  const subtotal = getSubtotal();
  return subtotal + getDeliveryCharge(subtotal);
}

const validationRules = {
  "full-name": {
    test: value => /^[A-Za-z][A-Za-z .'-]{1,59}$/.test(value),
    message: "Enter your full name (letters only, at least 2 characters)."
  },
  "email": {
    test: value => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value),
    message: "Enter a valid email address, like name@example.com."
  },
  "phone": {
    test: value => /^[6-9]\d{9}$/.test(value),
    message: "Enter a 10-digit mobile number starting with 6, 7, 8 or 9."
  },
  "address": {
    test: value => value.trim().length >= 10,
    message: "Enter your full delivery address (at least 10 characters)."
  },
  "city": {
    test: value => /^[A-Za-z][A-Za-z .'-]{1,39}$/.test(value),
    message: "Enter a valid city name."
  },
  "pincode": {
    test: value => /^[1-9]\d{5}$/.test(value),
    message: "Enter a valid 6-digit pincode."
  }
};

function validateField(input) {
  const rule = validationRules[input.id];
  if (!rule) return true;

  const valid = rule.test(input.value);
  input.classList.toggle("is-invalid", !valid);
  input.classList.toggle("is-valid", valid);
  input.setAttribute("aria-invalid", String(!valid));

  const feedback = input.parentElement.querySelector(".invalid-feedback");
  if (feedback) feedback.textContent = rule.message;
  return valid;
}

function validateForm(form) {
  let firstInvalid = null;

  Object.keys(validationRules).forEach(function (id) {
    const input = form.querySelector("#" + id);
    if (!validateField(input) && !firstInvalid) firstInvalid = input;
  });

  if (firstInvalid) firstInvalid.focus();
  return firstInvalid === null;
}

function renderOrderSummary() {
  const items = getCartItems();
  const subtotal = getSubtotal();
  const delivery = getDeliveryCharge(subtotal);

  document.getElementById("order-items").innerHTML = items.map(function (item) {
    return `
      <li class="order-line">
        <span>${item.product.name} <span class="text-secondary">× ${item.quantity}</span></span>
        <strong>${formatPrice(item.lineTotal)}</strong>
      </li>`;
  }).join("");

  document.getElementById("summary-subtotal").textContent = formatPrice(subtotal);
  document.getElementById("summary-delivery").textContent = delivery === 0 ? "Free" : formatPrice(delivery);
  document.getElementById("summary-total").textContent = formatPrice(subtotal + delivery);

  const hint = document.getElementById("delivery-hint");
  if (delivery > 0) {
    hint.innerHTML = `<i class="bi bi-truck"></i> Add ${formatPrice(FREE_DELIVERY_MIN - subtotal)} more for free delivery.`;
    hint.classList.remove("d-none");
  } else {
    hint.innerHTML = `<i class="bi bi-check-circle-fill"></i> Free delivery applied.`;
    hint.classList.remove("d-none");
  }
}

function generateOrderId() {
  const now = new Date();
  const date = now.getFullYear() +
    String(now.getMonth() + 1).padStart(2, "0") +
    String(now.getDate()).padStart(2, "0");
  const random = Math.random().toString(36).slice(2, 6).toUpperCase().padEnd(4, "X");
  return "GN-" + date + "-" + random;
}

function buildOrder(form) {
  const subtotal = getSubtotal();
  const delivery = getDeliveryCharge(subtotal);

  return {
    id: generateOrderId(),
    placedAt: new Date().toISOString(),
    customerName: form.querySelector("#full-name").value.trim(),
    city: form.querySelector("#city").value.trim(),
    pincode: form.querySelector("#pincode").value.trim(),
    items: getCartItems().map(item => ({
      name: item.product.name,
      price: item.product.price,
      quantity: item.quantity
    })),
    subtotal,
    delivery,
    total: subtotal + delivery
  };
}

function showConfirmation(order) {
  document.getElementById("checkout-content").classList.add("d-none");
  document.getElementById("conf-order-id").textContent = order.id;
  document.getElementById("conf-name").textContent = order.customerName;
  document.getElementById("conf-place").textContent = order.city + " – " + order.pincode;
  document.getElementById("conf-total").textContent = formatPrice(order.total);
  document.getElementById("conf-items").innerHTML = order.items.map(item => `
    <li class="order-line">
      <span>${item.name} <span class="text-secondary">× ${item.quantity}</span></span>
      <strong>${formatPrice(item.price * item.quantity)}</strong>
    </li>`).join("");

  document.getElementById("order-confirmation").classList.remove("d-none");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function handleSubmit(event, form) {
  event.preventDefault();
  if (!validateForm(form)) return;
  if (getCart().length === 0) return;

  const order = buildOrder(form);
  saveData(LAST_ORDER_KEY, order);
  saveCart([]);
  showConfirmation(order);
}

const checkoutForm = document.getElementById("checkout-form");

if (checkoutForm) {
  if (getCart().length === 0) {
    document.getElementById("checkout-empty").classList.remove("d-none");
  } else {
    document.getElementById("checkout-content").classList.remove("d-none");
    renderOrderSummary();
    checkoutForm.addEventListener("submit", event => handleSubmit(event, checkoutForm));

    Object.keys(validationRules).forEach(function (id) {
      const input = checkoutForm.querySelector("#" + id);
      input.addEventListener("blur", () => validateField(input));
      input.addEventListener("input", function () {
        if (id === "phone" || id === "pincode") input.value = input.value.replace(/\D/g, "");
        if (input.classList.contains("is-invalid") || input.classList.contains("is-valid")) validateField(input);
      });
    });
  }
}
