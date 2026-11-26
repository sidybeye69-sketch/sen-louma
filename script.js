// Sélecteur du bouton
const toggleBtn = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");

// Récupération du thème sauvegardé
const savedTheme = sessionStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
  themeIcon.textContent = "☀";
  toggleBtn.setAttribute("aria-label", "Activer le mode clair");
}

// Gestion du switch
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const isDark = document.body.classList.contains("dark");

  themeIcon.textContent = isDark ? "☀" : "☾";
  toggleBtn.setAttribute(
    "aria-label",
    isDark ? "Activer le mode clair" : "Activer le mode sombre"
  );

  // Sauvegarde pour la session
  sessionStorage.setItem(
    "theme",
    isDark ? "dark" : "light"
  );
});

const cartCount = document.getElementById("cart-count");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toast-message");
const buyButtons = document.querySelectorAll(".buy-button");
let cartItems = 0;
let toastTimer;

buyButtons.forEach((button) => {
  button.addEventListener("click", () => {
    cartItems += 1;
    cartCount.textContent = cartItems;
    cartCount.classList.remove("bump");
    void cartCount.offsetWidth;
    cartCount.classList.add("bump");

    const productName = button.dataset.product;
    toastMessage.textContent = `${productName} ajouté au panier`;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  });
});