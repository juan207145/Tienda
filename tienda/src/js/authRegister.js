import { supabase } from './supabase.js';

export function mostrarRegistro() {
  const app = document.getElementById('app');
  app.innerHTML = `
    <h2>Registro de Cliente</h2>
    <form id="registro-form">
      <input name="nombre" placeholder="Nombre" required />
      <input name="correo" placeholder="Correo" required />
      <input type="password" name="password" placeholder="Contraseña" required />
      <input name="telefono" placeholder="Teléfono" />
      <button>Registrarse</button>
    </form>
    <p id="error" style="color:red;"></p>
  `;

  const form = document.getElementById('registro-form');
  const errorMsg = document.getElementById('error');

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const nombre = form.nombre.value;
    const correo = form.correo.value;
    const password = form.password.value;
    const telefono = form.telefono.value;

    const { data: user, error } = await supabase.auth.signUp({
      email: correo,
      password,
    });

    if (error) {
      errorMsg.textContent = error.message;
      return;
    }

    const uid = user.user.id;

    await supabase.from("clientes").insert({
      id: uid,
      nombre,
      correo,
      telefono
    });

    alert("Registro exitoso, inicia sesión.");
  });
}
