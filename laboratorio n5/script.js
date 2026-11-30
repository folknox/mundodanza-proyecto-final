/**
 * ==========================================================
 * 1. GESTIÓN DE SESIÓN (PERSISTENCIA Y LOGOUT)
 * ==========================================================
 */
function checkSession() {
  const isLoggedIn = localStorage.getItem("isLoggedIn");
  const regSection = document.getElementById("register-section");
  const mainContent = document.getElementById("main-content");
  const logoutBtn = document.getElementById("btn-logout");

  if (isLoggedIn === "true") {
    if (regSection) regSection.style.display = "none";
    if (mainContent) mainContent.style.display = "block";
    if (logoutBtn) logoutBtn.style.display = "inline-block";
  } else {
    if (regSection) regSection.style.display = "block";
    if (mainContent) mainContent.style.display = "none";
    if (logoutBtn) logoutBtn.style.display = "none";
  }
}

function handleRegister(event) {
  event.preventDefault();
  localStorage.setItem("isLoggedIn", "true");
  checkSession();
}

function logout() {
  localStorage.removeItem("isLoggedIn");
  window.location.reload();
}

/**
 * ==========================================================
 * 2. MODO OSCURO / MODO CLARO PERSISTENTE
 * ==========================================================
 */
function applyStoredTheme() {
  const storedTheme = localStorage.getItem("theme");
  const btn = document.getElementById("themeToggle");

  if (storedTheme === "dark") {
    document.body.classList.add("dark-mode");
    if (btn) btn.textContent = "☀️ Light";
  } else {
    document.body.classList.remove("dark-mode");
    if (btn) btn.textContent = "🌙 Dark";
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark-mode");
  const isDark = document.body.classList.contains("dark-mode");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  
  const btn = document.getElementById("themeToggle");
  if (btn) {
    btn.textContent = isDark ? "☀️ Light" : "🌙 Dark";
  }
}

/**
 * ==========================================================
 * 3. DICCIONARIO Y SISTEMA DE TRADUCCIÓN COMPLETO
 * ==========================================================
 */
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
    dance_hero_title: "le forum de discussion de Danse et Tradition",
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

function applyStoredLanguage() {
  const storedLang = localStorage.getItem("selectedLang") || "es";
  const langSelect = document.getElementById("languageSelect");
  if (langSelect) langSelect.value = storedLang;
  changeLanguage(storedLang);
}

function changeLanguage(lang) {
  localStorage.setItem("selectedLang", lang);
  const selectedTrans = translations[lang] || translations['es'];

  // Traducir texto dentro de elementos con data-key
  document.querySelectorAll("[data-key]").forEach(el => {
    const key = el.getAttribute("data-key");
    if (selectedTrans[key]) {
      if (el.tagName === "INPUT" && el.type === "submit") {
        el.value = selectedTrans[key];
      } else {
        el.textContent = selectedTrans[key];
      }
    }
  });

  // Traducir placeholders de inputs y textareas
  document.querySelectorAll("[data-key-ph]").forEach(el => {
    const key = el.getAttribute("data-key-ph");
    if (selectedTrans[key]) {
      el.placeholder = selectedTrans[key];
    }
  });
}

/**
 * ==========================================================
 * 4. REPRODUCTOR DE AUDIO REAL
 * ==========================================================
 */
function playAudioBeat(audioFile, beatName) {
  const player = document.getElementById('audio-player') || document.getElementById('dance-audio-player');
  const status = document.getElementById('audio-status');
  const stopBtn = document.getElementById('btn-stop-audio');

  if (!player) return;

  player.src = audioFile;
  player.play().then(() => {
    if (status) status.textContent = `▶ Reproduciendo: "${beatName}" 🎶`;
    if (stopBtn) stopBtn.style.display = 'inline-block';
  }).catch(error => {
    if (status) status.textContent = `⚠️ Agrega el archivo "${audioFile}" en la carpeta del proyecto.`;
    console.warn("Error reproduciendo audio:", error);
  });

  player.onended = () => {
    if (status) status.textContent = `⏹ Transmisión finalizada.`;
    if (stopBtn) stopBtn.style.display = 'none';
  };
}

function stopAudioBeat() {
  const player = document.getElementById('audio-player') || document.getElementById('dance-audio-player');
  const status = document.getElementById('audio-status');
  const stopBtn = document.getElementById('btn-stop-audio');

  if (player) {
    player.pause();
    player.currentTime = 0;
  }
  if (status) status.textContent = "⏹ Reproducción detenida.";
  if (stopBtn) stopBtn.style.display = 'none';
}

/**
 * ==========================================================
 * 5. REPRODUCTOR DE VIDEO INTERACTIVO
 * ==========================================================
 */
function changeDanceVideo(url, title) {
  const iframe = document.getElementById("dance-video-frame");
  const titleEl = document.getElementById("video-title");
  if (iframe) iframe.src = url;
  if (titleEl) titleEl.textContent = `Reproduciendo: ${title}`;
}

/**
 * ==========================================================
 * 6. TRIVIA INTERACTIVA (FOLKLORE Y BALLET)
 * ==========================================================
 */
const quizQuestions = [
  {
    question: "1. ¿Cuál es la prenda emblemática de la indumentaria femenina panameña?",
    options: ["A) Mantilla Española", "B) La Pollera de Gala", "C) Quipao Oriental"],
    correctIndex: 1,
    category: "Folklore Panameño 🇵🇦"
  },
  {
    question: "2. En ballet clásico, ¿cómo se llama la posición elevada sobre las puntas de los pies?",
    options: ["A) Relevé / En Pointe", "B) Arabesque", "C) Plié"],
    correctIndex: 0,
    category: "Ballet Clásico 🩰"
  },
  {
    question: "3. ¿Qué adornos para la cabeza en el folklore panameño imitan flores e insectos con escamas o perlas?",
    options: ["A) Peinetones", "B) Tembleques", "C) Tapahuesos"],
    correctIndex: 1,
    category: "Folklore Panameño 🇵🇦"
  },
  {
    question: "4. ¿Cuál es la famosa obra de ballet que cuenta la historia de Odette y Odile?",
    options: ["A) El Cascanueces", "B) Giselle", "C) El Lago de los Cisnes"],
    correctIndex: 2,
    category: "Ballet Clásico 🩰"
  }
];

let currentQuestionIndex = 0;

function loadQuizQuestion() {
  const qData = quizQuestions[currentQuestionIndex];
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");

  if (!questionEl || !optionsEl) return;

  feedbackEl.textContent = "";
  optionsEl.innerHTML = "";

  questionEl.innerHTML = `<span style="font-size:0.8rem; color: var(--color-secundario); display:block; text-transform:uppercase; margin-bottom: 0.3rem;">${qData.category}</span>${qData.question}`;

  qData.options.forEach((optText, index) => {
    const btn = document.createElement("button");
    btn.className = "quiz-btn";
    btn.textContent = optText;
    btn.onclick = () => checkQuizAnswer(index, btn);
    optionsEl.appendChild(btn);
  });
}

function checkQuizAnswer(selectedIndex, selectedBtn) {
  const qData = quizQuestions[currentQuestionIndex];
  const feedback = document.getElementById("quiz-feedback");
  const allButtons = document.querySelectorAll(".quiz-btn");

  allButtons.forEach(btn => btn.style.pointerEvents = "none");

  if (selectedIndex === qData.correctIndex) {
    selectedBtn.style.background = "#6F8F6B";
    selectedBtn.style.color = "#ffffff";
    feedback.textContent = "🎉 ¡Correcto! Excelente conocimiento cultural.";
    feedback.style.color = "#6F8F6B";
    triggerConfetti();
  } else {
    selectedBtn.style.background = "#F2A7A0";
    selectedBtn.style.color = "#ffffff";
    allButtons[qData.correctIndex].style.background = "#6F8F6B";
    allButtons[qData.correctIndex].style.color = "#ffffff";
    feedback.textContent = `😢 ¡Ups! Incorrecto. La opción correcta era: "${qData.options[qData.correctIndex]}".`;
    feedback.style.color = "#D99198";
  }

  setTimeout(() => {
    currentQuestionIndex = (currentQuestionIndex + 1) % quizQuestions.length;
    loadQuizQuestion();
  }, 3500);
}

function triggerConfetti() {
  const count = 35;
  for (let i = 0; i < count; i++) {
    const confetti = document.createElement("div");
    confetti.className = "confetti-piece";
    const colors = ["#E6A93A", "#F2A7A0", "#6F8F6B", "#F7D6D1"];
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

/**
 * ==========================================================
 * 7. PHOTO DUMP Y COMENTARIOS EDITABLES
 * ==========================================================
 */
function addNewPhotoDump(event) {
  const file = event.target.files[0];
  const container = document.getElementById("dump-container");

  if (file && container) {
    const reader = new FileReader();
    reader.onload = function(e) {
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
}

function addInteractivePhoto(event) {
  const file = event.target.files[0];
  const container = document.getElementById("interactive-dump-container");

  if (file && container) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const card = document.createElement("div");
      card.className = "polaroid-card";

      card.innerHTML = `
        <img src="${e.target.result}" alt="Foto del usuario">
        <p contenteditable="true" title="Haz clic para editar" style="outline: none; border-bottom: 1px dashed #ccc; cursor: pointer;">
          Aporte de la Comunidad ✨ (Clic para editar)
        </p>
        <div class="comments-section">
          <div class="comments-list"></div>
          <form onsubmit="addComment(event, this)" class="comment-form">
            <input type="text" data-key-ph="ph_comment" placeholder="Escribe un comentario..." required>
            <button type="submit">💬</button>
          </form>
        </div>
      `;
      container.prepend(card);
      applyStoredLanguage();
    };
    reader.readAsDataURL(file);
  }
}

function addComment(event, form) {
  event.preventDefault();
  const input = form.querySelector("input");
  const list = form.previousElementSibling;
  
  if (input.value.trim() !== "") {
    const p = document.createElement("p");
    p.className = "comment-item";
    p.innerHTML = `<strong>Tú:</strong> ${input.value}`;
    list.appendChild(p);
    input.value = "";
    list.scrollTop = list.scrollHeight;
  }
}

/**
 * ==========================================================
 * 8. CARRUSEL
 * ==========================================================
 */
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

  if (activeIndex !== -1) {
    let newIndex = activeIndex + direction;
    if (newIndex < 0) newIndex = items.length - 1;
    if (newIndex >= items.length) newIndex = 0;
    items[newIndex].classList.add("active");
  }
}

/**
 * ==========================================================
 * INICIALIZACIÓN
 * ==========================================================
 */
document.addEventListener("DOMContentLoaded", () => {
  checkSession();
  applyStoredTheme();
  applyStoredLanguage();
  loadQuizQuestion();
});
/**
 * ==========================================================
 * INF 122 Programación Web I
 * LABORATORIOS 1 A 6 COMPLETO Y CORREGIDO
 * Estudiante: Abdiel Quirós
 * ==========================================================
 */

// ----------------------------------------------------------
// REPRODUCTOR SINTETIZADO DE SONIDO EN BOTONES (WEB AUDIO API)
// ----------------------------------------------------------
function playClickSound() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = 'sine';
    osc.frequency.setValueAtTime(600, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(200, ctx.currentTime + 0.08);

    gain.gain.setValueAtTime(0.12, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.08);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    osc.stop(ctx.currentTime + 0.08);
  } catch (e) {
    // Silencioso si el navegador bloquea
  }
}

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('button, .animated-btn').forEach(btn => {
    btn.addEventListener('click', playClickSound);
  });
});


