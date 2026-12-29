const products = [
  {
    id: "argan-pur",
    name: "Huile d’argan pure",
    category: "Visage & corps",
    price: 189,
    rating: 4.9,
    reviews: 124,
    tag: "Best-seller",
    flags: ["best"],
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=82",
    description: "Extraite à froid, notre huile d’argan 100 % pure nourrit intensément la peau et les cheveux sans laisser de fini gras. Quelques gouttes suffisent pour retrouver douceur et éclat."
  },
  {
    id: "savon-noir",
    name: "Savon noir beldi",
    category: "Rituel hammam",
    price: 89,
    rating: 4.8,
    reviews: 86,
    tag: "Traditionnel",
    flags: ["best"],
    image: "https://images.unsplash.com/photo-1600428853876-fb5a850b444f?auto=format&fit=crop&w=900&q=82",
    description: "Un savon noir onctueux à l’huile d’olive, au cœur du rituel hammam marocain. Il prépare la peau à l’exfoliation et la laisse souple, propre et délicatement parfumée."
  },
  {
    id: "eau-rose",
    name: "Eau de rose de Damas",
    category: "Visage",
    price: 119,
    rating: 4.9,
    reviews: 73,
    tag: "Nouveau",
    flags: ["new"],
    image: "https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=900&q=82",
    description: "Distillée à la vapeur de pétales de rose, cette brume rafraîchit et tonifie la peau à tout moment de la journée. Un geste simple pour réveiller l’éclat naturel du teint."
  },
  {
    id: "ghassoul",
    name: "Ghassoul à la rose",
    category: "Rituel hammam",
    price: 99,
    rating: 4.7,
    reviews: 51,
    tag: "Coup de cœur",
    flags: ["best"],
    image: "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&w=900&q=82",
    description: "Cette argile volcanique du Moyen Atlas nettoie en douceur et absorbe les impuretés. Associée à la rose, elle offre un masque purifiant au parfum léger et apaisant."
  },
  {
    id: "baume-levres",
    name: "Baume lèvres au miel",
    category: "Visage",
    price: 65,
    rating: 4.8,
    reviews: 42,
    tag: "Nouveau",
    flags: ["new"],
    image: "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=900&q=82",
    description: "Un baume fondant au miel et à la cire d’abeille pour protéger les lèvres au quotidien. Sa texture confortable nourrit sans coller et laisse un voile délicatement satiné."
  },
  {
    id: "gommage-figue",
    name: "Gommage au sucre & figue",
    category: "Corps",
    price: 139,
    oldPrice: 169,
    rating: 4.6,
    reviews: 38,
    tag: "−18%",
    flags: ["sale"],
    image: "https://images.unsplash.com/photo-1600334129128-685c5582fd35?auto=format&fit=crop&w=900&q=82",
    description: "Des grains de sucre fondants et une huile végétale nourrissante exfolient délicatement le corps. La peau est lisse et douce, enveloppée d’une note fruitée de figue."
  },
  {
    id: "creme-figue",
    name: "Crème visage figue de barbarie",
    category: "Visage",
    price: 249,
    rating: 5.0,
    reviews: 29,
    tag: "Nouveau",
    flags: ["new"],
    image: "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?auto=format&fit=crop&w=900&q=82",
    description: "Une crème légère enrichie en huile de pépins de figue de barbarie, appréciée pour son confort et sa richesse. Elle hydrate la peau et accompagne votre routine matin et soir."
  },
  {
    id: "huile-essentielle",
    name: "Huile de massage relaxante",
    category: "Corps",
    price: 159,
    oldPrice: 189,
    rating: 4.8,
    reviews: 64,
    tag: "−16%",
    flags: ["sale", "best"],
    image: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&w=900&q=82",
    description: "Une huile de massage délicatement parfumée aux notes apaisantes, formulée avec des huiles végétales nourrissantes. Pour transformer quelques minutes en un vrai moment pour soi."
  }
];

const productGrid = document.querySelector("#product-grid");
const emptyState = document.querySelector("#empty-state");
const resultCount = document.querySelector(".result-count");
const searchInput = document.querySelector("#search-input");
const overlay = document.querySelector("#overlay");
const cartDrawer = document.querySelector("#cart-drawer");
const productModal = document.querySelector("#product-modal");
const checkoutModal = document.querySelector("#checkout-modal");
const toast = document.querySelector("#toast");
const currency = new Intl.NumberFormat("fr-MA", { maximumFractionDigits: 0 });
const formatPrice = amount => `${currency.format(amount)} DH`;
const cartStorageKey = "hoda-ma-cart";
const legacyCartStorageKeys = ["hoda-and-nature-cart", "nour-nature-cart"];

