from datetime import datetime
from http.server import BaseHTTPRequestHandler, HTTPServer


class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        path = self.path.split("?")[0]
        if path in ("/live", "/liveness"):
            texto = "OK"
        elif path == "/fecha":
            texto = datetime.now().astimezone().isoformat(timespec="seconds")
        elif path == "/hola":
            texto = "Chao"
        else:
            texto = "Hola Mundo"
        body = texto.encode("utf-8")
        self.send_response(200)
        self.send_header("Content-Type", "text/plain; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)


if __name__ == "__main__":
    server = HTTPServer(("0.0.0.0", 8000), Handler)
    print("Escuchando en el puerto 8000", flush=True)
    server.serve_forever()
