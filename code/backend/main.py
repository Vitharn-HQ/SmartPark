from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict
from datetime import datetime, timedelta
import numpy as np
from collections import deque

app = FastAPI(title="SmartPark AI Engine", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000", "http://localhost:5173", "http://127.0.0.1:5173"],
    allow_credentials=False,
    allow_methods=["*"],
    allow_headers=["*"],
)

class ParkingZone(BaseModel):
    zone_id: str
    name: str
    capacity: int
    current_occupancy: int
    hourly_rate: float
    location: Dict[str, float]

class ParkingPrediction(BaseModel):
    zone_id: str
    time_slot: str
    predicted_occupancy: float
    confidence: float
    recommendation: str

class ParkingEvent(BaseModel):
    zone_id: str
    event_type: str
    timestamp: str
    vehicle_id: Optional[str]

class ParkingPredictor:
    def __init__(self):
        self.historical_data = {}
        self.zones = {}
        self.events = deque(maxlen=10000)
        
    def register_zone(self, zone: ParkingZone):
        self.zones[zone.zone_id] = zone
        self.historical_data[zone.zone_id] = deque(maxlen=8760)  # 1 year of hourly data
    
    def predict_occupancy(self, zone_id: str, hours_ahead: int = 24) -> List[ParkingPrediction]:
        if zone_id not in self.zones:
            raise HTTPException(status_code=404, detail="Zone not found")
        
        predictions = []
        zone = self.zones[zone_id]
        base_occupancy = zone.current_occupancy / zone.capacity * 100
        
        for hour in range(hours_ahead):
            future_time = datetime.now() + timedelta(hours=hour)
            hour_of_day = future_time.hour
            day_of_week = future_time.weekday()
            
            # Simulate prediction based on time patterns
            time_factor = 1.0
            if 8 <= hour_of_day <= 10 or 17 <= hour_of_day <= 19:
                time_factor = 1.3  # Peak hours
            elif 22 <= hour_of_day or hour_of_day <= 6:
                time_factor = 0.6  # Off-peak
            
            day_factor = 1.0
            if day_of_week >= 5:  # Weekend
                day_factor = 0.8
            
            predicted = min(100, max(0, base_occupancy * time_factor * day_factor + np.random.normal(0, 5)))
            confidence = 0.85 - (hour * 0.02)  # Confidence decreases with time horizon
            
            if predicted > 90:
                recommendation = "critical"
            elif predicted > 75:
                recommendation = "high"
            elif predicted > 50:
                recommendation = "medium"
            else:
                recommendation = "low"
            
            predictions.append(ParkingPrediction(
                zone_id=zone_id,
                time_slot=future_time.strftime("%Y-%m-%d %H:00"),
                predicted_occupancy=round(predicted, 1),
                confidence=round(confidence, 2),
                recommendation=recommendation
            ))
        
        return predictions
    
    def log_event(self, event: ParkingEvent):
        if event.zone_id not in self.zones:
            raise HTTPException(status_code=404, detail='Zone not found')
        if event.event_type not in ('entry', 'exit'):
            raise HTTPException(status_code=422, detail='Invalid event type')
        self.events.append(event.dict())
        if event.zone_id in self.zones:
            if event.event_type == "entry":
                zone = self.zones[event.zone_id]
                zone.current_occupancy = min(zone.capacity, zone.current_occupancy + 1)
            elif event.event_type == "exit":
                self.zones[event.zone_id].current_occupancy = max(0, self.zones[event.zone_id].current_occupancy - 1)

predictor = ParkingPredictor()

@app.on_event("startup")
async def startup_event():
    predictor.register_zone(ParkingZone(
        zone_id="Z1",
        name="Downtown",
        capacity=450,
        current_occupancy=392,
        hourly_rate=3.50,
        location={"lat": 40.7128, "lng": -74.0060}
    ))
    predictor.register_zone(ParkingZone(
        zone_id="Z2",
        name="Shopping Mall",
        capacity=600,
        current_occupancy=432,
        hourly_rate=2.00,
        location={"lat": 40.7580, "lng": -73.9855}
    ))
    predictor.register_zone(ParkingZone(
        zone_id="Z3",
        name="Airport",
        capacity=1200,
        current_occupancy=1128,
        hourly_rate=5.00,
        location={"lat": 40.6413, "lng": -73.7781}
    ))
    predictor.register_zone(ParkingZone(
        zone_id="Z4",
        name="Residential",
        capacity=300,
        current_occupancy=135,
        hourly_rate=1.50,
        location={"lat": 40.7484, "lng": -73.9857}
    ))
    predictor.register_zone(ParkingZone(
        zone_id="Z5",
        name="Stadium",
        capacity=800,
        current_occupancy=184,
        hourly_rate=4.00,
        location={"lat": 40.6826, "lng": -73.9754}
    ))

@app.get("/")
async def root():
    return {
        "name": "SmartPark AI Engine",
        "version": "1.0.0",
        "status": "operational",
        "description": "AI-driven urban parking prediction system"
    }

@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now().isoformat()}

@app.get("/zones")
async def get_zones():
    return {"zones": list(predictor.zones.values())}

@app.get("/zones/{zone_id}")
async def get_zone(zone_id: str):
    if zone_id not in predictor.zones:
        raise HTTPException(status_code=404, detail="Zone not found")
    return predictor.zones[zone_id]

@app.get("/predict/{zone_id}")
async def predict_zone(zone_id: str, hours_ahead: int = Query(24, ge=1, le=24)):
    return {"predictions": predictor.predict_occupancy(zone_id, hours_ahead)}

@app.post("/event")
async def log_event(event: ParkingEvent):
    predictor.log_event(event)
    return {"status": "logged"}

@app.get("/recommendations")
async def get_recommendations():
    recommendations = []
    for zone_id, zone in predictor.zones.items():
        predictions = predictor.predict_occupancy(zone_id, 6)
        best_time = min(predictions, key=lambda p: p.predicted_occupancy)
        recommendations.append({
            "zone_id": zone_id,
            "zone_name": zone.name,
            "best_time": best_time.time_slot,
            "predicted_occupancy": best_time.predicted_occupancy,
            "hourly_rate": zone.hourly_rate
        })
    return {"recommendations": sorted(recommendations, key=lambda x: x["predicted_occupancy"])}

@app.get("/metrics")
async def get_metrics():
    total_capacity = sum(zone.capacity for zone in predictor.zones.values())
    total_occupancy = sum(zone.current_occupancy for zone in predictor.zones.values())
    
    return {
        "total_zones": len(predictor.zones),
        "total_capacity": total_capacity,
        "total_occupancy": total_occupancy,
        "overall_occupancy_rate": (total_occupancy / total_capacity * 100) if total_capacity > 0 else 0,
        "avg_hourly_rate": sum(zone.hourly_rate for zone in predictor.zones.values()) / len(predictor.zones),
        "total_events": len(predictor.events)
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="127.0.0.1", port=8004)
