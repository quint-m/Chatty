const socket = io("ws://localhost:3000");

function appendMessage(message, isMe) {
    const messagesElement = document.getElementById('chat-box');
    const chatDiv = document.createElement('div');
    chatDiv.className = isMe ? 'chat chat-end' : 'chat chat-start';

    const bubbleDiv = document.createElement('div');
    bubbleDiv.className = isMe ? 'chat-bubble bg-sky-600 text-white' : 'chat-bubble bg-gray-300 text-gray-800';
    bubbleDiv.textContent = message;

    chatDiv.appendChild(bubbleDiv);
    messagesElement.appendChild(chatDiv);
}

socket.on('connect', () => {
    console.log('Connected to server with ID:', socket.id);

    const statusElement = document.getElementById('status');
    if (statusElement) {
        statusElement.textContent = 'Status: Connected';
    }
});

socket.on('message', (message, id) => {
    console.log('New message:', message, 'from client ID:', id);

    const messagesElement = document.getElementById('chat-box');
    if (messagesElement) {
        const isMe = id === socket.id;
        appendMessage(message, isMe);
    }
});

socket.on('disconnect', () => {
    console.log('Disconnected from server');
});

document.getElementById('sendButton').addEventListener('click', () => {
    const messageInput = document.getElementById('messageInput');
    const message = messageInput.value;
    if (message) {
        socket.emit('message', message);
        appendMessage(message, true);
        messageInput.value = '';
    }
});