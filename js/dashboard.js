const ApiUser = "http://localhost:3000/user";
const ApiProduct = "http://localhost:3000/product";
const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));

let users = [];
let products = [];
let editUserIndex = null;
let editProductIndex = null;

const userTable = document.getElementById("userTable");
const productTable = document.getElementById("productTable");
const userModal = document.getElementById("userModal");
const productModal = document.getElementById("productModal");
const detailsModal = document.getElementById("detailsModal");
const detailsTitle = document.getElementById("detailsTitle");
const detailsBody = document.getElementById("detailsBody");
const uName = document.getElementById("uName");
const uEmail = document.getElementById("uEmail");
const uRole = document.getElementById("uRole");
const productImg = document.getElementById("productImg");
const productName = document.getElementById("productName");
const productPrice = document.getElementById("productPrice");
const productStock = document.getElementById("productStock");

function renderUserInfo() {
  const userInfo = document.getElementById("userInfo");
  if (!sessionUser || !userInfo) return;

  userInfo.innerHTML = `
    Conectado como <b>${sessionUser.name || "Administrador"}</b>
    (${sessionUser.role})
  `;
}

function logout() {
  localStorage.removeItem("sessionUser");
  window.location.href = "./login.html";
}

function showSection(section) {
  document.getElementById("users").style.display = "none";
  document.getElementById("products").style.display = "none";
  document.getElementById(section).style.display = "block";
}

async function loadUsers() {
  try {
    const res = await fetch(ApiUser);
    users = await res.json();
    renderUsers();
  } catch (err) {
    console.error("Error cargando usuarios", err);
  }
}

function renderUsers() {
  userTable.innerHTML = "";

  const isAdmin = sessionUser.role === "admin";
  const isEditor = sessionUser.role === "editor";

  users.forEach((u, i) => {
    userTable.innerHTML += `
      <tr>
        <td>${u.name}</td>
        <td>${u.email}</td>
        <td>${u.role || "Usuario"}</td>
        <td class="actions">

          <i class="fa fa-eye" onclick="viewUser(${i})"></i>

          ${
            isAdmin || isEditor
              ? `<i class="fa fa-pen" onclick="openUserModal(${i})"></i>`
              : ""
          }

          ${
            isAdmin || isEditor
              ? `<i class="fa fa-trash" onclick="deleteUser(${i})"></i>`
              : ""
          }

        </td>
      </tr>
    `;
  });
}

function openUserModal(index = null) {
  editUserIndex = index;
  userModal.style.display = "flex";

  if (index !== null) {
    const u = users[index];
    uName.value = u.name;
    uEmail.value = u.email;
    uRole.value = u.role || "Usuario";
  } else {
    uName.value = "";
    uEmail.value = "";
    uRole.value = "Usuario";
  }

  uRole.disabled = sessionUser.role === "Editor";
}

async function saveUser() {
  const user = {
    name: uName.value,
    email: uEmail.value,
    role: uRole.value
  };

  if (editUserIndex === null && sessionUser.role === "Editor") {
    alert("No tienes permiso para crear usuarios");
    closeModals();
    return;
  }

  if (editUserIndex === null) {
    const res = await fetch(ApiUser, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(user)
    });
    users.push(await res.json());
  } else {
    const u = users[editUserIndex];
    await fetch(`${ApiUser}/${u.id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...u, ...user })
    });
    users[editUserIndex] = { ...u, ...user };
  }

  closeModals();
  renderUsers();
}

async function deleteUser(i) {
  if (!confirm("¿Eliminar usuario?")) return;

  const u = users[i];

  if (sessionUser.role === "Editor" && u.role === "Admin") {
    alert("No puedes eliminar un administrador");
    return;
  }

  if (u.id) {
    await fetch(`${ApiUser}/${u.id}`, { method: "DELETE" });
  }

  users.splice(i, 1);
  renderUsers();
}

function viewUser(i) {
  const u = users[i];
  showDetails("Usuario", `
    <p><b>Nombre:</b> ${u.name}</p>
    <p><b>Email:</b> ${u.email}</p>
    <p><b>Rol:</b> ${u.role || "Usuario"}</p>
  `);
}

function openProductModal(index = null) {
  editProductIndex = index;
  productModal.style.display = "flex";

  if (index !== null) {
    const p = products[index];
    productName.value = p.name;
    productPrice.value = p.price;
    productStock.value = p.stock;
  } else {
    productName.value = "";
    productPrice.value = "";
    productStock.value = "";
    productImg.value = "";
  }
}

function saveProduct() {
  const product = {
    img: productImg.value,
    name: productName.value,
    price: productPrice.value,
    stock: productStock.value
  };

  editProductIndex === null
    ? products.push(product)
    : products[editProductIndex] = product;

  closeModals();
  renderProducts();
}

function renderProducts() {
  productTable.innerHTML = "";
  products.forEach((p, i) => {
    productTable.innerHTML += `
      <tr>
        <td>${p.img}</td>
        <td>${i + 1}</td>
        <td>${p.name}</td>
        <td>$${p.price}</td>
        <td>${p.stock}</td>
        <td class="actions">
          <i class="fa fa-eye" onclick="viewProduct(${i})"></i>
          <i class="fa fa-pen" onclick="openProductModal(${i})"></i>
          <i class="fa fa-trash" onclick="deleteProduct(${i})"></i>
        </td>
      </tr>
    `;
  });
}

function deleteProduct(i) {
  if (!confirm("¿Eliminar producto?")) return;
  products.splice(i, 1);
  renderProducts();
}

function viewProduct(i) {
  const p = products[i];
  showDetails("Producto", `
    <p><b>Nombre:</b> ${p.name}</p>
    <p><b>Precio:</b> $${p.price}</p>
    <p><b>Stock:</b> ${p.stock}</p>
  `);
}

function closeModals() {
  userModal.style.display = "none";
  productModal.style.display = "none";
}

function showDetails(title, html) {
  detailsTitle.innerText = title;
  detailsBody.innerHTML = html;
  detailsModal.style.display = "flex";
}

function closeDetails() {
  detailsModal.style.display = "none";
}

function applyRolePermissions() {
  if (sessionUser.role === "Editor") {
    const btnNewUser = document.getElementById("btnNewUser");
    if (btnNewUser) btnNewUser.style.display = "none";
  }
}

document.addEventListener("DOMContentLoaded", () => {
  renderUserInfo();
  applyRolePermissions();
  loadUsers();
});
