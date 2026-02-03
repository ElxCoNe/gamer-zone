// NAV ACTIVO
const navLinks = document.querySelectorAll(".nav-links a");
const currentPath = window.location.pathname.split("/").pop();

navLinks.forEach(link => {
  link.classList.remove("active");

  if (link.getAttribute("href").includes(currentPath)) {
    link.classList.add("active");
  }
});

// SIDEBAR (solo si existe)
const sidebar = document.getElementById("sidebar");
const toggleBtn = document.getElementById("sidebarToggle");

if (sidebar && toggleBtn) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 100) {
      sidebar.classList.add("hidden");
      toggleBtn.style.display = "flex";
    } else {
      sidebar.classList.remove("hidden");
      toggleBtn.style.display = "none";
    }
  });

  toggleBtn.addEventListener("click", () => {
    sidebar.classList.toggle("hidden");
  });
}

// SESIÓN DE USUARIO 
const authBtn = document.getElementById("authBtn");
const userName = document.getElementById("userName");

function renderSession() {
  const sessionUser = JSON.parse(localStorage.getItem("sessionUser"));

  if (sessionUser && sessionUser.name) {
    // Usuario logueado
    userName.textContent = `Welcome ${sessionUser.name}`;
    userName.style.display = "inline-flex";

    authBtn.textContent = "Cerrar sesión";
    authBtn.onclick = logout;
  } else {
    // Sin sesión
    userName.textContent = "";
    userName.style.display = "none";

    authBtn.textContent = "Login";
    authBtn.onclick = () => {
      window.location.href = "./login.html";
    };
  }
}

function logout() {
  localStorage.removeItem("sessionUser");
  window.location.href = "./index.html";
}

renderSession();
