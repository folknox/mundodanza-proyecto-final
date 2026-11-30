/**
 * ==========================================================
 * MUNDODANZA — INF 122 PROGRAMACIÓN WEB I
 * LABORATORIOS 1 A 8 + PROYECTO FINAL (VUE 3 + CHART.JS + MODAL)
 * Estudiante: Abdiel Quirós
 * ==========================================================
 */

const TALLERES_RESPALDO = [
  {
    id: "t1",
    nombre: "Curso de Ejecución de Mejoranera",
    categoria: "Folklore",
    precio: 15.0,
    imagen: "festival_de_guarare_1.jpg",
    descripcion: "Aprende los acordes, afinaciones y ritmos tradicionales de la mejorana panameña."
  },
  {
    id: "t2",
    nombre: "Taller de Confección de Tembleques",
    categoria: "Folklore",
    precio: 75.0,
    imagen: "tembleques.jpg",
    descripcion: "Elabora tocados tradicionales con escamas, perlas e hilos artesanales."
  },
  {
    id: "t3",
    nombre: "Masterclass: Técnica de Puntas en Ballet",
    categoria: "Ballet",
    precio: 85.0,
    imagen: "zapatillas de ballet.jpg",
    descripcion: "Fortalecimiento del empeine, alineación, relevé y control sobre zapatillas de punta."
  },
  {
    id: "t4",
    nombre: "Iniciación al Ballet para Adultos",
    categoria: "Ballet",
    precio: 85.0,
    imagen: "ballet adultos.jpg",
    descripcion: "Posiciones básicas en barra y centro, postura, musicalidad y expresividad."
  },
  {
    id: "t5",
    nombre: "Curso de Confección de Pollera de Labor",
    categoria: "Folklore",
    precio: 200.0,
    imagen: "bordado de pollera.jpg",
    descripcion: "Técnicas de costura, talco al sol o marcado y acabados de nuestra indumentaria típica."
  },
  {
    id: "t6",
    nombre: "Acondicionamiento y Variaciones Clásicas",
    categoria: "Ballet",
    precio: 38.0,
    imagen: "ensayo lago de los cisnes.jpg",
    descripcion: "Trabajo de resistencia, giros, saltos y repertorio clásico como El Lago de los Cisnes."
  }
];

/* ==========================================================
 * 1. SONIDO SINTETIZADO DE CLIC (WEB AUDIO API)
 * ========================================================== */
function playClickSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.08);
    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (_) {
    // Silencioso si el navegador bloquea el audio automático
  }
}

/* ==========================================================
 * 2. GESTIÓN DE SESIÓN Y ANIMACIÓN DE PUERTA + OSITO
 * ========================================================== */
function checkSession() {
  const user = localStorage.getItem("user_session") || (localStorage.getItem("isLoggedIn") === "true" ? "Invitado" : null);
  const regSection = document.querySelector("#register-section");
  const mainContent = document.querySelector("#main-content");
  const btnLogout = document.querySelector("#btn-logout");

  if (user) {
    if (regSection) regSection.style.display = "none";
    if (mainContent) mainContent.style.display = "block";
    if (btnLogout) btnLogout.style.display = "inline-block";
  } else {
    if (regSection) regSection.style.display = "block";
    if (mainContent) mainContent.style.display = "none";
    if (btnLogout) btnLogout.style.display = "none";
  }
}

function triggerDoorAnimation(type, message, callback) {
  const modal = document.querySelector("#door-modal");
  const msgElem = document.querySelector("#door-modal-message");
  if (!modal || !msgElem) {
    if (callback) callback();
    return;
  }

  msgElem.textContent = message;
  modal.className = "door-modal-overlay active";

  if (type === "entry") {
    setTimeout(() => modal.classList.add("anim-entry"), 100);
    setTimeout(() => {
      modal.classList.remove("active", "anim-entry");
      if (callback) callback();
    }, 2500);
  } else if (type === "exit") {
    setTimeout(() => modal.classList.add("anim-exit"), 100);
    setTimeout(() => modal.classList.add("closing"), 1400);
    setTimeout(() => {
      modal.classList.remove("active", "anim-exit", "closing");
      if (callback) callback();
    }, 2600);
  }
}

function handleRegister(event) {
  event.preventDefault();
  const nombreInput = document.querySelector("#reg-nombre");
  const nombre = nombreInput && nombreInput.value.trim() ? nombreInput.value.trim() : "Bailarín/a";

  localStorage.setItem("user_session", nombre);
  localStorage.setItem("isLoggedIn", "true");

  triggerDoorAnimation(
    "entry",
    "¡Bienvenido al mundo del arte! Te has registrado con éxito.",
    () => checkSession()
  );
}