// ----------------------------------------------------------
// PERSISTENCIA FIJA DE MODO OSCURO (EN TODAS LAS PÁGINAS)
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
// PARTE A (LAB 6): MENÚ HAMBURGUESA RESPONSIVE WITH TOGGLE
// ----------------------------------------------------------
const botonMenu = document.querySelector('#btn-hamburger');
const navLista = document.querySelector('#nav-menu');

if (botonMenu && navLista) {
  botonMenu.addEventListener('click', () => {
    navLista.classList.toggle('activo');
  });
}


// ----------------------------------------------------------
// ANIMACIÓN INTERACTIVA DE PUERTA Y OSITO (INGRESO Y SALIDA)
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
  const nombre = document.querySelector('#reg-nombre').value;
  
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
// CONTROL INTERACTIVO DE VIDEO HERO (INDEX)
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


// ----------------------------------------------------------
// PARTE C (LAB 6): CONTROL DE VIDEO EN NOSOTROS.HTML
// ----------------------------------------------------------
const videoNosotros = document.querySelector('#hero-video.mp4');
const btnVideoNosotros = document.querySelector('#btn-hero-video.mp4');

if (videoNosotros && btnVideoNosotros) {
  btnVideoNosotros.addEventListener('click', () => {
    if (videoNosotros.paused) {
      videoNosotros.play().then(() => {
        btnVideoNosotros.textContent = '⏸ Pausar Video';
      }).catch(e => {
        console.log("Carga diferida o archivo en reproducción.");
      });
    } else {
      videoNosotros.pause();
      btnVideoNosotros.textContent = '▶ Reproducir Video';
    }
  });
}


