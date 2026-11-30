/**
 * ==========================================================
 * MundoDanza Panamá — Aplicación Cliente (INF 122)
 * Laboratorios 1 al 8 + Proyecto Final (Vue 3)
 * Estudiante: Abdiel Quirós
 * ==========================================================
 */

// ----------------------------------------------------------
// LABORATORIO 3: FUNDAMENTOS DE JAVASCRIPT Y DATOS BASE
// ----------------------------------------------------------
const nombreNegocio = "MundoDanza Panamá";
const estaAbierto = true;
const capacidadMaxAforo = 50;
let inscritosActuales = 32;
let precioPromedioClase = 15.00;

const menuBase = [
  { id: 1, nombre: "Taller de Pollera y Garbo Folclórico", precio: 25.00 },
  { id: 2, nombre: "Masterclass de Ballet Clásico", precio: 20.00 },
  { id: 3, nombre: "Pase Mensual MundoDanza", precio: 60.00 }
];

const talleresDestacados = [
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

// ----------------------------------------------------------
// MODO OSCURO PERSISTENTE (LOCALSTORAGE)
// ----------------------------------------------------------
function initTheme() {
  const savedTheme = localStorage.getItem('theme_preference');
  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
  } else {
    document.body.classList.remove('dark-mode');
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  const isDark = document.body.classList.contains('dark-mode');
  localStorage.setItem('theme_preference', isDark ? 'dark' : 'light');
}

document.addEventListener('DOMContentLoaded', initTheme);

// ----------------------------------------------------------
// MENÚ HAMBURGUESA RESPONSIVE
// ----------------------------------------------------------
const botonMenu = document.querySelector('#btn-hamburger');
const navLista = document.querySelector('#nav-menu');
if (botonMenu && navLista) {
  botonMenu.addEventListener('click', () => {
    navLista.classList.toggle('activo');
  });
}

// ----------------------------------------------------------
// ANIMACIÓN DE PUERTA Y CONTROL DE SESIÓN
// ----------------------------------------------------------
function triggerDoorAnimation(type, message, callback) {
  const modal = document.querySelector('#door-modal');
  const msgElem = document.querySelector('#door-modal-message');
  if (!modal || !msgElem) {
    if (callback) callback();
    return;
  }
  msgElem.textContent = message;
  modal.className = 'door-modal-overlay active';
  if (type === 'entry') {
    setTimeout(() => { modal.classList.add('anim-entry'); }, 100);
    setTimeout(() => {
      modal.classList.remove('active', 'anim-entry');
      if (callback) callback();
    }, 2500);
  } else if (type === 'exit') {
    setTimeout(() => { modal.classList.add('anim-exit'); }, 100);
    setTimeout(() => { modal.classList.add('closing'); }, 1400);
    setTimeout(() => {
      modal.classList.remove('active', 'anim-exit', 'closing');
      if (callback) callback();
    }, 2600);
  }
}

function handleRegister(event) {
  event.preventDefault();
  const nombre = document.querySelector('#reg-nombre')?.value.trim();
  if (nombre) {
    localStorage.setItem('user_session', nombre);
    triggerDoorAnimation(
      'entry',
      '¡Bienvenido al mundo del arte! Te has registrado con éxito.',
      () => { checkSession(); }
    );
  }
}

function logout() {
  triggerDoorAnimation(
    'exit',
    '¡Hasta pronto! Cerrando sesión...',
    () => {
      localStorage.removeItem('user_session');
      checkSession();
    }
  );
}

function checkSession() {
  const user = localStorage.getItem('user_session');
  const regSection = document.querySelector('#register-section');
  const mainContent = document.querySelector('#main-content');
  const btnLogout = document.querySelector('#btn-logout');
  if (user) {
    if (regSection) regSection.style.display = 'none';
    if (mainContent) mainContent.style.display = 'block';
    if (btnLogout) btnLogout.style.display = 'inline-block';
  } else {
    if (regSection) regSection.style.display = 'block';
    if (mainContent) mainContent.style.display = 'none';
    if (btnLogout) btnLogout.style.display = 'none';
  }
}

document.addEventListener('DOMContentLoaded', checkSession);

// ----------------------------------------------------------
// CONTROLES DE VIDEO, AUDIO, REPRODUCTOR DE RITMOS Y CANVAS
// ----------------------------------------------------------
const videoHero = document.querySelector('#hero-banner-video');
const btnToggleVideo = document.querySelector('#btn-toggle-video');
const btnToggleAudio = document.querySelector('#btn-toggle-audio');

if (videoHero && btnToggleVideo) {
  btnToggleVideo.addEventListener('click', () => {
    if (videoHero.paused) {
      videoHero.play();
      btnToggleVideo.textContent = '⏸ Pausar';
    } else {
      videoHero.pause();
      btnToggleVideo.textContent = '▶ Reproducir';
    }
  });
}

if (videoHero && btnToggleAudio) {
  btnToggleAudio.addEventListener('click', () => {
    if (videoHero.muted) {
      videoHero.muted = false;
      btnToggleAudio.textContent = '🔊 Silenciar';
    } else {
      videoHero.muted = true;
      btnToggleAudio.textContent = '🔇 Activar Sonido';
    }
  });
}

const videoNosotros = document.querySelector('#video-nosotros');
const btnVideoNosotros = document.querySelector('#btn-video-nosotros');
if (videoNosotros && btnVideoNosotros) {
  btnVideoNosotros.addEventListener('click', () => {
    if (videoNosotros.paused) {
      videoNosotros.play().then(() => {
        btnVideoNosotros.textContent = '⏸ Pausar Video';
      }).catch(() => {});
    } else {
      videoNosotros.pause();
      btnVideoNosotros.textContent = '▶ Reproducir Video';
    }
  });
}

const audioFondo = document.querySelector('#audio-fondo');
const btnAudioFondo = document.querySelector('#btn-audio-fondo');
if (audioFondo && btnAudioFondo) {
  btnAudioFondo.addEventListener('click', () => {
    if (audioFondo.paused) {
      audioFondo.play().then(() => {
        btnAudioFondo.textContent = '⏸ Pausar Música de Fondo';
      }).catch(() => {
        alert("Asegúrate de que el archivo 'cumbia.mp3' esté en la carpeta public/.");
      });
    } else {
      audioFondo.pause();
      btnAudioFondo.textContent = '▶ Reproducir Música de Fondo';
    }
  });
}

function changeDanceVideo(url, titulo) {
  const iframe = document.querySelector('#dance-video-frame');
  const titleElem = document.querySelector('#video-title');
  if (iframe) iframe.src = url;
  if (titleElem) titleElem.textContent = `Reproduciendo: ${titulo}`;
}

function playAudioBeat(archivoMp3, nombreRitmo) {
  const audioPlayer = document.querySelector('#dance-audio-player');
  const audioStatus = document.querySelector('#audio-status');
  const btnStop = document.querySelector('#btn-stop-audio');
  if (audioPlayer) {
    audioPlayer.src = archivoMp3;
    audioPlayer.play().then(() => {
      if (audioStatus) audioStatus.textContent = `▶ Reproduciendo muestra: ${nombreRitmo}`;
      if (btnStop) btnStop.style.display = 'inline-block';
    }).catch(() => {
      if (audioStatus) audioStatus.textContent = `⚠️ Coloca el archivo "${archivoMp3}" en la carpeta public/.`;
    });
  }
}

function stopAudioBeat() {
  const audioPlayer = document.querySelector('#dance-audio-player');
  const audioStatus = document.querySelector('#audio-status');
  const btnStop = document.querySelector('#btn-stop-audio');
  if (audioPlayer) {
    audioPlayer.pause();
    audioPlayer.currentTime = 0;
    if (audioStatus) audioStatus.textContent = '⏹ Muestra detenida.';
    if (btnStop) btnStop.style.display = 'none';
  }
}

const canvasSello = document.querySelector('#canvas-sello');
if (canvasSello) {
  const ctx = canvasSello.getContext('2d');
  const centroX = canvasSello.width / 2;
  const centroY = canvasSello.height / 2;
  ctx.beginPath();
  ctx.arc(centroX, centroY, 90, 0, Math.PI * 2);
  ctx.fillStyle = '#F2A7A0';
  ctx.fill();
  ctx.beginPath();
  ctx.arc(centroX, centroY, 75, 0, Math.PI * 2);
  ctx.fillStyle = '#ffffff';
  ctx.fill();
  ctx.lineWidth = 3;
  ctx.strokeStyle = '#E6A93A';
  ctx.stroke();
  ctx.fillStyle = '#E6A93A';
  ctx.font = 'bold 15px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('MUNDODANZA', centroX, centroY - 10);
  ctx.fillStyle = '#333333';
  ctx.font = 'bold 12px sans-serif';
  ctx.fillText('PANAMÁ', centroX, centroY + 10);
  ctx.fillText('2026', centroX, centroY + 28);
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
  if (elemFeedback) elemFeedback.textContent = '';
  elemOpciones.innerHTML = '';

  dataActual.opciones.forEach((opcion, index) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'quiz-btn-option audio-pad-btn animated-btn';
    btn.style.textAlign = 'left';
    btn.textContent = `${index + 1}. ${opcion}`;
    btn.onclick = () => verificarRespuestaTrivia(index);
    elemOpciones.appendChild(btn);
  });
}

