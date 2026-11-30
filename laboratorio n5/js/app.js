/**
 * ==========================================================
 * INF 122 Programación Web I
 * LABORATORIOS 3, 4 y 5 + TRIVIA AMPLADA Y VISTA EN FILAS
 * Estudiante: Abdiel Quirós
 * ==========================================================
 */

// ----------------------------------------------------------
// LABORATORIO 3: FUNDAMENTOS DE JAVASCRIPT
// ----------------------------------------------------------
const nombreNegocio = "MundoDanza Panamá";
const estaAbierto = true;
const capacidadMaxAforo = 50;
let inscritosActuales = 32;
let precioPromedioClase = 15.00;

const menu = [
  { id: 1, nombre: "Taller de Pollera y Garbo Folclórico", precio: 25.00 },
  { id: 2, nombre: "Masterclass de Ballet Clásico", precio: 20.00 },
  { id: 3, nombre: "Pase Mensual MundoDanza", precio: 60.00 }
];

// ----------------------------------------------------------
// LABORATORIO 5 - PARTE A: CONTENIDO DINÁMICO
// ----------------------------------------------------------
const talleresEspeciales = [
  {
    id: "taller-1",
    nombre: "Curso de Ejecución de Mejoranera",
    descripcion: "Aprende el rasgueo tradicional y los torrentes folclóricos panameños.",
    precio: 25.00,
    imagen: "festival_de_guarare_1.jpg"
  },
  {
    id: "taller-2",
    nombre: "Taller de Confección de Tembleques",
    descripcion: "Aprende a elaborar hermosas flores de escamas y perlas para el tocado.",
    precio: 35.00,
    imagen: "tembleques.jpg"
  },
  {
    id: "taller-3",
    nombre: "Masterclass: Técnica de Puntas en Ballet y ballet para adulto",
    descripcion: "Acondicionamiento físico, alineación corporal, técnica clásica avanzada para adultos.",
    precio: 85.00,
    imagen: "ballet adultos.jpg"
  }
];

const contenedorMenu = document.querySelector('#contenedor-menu');

if (contenedorMenu) {
  contenedorMenu.innerHTML = '';
  talleresEspeciales.forEach((taller) => {
    const tarjeta = document.createElement('div');
    tarjeta.className = 'polaroid-card';
    tarjeta.id = `card-${taller.id}`;

    tarjeta.innerHTML = `
      <img src="${taller.imagen}" alt="${taller.nombre}">
      <p style="outline: none; margin-bottom: 0.8rem;">
        <strong>${taller.nombre}</strong><br>
        <span style="font-size: 0.85rem; color: #555;">${taller.descripcion}</span><br>
        <span style="color: var(--color-secundario, #E6A93A); font-weight: bold; font-size: 1rem;">Precio: $${taller.precio.toFixed(2)}</span>
      </p>
      <button class="btn-submit btn-seleccionar" onclick="seleccionarTaller('${taller.nombre}', 'card-${taller.id}')" style="padding: 0.5rem 1rem; font-size: 0.85rem;">
        📌 Seleccionar Taller
      </button>
    `;
    contenedorMenu.appendChild(tarjeta);
  });
}

function seleccionarTaller(nombreTaller, idTarjeta) {
  document.querySelectorAll('#contenedor-menu .polaroid-card').forEach(card => {
    card.style.border = '1px solid var(--color-borde, #ccc)';
    card.style.transform = 'none';
  });

  const tarjetaElegida = document.getElementById(idTarjeta);
  if (tarjetaElegida) {
    tarjetaElegida.style.border = '2px solid var(--color-primario, #F2A7A0)';
    tarjetaElegida.style.transform = 'scale(1.03)';
  }

  const statusElem = document.querySelector('#taller-seleccionado-status');
  if (statusElem) {
    statusElem.textContent = `✅ Has seleccionado: ${nombreTaller}. Puedes formalizar tu registro en la sección de contacto.`;
    statusElem.className = 'exito';
  }
}


