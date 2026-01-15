const express = require('express');
const cors = require('cors');
const http = require('http');
const { Server } = require('socket.io');
const menuData = require('./data/menu');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*", // Allow all for dev
    methods: ["GET", "POST"]
  }
});

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 3001;

// API Endpoints
app.get('/api/menu', (req, res) => {
  res.json(menuData);
});

// Chat Mock Logic
io.on('connection', (socket) => {
  console.log('User connected', socket.id);

  socket.on('send_message', (data) => {
    // Simulate auto-reply after 1 second
    setTimeout(() => {
      let reply = "¡Gracias por contactarnos! En breve un mesero virtual te atenderá.";
      if (data.message.toLowerCase().includes('horario')) {
        reply = "Estamos abiertos todos los días de 11:00 AM a 10:00 PM.";
      } else if (data.message.toLowerCase().includes('reserva')) {
        reply = "Para reservaciones, por favor llámanos o deja tu nombre y número.";
      } else if (data.message.toLowerCase().includes('cascos')) {
        reply = "¡Los Cascos de Mula son nuestra especialidad! Frescos y deliciosos.";
      }
      
      socket.emit('receive_message', {
        id: Date.now(),
        text: reply,
        sender: 'bot'
      });
    }, 1000);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected', socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`Backend running on port ${PORT}`);
});
