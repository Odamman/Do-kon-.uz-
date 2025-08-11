// Mahsulotni SPA usulida yuklash
function loadSPAProduct() {
  const hash = location.hash;
  const id = hash.split("/")[1];
  const product = products.find(p => p.id == id);

  const container = document.getElementById("spa-product");

  if (!product) {
    container.innerHTML = `<h2>Mahsulot topilmadi</h2>`;
    return;
  }

  container.innerHTML = `
    <div class="product-full">
      <img src="${product.image}" alt="${product.name}">
      <div class="info">
        <h2>${product.name}</h2>
        <p><strong>Kategoriya:</strong> ${product.category}</p>
        <p><strong>Narxi:</strong> ${product.price} so'm</p>
        <p>${product.description || 'Tavsif mavjud emas'}</p>
      </div>
    </div>
  `;

  if (localStorage.getItem("loggedInUser")) {
    document.getElementById("orderLink").style.display = "inline-block";
  }
}


function renderProducts(category) {
  const container = document.getElementById(category);
  container.innerHTML = "";

  products.filter(p => p.category === category).forEach(product => {
    const card = document.createElement("div");
    card.className = "product-card";

    const img = document.createElement("img");
    img.src = product.image;
    img.alt = product.name;
    // Qo'shimcha rasm o'lchamini CSS orqali beramiz, JSda keragi yo'q

    const info = document.createElement("div");
    info.className = "product-info";

    const name = document.createElement("h3");
    name.textContent = product.name;

    const price = document.createElement("p");
    price.textContent = `Narxi: ${product.price} so'm`;

    info.appendChild(name);
    info.appendChild(price);

    card.appendChild(img);
    card.appendChild(info);

    container.appendChild(card);
  });
}

