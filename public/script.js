const chatMessages = document.getElementById('chatMessages');
const userInput = document.getElementById('userInput');
const sendButton = document.getElementById('sendButton');

// Función para obtener hora actual
function obtenerHora() {
    const now = new Date();
    return now.toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' });
}

// Función para agregar mensaje al chat
function agregarMensaje(texto, esUsuario = false) {
    const messageDiv = document.createElement('div');
    messageDiv.className = esUsuario ? 'message user-message' : 'message bot-message';

    const bubble = document.createElement('div');
    bubble.className = 'message-bubble';
    bubble.textContent = texto;

    const time = document.createElement('div');
    time.className = 'message-time';
    time.textContent = obtenerHora();

    messageDiv.appendChild(bubble);
    messageDiv.appendChild(time);
    chatMessages.appendChild(messageDiv);

    // Scroll automático al último mensaje
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para mostrar indicador de escritura
function mostrarEscribiendo() {
    const typingDiv = document.createElement('div');
    typingDiv.className = 'message bot-message';
    typingDiv.id = 'typing-indicator';

    const typingBubble = document.createElement('div');
    typingBubble.className = 'typing-indicator';
    typingBubble.innerHTML = '<span></span><span></span><span></span>';

    typingDiv.appendChild(typingBubble);
    chatMessages.appendChild(typingDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

// Función para quitar indicador de escritura
function quitarEscribiendo() {
    const typingIndicator = document.getElementById('typing-indicator');
    if (typingIndicator) {
        typingIndicator.remove();
    }
}

// Función para enviar mensaje
async function enviarMensaje() {
    const mensaje = userInput.value.trim();

    if (mensaje === '') return;

    // Agregar mensaje del usuario
    agregarMensaje(mensaje, true);
    userInput.value = '';

    // Mostrar que el bot está escribiendo
    mostrarEscribiendo();

    try {
        // Enviar mensaje al servidor
        const response = await fetch('/chat', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ mensaje })
        });

        const data = await response.json();

        // Simular un pequeño delay para que se vea más natural
        setTimeout(() => {
            quitarEscribiendo();
            agregarMensaje(data.respuesta);
        }, 500 + Math.random() * 1000);

    } catch (error) {
        quitarEscribiendo();
        agregarMensaje('Ups, hubo un error. Intenta de nuevo.');
        console.error('Error:', error);
    }
}

// Event listeners
sendButton.addEventListener('click', enviarMensaje);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        enviarMensaje();
    }
});

// Focus automático en el input al cargar
userInput.focus();
