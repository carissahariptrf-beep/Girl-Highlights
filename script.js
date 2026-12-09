// Girl Highlights — interactive navigation, category filter, and product detail modal.
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Product category filter
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach(button => {
  button.addEventListener("click", () => {
    filterButtons.forEach(item => item.classList.remove("active"));
    button.classList.add("active");
    const selected = button.dataset.filter;
    productCards.forEach(card => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

// Product detail modal
const modal = document.getElementById("productModal");
const modalImage = document.getElementById("modalImage");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalPrice = document.getElementById("modalPrice");
const modalBuy = document.getElementById("modalBuy");

function openProduct(card) {
  modalImage.src = card.dataset.image;
  modalImage.alt = card.dataset.name;
  modalTitle.textContent = card.dataset.name;
  modalDescription.textContent = card.dataset.description;
  modalPrice.textContent = card.dataset.price;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeProduct() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
productCards.forEach(card => {
  card.querySelector(".product-image").addEventListener("click", () => openProduct(card));
});
modal.querySelectorAll("[data-close]").forEach(element => element.addEventListener("click", closeProduct));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeProduct();
});

// IMPORTANT: Replace this URL with the real Girl Highlights Shopee shop URL.
const SHOPEE_SHOP_URL = "https://shopee.co.id/";
document.getElementById("shopLink").href = SHOPEE_SHOP_URL;
modalBuy.href = SHOPEE_SHOP_URL;
