// ================= NAVBAR =================
const bar = document.getElementById("bar");
const close = document.getElementById("close");
const nav = document.getElementById("navbar");

if (bar) {
  bar.addEventListener("click", () => {
    nav.classList.add("active");
  });
}

if (close) {
  close.addEventListener("click", () => {
    nav.classList.remove("active");
  });
}

// ================= PRODUCT IMAGE SWITCH (SINGLE PRODUCT PAGE) =================
const mainImg = document.querySelector(".Mainimg");
const productName = document.querySelector(".product-name");
const productPrice = document.querySelector(".product-price");
const productDesc = document.querySelector(".product-description");
const smallImages = document.querySelectorAll(".small-img-col");

if (mainImg && productName && productPrice && productDesc) {
  smallImages.forEach(imgCol => {
    imgCol.addEventListener("click", () => {
      mainImg.src = imgCol.querySelector("img").src;
      productName.textContent = imgCol.dataset.name || "";
      productPrice.textContent = imgCol.dataset.price || "";
      productDesc.textContent = imgCol.dataset.description || "";
    });
  });
}

// ================= LOAD PRODUCTS (SHOP PAGE) =================
async function loadProducts() {
  const container = document.querySelector(".pro-container");
  if (!container) return;

  try {
    const res = await fetch("http://localhost:3000/products");
    const products = await res.json();

    container.innerHTML = "";

    products.forEach(p => {
      container.innerHTML += `
        <div class="pro">
          <img src="${p.image}" alt="">
          <div class="des">
            <span>${p.brand || ""}</span>
            <h5>${p.name}</h5>
            <h4>$${p.price}</h4>
          </div>

          <i class="fas fa-shopping-cart cart-btn"
            data-id="${p._id}"
            data-name="${p.name}"
            data-price="${p.price}"
            data-image="${p.image}">
          </i>
        </div>
      `;
    });

  } catch (err) {
    console.error("LOAD PRODUCTS ERROR:", err);
  }
}

// ================= CART CLICK (GLOBAL EVENT DELEGATION) =================
document.addEventListener("click", async (e) => {
  const btn = e.target.closest(".cart-btn");
  if (!btn) return;

  e.preventDefault();

  const product = {
    productId: btn.dataset.id,
    name: btn.dataset.name,
    price: Number(btn.dataset.price),
    image: btn.dataset.image
  };

  try {
    await fetch("http://localhost:3000/cart/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(product)
    });

    alert("Added to cart");
  } catch (err) {
    console.error("ADD TO CART ERROR:", err);
  }
});

// ================= CART PAGE =================
async function loadCart() {
  const tbody = document.querySelector("#cart tbody");
  if (!tbody) return;

  try {
    const res = await fetch("http://localhost:3000/cart");
    const data = await res.json();

    tbody.innerHTML = "";

    data.forEach(item => {
      tbody.innerHTML += `
        <tr>
          <td><button onclick="removeItem('${item._id}')">X</button></td>
          <td><img src="${item.image}" width="50"/></td>
          <td>${item.name}</td>
          <td>$${item.price}</td>
          <td>
            <input type="number" value="${item.quantity}"
              onchange="updateQty('${item._id}', this.value)">
          </td>
          <td>$${item.price * item.quantity}</td>
        </tr>
      `;
    });

  } catch (err) {
    console.error("LOAD CART ERROR:", err);
  }
}

async function removeItem(id) {
  await fetch(`http://localhost:3000/cart/${id}`, {
    method: "DELETE"
  });

  loadCart();
}

async function updateQty(id, qty) {
  await fetch(`http://localhost:3000/cart/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ quantity: Number(qty) })
  });

  loadCart();
}

// ================= INIT =================
loadProducts();
loadCart();