import { createNodeWebSocket } from "@hono/node-ws";
import { serve } from "@hono/node-server";
import { Hono } from "hono";

const app = new Hono();

const { injectWebSocket, upgradeWebSocket } = createNodeWebSocket({ app });

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get(
  "/ws",
  upgradeWebSocket((c) => ({
    onOpen(event, ws) {
      console.log("Connection opened");
    },
    onMessage(event, ws) {
      console.log(`Message from client: ${event.data}`);
      ws.send(JSON.stringify({ message: "Hello from server!" }));
    },
    onClose: () => {
      console.log("Connection closed");
    },
  })),
);

const server = serve(
  {
    fetch: app.fetch,
    port: 8080,
  },
  (info) => {
    console.log(`Server is running on http://localhost:${info.port}`);
  },
);
injectWebSocket(server);
