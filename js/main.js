function formatPrice(amount) {
  return "₹" + amount.toLocaleString("en-IN");
}

// 1. Show the current year in the footer
const yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 2. Newsletter form: validate the email and show a message
const newsletterForm = document.getElementById("newsletter-form");

if (newsletterForm) {
  const emailInput = document.getElementById("newsletter-email");
  const message = document.getElementById("newsletter-msg");

  // Simple email pattern: text@text.text
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  newsletterForm.addEventListener("submit", function (event) {
    event.preventDefault();                       // stop the page from reloading
    const email = emailInput.value.trim();

    if (!emailPattern.test(email)) {
      message.textContent = "Please enter a valid email address.";
      return;
    }

    message.textContent = "Thanks for subscribing. Check your inbox for a welcome note.";
    newsletterForm.reset();
  });
}