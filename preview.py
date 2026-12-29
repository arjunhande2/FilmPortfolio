"""Run this in the same folder as index.html. No extra packages needed."""
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
import json
import sys

root = Path(__file__).resolve().parent


def check_media():
    # Read the two data blocks without executing JavaScript.
    text = (root / "portfolio.js").read_text(encoding="utf-8")
    reader = json.JSONDecoder()
    profile, _ = reader.raw_decode(text.split("const profile =", 1)[1].lstrip())
    projects, _ = reader.raw_decode(text.split("const projects =", 1)[1].lstrip())
    files = {p.relative_to(root).as_posix() for p in root.rglob("*") if p.is_file()}
    errors = []

    def check_file(path):
        if path and not path.startswith("https://") and path not in files:
            errors.append("Missing file: " + path)

    for field in ("logo", "portrait", "showreel", "showreelCaptions"):
        check_file(profile.get(field))
    for clip in profile["backgroundVideos"]:
        check_file(clip)

    # Check IDs as well as file paths. Both are case sensitive.
    ids = set()
    for project in projects:
        key = project["id"]
        if not key or key in ids:
            errors.append("Check project id: " + key)
        ids.add(key)
        if project["section"] not in ("commercial", "narrative", "photography"):
            errors.append("Check section for " + key)
        for field in ("cover", "preview", "video", "captions"):
            check_file(project.get(field))
    for key in profile["featured"]:
        if key not in ids:
            errors.append("Remove missing project from featured: " + key)
    if "@" not in profile["email"]:
        print("Reminder: set the contact email before publishing.")
    if errors:
        raise SystemExit("\n".join(errors))
    print("Checked", len(projects), "projects and the local media paths.")


if __name__ == "__main__":
    check_media()
    if "--check" not in sys.argv:
        handler = partial(SimpleHTTPRequestHandler, directory=str(root))
        with ThreadingHTTPServer(("127.0.0.1", 8000), handler) as server:
            print("Open http://127.0.0.1:8000/ and press Ctrl+C to stop.")
            try:
                server.serve_forever()
            except KeyboardInterrupt:
                pass
