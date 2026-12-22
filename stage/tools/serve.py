"""The stage's dev server: serves this folder on 127.0.0.1, and takes PNGs.

    PUT /shots/<name>.png   writes the body to shots/<name>.png

so a mock-up page can save its canvas at full resolution instead of being
photographed off the screen. Nothing else can be written, and nothing outside
shots/. Started through the `pixel-mockup` entry in the game repo's
.claude/launch.json.
"""
import http.server, pathlib, re, sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
SHOTS = ROOT / 'shots'
NAME = re.compile(r'^/shots/([a-z0-9][a-z0-9_-]{0,60})\.png$')
MAX = 20 * 1024 * 1024


class Handler(http.server.SimpleHTTPRequestHandler):
    def __init__(self, *a, **k):
        super().__init__(*a, directory=str(ROOT), **k)

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

    def do_PUT(self):
        m = NAME.match(self.path)
        size = int(self.headers.get('Content-Length') or 0)
        if not m or size <= 0 or size > MAX:
            self.send_error(400, 'PUT /shots/<name>.png with a body')
            return
        data = self.rfile.read(size)
        if not data.startswith(b'\x89PNG\r\n\x1a\n'):
            self.send_error(400, 'not a PNG')
            return
        SHOTS.mkdir(exist_ok=True)
        (SHOTS / (m.group(1) + '.png')).write_bytes(data)
        self.send_response(204)
        self.end_headers()


if __name__ == '__main__':
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 5199
    http.server.ThreadingHTTPServer(('127.0.0.1', port), Handler).serve_forever()
