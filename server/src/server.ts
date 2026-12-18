import express from "express";
import cors from "cors";
import { toNodeHandler } from "better-auth/node";
import { auth } from "./lib/auth.js";
import boardRouter from "./routes/board.routes.js";
import companyRouter from "./routes/company.routes.js";
import userRouter from "./routes/user.routes.js";
import taskRouter from "./routes/task.routes.js";
import timelineRouter from "./routes/timeline.route.js";
import availabilityRouter from "./routes/availability.routes.js";
import serverRouter from "./routes/server.routes.js";
import chatRouter from "./routes/chat.routes.js";
import visualBoardRouter from "./routes/visual-board.routes.js";
import { Server } from "socket.io";
import { createServer } from "node:http";
import "dotenv/config";
import { registerSockets } from "./sockets/index.js";
import { errorHandler } from "./middleware/error.middleware.js";
import swaggerUi from "swagger-ui-express";
import { openapi } from "./docs/openapi.js";

const app = express();
const server = createServer(app);
export const io = new Server(server, {
  cors: {
    origin: process.env.WEBSITE_URL || "http://localhost:3000",
    credentials: true,
  },
});
const port = process.env.PORT || 8000;

app.use(
  cors({
    origin: process.env.WEBSITE_URL || "http://localhost:3000",
    credentials: true,
  }),
);

app.use("/docs", swaggerUi.serve, swaggerUi.setup(openapi));

app.get("/docs-json", (_req, res) => {
  res.json(openapi);
});

app.all("/api/auth/{*any}", toNodeHandler(auth));

app.use(express.json());

app.use("/api/board", boardRouter);
app.use("/api/company", companyRouter);
app.use("/api/user", userRouter);
app.use("/api/task", taskRouter);
app.use("/api/timeline", timelineRouter);
app.use("/api/availability", availabilityRouter);
app.use("/api/chat", chatRouter);
app.use("/api/visual-board", visualBoardRouter);
app.use("/api/server", serverRouter);

//ERRORS
app.use(errorHandler);

//WEBSOCKETS
registerSockets(io);

server.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
