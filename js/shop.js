let cart = [];
let wishlist = [];

const shopContainer = document.querySelector("#shop-items");
const cartList = document.querySelector("#cart-list");
const wishlistList = document.querySelector("#wishlist-list");
const cartTotal = document.querySelector("#cart-total");
const wishlistTotal = document.querySelector("#wishlist-total");
const wishlistSection = document.querySelector(".wishlist-section");

function formatPrice(price) {
  return `€${price.toFixed(2).replace(".", ",")}`;
}

function renderShopItems() {
  shopContainer.innerHTML = "";

  shopItems.forEach(function (item) {
    const article = document.createElement("article");
    article.classList.add("card", "product-card");

    article.innerHTML = `
      <a href="${item.detailPage}">
        <div class="product-image" style="background-image: url('${item.image}')"></div>
      </a>

      <div class="card-content">
        <h3><a href="${item.detailPage}">${item.name}</a></h3>
        <p>${item.description}</p>
        <p><strong>${formatPrice(item.price)}</strong></p>

        <div class="product-actions">
          <button class="button add-cart" data-id="${item.id}">Toevoegen</button>
          <button class="wishlist-button" data-id="${item.id}">♡</button>
        </div>
      </div>
    `;

    shopContainer.appendChild(article);
  });
}

function addToCart(id) {
  const product = shopItems.find(function (item) {
    return item.id === id;
  });

  const existingProduct = cart.find(function (item) {
    return item.id === id;
  });

  if (existingProduct) {
    existingProduct.amount++;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      amount: 1
    });
  }

  renderCart();
}

function renderCart() {
  cartList.innerHTML = "";

  cart.forEach(function (item) {
    const li = document.createElement("li");
    li.classList.add("cart-item");

    li.innerHTML = `
      <span>${item.name} (${item.amount})</span>
      <span>${formatPrice(item.price * item.amount)}</span>
      <button class="remove-button" data-id="${item.id}">❌</button>
    `;

    cartList.appendChild(li);
  });

  const total = cart.reduce(function (sum, item) {
    return sum + item.price * item.amount;
  }, 0);

  cartTotal.textContent = formatPrice(total);
}

function toggleWishlist(id, button) {
  const product = shopItems.find(function (item) {
    return item.id === id;
  });

  const existingProduct = wishlist.find(function (item) {
    return item.id === id;
  });

  if (existingProduct) {
    wishlist = wishlist.filter(function (item) {
      return item.id !== id;
    });

    button.classList.remove("active");
    button.textContent = "♡";
  } else {
    wishlist.push(product);
    button.classList.add("active");
    button.textContent = "♥";
  }

  renderWishlist();
}

function renderWishlist() {
  wishlistList.innerHTML = "";

  if (wishlist.length === 0) {
    wishlistList.innerHTML = "<p>Je wishlist is nog leeg 💔</p>";
    wishlistTotal.textContent = "€0,00";
    return;
  }

  wishlist.forEach(function (item) {
    const li = document.createElement("li");
    li.classList.add("wishlist-item");

    li.innerHTML = `
      <span>${item.name}</span>
      <span>${formatPrice(item.price)}</span>
    `;

    wishlistList.appendChild(li);
  });

  const total = wishlist.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  wishlistTotal.textContent = formatPrice(total);
}

document.addEventListener("click", function (event) {
  if (event.target.classList.contains("add-cart")) {
    const id = parseInt(event.target.dataset.id);
    addToCart(id);
  }

  if (event.target.classList.contains("wishlist-button")) {
    const id = parseInt(event.target.dataset.id);
    toggleWishlist(id, event.target);
  }

  if (event.target.classList.contains("remove-button")) {
    const id = parseInt(event.target.dataset.id);

    cart = cart.filter(function (item) {
      return item.id !== id;
    });

    renderCart();
  }

  if (event.target.classList.contains("checkout-btn")) {
    alert("Bedankt voor je bestelling bij Sweet Cloud!");
  }
});

renderShopItems();
renderCart();
renderWishlist();