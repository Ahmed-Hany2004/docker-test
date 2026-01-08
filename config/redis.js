import { createClient } from "redis";
import dotenv from "dotenv";

dotenv.config(); 

const REDIS_URL = process.env.REDIS_URL;

let client ;

async function redisConnect() {

client = createClient({
  url: REDIS_URL,
});

client.on("error", (err) => console.log("Redis Client Error", err));

await client.connect().then(() => {
  console.log("Connected to Redis");
})

}

function getClient() {
  if (!client) throw new Error("Redis client not connected yet!");
  return client;
}

export { getClient, redisConnect };