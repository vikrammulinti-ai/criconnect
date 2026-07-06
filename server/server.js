import 'dotenv/config';
import http from 'http';
import { Server } from 'socket.io';
import connectDB from './config/db.js';
import { initCloudinary } from './config/cloudinary.js';
import app, { attachSocketIO } from './app.js';
import registerScoreSocket from './sockets/scoreSocket.js';

const PORT = process.env.PORT || 5000;

const start = async () => {
  if (!process.env.JWT_SECRET) {
    console.error('JWT_SECRET is missing in server/.env');
    process.exit(1);
  }
  await connectDB();
  initCloudinary();

  const server = http.createServer(app);
  const io = new Server(server, {
    cors: { origin: process.env.CLIENT_URL || 'http://localhost:5173', methods: ['GET', 'POST'] },
  });

  attachSocketIO(io);
  registerScoreSocket(io);

  server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`API docs: http://localhost:${PORT}/api/docs`);
  });
};

start().catch((err) => {
  console.error(err);
  process.exit(1);
});