function logout() {
  triggerDoorAnimation(
    "exit",
    "¡Hasta pronto! Cerrando sesión...",
    () => {
      localStorage.removeItem("user_session");
      localStorage.removeItem("isLoggedIn");
      checkSession();
    }
  );
}

/* ==========================================================
 * 3. MODO OSCURO / CLARO PERSISTENTE
 * ========================================================== */
function syncThemeButtonText(isDark) {
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  }
}

function applyStoredTheme() {
  const savedTheme = localStorage.getItem("theme_preference") || localStorage.getItem("theme");
  const isDark = savedTheme === "dark";
  document.body.classList.toggle("dark-mode", isDark);
  syncThemeButtonText(isDark);
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  const modeValue = isDark ? "dark" : "light";
  localStorage.setItem("theme_preference", modeValue);
  localStorage.setItem("theme", modeValue);
  syncThemeButtonText(isDark);
}

/* ==========================================================
 * 4. TRADUCCIÓN MULTIIDIOMA
 * ========================================================== */
const translations = {
  es: {
    nav_home: "Inicio",
    nav_about: "Nosotros",
    nav_dance: "Estilos",
    nav_contact: "Contacto",
    nav_logout: "🚪 Cerrar Sesión",
    reg_title: "Registro de Usuario",
    reg_desc: "Regístrate para acceder oficialmente a la plataforma y explorar los espacios interactivos.",
    reg_label_name: "Nombre Completo:",
    reg_label_email: "Correo Electrónico:",
    reg_label_pass: "Contraseña:",
    reg_btn: "Registrarse e Ingresar",
    hero_title: "El Arte del Movimiento y la Cultura",
    hero_desc: "¡Bienvenido a la experiencia interactiva! Explora nuestras colecciones, ritmos e historias.",
    dump_title: "✨ Photo Dump: Momentos del Ballet & Folklore",
    dump_desc: "Sube o explora momentos capturados en salas de ensayo, galas y desfiles tradicionales.",
    btn_upload: "📸 Subir Foto",
    audio_title: "🎵 Muestra Sonora: Ritmos Tradicionales",
    audio_desc: "Haz clic en los ritmos para escuchar las muestras acústicas:",
    quiz_title: "💡 Trivia: ¿Cuánto sabes de Danza y Folklore?",
    sugg_title: "Buzón de Sugerencias",
    sugg_btn: "Enviar Sugerencia",
    dance_hero_title: "Estilos de Danza y Tradición",
    dance_hero_desc: "Desde la elegancia del ballet clásico hasta el orgullo folclórico panameño. Explora, escucha, aprende y comparte.",
    video_section_title: "🎬 Galería de Video y Muestras de Baile",
    video_section_desc: "Selecciona una disciplina para cargar la demostración en video:",
    forum_title: "📸 Muestra Visual y Comentarios",
    forum_desc: "Sube fotos de tus vestuarios, calzados o ensayos, edita la descripción y deja comentarios.",
    ph_comment: "Escribe un comentario...",
    ph_sugg: "Déjanos tus comentarios o ideas sobre la plataforma...",
    ph_name: "Tu nombre",
    ph_email: "correo@ejemplo.com"
  },
  en: {
    nav_home: "Home",
    nav_about: "About Us",
    nav_dance: "Styles",
    nav_contact: "Contact",
    nav_logout: "🚪 Log Out",
    reg_title: "User Registration",
    reg_desc: "Register to officially access the platform and explore interactive spaces.",
    reg_label_name: "Full Name:",
    reg_label_email: "Email Address:",
    reg_label_pass: "Password:",
    reg_btn: "Register & Enter",
    hero_title: "The Art of Movement and Culture",
    hero_desc: "Welcome to the interactive experience! Explore our collections, rhythms, and stories.",
    dump_title: "✨ Photo Dump: Ballet & Folklore Moments",
    dump_desc: "Upload or explore moments captured in rehearsal rooms, galas, and traditional parades.",
    btn_upload: "📸 Upload Photo",
    audio_title: "🎵 Sound Sample: Traditional Rhythms",
    audio_desc: "Click on the rhythms to listen to acoustic samples:",
    quiz_title: "💡 Trivia: How much do you know about Dance and Folklore?",
    sugg_title: "Suggestion Box",
    sugg_btn: "Send Suggestion",
    dance_hero_title: "Dance Styles & Tradition",
    dance_hero_desc: "From the elegance of classical ballet to the pride of Panamanian folklore. Explore, listen, learn, and share.",
    video_section_title: "🎬 Video Gallery & Dance Performances",
    video_section_desc: "Select a discipline to load the video demonstration:",
    forum_title: "📸 Visual Showcase & Comments",
    forum_desc: "Upload photos of your costumes, shoes, or rehearsals, edit descriptions, and leave comments.",
    ph_comment: "Write a comment...",
    ph_sugg: "Leave us your feedback or ideas about the platform...",
    ph_name: "Your name",
    ph_email: "email@example.com"
  },
  it: {
    nav_home: "Inizio",
    nav_about: "Chi Siamo",
    nav_dance: "Forum",
    nav_contact: "Contatto",
    nav_logout: "🚪 Esci",
    reg_title: "Registrazione Utente",
    reg_desc: "Registrati per accedere alla piattaforma ed esplorare gli spazi interattivi.",
    reg_label_name: "Nome Completo:",
    reg_label_email: "E-mail:",
    reg_label_pass: "Password:",
    reg_btn: "Registrati ed Entra",
    hero_title: "L'Arte del Movimento e della Cultura",
    hero_desc: "Benvenuto nell'esperienza interattiva! Esplora le nostre collezioni, ritmi e storie.",
    dump_title: "✨ Photo Dump: Momenti di Balletto e Folklore",
    dump_desc: "Carica o esplora i momenti catturati in sala prove, gala e sfilate tradizionali.",
    btn_upload: "📸 Carica Foto",
    audio_title: "🎵 Campione Sonoro: Ritmi Tradizionali",
    audio_desc: "Clicca sui ritmi per ascoltare i campioni acustici:",
    quiz_title: "💡 Trivia: Quanto ne sai di Danza e Folklore?",
    sugg_title: "Casella dei Suggerimenti",
    sugg_btn: "Invia Suggerimento",
    dance_hero_title: "Forum di Danza e Tradizione",
    dance_hero_desc: "Dall'eleganza del balletto classico all'orgoglio del folklore panamense. Esplora, ascolta, impara e condividi.",
    video_section_title: "🎬 Galleria Video e Spettacoli",
    video_section_desc: "Seleziona una disciplina per caricare la dimostrazione video:",
    forum_title: "📸 Vetrina Visiva e Commenti",
    forum_desc: "Carica foto dei tuoi costumi, scarpe o prove, modifica le descrizioni e lascia commenti.",
    ph_comment: "Scrivi un commento...",
    ph_sugg: "Lasciaci i tuoi commenti o idee sulla piattaforma...",
    ph_name: "Il tuo nome",
    ph_email: "email@esempio.com"
  },
  fr: {
    nav_home: "Accueil",
    nav_about: "À Propos",
    nav_dance: "Discussion",
    nav_contact: "Contact",
    nav_logout: "🚪 Déconnexion",
    reg_title: "Inscription Utilisateur",
    reg_desc: "Inscrivez-vous pour accéder à la plateforme et explorer les espaces interactifs.",
    reg_label_name: "Nom Complet:",
    reg_label_email: "E-mail:",
    reg_label_pass: "Mot de Passe:",
    reg_btn: "S'inscrire et Entrer",
    hero_title: "L'Art du Mouvement et de la Culture",
    hero_desc: "Bienvenue dans l'expérience interactive ! Explorez nos collections, rythmes et histoires.",
    dump_title: "✨ Photo Dump : Moments de Ballet et Folklore",
    dump_desc: "Téléchargez ou explorez des moments capturés lors des répétitions, galas et défilés.",
    btn_upload: "📸 Télécharger Photo",
    audio_title: "🎵 Échantillon Sonore : Rythmes Traditionnels",
    audio_desc: "Cliquez sur les rythmes pour écouter des échantillons acoustiques :",
    quiz_title: "💡 Trivia : Que savez-vous de la Danse et du Folklore ?",
    sugg_title: "Boîte à Suggestions",
    sugg_btn: "Envoyer la Suggestion",
    dance_hero_title: "Le forum de discussion de Danse et Tradition",
    dance_hero_desc: "De l'élégance du ballet classique à la fierté du folklore panaméen. Explorez, écoutez, apprenez et partagez.",
    video_section_title: "🎬 Galerie Vidéo et Démonstrations",
    video_section_desc: "Sélectionnez une discipline pour charger la démonstration vidéo :",
    forum_title: "📸 Galerie Visuelle et Commentaires",
    forum_desc: "Téléchargez des photos de vos costumes, chaussures ou répétitions, modifiez les descriptions et laissez des commentaires.",
    ph_comment: "Écrire un commentaire...",
    ph_sugg: "Laissez-nous vos commentaires ou idées sur la plateforme...",
    ph_name: "Votre nom",
    ph_email: "courriel@exemple.com"
  },
  ru: {
    nav_home: "Главная",
    nav_about: "О нас",
    nav_dance: "Стили",
    nav_contact: "Контакты",
    nav_logout: "🚪 Выйти",
    reg_title: "Регистрация пользователя",
    reg_desc: "Зарегистрируйтесь, чтобы получить доступ к платформе и интерактивным разделам.",
    reg_label_name: "Полное имя:",
    reg_label_email: "Электронная почта:",
    reg_label_pass: "Пароль:",
    reg_btn: "Зарегистрироваться и войти",
    hero_title: "Искусство движения и культуры",
    hero_desc: "Добро пожаловать! Исследуйте наши коллекции, ритмы и истории.",
    dump_title: "✨ Photo Dump: Моменты балета и фольклора",
    dump_desc: "Загружайте или просматривайте моменты с репетиций, гала-концертов и парадов.",
    btn_upload: "📸 Загрузить фото",
    audio_title: "🎵 Звуковые образцы: Традиционные ритмы",
    audio_desc: "Нажмите на ритмы, чтобы прослушать акустические образцы:",
    quiz_title: "💡 Викторина: Что вы знаете о танцах и фольклоре?",
    sugg_title: "Ящик предложений",
    sugg_btn: "Отправить предложение",
    dance_hero_title: "Стили танцев и традиции",
    dance_hero_desc: "От элегантности классического балета до гордости панамского фольклора. Исследуйте, слушайте, учитесь и делитесь.",
    video_section_title: "🎬 Видеогалерея и танцевальные выступления",
    video_section_desc: "Выберите дисциплину для загрузки видеодемонстрации:",
    forum_title: "📸 Визуальная витрина и комментарии",
    forum_desc: "Загружайте фотографии ваших костюмов, обуви или репетиций, редактируйте описания и оставляйте комментарии.",
    ph_comment: "Напишите комментарий...",
    ph_sugg: "Оставьте нам свои отзывы или идеи о платформе...",
    ph_name: "Ваше имя",
    ph_email: "email@example.com"
  }
};

