import Transaction from "../models/Transaction";
import connectRabbitMQ from "./rabbitmq";

export default async function startWorker() {
  const channel = await connectRabbitMQ();
  channel.consume("transactions", async (msg) => {
    if (msg) {
      const data = JSON.parse(msg.content.toString());
      const tx = new Transaction(data);
      await tx.save();
      console.log("Saved transaction:", data);
      channel.ack(msg);
    }
  });
}
