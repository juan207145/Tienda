import { supabase } from './supabase.js';

export async function mostrarUser() {
  const app = document.getElementById("app");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    app.innerHTML = "<p>Debes iniciar sesión.</p>";
    return;
  }

  const { data } = await supabase.from("clientes").select("*").eq("id", user.id).single();

  app.innerHTML = `
    <h2>Perfil del usuario</h2>
    <form id="perfil-form">
      <input name="nombre" value="${data.nombre}" />
      <input name="correo" value="${data.correo}" disabled />
      <input name="telefono" value="${data.telefono || ''}" />
      <button>Guardar</button>
    </form>
    <p id="msg"></p>
  `;

  document.getElementById("perfil-form").onsubmit = async (e) => {
    e.preventDefault();

    const nombre = e.target.nombre.value;
    const telefono = e.target.telefono.value;

    await supabase.from("clientes").update({ nombre, telefono }).eq("id", user.id);

    document.getElementById("msg").textContent = "Datos actualizados";
  };
}