function changeLanguage(lang) {
  localStorage.setItem("selectedLang", lang);
  const selectedTrans = translations[lang] || translations.es;

  document.querySelectorAll("[data-key]").forEach((el) => {
    const key = el.getAttribute("data-key");
    if (selectedTrans[key]) {
      if (el.tagName === "INPUT" && el.type === "submit") {
        el.value = selectedTrans[key];
      } else {
        el.textContent = selectedTrans[key];
      }
    }
  });

  document.querySelectorAll("[data-key-ph]").forEach((el) => {
    const key = el.getAttribute("data-key-ph");
    if (selectedTrans[key]) {
      el.placeholder = selectedTrans[key];
    }
  });
}

function applyStoredLanguage() {
  const storedLang = localStorage.getItem("selectedLang") || "es";
  const langSelect = document.getElementById("languageSelect");
  if (langSelect) langSelect.value = storedLang;
  changeLanguage(storedLang);
}

/* ==========================================================
 * 5. AUDIO, VIDEO, MULTIMEDIA Y CANVAS (LAB 6)
 * ========================================================== */
function playAudioBeat(audioFile, beatName) {
  const player = document.getElementById("dance-audio-player") || document.getElementById("audio-player");
  const status = document.getElementById("audio-status");
  const stopBtn = document.getElementById("btn-stop-audio");
  if (!player) return;

  player.src = audioFile;
  player
    .play()
    .then(() => {
      if (status) status.textContent = `▶ Reproduciendo muestra: "${beatName}" 🎶`;
      if (stopBtn) stopBtn.style.display = "inline-block";
    })
    .catch(() => {
      if (status) status.textContent = `⚠️ Coloca el archivo "${audioFile}" en la carpeta del proyecto.`;
    });

  player.onended = () => {
    if (status) status.textContent = "⏹ Muestra finalizada.";
    if (stopBtn) stopBtn.style.display = "none";
  };
}

