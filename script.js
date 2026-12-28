
const productGrid = document.getElementById("productGrid");
const emptyState = document.getElementById("emptyState");
const searchInput = document.getElementById("searchInput");
const categoryGrid = document.getElementById("categoryGrid");

let selectedCategory = "Todos";

function validProduct(product) {
  return product.name &&
    product.category &&
    product.price &&
    product.image &&
    product.affiliateLink &&
    product.affiliateLink.startsWith("https://") &&
    !product.affiliateLink.includes("COLE_SEU_LINK");
}

function renderProducts() {
  const search = searchInput.value.toLowerCase().trim();

  const filtered = products.filter(product => {
    const matchesCategory =
      selectedCategory === "Todos" ||
      product.category === selectedCategory;

    const matchesSearch =
      product.name.toLowerCase().includes(search) ||
      product.category.toLowerCase().includes(search) ||
      (product.description || "").toLowerCase().includes(search);

    return validProduct(product) &&
      matchesCategory &&
      matchesSearch;
  });

  productGrid.innerHTML = "";

  filtered.forEach(product => {
    const card = document.createElement("article");
    card.className = "product-card";

    const image = document.createElement("img");
    image.className = "product-image";
    image.src = product.image;
    image.alt = product.name;
    image.loading = "lazy";

    image.onerror = () => {
      image.alt = "Imagem indisponível";
      image.removeAttribute("src");
    };

    const info = document.createElement("div");
    info.className = "product-info";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.name;

    const description = document.createElement("p");
    description.className = "product-description";
    description.textContent = product.description || "";

    const price = document.createElement("div");
    price.className = "price";

    const currentPrice = document.createElement("span");
    currentPrice.textContent = "R$ " + product.price;
    price.appendChild(currentPrice);

    if (product.oldPrice) {
      const oldPrice = document.createElement("span");
      oldPrice.className = "old-price";
      oldPrice.textContent = "R$ " + product.oldPrice;
      price.appendChild(oldPrice);
    }

    const button = document.createElement("a");
    button.className = "buy-button";
    button.href = product.affiliateLink;
    button.target = "_blank";
    button.rel = "nofollow sponsored noopener";
    button.textContent = "Ver oferta na Shopee →";

    info.append(category, title, description, price, button);
    card.append(image, info);
    productGrid.appendChild(card);
  });

  emptyState.style.display = filtered.length ? "none" : "block";
  productGrid.style.display = filtered.length ? "grid" : "none";
}

categoryGrid.addEventListener("click", event => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  selectedCategory = button.dataset.category;

  document.querySelectorAll(".category-card").forEach(card => {
    card.classList.toggle("active", card === button);
  });

  renderProducts();
});

searchInput.addEventListener("input", renderProducts);

document.getElementById("menuToggle").addEventListener("click", () => {
  document.getElementById("navigation").classList.toggle("open");
});

document.querySelectorAll("#navigation a").forEach(link => {
  link.addEventListener("click", () => {
    document.getElementById("navigation").classList.remove("open");
  });
});

document.getElementById("year").textContent =
  new Date().getFullYear();

renderProducts();
