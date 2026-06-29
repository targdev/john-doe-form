import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

const redisClient = createClient({
  url: REDIS_URL,
});

redisClient.on("error", (redisError) => {
  console.error("Erro na conexão com Redis:", redisError);
});

redisClient.on("connect", () => {
  console.log("Redis conectado com sucesso");
});

export async function connectRedis(): Promise<void> {
  await redisClient.connect();
}

export default redisClient;