function stopAudioBeat() {
  const player = document.getElementById("dance-audio-player") || document.getElementById("audio-player");
  const status = document.getElementById("audio-status");
  const stopBtn = document.getElementById("btn-stop-audio");
  if (player) {
    player.pause();
    player.currentTime = 0;
  }
  if (status) status.textContent = "⏹ Reproducción detenida.";
  if (stopBtn) stopBtn.style.display = "none";
}

function changeDanceVideo(url, title) {
  const iframe = document.getElementById("dance-video-frame");
  const titleEl = document.getElementById("video-title");
  if (iframe) iframe.src = url;
  if (titleEl) titleEl.textContent = `Reproduciendo: ${title}`;
}

function initMultimediaControls() {
  const botonMenu = document.querySelector("#btn-hamburger");
  const navLista = document.querySelector("#nav-menu");
  if (botonMenu && navLista) {
    botonMenu.addEventListener("click", () => {
      navLista.classList.toggle("activo");
    });
  }

  const videoHero = document.querySelector("#hero-banner-video");
  const btnToggleVideo = document.querySelector("#btn-toggle-video");
  const btnToggleAudio = document.querySelector("#btn-toggle-audio");
  if (videoHero && btnToggleVideo) {
    btnToggleVideo.addEventListener("click", () => {
      if (videoHero.paused) {
        videoHero.play();
        btnToggleVideo.textContent = "⏸ Pausar";
      } else {
        videoHero.pause();
        btnToggleVideo.textContent = "▶ Reproducir";
      }
    });
  }
  if (videoHero && btnToggleAudio) {
    btnToggleAudio.addEventListener("click", () => {
      videoHero.muted = !videoHero.muted;
      btnToggleAudio.textContent = videoHero.muted ? "🔇 Activar Sonido" : "🔊 Silenciar";
    });
  }

  const videoNosotros = document.querySelector("#hero-video");
  const btnVideoNosotros = document.querySelector("#btn-hero-video");
  if (videoNosotros && btnVideoNosotros) {
    btnVideoNosotros.addEventListener("click", () => {
      if (videoNosotros.paused) {
        videoNosotros.play().then(() => {
          btnVideoNosotros.textContent = "⏸ Pausar Video";
        }).catch(() => {});
      } else {
        videoNosotros.pause();
        btnVideoNosotros.textContent = "▶ Reproducir Video";
      }
    });
  }

  const audioFondo = document.querySelector("#audio-fondo");
  const btnAudioFondo = document.querySelector("#btn-audio-fondo");
  if (audioFondo && btnAudioFondo) {
    btnAudioFondo.addEventListener("click", () => {
      if (audioFondo.paused) {
        audioFondo.play().then(() => {
          btnAudioFondo.textContent = "⏸ Pausar Música de Fondo";
        }).catch(() => {
          alert("Asegúrate de que el archivo 'Jhonathan Chávez - Luna (Video Oficial).mp3' esté en la carpeta del proyecto.");
        });
      } else {
        audioFondo.pause();
        btnAudioFondo.textContent = "▶ Reproducir Música de Fondo";
      }
    });
  }

  const canvasSello = document.querySelector("#canvas-sello");
  if (canvasSello && canvasSello.getContext) {
    const ctx = canvasSello.getContext("2d");
    const centroX = canvasSello.width / 2;
    const centroY = canvasSello.height / 2;

    ctx.beginPath();
    ctx.arc(centroX, centroY, 90, 0, Math.PI * 2);
    ctx.fillStyle = "#F2A7A0";
    ctx.fill();

    ctx.beginPath();
    ctx.arc(centroX, centroY, 75, 0, Math.PI * 2);
    ctx.fillStyle = "#ffffff";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#E6A93A";
    ctx.stroke();

    ctx.fillStyle = "#E6A93A";
    ctx.font = "bold 15px sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("MUNDODANZA", centroX, centroY - 10);

    ctx.fillStyle = "#333333";
    ctx.font = "bold 12px sans-serif";
    ctx.fillText("PANAMÁ", centroX, centroY + 10);
    ctx.fillText("2026", centroX, centroY + 28);
  }
}

