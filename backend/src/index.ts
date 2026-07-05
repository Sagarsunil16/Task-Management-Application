import "dotenv/config";
import server from "./infrastructure/webServer/server";
import { connectDB } from "./infrastructure/database/database";
import logger from "./infrastructure/logging/winstonLogger";

const startServer = async () => {
  try {
    // 1. Connect to Database
    await connectDB();

    // 2. Start HTTP Server
    const PORT = process.env.PORT || 4000;
    const httpServer = server.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });

    // 3. Initialize Socket.io
    import("./infrastructure/ioc/registry").then(({ default: container }) => {
      import("./infrastructure/webSocket/ISocketService").then(({ }) => {
        const socketService = container.resolve<{ initialize: (server: unknown) => void }>("socketService");
        socketService.initialize(httpServer);
        logger.info("Socket.io initialized successfully");
      });
    });
  } catch (error) {
    logger.error("Failed to start the server", error);
    process.exit(1);
  }
};

startServer();
