import express from 'express';
import { createServer } from 'node:http';
import { Server } from 'socket.io';

const http = createServer();
const io = new Server(http, {
	cors: { origin: "*" }
});

io.on('connection', (socket) => {
	io.emit("message", "A new client connected", socket.id);
	console.log('a user connected:', socket.id);

	socket.on('message', (text) => {
		console.log('message from', socket.id, ':', text);
        socket.broadcast.emit("message", text, socket.id);
    });
});

http.listen(3000, () => console.log('server is listening on port 3000'));
