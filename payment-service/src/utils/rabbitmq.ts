import amqp from "amqplib";

import dotenv from "dotenv";
if (process.env.NODE_ENV !== "production") {
  dotenv.config();
}


let channel: amqp.Channel;
const RABBIT_URL = process.env.RABBIT_URL || "amqp://guest:guest@rabbitmq:5672"
export default async function connectRabbitMQ() {
  const connection = await amqp.connect(RABBIT_URL);
  channel = await connection.createChannel();
  await channel.assertQueue("transactions");
  return channel;
}

export async function publishToQueue(queue: string, message: any) {
  channel.sendToQueue(queue, Buffer.from(JSON.stringify(message)));
}
