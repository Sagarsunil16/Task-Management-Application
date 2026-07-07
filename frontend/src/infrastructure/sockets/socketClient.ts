import { io, Socket } from "socket.io-client";

const rawBaseUrl = import.meta.env.VITE_API_BASE_URL || "http://localhost:4000/api";
const SOCKET_URL = rawBaseUrl.replace(/\/api\/?$/, "") || window.location.origin;

class SocketClient {
  private socket: Socket | null = null;

  public connect() {
    if (this.socket?.connected) return;

    const token = localStorage.getItem("token");
    if (!token) return;

    this.socket = io(SOCKET_URL, {
      auth: { token },
      transports: ["websocket"],
      reconnection: true,
      reconnectionAttempts: 5,
      reconnectionDelay: 1000,
    });

    this.socket.on("connect", () => {
      console.log("Socket connected:", this.socket?.id);
    });

    this.socket.on("disconnect", () => {
      console.log("Socket disconnected");
    });
    
    this.socket.on("connect_error", (error) => {
      console.error("Socket connection error:", error);
    });
  }

  public disconnect() {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  public on<T>(event: string, callback: (data: T) => void) {
    if (!this.socket) return;
    this.socket.on(event, callback);
  }

  public off<T>(event: string, callback?: (data: T) => void) {
    if (!this.socket) return;
    if (callback) {
      this.socket.off(event, callback);
    } else {
      this.socket.off(event);
    }
  }

  public emit(event: string, data: unknown) {
    if (!this.socket) return;
    this.socket.emit(event, data);
  }
}

export const socketClient = new SocketClient();
