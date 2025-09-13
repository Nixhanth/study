import http from 'http';
import express from 'express';
import { Server } from 'socket.io';
import cors from 'cors';

const app = express();

app.use(cors);
const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: 'http://localhost:5173',
        methods: ['GET', 'POST'],
    },
});

io.on('connection' , (socket) => {
    console.log('New Connection');
    socket.on('chat message', (msg) => {
        io.emit('chat message', msg); 
    });
})

server.listen(3000,()=> console.log('server running on 3000'));
