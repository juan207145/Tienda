import { supabase } from './supabase.js';

export async function mostrarAdmin() {
  const app = document.getElementById("app");

  const { data: { user } } = await supabase.auth.getUser();
  if (!user || user.email !== "admin@mail.com") {
    app.innerHTML = "<p>No tienes permisos.</p>";
    return;
  }

  const { data: productos } = await supabase.from("productos").select("*");
  const { data: clientes } = await supabase.from("clientes").select("*");

  app.innerHTML = `
    <h2>Panel Admin</h2>

    <h3>Productos</h3>
    ${productos.map(p => `
      <div>
        ${p.nombre} - $${p.precio}
      </div>
    `).join("")}

    <h3>Usuarios</h3>
    ${clientes.map(c => `
      <div>
        ${c.nombre} (${c.correo})
      </div>
    `).join("")}
  `;
}
