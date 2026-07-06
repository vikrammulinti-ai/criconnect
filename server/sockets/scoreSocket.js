const registerScoreSocket = (io) => {
  io.on('connection', (socket) => {
    socket.on('join:match', (matchId) => {
      socket.join(`match:${matchId}`);
    });

    socket.on('leave:match', (matchId) => {
      socket.leave(`match:${matchId}`);
    });

    socket.on('join:auction', (auctionId) => {
      socket.join(`auction:${auctionId}`);
    });

    socket.on('leave:auction', (auctionId) => {
      socket.leave(`auction:${auctionId}`);
    });
  });
};

export default registerScoreSocket;
