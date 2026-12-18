import { Server, Socket } from "socket.io";

export const registerVisualBoardSocket = (io: Server, socket: Socket) => {
  socket.on("join-visual-board", (companyId: string) => {
    socket.join(companyId);
    console.log("joined visual-board:", companyId);
  });

  socket.on("visual-board-updated", (companyId: string) => {
    io.to(companyId).emit("visual-board-updated");
    console.log("visual-board-updated");
  });
};
