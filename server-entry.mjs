import { createServer } from "node:http";
import { listener } from "./.output/server/index.mjs";

const portOrSocket = process.env.PORT || 3000;

const server = createServer((req, res) => {
  listener(req, res);
});

if (isNaN(portOrSocket)) {
  // Hostinger LiteSpeed passes Unix Socket path
  server.listen(portOrSocket, () => {
    console.log(`Listening on socket: ${portOrSocket}`);
  });
} else {
  // Local development or standard port
  server.listen(portOrSocket, () => {
    console.log(`Listening on port: ${portOrSocket}`);
  });
}
