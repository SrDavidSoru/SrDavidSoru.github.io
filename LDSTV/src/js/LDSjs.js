const directos = [
    {
        id: 1,
        titulo: "#01 - Sé el Cambio o Desaparece",
        descripcion: "Austin, Scarlett y Nyra empiezan su aventura en Dinora.",
        miniatura: "src/img/m01.png",
        enlace: "https://www.youtube.com/live/0vqUF0i2rUs"
    },
    {
        id: 2,
        titulo: "#02 - La Noche Antes del Mundo",
        descripcion: "Tras el incidente en su primer día, Austin, Scarlett y Nyra deberán buscar ayuda para encontrar respuestas.",
        miniatura: "src/img/m02.png",
        enlace: "https://youtube.com/live/WAbL1J9VtSA"
    },
    {
        id: 3,
        titulo: "#03 - La Noche Infinita (Parte 1)",
        descripcion: "Austin, Nyra y Scarlett se preparan para su primera excursión en el bosque en compañía de sus nuevos compañeros.",
        miniatura: "src/img/m03.png",
        enlace: "https://youtube.com/live/UjqwMT556qA?feature=share"
    },
    {
        id: 4,
        titulo: "#04 - ¿Qué se siente al respirar?",
        descripcion: "Nyra disfruta de la compañía de Corvath mientras Austin y Scarlett intentan salir de una situación peliaguda.",
        miniatura: "src/img/m04.png",
        enlace: "https://youtube.com/live/JC4UTtl9fcQ?feature=share"
    }
];

const contenedor = document.getElementById("container");

directos.forEach(directo => {

    contenedor.innerHTML += `
        <div class="stream-container col-md-12">

            <!--<div class="check-container col-md-1"></div>-->

            <a href="${directo.enlace}"
               target="_blank"
               rel="noopener noreferrer"
               class="card-container col-md-10">

                <div class="miniatura-container col-md-3">
                    <img src="${directo.miniatura}">
                </div>

                <div class="text-container col-md-9">
                    <h2>${directo.titulo}</h2>
                    <p>${directo.descripcion}</p>
                </div>

            </a>

        </div>
    `;

});