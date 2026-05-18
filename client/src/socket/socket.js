import { io } from 'socket.io-client';

const SOCKET_URL = import.meta.env.VITE_SOCKET_URL || 'http://localhost:5000';

let socket;

export const getSocket = () => {
  if (!socket) {
    socket = io(SOCKET_URL, { autoConnect: false });
  }
  return socket;
};

export const joinMatchRoom = (matchId) => {
  const s = getSocket();
  if (!s.connected) s.connect();
  s.emit('join:match', matchId);
};

export const leaveMatchRoom = (matchId) => {
  getSocket().emit('leave:match', matchId);
};
