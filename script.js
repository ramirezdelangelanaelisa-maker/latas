// Evidencias del proyecto usando las imágenes guardadas en la carpeta "imagenes"
const evidenciasProyecto = [
    {
        id: 1,
        titulo: "Evidencia del proyecto",
        categoria: "actividades",
        img: "imagenes/img 3.jpeg",
        descripcion: "Registro visual del proyecto PAEC en el CBTIS No. 5."
    },
    {
        id: 2,
        titulo: "Actividad escolar y convivencia ",
        categoria: "actividades",
        img: "imagenes/img 9.jpeg",
        descripcion: "Participación estudiantil dentro del plantel."
    },
    {
        id: 3,
        titulo: "Organización y reciclaje ",
        categoria: "actividades",
        img: "imagenes/img 7.jpeg",
        descripcion: "Trabajo relacionado con la recolección y clasificación de materiales."
    },
    {
        id: 4,
        titulo: "Apoyo de la comunidad escolar ",
        categoria: "actividades",
        img: "imagenes/img 4.jpeg",
        descripcion: "Colaboración para avanzar en el acondicionamiento de espacios."
    },
    {
        id: 5,
        titulo: "Mueble proyectado — vista 1 ",
        categoria: "mueble 15",
        img: "imagenes/img 15.jpeg",
        descripcion: "Propuesta de mueble con valor estimado de $5,000, considerado con parte de los $26,931 juntados."
    },
    {
        id: 6,
        titulo: "Mueble proyectado — vista 2 ",
        categoria: "mueble",
        img: "imagenes/img 16.jpeg",
        descripcion: "Segunda imagen de referencia del mueble de $5,000 contemplado para los espacios de convivencia."
    }
];

const mensajesReflexion = [
    "Cuidar los espacios compartidos ayuda a mantener áreas limpias, seguras y agradables para todos en el CBTIS No. 5.",
    "El reciclaje y el trabajo en equipo permiten transformar materiales en mejoras reales, como los $26,931 reunidos.",
    "Valorar cada espacio escolar fortalece el respeto, la convivencia y el sentido de pertenencia."
];

const votosEspacios = {
    descanso: 0,
    tareas: 0,
    leer: 0,
    comer: 0,
    convivir: 0
};

let contadorApoyo = 0;

document.addEventListener("DOMContentLoaded", () => {
    renderizarEvidencias("todas");
    actualizarEncuestaUI();
});

// 1. Calculadora de latas recolectadas por grupo
function agregarFilaGrupo() {
    const contenedor = document.getElementById("lista-calculo-grupos");
    const fila = document.createElement("div");
    fila.className = "fila-calc";
    fila.innerHTML = `
        <input type="text" class="input-grupo" placeholder="Grupo (ej. 3AM)">
        <input type="number" min="0" class="input-latas" placeholder="Cantidad de latas">
    `;
    contenedor.appendChild(fila);
}

function calcularTotalLatas() {
    const inputsLatas = document.querySelectorAll(".input-latas");
    let total = 0;

    inputsLatas.forEach(input => {
        const valor = parseInt(input.value, 10);
        if (!isNaN(valor) && valor > 0) {
            total += valor;
        }
    });

    const cajaResultado = document.getElementById("resultado-latas");
    cajaResultado.innerHTML = `Total calculado: <strong>${total}</strong> latas`;
}

// 2. Encuesta interactiva sobre preferencia de espacio de convivencia
function votarEspacio(espacio) {
    votosEspacios[espacio] += 1;
    actualizarEncuestaUI();
}

function actualizarEncuestaUI() {
    const caja = document.getElementById("resultados-encuesta");
    caja.innerHTML = `
        <strong>Votos registrados:</strong>
        Descansar: <strong>${votosEspacios.descanso}</strong> |
        Realizar tareas: <strong>${votosEspacios.tareas}</strong> |
        Leer: <strong>${votosEspacios.leer}</strong> |
        Comer: <strong>${votosEspacios.comer}</strong> |
        Convivir: <strong>${votosEspacios.convivir}</strong>
    `;
}

// 3. Filtro de galería de evidencias
function filtrarEvidencias(categoria) {
    renderizarEvidencias(categoria);
}

function renderizarEvidencias(categoria) {
    const grid = document.getElementById("galeria-evidencias");
    grid.innerHTML = "";

    const filtradas = categoria === "todas"
        ? evidenciasProyecto
        : evidenciasProyecto.filter(item => item.categoria === categoria);

    filtradas.forEach(ev => {
        const card = document.createElement("div");
        card.className = "evidencia-card";
        card.innerHTML = `
            <img src="${ev.img}" alt="${ev.titulo}">
            <div class="evidencia-info">
                <h3>${ev.titulo}</h3>
                <p>${ev.descripcion}</p>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 4. Mensajes de reflexión y contador de personas que consideran importante el proyecto
function mostrarReflexionAleatoria() {
    const indice = Math.floor(Math.random() * mensajesReflexion.length);
    document.getElementById("mensaje-reflexion").textContent = mensajesReflexion[indice];
}

function sumarApoyo() {
    contadorApoyo += 1;
    document.getElementById("contador-apoyo").textContent = contadorApoyo;
}