"""A malformed format must be the caller's error (400), not a server error (500)."""

import asyncio
import importlib.util
import unittest
from pathlib import Path
from urllib.parse import urlencode

ROOT = Path(__file__).resolve().parents[2]


def load_app(path):
    spec = importlib.util.spec_from_file_location(path.stem.replace("-", "_"), path)
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module.app


def get(app, path, **params):
    """Send one request straight to the app, so no test client is needed."""
    messages = []
    scope = {
        "type": "http",
        "asgi": {"version": "3.0"},
        "http_version": "1.1",
        "method": "GET",
        "scheme": "http",
        "path": path,
        "raw_path": path.encode(),
        "root_path": "",
        "query_string": urlencode(params).encode(),
        "headers": [],
        "client": ("127.0.0.1", 1),
        "server": ("127.0.0.1", 80),
    }

    async def receive():
        return {"type": "http.request", "body": b"", "more_body": False}

    async def send(message):
        messages.append(message)

    asyncio.run(app(scope, receive, send))
    body = b"".join(m.get("body", b"") for m in messages if m["type"] == "http.response.body")
    return messages[0]["status"], body.decode()


class FormatErrors(unittest.TestCase):
    def check(self, file, query_name, format_name):
        app = load_app(ROOT / file)
        for value in ["[", "best[", "a/(b"]:
            with self.subTest(file=file, format=value):
                status, body = get(app, "/api/info", **{query_name: "x", format_name: value})
                self.assertEqual(status, 400)
                self.assertIn("Invalid format specification", body)

    def test_server(self):
        self.check("api/v2/ytdl.py", "q", "f")

    def test_video_lookup_service(self):
        self.check("apps/vumbnail-video/api/v1/yt-dlp.py", "query", "format")


if __name__ == "__main__":
    unittest.main()