// ----------------------------------------------------------
// PARTE D (LAB 6): AUDIO DE FONDO CON LOOP Y SIN AUTOPLAY
// ----------------------------------------------------------
const audioFondo = document.querySelector('#audio-fondo');
const btnAudioFondo = document.querySelector('#btn-audio-fondo');

if (audioFondo && btnAudioFondo) {
  btnAudioFondo.addEventListener('click', () => {
    if (audioFondo.paused) {
      audioFondo.play().then(() => {
        btnAudioFondo.textContent = '⏸ Pausar Música de Fondo';
      }).catch(err => {
        alert("Asegúrate de que el archivo 'Jhonathan Chávez - Luna (Video Oficial).mp3' esté en la carpeta raíz.");
      });
    } else {
      audioFondo.pause();
      btnAudioFondo.textContent = '▶ Reproducir Música de Fondo';
    }
  });
}


// ----------------------------------------------------------
// PARTE E (LAB 6): DIBUJO DENTRO DEL CANVAS (#canvas-sello)
// ----------------------------------------------------------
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
// TALLERES DINÁMICOS Y CALCULADORA COMPLETA
// ----------------------------------------------------------
const talleresEspeciales = [
  { id: "t1", nombre: "Curso de Ejecución de Mejoranera", categoria: "Folklore", precio: 15.00, imagen: "festival_de_guarare_1.jpg" },
  { id: "t2", nombre: "Taller de Confección de Tembleques", categoria: "Folklore", precio: 75.00, imagen: "tembleques.jpg" },
  { id: "t3", nombre: "Masterclass: Técnica de Puntas en Ballet", categoria: "Ballet", precio: 85.00, imagen: "zapatillas de ballet.jpg" },
  { id: "t4", nombre: "Iniciación al Ballet para Adultos", categoria: "Ballet", precio: 85.00, imagen: "ballet adultos.jpg" },
  { id: "t5", nombre: "Curso de confección de pollera de labor", categoria: "Folklore", precio: 200.00, imagen: "bordado de pollera.jpg" },
  { id: "t6", nombre: "Acondicionamiento y Variaciones Clásicas", categoria: "Ballet", precio: 38.00, imagen: "ensayo lago de los cisnes.jpg" }
];

