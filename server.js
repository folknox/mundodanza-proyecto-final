const express = require('express');
const path = require('path');

const app = express();
const PUERTO = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Catálogo de talleres y productos de MundoDanza (GET /api/menu)
const productos = [
  {
    id: 1,
    nombre: 'Curso de Ejecución de Mejoranera',
    descripcion: 'Aprende el rasgueo tradicional y los torrentes folclóricos panameños.',
    precio: 25.00,
    categoria: 'Folklore',
    imagen: 'cumbia.png'
  },
  {
    id: 2,
    nombre: 'Taller de Confección de Tembleques',
    descripcion: 'Elaboración artesanal de tocados tradicionales con escamas, perlas y mostacilla.',
    precio: 35.00,
    categoria: 'Folklore',
    imagen: 'cumbia.png'
  },
  {
    id: 3,
    nombre: 'Masterclass: Técnica de Puntas en Ballet',
    descripcion: 'Trabajo en barra y centro enfocado en alineación, fuerza de pie y equilibrio.',
    precio: 85.00,
    categoria: 'Ballet',
    imagen: 'zapatillas de ballet.jpg'
  },
  {
    id: 4,
    nombre: 'Iniciación al Ballet para Adultos',
    descripcion: 'Posiciones básicas, postura y musicalidad clásica en un ambiente acogedor.',
    precio: 28.00,
    categoria: 'Ballet',
    imagen: 'zapatillas de ballet.jpg'
  },
  {
    id: 5,
    nombre: 'Perfeccionamiento de Pollerón y Garbo',
    descripcion: 'Práctica de porte, paseo, cadencia y expresión escénica en el folklore.',
    precio: 32.00,
    categoria: 'Folklore',
    imagen: 'gala de pollera.avif'
  },
  {
    id: 6,
    nombre: 'Acondicionamiento y Variaciones Clásicas',
    descripcion: 'Preparación física, flexibilidad y repertorio clásico para escena.',
    precio: 38.00,
    categoria: 'Ballet',
    imagen: 'ensayo folklorico.jpeg'
  }
];

const mensajesRecibidos = [];

app.get('/api/menu', (req, res) => {
  res.json(productos);
});

app.post('/api/contacto', (req, res) => {
  const { nombre, correo, mensaje } = req.body;

  if (!nombre || !nombre.trim() || !correo || !correo.trim() || !correo.includes('@') || !mensaje || !mensaje.trim()) {
    return res.status(400).json({
      error: 'Por favor completa nombre, un correo válido con "@" y tu mensaje.'
    });
  }

  const nuevoMensaje = {
    id: mensajesRecibidos.length + 1,
    nombre: nombre.trim(),
    correo: correo.trim(),
    mensaje: mensaje.trim(),
    fecha: new Date().toISOString()
  };

  mensajesRecibidos.push(nuevoMensaje);
  console.log('📩 Nuevo mensaje de contacto recibido:', nuevoMensaje);

  return res.status(201).json({
    texto: `¡Gracias, ${nuevoMensaje.nombre}! Tu mensaje fue recibido correctamente por MundoDanza.`
  });
});

app.get('/api/mensajes', (req, res) => {
  res.json(mensajesRecibidos);
});

app.listen(PUERTO, () => {
  console.log(`Servidor listo en http://localhost:${PUERTO}`);
});