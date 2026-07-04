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
    server.listen(PORT, () => {
      logger.info(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    logger.error("Failed to start the server", error);
    process.exit(1);
  }
};

startServer();
