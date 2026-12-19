"""Option B with Python: your own backend gives the map its three endpoints.

    pip install fastapi uvicorn requests
    uvicorn main:app --port 3000            (run it inside this folder)

Then open the map with   WarehouseMap.mount(el, { baseUrl: 'http://127.0.0.1:3000' })
This example reads the package's data files and moves three forklifts in a circle; replace the
functions load_*, build_fill and build_snapshot with your database / WMS calls.
"""
import asyncio
import json
import math
import pathlib
import time

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse, StreamingResponse

DATA = pathlib.Path(__file__).resolve().parents[2] / "data"


def load(name):
    with open(DATA / name, encoding="utf-8") as f:
        return json.load(f)


WAREHOUSES = load("warehouses.json")
RACK_TYPES = load("rack-types.json")
ITEMS = load("items.json")
LOCATIONS = load("locations.json")          # one row per stocked bin
RACK_TYPE = {(w["code"], r["id"]): r["type"] for w in WAREHOUSES for r in w["racks"]}
BIN_CAPACITY = {}                            # capacity of a bin per rack type (taken from the sample rows)
for row in LOCATIONS:
    BIN_CAPACITY[RACK_TYPE[(row["warehouse"], row["rack"])]] = row["capacity"]

app = FastAPI(title="Warehouse map backend (example)")
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_methods=["*"], allow_headers=["*"])


def build_fill(code):
    """{ 'W1-R01-BY001': { q, cap, used, sold, ret, adj, bins: [[qty, cap, sold, ret, 0, hasItem] x 8], items } }"""
    bays = {}
    for w in WAREHOUSES:
        if w["code"] != code:
            continue
        for r in w["racks"]:
            cap = BIN_CAPACITY.get(r["type"], 50)
            for b in range(1, r["bays"] + 1):
                bays[f"{code}-{r['id']}-BY{b:03d}"] = {"q": 0, "cap": cap * 8, "used": 0, "sold": 0, "ret": 0, "adj": 0,
                                                       "bins": [[0, cap, 0, 0, 0, 0] for _ in range(8)], "items": {}}
    for row in LOCATIONS:
        if row["warehouse"] != code:
            continue
        bay = bays[f"{code}-{row['rack']}-BY{row['bay']:03d}"]
        bay["bins"][(row["shelf"] - 1) * 2 + (row["bin"] - 1)] = [row["qty"], row["capacity"], row["sold"], row["returned"], 0, 1]
        bay["q"] += row["qty"]; bay["sold"] += row["sold"]; bay["ret"] += row["returned"]; bay["adj"] += row["adjusted"]
        if row["qty"] > 0:
            bay["used"] += 1
            bay["items"][row["sku"]] = bay["items"].get(row["sku"], 0) + row["qty"]
    for bay in bays.values():
        bay["items"] = sorted(bay["items"].items(), key=lambda kv: -kv[1])[:4]
    return bays


def build_snapshot(code):
    t = time.time()
    w = next(x for x in WAREHOUSES if x["code"] == code)
    cx, cy, rad = w["size"]["w"] / 2, w["size"]["h"] / 2, min(w["size"]["w"], w["size"]["h"]) / 4
    vehicles = [{"id": f"FL-{i + 1}", "code": f"FL-{i + 1:02d}", "name": f"Forklift {i + 1:02d}", "type": "forklift",
                 "x": round(cx + rad * math.cos(t / 8 + i * 2.1), 2), "y": round(cy + rad * math.sin(t / 8 + i * 2.1), 2),
                 "status": "to-pick", "label": str(i + 3)} for i in range(3)]
    return {"ts": int(t * 1000), "warehouse": code, "fillVer": 1, "traffic": {"country": "LK", "leftHand": 1},
            "vehicles": vehicles, "workers": [], "carts": [], "gates": [], "picks": [], "alerts": [],
            "stats": {"employees": 0}}


@app.get("/api/layout")
def layout():
    return {"warehouses": WAREHOUSES, "rackTypes": RACK_TYPES, "items": ITEMS}


@app.get("/api/fill")
def fill(warehouse: str):
    return {"version": 1, "bays": build_fill(warehouse)}


@app.get("/api/stream")
async def stream(warehouse: str):
    async def events():
        while True:
            yield f"data: {json.dumps(build_snapshot(warehouse))}\n\n"
            await asyncio.sleep(1)
    return StreamingResponse(events(), media_type="text/event-stream",
                             headers={"Cache-Control": "no-cache", "X-Accel-Buffering": "no"})