let seleccionTalleres = {};

const contenedorMenu = document.querySelector('#contenedor-menu');

if (contenedorMenu) {
  contenedorMenu.innerHTML = '';
  talleresEspeciales.forEach((taller) => {
    const card = document.createElement('div');
    card.className = 'taller-card';
    card.id = `card-${taller.id}`;

    card.innerHTML = `
      <div>
        <img src="${taller.imagen}" alt="${taller.nombre}">
        <span style="font-size:0.75rem; text-transform:uppercase; color:var(--color-secundario); font-weight:bold;">${taller.categoria}</span>
        <h4 style="margin: 0.3rem 0; font-size: 1rem; color: var(--color-texto);">${taller.nombre}</h4>
        <p style="font-weight: bold; color: var(--color-secundario); margin: 0.4rem 0;">Precio: $${taller.precio.toFixed(2)}</p>
      </div>
      <div style="margin-top: 0.8rem; display: flex; flex-direction: column; gap: 0.5rem;">
        <button class="btn-submit animated-btn btn-toggle-taller" onclick="toggleSeleccionTaller('${taller.id}')" style="padding: 0.5rem;">
          📌 Seleccionar Taller
        </button>
        <div class="div-cantidad" id="cant-box-${taller.id}" style="display: none; align-items: center; justify-content: space-between;">
          <label style="font-size: 0.85rem;">Alumnos:</label>
          <input type="number" min="1" value="1" style="width: 65px; padding: 0.3rem; border-radius: 6px; border: 1px solid var(--color-borde);" onchange="actualizarCantidad('${taller.id}', this.value)">
        </div>
      </div>
    `;

    contenedorMenu.appendChild(card);
  });
}