/* ==========================================================
 * 6. TRIVIA CULTURAL CON CONFETI
 * ========================================================== */
const bancoPreguntasTrivia = [
  {
    category: "Folklore Panameño 🇵🇦",
    pregunta: "¿Cuál es la prenda emblemática de la indumentaria femenina panameña?",
    opciones: ["Mantilla Española", "La Pollera de Gala", "Quipao Oriental", "Rebozo"],
    correcta: 1
  },
  {
    category: "Ballet Clásico 🩰",
    pregunta: "¿En ballet clásico, cómo se llama la posición elevada sobre las puntas de los pies?",
    opciones: ["Relevé / En Pointe", "Arabesque", "Plié", "Tendú"],
    correcta: 0
  },
  {
    category: "Folklore Panameño 🇵🇦",
    pregunta: "¿Qué adornos para la cabeza en el folklore panameño imitan flores o insectos con escamas y perlas?",
    opciones: ["Peinetones", "Tembleques", "Tapahuesos", "Sombrero Pintao"],
    correcta: 1
  },
  {
    category: "Ballet Clásico 🩰",
    pregunta: "¿Qué famosa obra de ballet clásico cuenta la historia de Odette, una princesa convertida en cisne?",
    opciones: ["El Cascanueces", "Don Quijote", "El Lago de los Cisnes", "Giselle"],
    correcta: 2
  }
];