let activeFilter = "all";
let activeProductId = null;
let toastTimer;
let cart = loadCart();

function loadCart() {
  try {
    let savedCart = localStorage.getItem(cartStorageKey);
    const isLegacyCart = savedCart === null;
    if (isLegacyCart) {
      for (const key of legacyCartStorageKeys) {
        savedCart = localStorage.getItem(key);
        if (savedCart !== null) break;
      }
    }
    const stored = JSON.parse(savedCart || "[]");
    if (!Array.isArray(stored)) return [];
    const validCart = stored.filter(item =>
      item && products.some(product => product.id === item.id) &&
      Number.isInteger(item.quantity) && item.quantity > 0
    );
    if (isLegacyCart && validCart.length) localStorage.setItem(cartStorageKey, JSON.stringify(validCart));
    return validCart;
  } catch (error) {
    console.warn("Le panier enregistré n’a pas pu être lu.", error);
    return [];
  }
}

function saveCart() {
  try {
    localStorage.setItem(cartStorageKey, JSON.stringify(cart));
  } catch (error) {
    console.error("Le panier n’a pas pu être enregistré dans le navigateur.", error);
    showToast("Impossible d’enregistrer le panier sur cet appareil.");
  }
}

function renderProducts() {
  const query = searchInput.value.trim().toLocaleLowerCase("fr");
  const visibleProducts = products.filter(product => {
    const matchesFilter = activeFilter === "all" || product.flags.includes(activeFilter);
    const matchesSearch = `${product.name} ${product.category}`.toLocaleLowerCase("fr").includes(query);
    return matchesFilter && matchesSearch;
  });

  productGrid.innerHTML = visibleProducts.map(product => `
    <article class="product-card">
      <div class="product-image-wrap">
        <button class="product-image-button" type="button" data-product="${product.id}" aria-label="Voir ${product.name}">
          <img class="product-image" src="${product.image}" alt="" loading="lazy">
        </button>
        <span class="product-tag">${product.tag}</span>
        <button class="quick-add" type="button" data-add="${product.id}" aria-label="Ajouter ${product.name} au panier">
          <i data-lucide="plus" aria-hidden="true"></i> Ajouter au panier
        </button>
      </div>
      <div class="product-info">
        <p class="product-category">${product.category}</p>
        <div class="product-title-row">
          <h3 class="product-name"><button type="button" data-product="${product.id}">${product.name}</button></h3>
          <span class="product-price">${product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del> ` : ""}${formatPrice(product.price)}</span>
        </div>
        <div class="product-rating" aria-label="Note : ${product.rating} sur 5">★★★★★ <span>${product.rating.toFixed(1)} (${product.reviews})</span></div>
      </div>
    </article>
  `).join("");
  resultCount.textContent = `${visibleProducts.length} soin${visibleProducts.length > 1 ? "s" : ""}`;
  emptyState.hidden = visibleProducts.length > 0;
  refreshIcons();
}

function refreshIcons() {
  if (window.lucide) window.lucide.createIcons();
}

function getCartQuantity() {
  return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
  return cart.reduce((total, item) => {
    const product = products.find(entry => entry.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

function renderCart() {
  const count = getCartQuantity();
  const total = getCartTotal();
  document.querySelector(".cart-count").textContent = count;
  document.querySelector(".cart-trigger").setAttribute("aria-label", `Ouvrir le panier, ${count} article${count > 1 ? "s" : ""}`);
  document.querySelector("#drawer-count").textContent = `(${count})`;
  document.querySelector("#cart-subtotal").textContent = formatPrice(total);
  document.querySelector("#cart-total").textContent = formatPrice(total);

  const itemsContainer = document.querySelector("#cart-items");
  itemsContainer.innerHTML = cart.map(item => {
    const product = products.find(entry => entry.id === item.id);
    if (!product) return "";
    return `
      <article class="cart-item">
        <img src="${product.image}" alt="">
        <div>
          <h3>${product.name}</h3>
          <span class="cart-item-price">${formatPrice(product.price)} / unité</span>
          <div class="quantity-control" aria-label="Quantité de ${product.name}">
            <button type="button" data-quantity="${product.id}" data-change="-1" aria-label="Diminuer la quantité"><i data-lucide="minus" aria-hidden="true"></i></button>
            <span>${item.quantity}</span>
            <button type="button" data-quantity="${product.id}" data-change="1" aria-label="Augmenter la quantité"><i data-lucide="plus" aria-hidden="true"></i></button>
          </div>
        </div>
        <div class="cart-item-end">
          <strong class="cart-item-total">${formatPrice(product.price * item.quantity)}</strong>
          <button class="remove-item" type="button" data-remove="${product.id}" aria-label="Supprimer ${product.name}"><i data-lucide="trash-2" aria-hidden="true"></i></button>
        </div>
      </article>
    `;
  }).join("");

  const isEmpty = cart.length === 0;
  document.querySelector("#cart-empty").classList.toggle("is-visible", isEmpty);
  document.querySelector("#cart-summary").classList.toggle("is-hidden", isEmpty);
  document.querySelector("#checkout-total").textContent = formatPrice(total);
  refreshIcons();
}

function addToCart(productId, quantity) {
  const product = products.find(entry => entry.id === productId);
  if (!product) return;
  const existing = cart.find(item => item.id === productId);
  if (existing) existing.quantity += quantity;
  else cart.push({ id: productId, quantity });
  saveCart();
  renderCart();
  showToast(`${product.name} ajouté au panier`);
}

function updateQuantity(productId, change) {
  const item = cart.find(entry => entry.id === productId);
  if (!item) return;
  item.quantity += change;
  if (item.quantity <= 0) cart = cart.filter(entry => entry.id !== productId);
  saveCart();
  renderCart();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2600);
}

function setModalOpen(modal, isOpen) {
  modal.classList.toggle("is-open", isOpen);
  modal.setAttribute("aria-hidden", String(!isOpen));
  modal.inert = !isOpen;
}

function showOverlay() {
  overlay.hidden = false;
  requestAnimationFrame(() => overlay.classList.add("is-visible"));
  document.body.classList.add("locked");
}

function hideOverlayIfIdle() {
  const modalOpen = productModal.classList.contains("is-open") || checkoutModal.classList.contains("is-open");
  const drawerOpen = cartDrawer.classList.contains("is-open");
  if (modalOpen || drawerOpen) return;
  overlay.classList.remove("is-visible");
  document.body.classList.remove("locked");
  window.setTimeout(() => {
    if (!overlay.classList.contains("is-visible")) overlay.hidden = true;
  }, 280);
}

function openCart() {
  closeProductModal();
  setModalOpen(checkoutModal, false);
  renderCart();
  cartDrawer.classList.add("is-open");
  cartDrawer.setAttribute("aria-hidden", "false");
  cartDrawer.inert = false;
  showOverlay();
  document.querySelector(".close-cart").focus();
}

function closeCart() {
  cartDrawer.classList.remove("is-open");
  cartDrawer.setAttribute("aria-hidden", "true");
  cartDrawer.inert = true;
  hideOverlayIfIdle();
}

function openProductModal(productId) {
  const product = products.find(entry => entry.id === productId);
  if (!product) return;
  activeProductId = productId;
  document.querySelector("#product-modal-content").innerHTML = `
    <img class="product-modal-image" src="${product.image}" alt="${product.name}">
    <div class="product-modal-info">
      <span class="eyebrow">${product.category}</span>
      <h2 id="modal-product-name">${product.name}</h2>
      <div class="modal-rating">★★★★★ <span>${product.rating.toFixed(1)} — ${product.reviews} avis</span></div>
      <p class="product-modal-description">${product.description}</p>
      <strong class="modal-price">${product.oldPrice ? `<del>${formatPrice(product.oldPrice)}</del> ` : ""}${formatPrice(product.price)}</strong>
      <div class="modal-add-row">
        <div class="modal-quantity">
          <button type="button" data-modal-quantity="-1" aria-label="Diminuer la quantité"><i data-lucide="minus" aria-hidden="true"></i></button>
          <span id="modal-quantity">1</span>
          <button type="button" data-modal-quantity="1" aria-label="Augmenter la quantité"><i data-lucide="plus" aria-hidden="true"></i></button>
        </div>
        <button class="button button-dark modal-add" type="button" data-add="${product.id}">Ajouter au panier</button>
      </div>
    </div>
  `;
  setModalOpen(productModal, true);
  showOverlay();
  refreshIcons();
  document.querySelector(".modal-close").focus();
}

function closeProductModal() {
  setModalOpen(productModal, false);
  activeProductId = null;
  hideOverlayIfIdle();
}

function openCheckout() {
  if (!cart.length) return;
  closeCart();
  document.querySelector("#checkout-form").hidden = false;
  document.querySelector("#order-success").hidden = true;
  document.querySelector("#checkout-total").textContent = formatPrice(getCartTotal());
  setModalOpen(checkoutModal, true);
  showOverlay();
  document.querySelector("#customer-name").focus();
}

function closeCheckout() {
  setModalOpen(checkoutModal, false);
  hideOverlayIfIdle();
}

document.querySelector(".filter-list").addEventListener("click", event => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  activeFilter = button.dataset.filter;
  document.querySelectorAll(".filter-button").forEach(filter => filter.classList.toggle("is-active", filter === button));
  renderProducts();
});

productGrid.addEventListener("click", event => {
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add, 1);
    return;
  }
  const productTarget = event.target.closest("[data-product]");
  if (productTarget) openProductModal(productTarget.dataset.product);
});

document.querySelector("#cart-items").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-quantity]");
  const removeButton = event.target.closest("[data-remove]");
  if (quantityButton) updateQuantity(quantityButton.dataset.quantity, Number(quantityButton.dataset.change));
  if (removeButton) {
    cart = cart.filter(item => item.id !== removeButton.dataset.remove);
    saveCart();
    renderCart();
  }
});

document.querySelector("#product-modal-content").addEventListener("click", event => {
  const quantityButton = event.target.closest("[data-modal-quantity]");
  if (quantityButton) {
    const quantity = document.querySelector("#modal-quantity");
    quantity.textContent = Math.max(1, Number(quantity.textContent) + Number(quantityButton.dataset.modalQuantity));
  }
  const addButton = event.target.closest("[data-add]");
  if (addButton) {
    addToCart(addButton.dataset.add, Number(document.querySelector("#modal-quantity").textContent));
    closeProductModal();
  }
});

document.querySelector(".cart-trigger").addEventListener("click", openCart);
document.querySelector(".close-cart").addEventListener("click", closeCart);
document.querySelector(".continue-shopping").addEventListener("click", () => {
  closeCart();
  document.querySelector("#catalogue").scrollIntoView({ behavior: "smooth" });
});
document.querySelector(".checkout-trigger").addEventListener("click", openCheckout);
document.querySelector(".modal-close").addEventListener("click", closeProductModal);
document.querySelector(".checkout-close").addEventListener("click", closeCheckout);
overlay.addEventListener("click", () => {
  closeCart();
  closeProductModal();
  closeCheckout();
});

document.querySelector("#checkout-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  cart = [];
  saveCart();
  renderCart();
  event.currentTarget.hidden = true;
  document.querySelector("#order-success").hidden = false;
  refreshIcons();
});
document.querySelector(".success-close").addEventListener("click", () => {
  closeCheckout();
  document.querySelector("#checkout-form").reset();
});

searchInput.addEventListener("input", renderProducts);
searchInput.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    searchInput.value = "";
    renderProducts();
    searchInput.blur();
  }
});
document.addEventListener("keydown", event => {
  if (event.key === "/" && !["INPUT", "TEXTAREA"].includes(document.activeElement.tagName)) {
    event.preventDefault();
    searchInput.focus();
  }
  if (event.key === "Escape") {
    closeCart();
    closeProductModal();
    closeCheckout();
    document.querySelector(".main-nav").classList.remove("is-open");
    document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
  }
});

document.querySelector(".menu-toggle").addEventListener("click", event => {
  const nav = document.querySelector(".main-nav");
  const isOpen = nav.classList.toggle("is-open");
  event.currentTarget.setAttribute("aria-expanded", String(isOpen));
});
document.querySelectorAll(".main-nav a").forEach(link => link.addEventListener("click", () => {
  document.querySelector(".main-nav").classList.remove("is-open");
  document.querySelector(".menu-toggle").setAttribute("aria-expanded", "false");
}));

document.querySelectorAll("[data-footer-filter]").forEach(link => link.addEventListener("click", () => {
  activeFilter = link.dataset.footerFilter;
  document.querySelectorAll(".filter-button").forEach(button => button.classList.toggle("is-active", button.dataset.filter === activeFilter));
  renderProducts();
}));

document.querySelector("#newsletter-form").addEventListener("submit", event => {
  event.preventDefault();
  if (!event.currentTarget.reportValidity()) return;
  document.querySelector("#newsletter-message").textContent = "Merci, votre inscription est bien enregistrée !";
  event.currentTarget.reset();
});

renderProducts();
renderCart();
refreshIcons();