// ----------------------------------------------------------
// TRIVIA DINÁMICA: BALLET, INSTRUMENTOS Y DANZAS PANAMEÑAS
// ----------------------------------------------------------
const bancoPreguntasTrivia = [
  {
    pregunta: "¿Cuál de los siguientes es un instrumento membranófono indispensable en el Tamborito Panameño?",
    opciones: ["La Mejorana", "La Caja", "El Socabón", "El Guache"],
    correcta: 1
  },
  {
    pregunta: "¿Qué famosa obra de Ballet Clásico cuenta la historia de Odette, una princesa convertida en cisne?",
    opciones: ["El Cascanueces", "Don Quijote", "El Lago de los Cisnes", "Giselle"],
    correcta: 2
  },
  {
    pregunta: "¿Cómo se llama el paso básico de ballet en el que las piernas se doblan en las rodillas?",
    opciones: ["Plié", "Relevé", "Tendu", "Grand Battement"],
    correcta: 0
  },
  {
    pregunta: "¿Cuál es la danza folclórica panameña caracterizada por el galanteo y el uso del pollerón?",
    opciones: ["Danza de los Diablicos Sucios", "El Tamborito", "El Congo", "El Bunde"],
    correcta: 1
  },
  {
    pregunta: "Instrumento de cuerda autóctono de Panamá, tallado en una sola pieza de madera de cedro:",
    opciones: ["Violín", "Mejoranera", "Guitarra Española", "Ukelele"],
    correcta: 1
  }
];

let indiceTriviaActual = 0;

function cargarPreguntaTrivia() {
  const elemPregunta = document.getElementById('quiz-question');
  const elemOpciones = document.getElementById('quiz-options');
  const elemFeedback = document.getElementById('quiz-feedback');

  if (!elemPregunta || !elemOpciones) return;

  const dataActual = bancoPreguntasTrivia[indiceTriviaActual];
  elemPregunta.textContent = dataActual.pregunta;
  elemFeedback.textContent = '';
  elemOpciones.innerHTML = '';

  dataActual.opciones.forEach((opcion, index) => {
    const btn = document.createElement('button');
    btn.className = 'quiz-btn-option';
    btn.textContent = `${index + 1}. ${opcion}`;
    btn.onclick = () => verificarRespuestaTrivia(index);
    elemOpciones.appendChild(btn);
  });
}

function verificarRespuestaTrivia(opcionSeleccionada) {
  const dataActual = bancoPreguntasTrivia[indiceTriviaActual];
  const elemFeedback = document.getElementById('quiz-feedback');

  if (opcionSeleccionada === dataActual.correcta) {
    elemFeedback.textContent = "🎉 ¡Correcto! Excelente conocimiento cultural y artístico.";
    elemFeedback.style.color = "#2e7d32";
  } else {
    elemFeedback.textContent = `❌ Incorrecto. La respuesta correcta era: "${dataActual.opciones[dataActual.correcta]}".`;
    elemFeedback.style.color = "#c62828";
  }
}

function cargarSiguientePreguntaTrivia() {
  indiceTriviaActual = (indiceTriviaActual + 1) % bancoPreguntasTrivia.length;
  cargarPreguntaTrivia();
}

// Cargar primera pregunta al iniciar
document.addEventListener('DOMContentLoaded', cargarPreguntaTrivia);


// ----------------------------------------------------------
// COMENTARIOS Y PUBLICACIONES INTERACTIVAS EN FILAS
// ----------------------------------------------------------
function addComment(event, formElem) {
  event.preventDefault();
  const inputElem = formElem.querySelector('input');
  const valorTexto = inputElem ? inputElem.value.trim() : '';

  if (valorTexto !== '') {
    const commentsList = formElem.parentElement.querySelector('.comments-list');
    const p = document.createElement('p');
    p.className = 'comment-item';
    p.innerHTML = `<strong>Tú:</strong> ${valorTexto}`;
    commentsList.appendChild(p);
    inputElem.value = '';
  }
}

