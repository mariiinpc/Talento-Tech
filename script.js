let carrito = JSON.parse(localStorage.getItem("carrito")) || [];

function guardarCarrito() {
    localStorage.setItem("carrito", JSON.stringify(carrito));
}

function agregarAlCarrito(producto) {
    let encontrado = false;

    for (const item of carrito) {
        if (item.id === producto.id) {
            item.cantidad++;
            encontrado = true;
        }
    }

    if (!encontrado) {
        carrito.push({
            id: producto.id,
            nombre: producto.nombre,
            precio: producto.precio,
            cantidad: 1
        });
    }

    guardarCarrito();
    mostrarCarrito();
}


function cambiarCantidad(id, cambio) {
    const nuevoCarrito = [];
    for (const item of carrito) {
        if (item.id === id) {
            item.cantidad = item.cantidad + cambio;
        }
        if (item.cantidad > 0) {
            nuevoCarrito.push(item);
        }
    }
    carrito = nuevoCarrito;
    guardarCarrito();
    mostrarCarrito();
}

function eliminarProducto(id) {
    const nuevoCarrito = [];
    for (const item of carrito) {
        if (item.id !== id) {
            nuevoCarrito.push(item);
        }
    }
    carrito = nuevoCarrito;
    guardarCarrito();
    mostrarCarrito();
}

function mostrarCarrito() {
    const lista = document.getElementById("lista-carrito");
    lista.innerHTML = "";

    let total = 0;
    let cantidadTotal = 0;

    if (carrito.length === 0) {
        lista.innerHTML = "<li>El carrito está vacío</li>";
    }

    for (const p of carrito) {
        total = total + p.precio * p.cantidad;
        cantidadTotal = cantidadTotal + p.cantidad;

        const li = document.createElement("li");
        li.textContent = `${p.nombre} - $${p.precio} x ${p.cantidad} `;

        const botonSumar = document.createElement("button");
        botonSumar.textContent = "Sumar";
        botonSumar.addEventListener("click", () => cambiarCantidad(p.id, 1));

        const botonRestar = document.createElement("button");
        botonRestar.textContent = "Restar";
        botonRestar.addEventListener("click", () => cambiarCantidad(p.id, -1));

        const botonEliminar = document.createElement("button");
        botonEliminar.textContent = "Eliminar";
        botonEliminar.addEventListener("click", () => eliminarProducto(p.id));

        li.appendChild(botonSumar);
        li.appendChild(botonRestar);
        li.appendChild(botonEliminar);
        lista.appendChild(li);
    }

    document.getElementById("total").textContent = total;
    document.getElementById("contador").textContent = cantidadTotal;
}

function activarBotones(selector) {
    const botones = document.querySelectorAll(selector);

    botones.forEach(boton => {
        boton.addEventListener("click", () => {
            agregarAlCarrito({
                id: boton.getAttribute("data-id"),
                nombre: boton.getAttribute("data-nombre"),
                precio: Number(boton.getAttribute("data-precio"))
            });

            boton.style.backgroundColor = "#4a0a1a";
            boton.textContent = "Agregado";
        });
    });
}


document.getElementById("vaciar-carrito").addEventListener("click", () => {
    carrito = [];
    guardarCarrito();
    mostrarCarrito();
});

activarBotones("#stickers-container .agregar-carrito");
mostrarCarrito();

async function cargarProductos() {
    const contenedor = document.getElementById("productos-container");

    try {
        const respuesta = await fetch("https://fakestoreapi.com/products");

        if (!respuesta.ok) {
            throw new Error(`Error de servidor: ${respuesta.status}`);
        }

        const productos = await respuesta.json();

        productos.forEach(producto => {
            contenedor.innerHTML += `
                <article class="articulo">
                    <img src="${producto.image}" class="foto_sticker" alt="${producto.title}">
                    <h3 class="nombre_foto">${producto.title}</h3>
                    <span class="precio">$${producto.price}</span>
                    <button class="boton_foto agregar-carrito"
                        data-id="api-${producto.id}"
                        data-nombre="${producto.title}"
                        data-precio="${producto.price}">Agregar</button>
                </article>
            `;
        });

        activarBotones("#productos-container .agregar-carrito");

    } catch (error) {
        console.error("Error al obtener productos:", error);
        contenedor.innerHTML = "<p>No pudimos cargar los productos. Intentá más tarde.</p>";
    }
}

cargarProductos();



const formulario = document.querySelector(".form");

formulario.addEventListener("submit", function (e) {
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;
    const mensaje = document.getElementById("mensaje").value;
    const aviso = document.getElementById("mensaje-form");

    if (nombre === "" || email === "" || mensaje === "") {
        e.preventDefault();
        aviso.textContent = "Completá todos los campos.";
    }
});





