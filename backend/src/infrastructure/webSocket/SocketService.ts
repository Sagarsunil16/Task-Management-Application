import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import { ISocketService } from "./ISocketService";
import logger from "../logging/winstonLogger";

export class SocketService implements ISocketService {
  private io: Server | null = null;

  initialize(server: HttpServer): void {
    this.io = new Server(server, {
      cors: {
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        credentials: true,
      },
    });

    this.io.on("connection", (socket: Socket) => {
      logger.info(`Socket connected: ${socket.id}`);

      // Clients should emit "joinRoom" with their userId when they authenticate
      socket.on("joinRoom", (userId: string) => {
        socket.join(userId);
        logger.info(`Socket ${socket.id} joined room: ${userId}`);
      });

      socket.on("disconnect", () => {
        logger.info(`Socket disconnected: ${socket.id}`);
      });
    });
  }

  emitToUser(userId: string, event: string, data: Record<string, unknown>): void {
    if (this.io) {
      this.io.to(userId).emit(event, data);
    }
  }

  getIO(): Server | null {
    return this.io;
  }
}