function addInteractivePhoto(event) {
  const file = event.target.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const container = document.getElementById('interactive-dump-container');
      const article = document.createElement('article');
      article.className = 'post-row-card';

      article.innerHTML = `
        <div class="post-media-box">
          <img src="${e.target.result}" alt="Nueva Publicación">
        </div>
        <div class="post-content-box">
          <p class="post-title-editable" contenteditable="true" title="Haz clic para editar">
            Nueva imagen subida (Haz clic para editar pie de foto)
          </p>
          <div class="comments-section">
            <div class="comments-list">
              <p class="comment-item"><strong>MundoDanza:</strong> ¡Excelente aportación a la comunidad!</p>
            </div>
            <form onsubmit="addComment(event, this)" class="comment-form">
              <input type="text" placeholder="Escribe un comentario..." required>
              <button type="submit">💬 Comentar</button>
            </form>
          </div>
        </div>
      `;
      container.prepend(article);
    };
    reader.readAsDataURL(file);
  }
}


// ----------------------------------------------------------
// LABORATORIOS 4 Y 5: VALIDACIÓN Y CAMPOS CONDICIONALES
// ----------------------------------------------------------
const contactoForm = document.querySelector('#contacto-form') || document.querySelector('form');
const formMensaje = document.querySelector('#form-mensaje');
const selectTipoConsulta = document.querySelector('#tipo-consulta');
const grupoDetallesEvento = document.querySelector('#grupo-detalles-evento');

function actualizarVisibilidadCampoCondicional() {
  if (selectTipoConsulta && grupoDetallesEvento) {
    if (selectTipoConsulta.value === 'evento' || selectTipoConsulta.value === 'taller') {
      grupoDetallesEvento.style.display = 'block';
    } else {
      grupoDetallesEvento.style.display = 'none';
    }
  }
}

actualizarVisibilidadCampoCondicional();

if (selectTipoConsulta) {
  selectTipoConsulta.addEventListener('change', actualizarVisibilidadCampoCondicional);
}

if (contactoForm && formMensaje) {
  contactoForm.addEventListener('submit', (event) => {
    event.preventDefault();

    const nombreInput = document.querySelector('#nombre');
    const emailInput = document.querySelector('#email');
    const mensajeInput = document.querySelector('#mensaje');
    const detallesInput = document.querySelector('#detalles-evento');

    const valorNombre = nombreInput ? nombreInput.value.trim() : '';
    const valorEmail = emailInput ? emailInput.value.trim() : '';
    const valorMensaje = mensajeInput ? mensajeInput.value.trim() : '';
    const valorDetalles = (grupoDetallesEvento && grupoDetallesEvento.style.display !== 'none' && detallesInput) 
      ? detallesInput.value.trim() 
      : 'N/A';

    const esNombreInvalido = valorNombre === '';
    const esEmailInvalido = valorEmail === '' || !valorEmail.includes('@');
    const esMensajeInvalido = valorMensaje === '';
    const esDetalleInvalido = (grupoDetallesEvento && grupoDetallesEvento.style.display !== 'none' && valorDetalles === '');

    if (esNombreInvalido || esEmailInvalido || esMensajeInvalido || esDetalleInvalido) {
      formMensaje.classList.remove('exito');
      formMensaje.classList.add('error');
      formMensaje.textContent = '❌ Por favor, llena todos los campos correctamente e incluye un correo válido con "@".';
      return;
    }

    const radioContactoSeleccionado = document.querySelector('input[name="medio_contacto"]:checked');
    const medioContactoElegido = radioContactoSeleccionado ? radioContactoSeleccionado.value : 'Correo Electrónico';

    formMensaje.classList.remove('error');
    formMensaje.classList.add('exito');
    formMensaje.textContent = `¡Gracias, ${valorNombre}! Hemos recibido tu consulta. Te contactaremos por medio de ${medioContactoElegido}.`;

    contactoForm.reset();
    actualizarVisibilidadCampoCondicional();
  });
}