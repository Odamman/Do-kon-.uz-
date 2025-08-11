// Kategoriya bo‘yicha bo‘limlarga mahsulot chiqarish
function renderAllCategories() {
  const categories = {
    ichimliklar: "ichimlik",
    chipslar: "chips",
    shirinliklar: "shirinlik",
    kiyimlar: "kiyim"
  };

  for (let sectionId in categories) {
    const list = document.getElementById(sectionId);
    const filtered = products.filter(p => p.category === categories[sectionId]);

    list.innerHTML = filtered.slice(0, 4).map(product => `
      <div class="card">
        <a href="singlepage.html#product/${product.id}" style="text-decoration: none; color: inherit;">
          <img src="${product.image}" alt="${product.name}" />
          <h3>${product.name}</h3>
          <p>${product.price} so'm</p>
        </a>
      </div>
    `).join('');
  }
}

// Ro‘yxatdan o‘tish
function register() {
  const user = document.getElementById("register-username").value.trim();
  const pass = document.getElementById("register-password").value;

  if (!user || !pass) {
    document.getElementById("register-msg").innerText = "Iltimos, barcha maydonlarni to‘ldiring!";
    return;
  }

  localStorage.setItem("user", JSON.stringify({ username: user, password: pass }));
  localStorage.setItem("loggedInUser", user);
  window.location.href = "index.html";
}

// Navbar tugmalari boshqaruvi
function checkUser() {
  const user = localStorage.getItem("loggedInUser");
  const orderBtn = document.getElementById("orderLink");
  const registerBtn = document.getElementById("registerLink");
  const logoutBtn = document.getElementById("logoutLink");

  if (user) {
    if (orderBtn) orderBtn.style.display = "inline-block";
    if (registerBtn) registerBtn.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
  }
}

// Logout qilish
function logout() {
  localStorage.removeItem("loggedInUser");
  window.location.href = "index.html";
}

// Buyurtma sahifasida login tekshirish
function checkOrderAccess() {
  if (!localStorage.getItem("loggedInUser")) {
    window.location.href = "register.html";
  } else {
    checkUser();
  }
}

// Buyurtma berish
function submitOrder() {
  const name = document.getElementById("order-name").value.trim();
  const phone = document.getElementById("order-phone").value.trim();
  const note = document.getElementById("order-note").value.trim();
  const result = document.getElementById("order-result");

  if (!name || !phone) {
    result.innerText = "Iltimos, ism va telefon raqamingizni kiriting.";
    return;
  }

  result.innerText = "✅ Buyurtmangiz qabul qilindi!";
}

// DOM tayyor bo‘lganda ishga tushadi
window.addEventListener("DOMContentLoaded", () => {
  renderAllCategories();
  checkUser();
});
 function toggleDarkMode() {
    document.body.classList.toggle("dark-mode");
    localStorage.setItem("dark-mode", document.body.classList.contains("dark-mode"));
  }

  // Sahifa yuklanganda tekshir
  window.addEventListener("DOMContentLoaded", () => {
    if (localStorage.getItem("dark-mode") === "true") {
      document.body.classList.add("dark-mode");
    }
  });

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
const hamburger = document.getElementById("hamburgerBtn");
const navLinks = document.getElementById("navLinks");

hamburger.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});
