const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

app.use(express.static(path.join(__dirname, "public")));
app.get("/health", (_req, res) => res.json({ ok: true, service: "Crazy 3D Strike room server" }));

const rooms = new Map();
io.on("connection", socket => {
  socket.on("joinRoom", ({ room, name, character }) => {
    room = String(room || "STRIKE01").toUpperCase().replace(/[^A-Z0-9_-]/g, "").slice(0, 12);
    name = String(name || "Player").replace(/[<>]/g, "").slice(0, 16);
    if (!room) return;
    const old = socket.data.room;
    if (old) socket.leave(old);
    socket.join(room);
    socket.data.room = room;
    socket.data.player = { id: socket.id, name, character: String(character || "cyan") };
    if (!rooms.has(room)) rooms.set(room, new Map());
    rooms.get(room).set(socket.id, { ...socket.data.player, state: { x: 0, y: 0, z: 0, ry: 0, visible: true, moving: false } });
    socket.emit("roomSnapshot", [...rooms.get(room).values()].filter(p => p.id !== socket.id));
    broadcastRoom(room);
  });
  socket.on("playerState", state => {
    const room = socket.data.room;
    if (!room || !rooms.has(room) || !socket.data.player || !state || typeof state !== "object") return;
    const n = v => Number.isFinite(Number(v)) ? Math.max(-500, Math.min(500, Number(v))) : 0;
    const player = rooms.get(room).get(socket.id);
    if (!player) return;
    player.state = {
      x: n(state.x), y: n(state.y), z: n(state.z), ry: n(state.ry),
      visible: state.visible !== false, moving: state.moving === true,
      riding: state.riding === true,
      vehicleIndex: Number.isInteger(Number(state.vehicleIndex)) ? Math.max(-1, Math.min(100, Number(state.vehicleIndex))) : -1,
      vehicleSpeed: Number.isFinite(Number(state.vehicleSpeed)) ? Math.max(-80, Math.min(160, Number(state.vehicleSpeed))) : 0
    };
    socket.to(room).volatile.emit("playerMoved", { id: socket.id, state: player.state });
  });
  socket.on("disconnect", () => {
    const room = socket.data.room;
    if (room && rooms.has(room)) {
      rooms.get(room).delete(socket.id);
      if (!rooms.get(room).size) rooms.delete(room);
      else broadcastRoom(room);
    }
  });
});
function broadcastRoom(room) {
  const players = [...(rooms.get(room)?.values() || [])].map(p => ({ id: p.id, name: p.name, character: p.character }));
  io.to(room).emit("roomUpdate", { room, players });
}
const port = process.env.PORT || 3000;
server.listen(port, () => console.log(`Crazy 3D Strike server listening on ${port}`));
