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
    const { data, error } = await supabase.from("categorias").select("*");
    if (error) return;
    selectCategoria.innerHTML = data.map(c => `<option value="${c.id}">${c.nombre}</option>`).join("");
  }

  async function cargarProductos() {
    const { data, error } = await supabase.from("productos").select("*");
    if (error) return;

    lista.innerHTML = data.map(p => `
      <div class="producto-card">
        <h4>${p.nombre}</h4>
        <p>${p.descripcion || ""}</p>
        <p><strong>Precio:</strong> $${p.precio}</p>
        <p><strong>Stock:</strong> ${p.stock}</p>
        ${
          p.imagen
            ? `<img src="${p.imagen}" alt="${p.nombre}" class="producto-imagen">`
            : "<p>Sin imagen</p>"
        }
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
    const { error } = await supabase.from("productos").insert(producto);
    if (!error) {
      form.reset();
      cargarProductos();
    }
  });

  cargarCategorias();
  cargarProductos();
}