let indiceTriviaActual = 0;

function triggerConfetti() {
  const count = 35;
  const colors = ["#E6A93A", "#F2A7A0", "#6F8F6B", "#F7D6D1"];
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti-piece";
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.top = "-10px";
    const size = Math.random() * 8 + 6 + "px";
    confetti.style.width = size;
    confetti.style.height = size;
    confetti.style.animationDuration = Math.random() * 2 + 1.5 + "s";
    document.body.appendChild(confetti);
    setTimeout(() => confetti.remove(), 3500);
  }
}

function cargarPreguntaTrivia() {
  const elemPregunta = document.getElementById("quiz-question");
  const elemOpciones = document.getElementById("quiz-options");
  const elemFeedback = document.getElementById("quiz-feedback");
  if (!elemPregunta || !elemOpciones) return;

  const dataActual = bancoPreguntasTrivia[indiceTriviaActual];
  elemPregunta.innerHTML = `<span style="font-size:0.8rem; color: var(--color-secundario); display:block; text-transform:uppercase; margin-bottom: 0.3rem;">${dataActual.category}</span>${indiceTriviaActual + 1}. ${dataActual.pregunta}`;
  if (elemFeedback) elemFeedback.textContent = "";
  elemOpciones.innerHTML = "";

  dataActual.opciones.forEach((opcion, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "quiz-btn-option animated-btn";
    btn.textContent = `${index + 1}. ${opcion}`;
    btn.onclick = () => verificarRespuestaTrivia(index, btn);
    elemOpciones.appendChild(btn);
  });
}

function verificarRespuestaTrivia(opcionSeleccionada, selectedBtn) {
  const dataActual = bancoPreguntasTrivia[indiceTriviaActual];
  const elemFeedback = document.getElementById("quiz-feedback");
  const allButtons = document.querySelectorAll("#quiz-options .quiz-btn-option");
  allButtons.forEach((btn) => {
    btn.disabled = true;
  });

  if (opcionSeleccionada === dataActual.correcta) {
    if (selectedBtn) {
      selectedBtn.style.backgroundColor = "#6F8F6B";
      selectedBtn.style.color = "#ffffff";
    }
    if (elemFeedback) {
      elemFeedback.textContent = "🎉 ¡Correcto! Excelente conocimiento cultural.";
      elemFeedback.style.color = "#2e7d32";
    }
    triggerConfetti();
  } else {
    if (selectedBtn) {
      selectedBtn.style.backgroundColor = "#F2A7A0";
      selectedBtn.style.color = "#ffffff";
    }
    if (allButtons[dataActual.correcta]) {
      allButtons[dataActual.correcta].style.backgroundColor = "#6F8F6B";
      allButtons[dataActual.correcta].style.color = "#ffffff";
    }
    if (elemFeedback) {
      elemFeedback.textContent = `❌ Incorrecto. La respuesta correcta era: "${dataActual.opciones[dataActual.correcta]}".`;
      elemFeedback.style.color = "#c62828";
    }
  }
}

function cargarSiguientePreguntaTrivia() {
  indiceTriviaActual = (indiceTriviaActual + 1) % bancoPreguntasTrivia.length;
  cargarPreguntaTrivia();
}

/* ==========================================================
 * 7. PHOTO DUMP, COMENTARIOS EDITABLES Y CARRUSEL
 * ========================================================== */
function addNewPhotoDump(event) {
  const file = event.target.files[0];
  const container = document.getElementById("dump-container");
  if (!file || !container) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const card = document.createElement("div");
    card.className = "polaroid-card";
    card.innerHTML = `
      <img src="${e.target.result}" alt="Foto subida">
      <p contenteditable="true" title="Haz clic para editar" style="outline: none; border-bottom: 1px dashed #ccc; cursor: pointer;">
        Escribe tu descripción aquí... ✍️
      </p>
    `;
    container.prepend(card);
  };
  reader.readAsDataURL(file);
}

function addInteractivePhoto(event) {
  const file = event.target.files[0];
  const container = document.getElementById("interactive-dump-container");
  if (!file || !container) return;

  const reader = new FileReader();
  reader.onload = (e) => {
    const article = document.createElement("article");
    article.className = "post-row-card";
    article.innerHTML = `
      <div class="post-media-box">
        <img src="${e.target.result}" alt="Nueva Publicación">
      </div>
      <div class="post-content-box">
        <p class="post-title-editable" contenteditable="true" title="Haz clic para editar">
          Nueva foto agregada (Clic para editar pie)
        </p>
        <div class="comments-section">
          <div class="comments-list">
            <p class="comment-item"><strong>MundoDanza:</strong> ¡Excelente aporte a la comunidad!</p>
          </div>
          <form onsubmit="addComment(event, this)" class="comment-form">
            <input type="text" data-key-ph="ph_comment" placeholder="Escribe un comentario..." required>
            <button type="submit" class="animated-btn">💬 Comentar</button>
          </form>
        </div>
      </div>
    `;
    container.prepend(article);
    applyStoredLanguage();
  };
  reader.readAsDataURL(file);
}

