import json
import time
import uuid
import urllib.request

DEVICE_ID = str(uuid.uuid4())
BRIDGE_URL = "http://localhost:8001/heartbeat"
STATES = ["idle", "listening", "thinking", "speaking"]

def send_heartbeat(state: str):
    data = json.dumps({
        "device_id": DEVICE_ID,
        "state": state,
        "version": "1.0.0"
    }).encode("utf-8")

    req = urllib.request.Request(
        BRIDGE_URL,
        data=data,
        headers={"Content-Type": "application/json"},
        method="POST"
    )

    with urllib.request.urlopen(req) as response:
        print(response.read().decode("utf-8"))

if __name__ == "__main__":
    index = 0
    while True:
        state = STATES[index % len(STATES)]
        print(f"Sending heartbeat: {state}")
        try:
            send_heartbeat(state)
        except Exception as exc:
            print("Bridge unavailable:", exc)
        index += 1
        time.sleep(5)
