import os
import uuid
from pathlib import Path

from fastapi import FastAPI

app = FastAPI()
supabase = None


def assert_safe_segment(value):
    return value


@app.get("/files/{name}")
def read_file(name: str):
    # ruleid: python-request-input-to-filesystem-path
    return open(os.path.join("/srv/files", name)).read()


@app.get("/files2/{name}")
async def read_file_async(name: str):
    # ruleid: python-request-input-to-filesystem-path
    return Path("/srv/files", name).read_text()


@app.get("/files3/{name}")
def read_file_safe(name: str):
    # ok: python-request-input-to-filesystem-path
    return open(os.path.join("/srv/files", assert_safe_segment(name))).read()


@app.get("/static")
def read_static():
    # ok: python-request-input-to-filesystem-path
    return open("/srv/files/logo.png", "rb").read()


@app.get("/storage/{name}")
def download(name: str):
    # ruleid: python-request-input-to-storage-object-key
    return supabase.storage.from_("release-bundles").download(f"bundles/{name}")


@app.get("/storage-ok/{release_id}")
def download_ok(release_id: str):
    # ok: python-request-input-to-storage-object-key
    return supabase.storage.from_("release-bundles").download(f"bundles/{uuid.UUID(release_id)}.zip")
