import { supabase } from './supabase.js';
import { mostrarRegistro } from './authRegister.js';

export function mostrarLogin() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <h2>Iniciar sesión</h2>
    <form id="login-form">
      <input name="correo" placeholder="Correo" required />
      <input type="password" name="password" placeholder="Contraseña" required />
      <button>Ingresar</button>
    </form>
    <button id="go-register">Crear cuenta</button>
    <p id="error" style="color:red;"></p>
  `;

  document.getElementById("go-register").onclick = mostrarRegistro;
  const form = document.getElementById("login-form");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const correo = form.correo.value;
    const password = form.password.value;

    const { error } = await supabase.auth.signInWithPassword({
      email: correo,
      password
    });

    if (error) {
      document.getElementById("error").textContent = error.message;
      return;
    }

    location.reload();
  });
}
