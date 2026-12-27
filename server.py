from http.server import SimpleHTTPRequestHandler
from http.server import ThreadingHTTPServer

PORT = 8000

server = ThreadingHTTPServer(
    ("127.0.0.1", PORT),
    SimpleHTTPRequestHandler
)

print("VoltWay server is running!")
print("Open http://127.0.0.1:8000")

server.serve_forever()