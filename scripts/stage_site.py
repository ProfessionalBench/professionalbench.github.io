"""Build a clean GitHub Pages directory from approved public files only."""
import hashlib
import json
import re
import shutil
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUTPUT = ROOT / "_site"
MEDIA = re.compile(r"\[Recorded image: (cases/media/[a-f0-9]{64}\.(?:jpg|png))\]")
DELIVERABLES = {
    "result.md", "result.docx", "source_note.md", "review_notes.md",
    "execution_log.md", "内分泌专科入院评估.docx",
}
# Never print matched text or archive contents to the build log.
PRIVATE = re.compile(
    rb"[?&](?:OSSAccessKeyId|Signature|X-Amz-Signature|X-Goog-Signature|sig|sign|"
    rb"access_token|key|api_key|token|sessionid|session_id)=(?!\[)"
    rb"|/logs/agent/|/root/\.(?:qwen|gemini|claude|kimi-code|codex)/"
    rb"|(?<![\w.-])/(?-i:Users|home)/[\w.-]+/|/private/var/folders/"
    rb"|-----BEGIN [\w ]*PRIVATE KEY-----|\b(?:sk-|gh[pousr]_|github_pat_)[\w-]{18,}"
    rb'|"(?:run_id|session_id|source_hashes|score_source)"\s*:',
    re.I,
)


def source(name):
    path = ROOT / name
    if not path.is_relative_to(ROOT) or path.resolve() != path or not path.is_file():
        raise ValueError("Unexpected, missing or linked public file")
    return path


def public_files():
    approved = set((ROOT / "scripts/public-files.txt").read_text().splitlines())
    manifest = "cases/manifest.json"
    approved.add(manifest)
    for case in json.loads(source(manifest).read_text())["cases"]:
        domain = case["id"]
        if domain not in ("finance", "legal", "healthcare"):
            raise ValueError("Unrecognized replay domain")
        for entry in case["runs"]:
            if not re.fullmatch(r"[a-z0-9-]+", entry["model_id"]):
                raise ValueError("Invalid replay identifier")
            folder = f"cases/{domain}/{entry['model_id']}"
            name = f"{folder}/run.json"
            if entry["href"] != name:
                raise ValueError("Unexpected replay path")
            raw = source(name).read_text()
            run = json.loads(raw)
            approved.add(name)
            approved.update(MEDIA.findall(raw))
            for item in run["files"]:
                file = item["name"]
                name = f"{folder}/files/{file}"
                if file not in DELIVERABLES or item["href"] != name:
                    raise ValueError("Unexpected submission path")
                if hashlib.sha256(source(name).read_bytes()).hexdigest() != item["sha256"]:
                    raise ValueError("Submission checksum mismatch")
                approved.add(name)
    return approved


# Reject release markers and debugging hooks in the website, without altering
# quoted material in the benchmark runs or the links inside submitted files.
SITE_MARKERS = re.compile(
    rb"[?&](?:v|ver|version|rev|build|cachebust|cb)="
    rb"|\bconsole\s*\.\s*[a-z]+\s*\(|\bdebugger\s*;"
    rb"|sourceMappingURL\s*=|PROFESSIONAL_PREVIEW_ASSETS"
    rb"|https?://(?:localhost|127\.0\.0\.1)(?::\d+)?/"
    rb"|(?:^|/)(?:MAINTENANCE\.txt|CHANGELOG\.md|provenance\.json)\b",
    re.I,
)


def check(path):
    if path.suffix in {".mp4", ".jpg", ".webp", ".gif", ".png", ".woff2"}:
        return
    if path.suffix == ".docx":
        with zipfile.ZipFile(path) as doc:
            found = any(PRIVATE.search(doc.read(n)) for n in doc.namelist()
                        if n.endswith((".xml", ".rels", ".txt")))
    else:
        raw = path.read_bytes()
        found = PRIVATE.search(raw)
        if path.suffix in {".html", ".css", ".js", ".svg"}:
            found = found or SITE_MARKERS.search(raw)
    if found:
        raise ValueError(f"Review the public content of {path.relative_to(ROOT)} before publishing")


# The hand-written site keeps development comments on separate lines.
# Preserve license banners and never transform case records or attachments.
COMMENT_LINE = re.compile(
    r"^[ \t]*(?://(?![!/])[^\n]*|/\*(?![!*])(?:[^*]|\*(?!/))*\*/[ \t]*)$",
    re.MULTILINE,
)


def publish(src, dest):
    if src.suffix in {".js", ".css"}:
        dest.write_text(COMMENT_LINE.sub("", src.read_text()).strip() + "\n")
    else:
        shutil.copyfile(src, dest)


def main():
    files = public_files()
    for name in sorted(files):
        check(source(name))
    # Refuse to reuse a directory that might contain files from an earlier build.
    OUTPUT.mkdir()
    for name in sorted(files):
        dest = OUTPUT / name
        dest.parent.mkdir(parents=True, exist_ok=True)
        publish(source(name), dest)
    print(f"Staged {len(files)} approved public files")


if __name__ == "__main__":
    main()
