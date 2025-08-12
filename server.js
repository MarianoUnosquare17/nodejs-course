import http from "http";
import fs from 'fs/promises'
import url from 'url'

//Get current path

const __filename = url.fileURLToPath(import.meta.url)
// const __filename

const PORT = process.env.PORT;

const server = http.createServer((req, res) => {
  try {
    // Manejo de solicitudes GET
    if (req.method === "GET") {
      if (req.url === "/") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>Homepage</h1>");
      } else if (req.url === "/about") {
        res.writeHead(200, { "Content-Type": "text/html" });
        res.end("<h1>About</h1>");
      } else {
        res.writeHead(404, { "Content-Type": "text/html" });
        res.end("<h1>404 Not Found</h1>");
      }
    } else {
      res.writeHead(405, { "Content-Type": "text/plain" });
      res.end("Method Not Allowed");
    }
  } catch (error) {
    res.writeHead(500, { "Content-Type": "text/plain" });
    res.end("Server Error");
  }
});

server.listen(PORT, () => {
  console.log(`El server esta corriendo en el ${PORT}`);
});
