"""Preview the site at both / and /professionalbench/ without publishing files."""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlsplit


ROOT = Path(__file__).resolve().parents[1]
PREFIX = "/professionalbench"
HOST, PORT = "127.0.0.1", 4173


class Preview(SimpleHTTPRequestHandler):
    def translate_path(self, url):
        path = unquote(urlsplit(url).path)
        if path.startswith(PREFIX + "/"):
            path = path[len(PREFIX):]
        file = Path(path.lstrip("/") or "index.html")
        target = (ROOT / file).resolve()
        # Restrict local requests to site assets. Do not expose .git or dependencies.
        if (not file.parts or not target.is_relative_to(ROOT)
                or any(part.startswith(".") for part in file.parts)
                or not target.is_file()):
            return str(ROOT / ".missing")
        if file.parts[0] in {"cases", "assets", "data"} or (
            len(file.parts) == 1 and file.suffix in {".html", ".css", ".js", ".txt"}
        ):
            return str(target)
        return str(ROOT / ".missing")

    def send_head(self):
        if urlsplit(self.path).path == PREFIX:
            self.send_response(301)
            self.send_header("Location", PREFIX + "/")
            self.end_headers()
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_request(self, code="-", size="-"):
        if isinstance(code, int) and code >= 400:
            super().log_request(code, size)


if __name__ == "__main__":
    with ThreadingHTTPServer((HOST, PORT), Preview) as server:
        print(f"Preview at http://{HOST}:{PORT}{PREFIX}/  (Ctrl+C to stop)", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
