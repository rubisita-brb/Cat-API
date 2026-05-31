const contenedor = document.getElementById("personajes");
const boton = document.getElementById("btnGato");

async function obtenerCats() {
    const api = await fetch("https://api.thecatapi.com/v1/images/search");
    const datos = await api.json();

    contenedor.innerHTML = "";

    const imagen = document.createElement("img");
    imagen.src = datos[0].url;
    imagen.width = 400;

    contenedor.appendChild(imagen);
}

boton.addEventListener("click", obtenerCats);
