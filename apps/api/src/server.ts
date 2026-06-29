import express, { Request, Response } from "express";
import cors from "cors";
import helmet from "helmet";
import rateLimit from "express-rate-limit";
import { RedisStore } from "rate-limit-redis";
import customersRouter from "./routes/customers";
import redisClient, { connectRedis } from "./db/redisConnection";

const PORT = process.env.PORT || 3001;
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:5173";

const app = express();

const corsOptions = {
  origin: [
    "http://localhost",
    "http://localhost:80",
    "http://localhost:5173",
    FRONTEND_URL,
  ],
  methods: ["GET", "POST"],
  allowedHeaders: ["Content-Type"],
};

app.use(helmet());
app.use(cors(corsOptions));
app.use(express.json({ limit: "10kb" }));

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({ status: "ok" });
});

async function startServer(): Promise<void> {
  await connectRedis();

  const registrationRateLimit = rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: Number(process.env.RATE_LIMIT_REGISTRATION) || 10,
    store: new RedisStore({
      sendCommand: (...args: string[]) => redisClient.sendCommand(args),
    }),
    message: {
      success: false,
      error: "Muitas tentativas. Tente novamente em 15 minutos.",
    },
  });

  const listRateLimit = rateLimit({
    windowMs: 60 * 1000,
    limit: Number(process.env.RATE_LIMIT_LIST) || 30,
    store: new RedisStore({
      sendCommand: (...args: string[]) => redisClient.sendCommand(args),
    }),
    message: {
      success: false,
      error: "Muitas requisições. Tente novamente em 1 minuto.",
    },
  });

  app.use("/customers", registrationRateLimit as any, customersRouter);
  app.use("/customers", listRateLimit as any);

  app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
  });
}

startServer();

export default app;
