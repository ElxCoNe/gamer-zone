const loginCard = document.querySelector(".login-card");

let isOverForm = false;

const formArea = document.querySelector(".login-card");

formArea.addEventListener("mouseenter", () => {
  isOverForm = true;
});

formArea.addEventListener("mouseleave", () => {
  isOverForm = false;
});

const keys = ["W", "A", "S", "D", "↑", "↓", "←", "→", "CTRL", "ALT", "SHIFT"];

window.addEventListener("mousemove", (e) => {
  if (isOverForm) return; // no genera teclas en el form

  // Reduce la cantidad (no una por pixel)
  if (Math.random() > 0.16) return;

  const key = document.createElement("span");
  key.className = "cursor-key";
  key.textContent = keys[Math.floor(Math.random() * keys.length)];

  key.style.left = `${e.clientX}px`;
  key.style.top = `${e.clientY}px`;

  // variables para animación aleatoria
  key.style.setProperty("--x", Math.random());
  key.style.setProperty("--y", Math.random());

  document.body.appendChild(key);

  setTimeout(() => {
    key.remove();
  }, 1000);
});

const btnRegister = document.querySelector("#btnRegister");
const btnBackToLogin = document.querySelector("#btnBackToLogin");
const formTitle = document.querySelector("#formTitle");
const phoneInput = document.querySelector("#phone");


btnRegister.addEventListener("click", () => {
  loginCard.classList.add("is-register");
  formTitle.textContent = "¡Crear Cuenta!";
});


btnBackToLogin.addEventListener("click", () => {
  loginCard.classList.remove("is-register");
  formTitle.textContent = "¡Iniciar Sesión!";
});



// Parallax de la card del login
window.addEventListener("mousemove", (e) => {
  const x = (e.clientX / window.innerWidth - 0.5) * 12;
  const y = (e.clientY / window.innerHeight - 0.5) * 12;

  gsap.to(".login-card", {
    x,
    y,
    duration: 0.35,
    ease: "power2.out",
    overwrite: "auto",
  });
});


// Campo telefono

const input = document.querySelector("#phone");
window.intlTelInput(input, {
  loadUtils: () => import("https://cdn.jsdelivr.net/npm/intl-tel-input@25.15.0/build/js/utils.js"),
});


// ---------------------------------------------------------LOGIN CON JSON-SERVER ----------------------------------


//  api
const API = "http://localhost:3000/user";

const form = document.querySelector("#loginForm");
const email = document.querySelector("#email");
const password = document.querySelector("#password");

const name = document.querySelector("#name");
const lastname = document.querySelector("#lastname");
const password2 = document.querySelector("#password2");
const phone = document.querySelector("#phone");

btnRegister?.addEventListener("click", () => {
  loginCard.classList.add("is-register");
});

btnBackToLogin?.addEventListener("click", () => {
  loginCard.classList.remove("is-register");
});

function isRegisterMode() {
  return loginCard.classList.contains("is-register");
}

async function getJSON(url) {
  const res = await fetch(url);
  return await res.json();
}

// ---- REGISTRO ----
async function register() {
  const emailValue = email.value.trim();
  const passValue = password.value.trim();
  const pass2Value = password2.value.trim();

  if (!email.value || !password.value || !password2.value || !name.value || !lastname.value) {
    alert("Completa todos los campos");
    return;
  }

  if (passValue !== pass2Value) {
    alert("Las contraseñas no coinciden");
    return;
  }

  const existing = await getJSON(`${API}?email=${encodeURIComponent(emailValue)}`);
  if (existing.length > 0) {
    alert("Ese correo ya está registrado");
    return;
  }

  const newUser = {
    name: name.value.trim(),
    lastname: lastname.value.trim(),
    phone: phone?.value.trim() || "",
    email: emailValue,
    password: passValue,
    role: "Usuario" 
  };

  const res = await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newUser),
  });

  const createdUser = await res.json();
  localStorage.setItem("sessionUser", JSON.stringify(createdUser));

  alert("Registro exitoso");
  window.location = "./index.html";
}

async function login() {
  const emailValue = email.value.trim();
  const passValue = password.value.trim();

  if (emailValue === "admin@gmail.com" && passValue === "admin") {
    localStorage.setItem("sessionUser", JSON.stringify({
      name: "Administrador",
      email: emailValue,
      role: "admin"
    }));
    window.location.href = "./dashboard.html";
    return;
  }

  if (passValue === "editor") {
    const users = await getJSON(`${API}?email=${encodeURIComponent(emailValue)}`);

    if (users.length === 0) {
      alert("Editor no registrado");
      return;
    }

    const editorUser = {
      ...users[0],
      role: "Editor"
    };

    localStorage.setItem("sessionUser", JSON.stringify(editorUser));
    window.location.href = "./dashboard.html";
    return;
  }

  const users = await getJSON(
    `${API}?email=${encodeURIComponent(emailValue)}&password=${encodeURIComponent(passValue)}`
  );

  if (users.length === 0) {
    alert("Correo o contraseña incorrectos");
    return;
  }

  localStorage.setItem("sessionUser", JSON.stringify(users[0]));
  window.location.href = "./index.html";
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  try {
    if (isRegisterMode()) {
      await register();
    } else {
      await login();
    }
  } catch (err) {
    console.error(err);
    alert("Error conectando");
  }
});
