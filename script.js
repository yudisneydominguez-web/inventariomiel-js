const form = document.getElementById("formProducto");
const contenedor = document.getElementById("productos");
const API_URL = "http://localhost:3000/api/productos";

// Cargar datos del servidor al abrir la página
async function cargar() {
    const res = await fetch(API_URL);
    const datos = await res.json();
    render(datos);
}

function render(lista) {
    contenedor.innerHTML = "";
    lista.forEach((p, i) => {
        const card = document.createElement("div");
        card.className = "card";
        card.innerHTML = `
            <h3>${p.nombre}</h3>
            <p>${p.categoria} - Cantidad: ${p.cantidad}</p>
            <p>Precio: $${p.precio}</p>
            <button class="btn-eliminar" onclick="borrar(${i})">Eliminar</button>
        `;
        contenedor.appendChild(card);
    });
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const nuevo = {
        nombre: form.nombre.value,
        categoria: form.categoria.value,
        cantidad: form.cantidad.value,
        precio: form.precio.value
    };
    await fetch(API_URL, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(nuevo)
    });
    form.reset();
    cargar();
});

async function borrar(id) {
    await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
    cargar();
}

cargar();
