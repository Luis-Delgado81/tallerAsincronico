const contenedor = document.querySelector("#contenedor-albumes");
const boton = document.querySelector("button");

boton.addEventListener("click", () => {
        obtenerInfo();
});

async function obtenerInfo() {
    try {
        const url = "https://jsonplaceholder.typicode.com/photos";
        const respuesta = await fetch(url);
        const datos = await respuesta.json();

        // Limitar resultados (ejemplo: solo 20)
        const primeros = datos.slice(0, 45);

        // Usar fragment para optimizar inserción en el DOM
        const fragmento = document.createDocumentFragment();

        primeros.forEach((foto) => {
            const div = document.createElement("div");
            div.classList.add("album");

            div.innerHTML = `
            <img src="${foto.url}" alt="${foto.title}" width="200">
            <h3>${foto.title}</h3>
            <p>Miniatura: ${foto.thumbnailUrl}</p>
            <hr>
            `;

            fragmento.appendChild(div);
        });

        contenedor.innerHTML = ""; // limpiar antes de insertar
        contenedor.appendChild(fragmento);

    } catch (error) {
        console.error("Error al obtener los álbumes:", error);
        contenedor.innerHTML = "<p>Hubo un problema al cargar los álbumes.</p>";
    }
}
