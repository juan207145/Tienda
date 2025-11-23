import { supabase } from './supabase.js';

export function mostrarMVP() {
  const app = document.getElementById("app");
  app.innerHTML = `
    <h2>Gestión de productos</h2>

    <form id="producto-form">
      <input name="nombre" placeholder="Nombre" required />
      <input name="descripcion" placeholder="Descripción" />
      <input type="number" name="precio" placeholder="Precio" required />
      <input type="number" name="stock" placeholder="Stock" required />
      <input name="imagen" placeholder="URL imagen" />
      <select name="categoria" id="select-categoria"></select>
      <button>Crear producto</button>
    </form>

    <h3>Productos</h3>
    <div id="lista"></div>
  `;

  const lista = document.getElementById("lista");
  const form = document.getElementById("producto-form");
  const selectCategoria = document.getElementById("select-categoria");

  async function cargarCategorias() {
    const { data } = await supabase.from("categorias").select("*");
    selectCategoria.innerHTML = data.map(c => `<option value="${c.id}">${c.nombre}</option>`).join("");
  }

  async function cargarProductos() {
    const { data } = await supabase.from("productos").select("*");

    lista.innerHTML = data.map(p => `
      <div>
        <strong>${p.nombre}</strong> - $${p.precio}
        <button data-id="${p.id}" class="del">Eliminar</button>
      </div>
    `).join("");

    document.querySelectorAll(".del").forEach(btn => {
      btn.onclick = async () => {
        await supabase.from("productos").delete().eq("id", btn.dataset.id);
        cargarProductos();
      };
    });
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const producto = {
      nombre: form.nombre.value,
      descripcion: form.descripcion.value,
      precio: Number(form.precio.value),
      stock: Number(form.stock.value),
      imagen: form.imagen.value,
      categoria_id: form.categoria.value
    };

    await supabase.from("productos").insert(producto);
    form.reset();
    cargarProductos();
  });

  cargarCategorias();
  cargarProductos();
}
