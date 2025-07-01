import { createNodeWebSocket } from "@hono/node-ws";
import { serve } from "@hono/node-server";
import { Hono } from "hono";
import { createClient } from "@supabase/supabase-js";
import { configDotenv } from "dotenv";
import type { WSContext } from "hono/ws";

configDotenv();

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("Missing Supabase environment variables");
}

export const supabase = createClient(supabaseUrl, supabaseKey);

const app = new Hono();

const clients = new Map<string, Array<WSContext>>();

const { injectWebSocket, upgradeWebSocket } = createNodeWebSocket({ app });

app.get("/", (c) => {
  return c.text("Hello Hono!");
});

app.get(
  "/ws",
  upgradeWebSocket((c) => ({
    async onOpen(event, ws) {
      const token = c.req.query("token");
      if (!token) {
        ws.close(1008, "Token not provided");
        return;
      }

      const { data, error } = await supabase.auth.getUser(token);
      if (error || data === null || data.user === null) {
        return ws.close(500, JSON.stringify(error));
      }

      const userClients = clients.get(data.user.id);
      (ws as any).userId = data.user.id;

      if (userClients) {
        userClients.push(ws);
      } else {
        clients.set(data.user.id, [ws]);
      }

      console.log(clients);
    },
    async onMessage(event, ws) {
      const message = JSON.parse(event.data as string);
      console.log(event, message);

      if (message.name === "new-entry") {
        const { entry, device, session } = message.data;
        const { data, error } = await createEntry({
          content: entry.content,
          deviceId: device.id,
          session,
        });

        if (error) {
          console.error(error);
          return;
        }

        const userClients = clients.get((ws as any).userId);

        if (!userClients) {
          return;
        }

        userClients.forEach((socket) => {
          socket.send(JSON.stringify(data?.at(0)));
        });

        // Broadcast the message to all other clients.
      }
    },
    onClose: (event, ws) => {
      const userClients = clients.get((ws as any).userId);
      userClients?.splice(userClients?.indexOf(ws), 1);

      console.log(clients);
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

async function createEntry({
  content,
  deviceId,
  session,
}: {
  content: string;
  deviceId: number;
  session: any;
}) {
  if (!session || !session?.user) {
    return {
      data: null,
      error:
        session.error || new Error("An error occured while reading session."),
    };
  }

  await supabase.auth.setSession({
    access_token: session.access_token,
    refresh_token: session.refresh_token,
  });

  const { data, error } = await supabase
    .from("clipboard_entries")
    .insert({
      content: content,
      user_id: session.user.id,
      device_id: deviceId,
    })
    .select();

  return { data, error };
}
