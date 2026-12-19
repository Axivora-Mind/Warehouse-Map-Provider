"""Push live positions to the package server (POST /api/live). Run:  python push_live.py [http://127.0.0.1:5173]"""
import sys
import time

import requests

API = sys.argv[1] if len(sys.argv) > 1 else "http://127.0.0.1:5173"
HEADERS = {}                      # {"X-Api-Key": "..."} when the server was started with API_KEY


def read_positions(step):
    # your code: ask the PLC / RTLS / database. x and y are metres from the top-left corner.
    return [{"id": "FL-77", "type": "forklift", "x": 40 + step % 20, "y": 18.5, "status": "to-pick", "label": 12}]


for step in range(10 ** 9):
    try:
        r = requests.post(f"{API}/api/live", json={"warehouse": "W1", "vehicles": read_positions(step)}, headers=HEADERS, timeout=3)
        r.raise_for_status()
    except requests.RequestException as e:
        print("push failed:", e)
    time.sleep(1)
