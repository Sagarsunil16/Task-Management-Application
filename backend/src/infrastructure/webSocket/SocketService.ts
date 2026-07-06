import { Server as HttpServer } from "http";
import { Server, Socket } from "socket.io";
import { ISocketService } from "./ISocketService";
import logger from "../logging/winstonLogger";
import { ITokenEngine } from "../../engine/tokenEngine/ITokenEngine";

interface SocketTokenPayload {
  _id?: string;
}

export class SocketService implements ISocketService {
  private io: Server | null = null;

  constructor(private tokenEngine: ITokenEngine) {}

  initialize(server: HttpServer): void {
    this.io = new Server(server, {
      cors: {
        origin: process.env.CORS_ORIGIN || "http://localhost:5173",
        credentials: true,
      },
    });

    this.io.use((socket, next) => {
      try {
        const token = socket.handshake.auth?.token;
        if (typeof token !== "string") {
          return next(new Error("Authentication required"));
        }

        const payload = this.tokenEngine.verifyAccess(token) as SocketTokenPayload;
        if (!payload._id) {
          return next(new Error("Invalid authentication token"));
        }

        socket.data.userId = payload._id;
        next();
      } catch {
        next(new Error("Invalid or expired authentication token"));
      }
    });

    this.io.on("connection", (socket: Socket) => {
      const userId = socket.data.userId as string;
      socket.join(userId);
      logger.info(`Socket connected: ${socket.id}`);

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
