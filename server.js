const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server);

//Criar um middleware para usar arquivos estáticos
app.use(express.static('public'));

//Socket.io
io.on('connection', (socket) => {
    console.log(`Cliente conectado: ${socket.id}`);

    //Entrar em uma sala
    socket.on('entrarSala', (nomeSala) => {
        socket.join(nomeSala);
        console.log(`${socket.id} entrou na sala ${nomeSala}`);

        //Notificar os membros da sala que um novo cliente entrou
        socket.to(nomeSala).emit('mensagem', `${socket.id} entrou nesta sala ${nomeSala}`);
    });

    //Receber mensagens da sala
    socket.on('mensagemSala', ({ sala, msg }) => {
        io.to(sala).emit('mensagem', `[${sala}][${socket.id}]: ${msg}`);
    });

    //Desconexão
    socket.on('disconnect', () => {
        console.log(`Cliente desconectado: ${socket.id}`);
    });
});


//Subir o servidor
server.listen(3000, () => {
    console.log(`Servidor rodando em http://localhost:3000 ...`);
});