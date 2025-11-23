import { mostrarRegistro } from './authRegister.js';
import { mostrarLogin } from './authLogin.js';
import { mostrarMVP } from './productosAdmin.js';
import { mostrarUser } from './perfilUsuario.js';
import { mostrarAdmin } from './panelAdmin.js';
import { supabase } from './supabase.js';

export async function cargarMenu() {
  const menu = document.getElementById('menu');
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    menu.innerHTML = `
      <button data-action="registro">Registrarse</button>
      <button data-action="login">Iniciar sesión</button>
    `;
  } else {
    menu.innerHTML = `
      <button data-action="mvp">Productos</button>
      <button data-action="perfil">Perfil</button>
      <button data-action="logout">Cerrar sesión</button>
      ${user.email === "admin@mail.com" ? `<button data-action="admin">Admin</button>` : ""}
    `;
  }

  menu.querySelectorAll("button").forEach(btn => {
    const action = btn.dataset.action;

    if (action === "logout") {
      btn.addEventListener("click", async () => {
        await supabase.auth.signOut();
        location.reload();
      });
    }

    if (action === "registro") btn.addEventListener("click", mostrarRegistro);
    if (action === "login") btn.addEventListener("click", mostrarLogin);
    if (action === "mvp") btn.addEventListener("click", mostrarMVP);
    if (action === "perfil") btn.addEventListener("click", mostrarUser);
    if (action === "admin") btn.addEventListener("click", mostrarAdmin);
  });
}