function toggleSeleccionTaller(idTaller) {
  const cardBox = document.getElementById(`card-${idTaller}`);
  const cantBox = document.getElementById(`cant-box-${idTaller}`);

  if (seleccionTalleres[idTaller]) {
    delete seleccionTalleres[idTaller];
    if (cantBox) cantBox.style.display = 'none';
    if (cardBox) cardBox.style.borderColor = 'var(--color-borde)';
  } else {
    seleccionTalleres[idTaller] = 1;
    if (cantBox) cantBox.style.display = 'flex';
    if (cardBox) cardBox.style.borderColor = 'var(--color-primario)';
  }
  recalcularTotal();
}

function actualizarCantidad(idTaller, cantidad) {
  const cantNum = parseInt(cantidad) || 1;
  if (seleccionTalleres[idTaller]) {
    seleccionTalleres[idTaller] = cantNum;
  }
  recalcularTotal();
}

function recalcularTotal() {
  const listaElem = document.querySelector('#lista-talleres-seleccionados');
  const totalElem = document.querySelector('#monto-total-calc');
  const btnContacto = document.querySelector('#btn-ir-contacto');

  if (!listaElem || !totalElem) return;

  listaElem.innerHTML = '';
  let totalAcumulado = 0;
  let itemsContador = 0;

  for (const id in seleccionTalleres) {
    const taller = talleresEspeciales.find(t => t.id === id);
    const cantidad = seleccionTalleres[id];
    const subtotal = taller.precio * cantidad;
    totalAcumulado += subtotal;
    itemsContador++;

    const li = document.createElement('li');
    li.style.marginBottom = '0.4rem';
    li.style.fontSize = '0.9rem';
    li.innerHTML = `<strong>${taller.nombre}</strong> (${cantidad} persona/s) - $${subtotal.toFixed(2)} USD`;
    listaElem.appendChild(li);
  }

  if (itemsContador === 0) {
    listaElem.innerHTML = '<li style="color: #777; font-style: italic;">No has seleccionado ningún taller aún. Haz clic en "Seleccionar Taller".</li>';
    if (btnContacto) btnContacto.style.display = 'none';
  } else {
    if (btnContacto) btnContacto.style.display = 'block';
  }

  totalElem.textContent = `$${totalAcumulado.toFixed(2)} USD`;
  localStorage.setItem('cotizacion_talleres_monto', totalAcumulado.toFixed(2));
}

