const io = require('socket.io')(3000, {
  cors: { origin: "*" }
});

console.log("CLOUD BRIDGE ACTIVE: Port 3000");

let nodes = { ambulance: false, er: false };

io.on('connection', (socket) => {
  socket.on('identify', (type) => {
    nodes[type] = true;
    socket.join(type);
    console.log(`[HANDSHAKE] ${type.toUpperCase()} connected.`);
    io.emit('node-status-update', nodes);
  });

  socket.on('ambulance-stream', (data) => {
    socket.to('er').emit('update-dashboard', data);
  });
});
