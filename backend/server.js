const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const { saveOrder, getOrders } = require('./db');
const server = http.createServer(app);

const io = new Server(server, {
  cors: { origin: '*' }
});

app.get('/health', (_, res) => res.json({ status: 'ok' }));
app.get('/orders', (_, res) => res.json(getOrders()));

io.on('connection', (socket) => {
  console.log('Client connecté', socket.id);

  socket.on('order:bar', (payload) => { saveOrder({ channel: 'bar', ...payload }); io.emit('order:bar', payload); });
  socket.on('order:kitchen', (payload) => { saveOrder({ channel: 'kitchen', ...payload }); io.emit('order:kitchen', payload); });
  socket.on('order:cashier', (payload) => { saveOrder({ channel: 'cashier', ...payload }); io.emit('order:cashier', payload); });

  socket.on('disconnect', () => console.log('Client déconnecté', socket.id));
});

server.listen(4000, () => {
  console.log('Socket server actif sur http://localhost:4000');
});
