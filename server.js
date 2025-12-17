const express = require('express');
const path = require('path');
const app = express();
const PORT = 3000;

// Middleware para parsear JSON
app.use(express.json());
app.use(express.static('public'));

// Base de conocimiento del chatbot
const respuestas = {
  'hola': ['¡Hola! ¿Cómo estás?', '¡Hey! ¿En qué puedo ayudarte?', '¡Hola! Bienvenido'],
  'como estas': ['¡Estoy genial! ¿Y tú?', 'Todo bien por aquí, gracias por preguntar', 'De maravilla, ¿cómo te va a ti?'],
  'adios': ['¡Hasta luego!', 'Nos vemos, cuídate', '¡Chao! Vuelve pronto'],
  'ayuda': ['Puedo responder preguntas básicas. Pregúntame lo que quieras', 'Estoy aquí para ayudarte. ¿Qué necesitas?'],
  'quien eres': ['Soy un chatbot creado para ayudarte', 'Soy tu asistente virtual', 'Un bot amigable a tu servicio'],
  'gracias': ['¡De nada!', 'Para eso estoy aquí', '¡Un placer ayudarte!'],
  'nombre': ['Puedes llamarme Bot', 'Soy el Bot del sistema', 'Mi nombre es ChatBot'],
};

// Función para encontrar la mejor respuesta
function obtenerRespuesta(mensaje) {
  mensaje = mensaje.toLowerCase().trim();

  // Buscar coincidencia exacta o parcial
  for (let [keyword, responses] of Object.entries(respuestas)) {
    if (mensaje.includes(keyword)) {
      return responses[Math.floor(Math.random() * responses.length)];
    }
  }

  // Respuestas por defecto
  const respuestasDefault = [
    'Interesante... cuéntame más',
    'No estoy seguro de entender, ¿puedes reformular?',
    'Hmm, eso es algo en lo que debo pensar',
    '¿Podrías darme más detalles?',
    'No tengo una respuesta para eso aún, pero estoy aprendiendo'
  ];

  return respuestasDefault[Math.floor(Math.random() * respuestasDefault.length)];
}

// Endpoint para recibir mensajes
app.post('/chat', (req, res) => {
  const mensajeUsuario = req.body.mensaje;

  if (!mensajeUsuario) {
    return res.status(400).json({ error: 'Mensaje vacío' });
  }

  const respuesta = obtenerRespuesta(mensajeUsuario);

  res.json({ respuesta });
});

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`🤖 Chatbot corriendo en http://localhost:${PORT}`);
});
