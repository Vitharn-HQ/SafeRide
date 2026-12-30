from fastapi import FastAPI
import random
import time

app = FastAPI(title="SafeRide Safety API")

from fastapi.responses import JSONResponse
@app.middleware("http")
async def review_only_guard(request, call_next):
    if request.method not in {"GET", "HEAD", "OPTIONS"}:
        return JSONResponse({"detail": "Research prototype: interactive actions are disabled; no real-world processing."}, status_code=503)
    return await call_next(request)


@app.get("/telemetry")
async def get_telemetry():
    # Simulate driver status
    eye_closure = round(random.uniform(0.1, 0.9), 2)
    alert_level = "Normal"
    if eye_closure > 0.7:
        alert_level = "CRITICAL: Drowsiness Detected"
    elif eye_closure > 0.5:
        alert_level = "Warning: Low Attention"
        
    return {
        "eye_closure_index": eye_closure,
        "alert_status": alert_level,
        "speed": f"{random.randint(40, 100)} km/h",
        "lane_stability": f"{random.randint(85, 99)}%",
        "timestamp": time.time()
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8015)
