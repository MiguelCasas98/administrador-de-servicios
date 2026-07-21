import http from "http";
import { config } from "./config/env.config.js";
import { ServiceManager } from "./managers/ServiceManager.js";

const manager = new ServiceManager();

const server = http.createServer((req, res) => {
  if (req.method === "GET" && req.url === "/services") {
    res.writeHead(200, { "Content-Type": "application/json" });
    return res.end(JSON.stringify(manager.getServices()));
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(config.port, () => {
  console.log(`Servidor iniciado en http://localhost:${config.port}`);
});