const http = require("http");
const fs = require("fs");
const path = require("path");

const PORT = process.env.PORT || 3000;
const ROOT = __dirname;

const TYPES = {
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");

  if (pathname === "/healthz") {
    res.writeHead(200, { "Content-Type": "text/plain" });
    return res.end("ok");
  }

  const rel = pathname === "/" ? "index.html" : decodeURIComponent(pathname);
  const file = path.join(ROOT, path.normalize(rel));
  const ext = path.extname(file);

  // Solo se sirven archivos estáticos permitidos dentro de ROOT
  if (!file.startsWith(ROOT + path.sep) || !TYPES[ext] || file === __filename) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    return res.end("Not found");
  }

  fs.readFile(file, (err, data) => {
    if (err) {
      res.writeHead(404, { "Content-Type": "text/plain" });
      return res.end("Not found");
    }
    res.writeHead(200, { "Content-Type": TYPES[ext] });
    res.end(data);
  });
});

server.listen(PORT, () => console.log(`Llegando a AKS escuchando en el puerto ${PORT}`));

process.on("SIGTERM", () => server.close(() => process.exit(0)));