function addComment(event, formElem) {
  event.preventDefault();
  const inputElem = formElem.querySelector("input");
  const commentsList = formElem.parentElement.querySelector(".comments-list");
  if (!inputElem || !commentsList) return;

  const valorTexto = inputElem.value.trim();
  if (valorTexto !== "") {
    const p = document.createElement("p");
    p.className = "comment-item";
    p.innerHTML = `<strong>Tú:</strong> ${valorTexto}`;
    commentsList.appendChild(p);
    inputElem.value = "";
    commentsList.scrollTop = commentsList.scrollHeight;
  }
}

function moveCarousel(carouselId, direction) {
  const container = document.getElementById(carouselId);
  if (!container) return;
  const items = container.querySelectorAll(".carousel-item");
  let activeIndex = -1;

  items.forEach((item, idx) => {
    if (item.classList.contains("active")) {
      activeIndex = idx;
      item.classList.remove("active");
    }
  });

  if (activeIndex !== -1 && items.length > 0) {
    let newIndex = activeIndex + direction;
    if (newIndex < 0) newIndex = items.length - 1;
    if (newIndex >= items.length) newIndex = 0;
    items[newIndex].classList.add("active");
  }
}

/* ==========================================================
 * 8. FORMULARIO DE CONTACTO CON ESTADO DE CARGA Y SONIDO (LAB 6)
 * ========================================================== */
function initContactForm() {
  const contactoForm = document.querySelector("#contacto-form");
  const formMensaje = document.querySelector("#form-mensaje");
  const btnSubmitContacto = document.querySelector("#btn-submit-contacto");
  if (!contactoForm || !formMensaje || !btnSubmitContacto) return;

  const sonidoExito = new Audio("audio/exito.mp3");
  const cotizacionPrevia = localStorage.getItem("cotizacion_talleres_monto");
  const txtArea = document.querySelector("#mensaje");

  if (cotizacionPrevia && cotizacionPrevia !== "0.00" && txtArea && !txtArea.value.trim()) {
    txtArea.value = `Hola, he cotizado $${cotizacionPrevia} USD en talleres desde la calculadora y deseo formalizar mi inscripción.`;
  }

  contactoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    btnSubmitContacto.disabled = true;
    const textoOriginal = btnSubmitContacto.textContent;
    btnSubmitContacto.textContent = "Enviando...";

    setTimeout(() => {
      const nombreInput = document.querySelector("#nombre");
      const emailInput = document.querySelector("#email");
      const mensajeInput = document.querySelector("#mensaje");

      const valorNombre = nombreInput ? nombreInput.value.trim() : "";
      const valorEmail = emailInput ? emailInput.value.trim() : "";
      const valorMensaje = mensajeInput ? mensajeInput.value.trim() : "";

      const esInvalido =
        valorNombre === "" ||
        valorEmail === "" ||
        !valorEmail.includes("@") ||
        valorMensaje === "";

      if (esInvalido) {
        formMensaje.classList.remove("exito");
        formMensaje.classList.add("error");
        formMensaje.textContent = '❌ Por favor, llena todos los campos e incluye un correo válido con "@".';
      } else {
        formMensaje.classList.remove("error");
        formMensaje.classList.add("exito");
        formMensaje.textContent = `¡Gracias, ${valorNombre}! Nos pondremos en contacto contigo a la brevedad.`;
        sonidoExito.play().catch(() => {});
        contactoForm.reset();
        localStorage.removeItem("cotizacion_talleres_monto");
      }

      btnSubmitContacto.disabled = false;
      btnSubmitContacto.textContent = textoOriginal;
    }, 800);
  });
}

/* ==========================================================
 * 9. MODAL DE DETALLE (BOOTSTRAP 5.3.8) + GRÁFICO (CHART.JS)
 * ========================================================== */
function initModalProducto() {
  const modalEl = document.getElementById("modalProducto");
  if (!modalEl) return;

  modalEl.addEventListener("show.bs.modal", (event) => {
    const trigger = event.relatedTarget;
    if (!trigger) return;
    const titulo = trigger.getAttribute("data-nombre") || "Taller";
    const descripcion = trigger.getAttribute("data-descripcion") || "Detalle del taller";

    const tituloEl = modalEl.querySelector("#modal-titulo");
    const textoEl = modalEl.querySelector("#modal-texto");
    if (tituloEl) tituloEl.textContent = titulo;
    if (textoEl) textoEl.textContent = descripcion;
  });
}

