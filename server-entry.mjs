// server-entry.mjs
import { Server } from 'node:http';
import { createServer } from 'node:net';
import { listener } from './.output/server/index.mjs'; // Import Nitro's request handler

// Get the PORT provided by Hostinger (may be a numeric port or a Socket path)
const port = process.env.PORT || 3000;

// Determine whether the port is a numeric value or a Socket path
if (isNaN(port)) {
  // If it is a Socket path, listen using a Unix Socket
  console.log(`Listening on Unix socket: ${port}`);
  const server = createServer((req, res) => {
    listener(req, res);
  });
  server.listen(port, () => {
    console.log(`Server running on socket ${port}`);
  });
} else {
  // If it is a numeric port, listen normally
  console.log(`Listening on TCP port: ${port}`);
  const server = createServer((req, res) => {
    listener(req, res);
  });
  server.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
<<<<<<< HEAD
}
=======
}
>>>>>>> 5d328c1096663ad75ac2fbc53174737b1e14960c
