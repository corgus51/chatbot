# 🤖 ChatBot - Tu Asistente Virtual

Un chatbot web moderno y funcional creado con Node.js y Express.

## 🚀 Cómo usar (súper fácil)

### 1. Instalar dependencias (solo la primera vez)
```bash
npm install
```

### 2. Iniciar el chatbot
```bash
npm start
```

### 3. Abrir en el navegador
Abre tu navegador y ve a: **http://localhost:3000**

¡Y listo! Ya puedes chatear con el bot.

## 💡 Qué puedes preguntarle

El bot responde a:
- Saludos: "hola", "hey"
- Despedidas: "adiós", "chao"
- Preguntas sobre él: "¿quién eres?", "¿cuál es tu nombre?"
- Agradecimientos: "gracias"
- Ayuda: "ayuda"
- Y más...

## 📁 Estructura del proyecto

```
chatbot/
├── server.js          # Servidor backend
├── package.json       # Dependencias
├── public/
│   ├── index.html    # Interfaz del chat
│   ├── style.css     # Estilos bonitos
│   └── script.js     # Lógica del frontend
└── README.md         # Este archivo
```

## 🛠️ Tecnologías usadas

- **Node.js** - Motor de JavaScript
- **Express** - Framework web
- **HTML/CSS/JavaScript** - Frontend

## 📝 Cómo agregar más respuestas

Abre `server.js` y edita el objeto `respuestas` para agregar nuevas palabras clave y respuestas.