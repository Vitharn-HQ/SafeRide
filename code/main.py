from fastapi import FastAPI
import random
import time

app = FastAPI(title="SafeRide Safety API")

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
    uvicorn.run(app, host="0.0.0.0", port=8015)
