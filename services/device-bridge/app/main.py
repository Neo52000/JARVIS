from datetime import datetime
from fastapi import FastAPI, WebSocket, WebSocketDisconnect
from pydantic import BaseModel

app = FastAPI(title="Hologram OS Device Bridge")

devices = {}
sockets = []

class Heartbeat(BaseModel):
    device_id: str
    state: str = "idle"
    version: str = "1.0.0"

@app.get("/health")
def health():
    return {"ok": True}

@app.get("/devices")
def list_devices():
    return {"devices": list(devices.values())}

@app.post("/heartbeat")
async def heartbeat(payload: Heartbeat):
    entry = {
        "device_id": payload.device_id,
        "state": payload.state,
        "version": payload.version,
        "ts": datetime.utcnow().isoformat()
    }
    devices[payload.device_id] = entry
    disconnected = []
    for socket in sockets:
        try:
            await socket.send_json(entry)
        except Exception:
            disconnected.append(socket)
    for socket in disconnected:
        if socket in sockets:
            sockets.remove(socket)
    return {"status": "ok"}

@app.get("/ota/check")
def ota_check(current_version: str = "1.0.0"):
    latest = "1.0.1"
    return {"update_available": current_version != latest, "latest_version": latest}

@app.websocket("/ws")
async def websocket_endpoint(websocket: WebSocket):
    await websocket.accept()
    sockets.append(websocket)
    try:
        while True:
            await websocket.receive_text()
    except WebSocketDisconnect:
        if websocket in sockets:
            sockets.remove(websocket)