function verificarRespuestaTrivia(opcionSeleccionada) {
  const dataActual = bancoPreguntasTrivia[indiceTriviaActual];
  const elemFeedback = document.getElementById('quiz-feedback');
  if (!elemFeedback) return;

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
    if (commentsList) {
      const p = document.createElement('p');
      p.className = 'comment-item';
      p.innerHTML = `<strong>Tú:</strong> ${valorTexto}`;
      commentsList.appendChild(p);
    }
    inputElem.value = '';
  }
}

function addInteractivePhoto(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    const container = document.getElementById('interactive-dump-container');
    if (!container) return;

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
            <button type="submit" class="animated-btn">💬 Comentar</button>
          </form>
        </div>
      </div>
    `;
    container.prepend(article);
  };
  reader.readAsDataURL(file);
}

// ----------------------------------------------------------
// LABORATORIOS 7 Y 8: FORMULARIO DE CONTACTO + FETCH POST + VALIDACIÓN VISUAL
// ----------------------------------------------------------
const contactoFormulario = document.querySelector('#contacto-form');
const formMensaje = document.querySelector('#form-mensaje');
const btnSubmitContacto = document.querySelector('#btn-submit-contacto');
const selectTipoConsulta = document.querySelector('#tipo-consulta');
const grupoDetallesEvento = document.querySelector('#grupo-detalles-evento');
const sonidoExito = new Audio('audio/exito.mp3');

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

// Aplica clases de Bootstrap is-valid / is-invalid a cada campo del formulario (Lab 8)
function marcarCampo(selector, valido) {
  const campo = document.querySelector(selector);
  if (!campo) return;
  if (valido) {
    campo.classList.remove('is-invalid');
    campo.classList.add('is-valid');
  } else {
    campo.classList.remove('is-valid');
    campo.classList.add('is-invalid');
  }
}

if (contactoFormulario && formMensaje && btnSubmitContacto) {
  const cotizacionPrevia = localStorage.getItem('cotizacion_talleres_monto');
  if (cotizacionPrevia && cotizacionPrevia !== '0.00') {
    const txtArea = document.querySelector('#mensaje');
    if (txtArea && !txtArea.value.trim()) {
      txtArea.value = `Hola, he cotizado $${cotizacionPrevia} USD en talleres desde la calculadora y deseo formalizar mi inscripción.`;
    }
  }

  contactoFormulario.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (btnSubmitContacto.disabled) return;

    const nombreInput = document.querySelector('#nombre');
    const correoInput = document.querySelector('#correo') || document.querySelector('#email');
    const mensajeInput = document.querySelector('#mensaje');

    const nombre = nombreInput ? nombreInput.value.trim() : '';
    const correo = correoInput ? correoInput.value.trim() : '';
    const mensaje = mensajeInput ? mensajeInput.value.trim() : '';

    // Validación campo por campo con retroalimentación visual de Bootstrap
    const nombreOk = nombre !== '';
    const correoOk = correo.includes('@');
    const mensajeOk = mensaje !== '';

    marcarCampo('#nombre', nombreOk);
    if (document.querySelector('#correo')) marcarCampo('#correo', correoOk);
    if (document.querySelector('#email')) marcarCampo('#email', correoOk);
    marcarCampo('#mensaje', mensajeOk);

    if (!nombreOk || !correoOk || !mensajeOk) {
      formMensaje.classList.remove('exito');
      formMensaje.classList.add('error');
      formMensaje.textContent = '❌ Por favor, revisa los campos marcados e incluye un correo válido con "@".';
      return;
    }

    btnSubmitContacto.disabled = true;
    const textoOriginal = btnSubmitContacto.textContent;
    btnSubmitContacto.textContent = 'Enviando...';
    formMensaje.textContent = '';

    try {
      const respuesta = await fetch('/api/contacto', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ nombre, correo, mensaje })
      });
      const resultado = await respuesta.json();

      if (!respuesta.ok) {
        formMensaje.classList.remove('exito');
        formMensaje.classList.add('error');
        formMensaje.textContent = resultado.error || 'Error al enviar el mensaje.';
      } else {
        formMensaje.classList.remove('error');
        formMensaje.classList.add('exito');
        formMensaje.textContent = resultado.texto || 'Mensaje enviado con éxito.';
        sonidoExito.currentTime = 0;
        sonidoExito.play().catch(() => {});
        contactoFormulario.reset();
        document.querySelectorAll('#contacto-form .is-valid, #contacto-form .is-invalid').forEach((el) => {
          el.classList.remove('is-valid', 'is-invalid');
        });
        actualizarVisibilidadCampoCondicional();
        localStorage.removeItem('cotizacion_talleres_monto');
      }
    } catch (error) {
      formMensaje.classList.remove('exito');
      formMensaje.classList.add('error');
      formMensaje.textContent = 'No se pudo conectar con el servidor.';
    } finally {
      btnSubmitContacto.disabled = false;
      btnSubmitContacto.textContent = textoOriginal;
    }
  });
}

// ==========================================================
// PROYECTO FINAL: APLICACIÓN VUE 3 PARA CATÁLOGO DE TALLERES
// Consume /api/menu, filtra por categoría y calcula cotización
// ==========================================================
(function iniciarCatalogoVue() {
  const elVue = document.querySelector('#app-talleres-vue');
  if (!elVue) return;

  if (typeof Vue === 'undefined') {
    console.error('Vue 3 no se cargó. Revisa la etiqueta <script> de Vue en danza.html.');
    return;
  }

  const { createApp } = Vue;

  createApp({
    // Estado reactivo principal del componente de talleres
    data() {
      return {
        talleres: [],
        categorias: ['Todos', 'Folklore', 'Ballet'],
        categoriaSeleccionada: 'Todos',
        cantidades: {},
        errorCarga: ''
      };
    },
    // Propiedades calculadas que reaccionan automáticamente al estado
    computed: {
      talleresFiltrados() {
        if (this.categoriaSeleccionada === 'Todos') {
          return this.talleres;
        }
        return this.talleres.filter((t) => t.categoria === this.categoriaSeleccionada);
      },
      totalAlumnos() {
        return Object.values(this.cantidades).reduce(
          (acc, n) => acc + (Number(n) > 0 ? Number(n) : 0),
          0
        );
      },
      totalCotizacion() {
        return this.talleres.reduce((suma, t) => {
          const cant = Number(this.cantidades[t.id]) || 0;
          return suma + (cant > 0 ? Number(t.precio) * cant : 0);
        }, 0);
      }
    },
    // Acciones interactivas del usuario
    methods: {
      async cargarTalleres() {
        try {
          const res = await fetch('/api/menu');
          if (!res.ok) throw new Error('Estado HTTP ' + res.status);
          const datos = await res.json();
          this.talleres = Array.isArray(datos) ? datos : [];
          this.errorCarga = '';
        } catch (err) {
          console.error('Error al obtener /api/menu:', err);
          this.errorCarga = 'No se pudieron cargar los talleres desde /api/menu.';
        }
      },
      alternarTaller(id) {
        if (this.cantidades[id] > 0) {
          delete this.cantidades[id];
        } else {
          this.cantidades[id] = 1;
        }
      },
      irAContactoConCotizacion() {
        localStorage.setItem('cotizacion_talleres_monto', this.totalCotizacion.toFixed(2));
        window.location.href = 'contacto.html';
      }
    },
    // Ciclo de vida: carga los talleres desde Express al montar la app
    mounted() {
      this.cargarTalleres();
    }
  }).mount('#app-talleres-vue');
})();

// ==========================================================
// LAB 8: VENTANA MODAL DINÁMICA DE BOOTSTRAP
// ==========================================================
const modalProducto = document.querySelector('#modalProducto');
if (modalProducto) {
  modalProducto.addEventListener('show.bs.modal', (evento) => {
    const boton = evento.relatedTarget;
    if (!boton) return;
    const tituloEl = document.querySelector('#modal-titulo');
    const textoEl = document.querySelector('#modal-texto');
    if (tituloEl) tituloEl.textContent = boton.dataset.nombre || 'Taller';
    if (textoEl) textoEl.textContent = boton.dataset.descripcion || '';
  });
}

// ==========================================================
// LAB 8: GRÁFICO DE PRECIOS CON CHART.JS DESDE /api/menu
// ==========================================================
const lienzoPrecios = document.querySelector('#grafico-precios');
if (lienzoPrecios && typeof Chart !== 'undefined') {
  const dibujarGrafico = async () => {
    try {
      const respuesta = await fetch('/api/menu');
      if (!respuesta.ok) throw new Error(`Respuesta ${respuesta.status}`);
      const menu = await respuesta.json();

      new Chart(lienzoPrecios, {
        type: 'bar',
        data: {
          labels: menu.map((p) => p.nombre),
          datasets: [{
            label: 'Precio ($ USD)',
            data: menu.map((p) => p.precio),
            backgroundColor: '#D98E48'
          }]
        },
        options: {
          scales: {
            y: { beginAtZero: true }
          }
        }
      });
    } catch (error) {
      console.error('No se pudo cargar el gráfico:', error);
    }
  };
  dibujarGrafico();
}