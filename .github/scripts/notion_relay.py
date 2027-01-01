#!/usr/bin/env python3
"""Encrypted Notion API relay for the notion-relay workflow.

The request comes from the workflow_dispatch input and the response leaves as
an artifact. Both are encrypted with a key derived from the NOTION_TOKEN
secret, so no readable note content appears in workflow metadata, logs or
artifacts of this public repository.
"""

import base64
import hashlib
import hmac
import json
import os
import sys
import urllib.error
import urllib.request

NOTION_VERSION = "2022-06-28"
ALLOWED_METHODS = {"GET", "POST", "PATCH", "DELETE"}


def derive_key(token):
    return hashlib.sha256(b"openbot-notion-relay-v1|" + token.encode("utf-8")).digest()


def keystream(key, nonce, length):
    out = bytearray()
    counter = 0
    while len(out) < length:
        out.extend(hashlib.sha256(key + nonce + counter.to_bytes(8, "big")).digest())
        counter += 1
    return bytes(out[:length])


def encrypt(key, data):
    nonce = os.urandom(16)
    ct = bytes(a ^ b for a, b in zip(data, keystream(key, nonce, len(data))))
    tag = hmac.new(key, nonce + ct, hashlib.sha256).digest()
    return base64.urlsafe_b64encode(nonce + tag + ct).decode("ascii")


def decrypt(key, blob):
    raw = base64.urlsafe_b64decode(blob.encode("ascii"))
    nonce, tag, ct = raw[:16], raw[16:48], raw[48:]
    expected = hmac.new(key, nonce + ct, hashlib.sha256).digest()
    if not hmac.compare_digest(tag, expected):
        raise ValueError("payload authentication failed")
    return bytes(a ^ b for a, b in zip(ct, keystream(key, nonce, len(ct))))


def run_request(token, req):
    method = str(req.get("method", "GET")).upper()
    path = str(req.get("path", ""))
    if method not in ALLOWED_METHODS:
        return {"ok": False, "status": 0, "error": "method not allowed"}
    if not path.startswith("/v1/") or "://" in path:
        return {"ok": False, "status": 0, "error": "path must start with /v1/"}

    headers = {
        "Authorization": "Bearer " + token,
        "Notion-Version": req.get("notion_version", NOTION_VERSION),
        "Accept": "application/json",
        "User-Agent": "openbot-notion-relay",
    }
    data = None
    if req.get("body") is not None:
        data = json.dumps(req["body"]).encode("utf-8")
        headers["Content-Type"] = "application/json"

    request = urllib.request.Request(
        "https://api.notion.com" + path, data=data, headers=headers, method=method
    )
    try:
        with urllib.request.urlopen(request, timeout=60) as resp:
            status = resp.status
            raw = resp.read()
    except urllib.error.HTTPError as exc:
        status = exc.code
        raw = exc.read()
    except Exception as exc:  # network failures
        return {"ok": False, "status": 0, "error": type(exc).__name__ + ": " + str(exc)}

    try:
        parsed = json.loads(raw.decode("utf-8")) if raw else None
    except Exception:
        parsed = raw.decode("utf-8", "replace")
    return {"ok": 200 <= status < 300, "status": status, "data": parsed}


def main():
    token = os.environ.get("NOTION_TOKEN", "").strip()
    payload = os.environ.get("RELAY_PAYLOAD", "").strip()
    out_path = os.environ.get("RELAY_OUT", "relay-result.bin")
    if not token or not payload:
        print("missing NOTION_TOKEN secret or relay payload")
        return 1

    key = derive_key(token)
    try:
        req = json.loads(decrypt(key, payload).decode("utf-8"))
    except Exception as exc:
        print("could not decrypt relay payload: " + type(exc).__name__)
        return 1

    result = run_request(token, req)
    with open(out_path, "w", encoding="ascii") as fh:
        fh.write(encrypt(key, json.dumps(result).encode("utf-8")))
    print("relay finished with status " + str(result.get("status")))
    return 0


if __name__ == "__main__":
    sys.exit(main())