function irAContacto() {
  window.location.href = 'contacto.html';
}


// ----------------------------------------------------------
// PARTE B (LAB 6): FORMULARIO CON ESTADO DE CARGA Y SONIDO
// ----------------------------------------------------------
const contactoForm = document.querySelector('#contacto-form');
const formMensaje = document.querySelector('#form-mensaje');
const btnSubmitContacto = document.querySelector('#btn-submit-contacto');

const sonidoExito = new Audio('audio/exito.mp3');

if (contactoForm && formMensaje && btnSubmitContacto) {
  
  const cotizacionPrevia = localStorage.getItem('cotizacion_talleres_monto');
  if (cotizacionPrevia && cotizacionPrevia !== '0.00') {
    const txtArea = document.querySelector('#mensaje');
    if (txtArea) {
      txtArea.value = `Hola, he cotizado $${cotizacionPrevia} USD en talleres desde la calculadora y deseo formalizar mi inscripción.`;
    }
  }

  contactoForm.addEventListener('submit', (event) => {
    event.preventDefault();

    btnSubmitContacto.disabled = true;
    const textoOriginal = btnSubmitContacto.textContent;
    btnSubmitContacto.textContent = 'Enviando...';

    setTimeout(() => {
      const nombreInput = document.querySelector('#nombre');
      const emailInput = document.querySelector('#email');
      const mensajeInput = document.querySelector('#mensaje');

      const valorNombre = nombreInput ? nombreInput.value.trim() : '';
      const valorEmail = emailInput ? emailInput.value.trim() : '';
      const valorMensaje = mensajeInput ? mensajeInput.value.trim() : '';

      const esInvalido = valorNombre === '' || valorEmail === '' || !valorEmail.includes('@') || valorMensaje === '';

      if (esInvalido) {
        formMensaje.classList.remove('exito');
        formMensaje.classList.add('error');
        formMensaje.textContent = '❌ Por favor, llena todos los campos e incluye un correo válido con "@".';
      } else {
        formMensaje.classList.remove('error');
        formMensaje.classList.add('exito');
        formMensaje.textContent = `¡Gracias, ${valorNombre}! Nos pondremos en contacto contigo a la brevedad.`;

        sonidoExito.play().catch(e => console.log("Sonido reproducido en envío exitoso."));
        contactoForm.reset();
        localStorage.removeItem('cotizacion_talleres_monto');
      }

      btnSubmitContacto.disabled = false;
      btnSubmitContacto.textContent = textoOriginal;
    }, 800);
  });
}


// ----------------------------------------------------------
// REPRODUCTOR AUDIO PAD Y VIDEO YOUTUBE
// ----------------------------------------------------------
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
    }).catch(e => {
      if (audioStatus) audioStatus.textContent = `⚠️ Coloca el archivo "${archivoMp3}" en la carpeta raíz.`;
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


// ----------------------------------------------------------
// TRIVIA CULTURAL Y COMENTARIOS EN FILAS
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
    btn.className = 'audio-pad-btn animated-btn';
    btn.style.textAlign = 'left';
    btn.textContent = `${index + 1}. ${opcion}`;
    btn.onclick = () => verificarRespuestaTrivia(index);
    elemOpciones.appendChild(btn);
  });
}

function verificarRespuestaTrivia(opcionSeleccionada) {
  const dataActual = bancoPreguntasTrivia[indiceTriviaActual];
  const elemFeedback = document.getElementById('quiz-feedback');

  if (opcionSeleccionada === dataActual.correcta) {
    elemFeedback.textContent = "🎉 ¡Correcto! Excelente conocimiento cultural.";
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
            Nueva foto agregada (Clic para editar pie)
          </p>
          <div class="comments-section">
            <div class="comments-list">
              <p class="comment-item"><strong>MundoDanza:</strong> ¡Excelente aporte a la comunidad!</p>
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
}