let graficoPreciosInstancia = null;

function renderGraficoPrecios(talleres) {
  const canvas = document.getElementById("grafico-precios");
  if (!canvas || typeof Chart === "undefined") return;

  const lista = Array.isArray(talleres) && talleres.length > 0 ? talleres : TALLERES_RESPALDO;
  const labels = lista.map((t) => t.nombre);
  const precios = lista.map((t) => Number(t.precio) || 0);

  if (graficoPreciosInstancia) {
    graficoPreciosInstancia.destroy();
  }

  graficoPreciosInstancia = new Chart(canvas.getContext("2d"), {
    type: "bar",
    data: {
      labels,
      datasets: [
        {
          label: "Precio (USD)",
          data: precios,
          backgroundColor: "rgba(217, 145, 152, 0.75)",
          borderColor: "#d99198",
          borderWidth: 1.5,
          borderRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      plugins: {
        legend: { display: true }
      },
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });
}

/* ==========================================================
 * 10. CATÁLOGO Y COTIZACIÓN CON VUE 3 (#app-talleres-vue)
 * ========================================================== */
function initVueTalleres() {
  const mountEl = document.getElementById("app-talleres-vue");
  if (!mountEl || typeof Vue === "undefined") {
    renderGraficoPrecios(TALLERES_RESPALDO);
    return;
  }

  const { createApp, ref, computed, onMounted } = Vue;

  createApp({
    setup() {
      const talleres = ref([]);
      const categoriaSeleccionada = ref("Todos");
      const cantidades = ref({});
      const errorCarga = ref("");

      const categorias = computed(() => {
        const setCats = new Set(["Todos"]);
        talleres.value.forEach((t) => {
          if (t.categoria) setCats.add(t.categoria);
        });
        return Array.from(setCats);
      });

      const talleresFiltrados = computed(() => {
        if (categoriaSeleccionada.value === "Todos") return talleres.value;
        return talleres.value.filter((t) => t.categoria === categoriaSeleccionada.value);
      });

      const totalAlumnos = computed(() => {
        return Object.values(cantidades.value).reduce((acc, cant) => {
          const n = Number(cant) || 0;
          return acc + (n > 0 ? n : 0);
        }, 0);
      });

      const totalCotizacion = computed(() => {
        return talleres.value.reduce((suma, t) => {
          const cant = Number(cantidades.value[t.id]) || 0;
          if (cant > 0) {
            return suma + Number(t.precio) * cant;
          }
          return suma;
        }, 0);
      });

      function alternarTaller(id) {
        if (cantidades.value[id] > 0) {
          delete cantidades.value[id];
        } else {
          cantidades.value[id] = 1;
        }
        localStorage.setItem("cotizacion_talleres_monto", totalCotizacion.value.toFixed(2));
      }

      function irAContactoConCotizacion() {
        localStorage.setItem("cotizacion_talleres_monto", totalCotizacion.value.toFixed(2));
        window.location.href = "contacto.html";
      }

      async function cargarTalleres() {
        try {
          const resp = await fetch("/api/menu");
          if (!resp.ok) throw new Error("Respuesta no válida de /api/menu");
          const data = await resp.json();
          const items = Array.isArray(data) ? data : data.talleres || data.menu || [];
          if (!items.length) throw new Error("Lista vacía");
          talleres.value = items;
          errorCarga.value = "";
        } catch (_) {
          // Modo local / sin servidor Node: carga catálogo base sin bloquear la vista
          talleres.value = TALLERES_RESPALDO;
          errorCarga.value = "";
        }
        renderGraficoPrecios(talleres.value);
      }

      onMounted(cargarTalleres);

      return {
        talleres,
        categorias,
        categoriaSeleccionada,
        cantidades,
        errorCarga,
        talleresFiltrados,
        totalAlumnos,
        totalCotizacion,
        alternarTaller,
        irAContactoConCotizacion
      };
    }
  }).mount("#app-talleres-vue");
}

/* ==========================================================
 * 11. ARRANQUE GENERAL DE LA APLICACIÓN
 * ========================================================== */
document.addEventListener("DOMContentLoaded", () => {
  applyStoredTheme();
  applyStoredLanguage();
  checkSession();
  initMultimediaControls();
  initContactForm();
  initModalProducto();
  cargarPreguntaTrivia();
  initVueTalleres();

  document.querySelectorAll("button, .animated-btn").forEach((btn) => {
    btn.addEventListener("click", playClickSound);
  });
});