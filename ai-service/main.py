from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(
    title="RapidAid AI Service",
    description="AI Service for RapidAid Emergency Response System",
    version="1.0.0"
)

# -----------------------------
# Health Check
# -----------------------------
@app.get("/")
def home():
    return {
        "status": "success",
        "message": "RapidAid AI Service Running"
    }

# -----------------------------
# Severity Prediction Model
# -----------------------------
class SeverityRequest(BaseModel):
    symptoms: str


@app.post("/predict-severity")
def predict_severity(data: SeverityRequest):

    symptom = data.symptoms.lower()

    if "heart" in symptom:
        severity = "Critical"
        score = 95

    elif "stroke" in symptom:
        severity = "Critical"
        score = 92

    elif "breathing" in symptom:
        severity = "High"
        score = 85

    elif "accident" in symptom:
        severity = "High"
        score = 80

    else:
        severity = "Medium"
        score = 60

    return {
        "severity": severity,
        "score": score
    }


# -----------------------------
# ETA Prediction
# -----------------------------
class ETARequest(BaseModel):
    distance: float
    speed: float


@app.post("/predict-eta")
def predict_eta(data: ETARequest):

    eta = (data.distance / data.speed) * 60

    return {
        "eta_minutes": round(eta, 2)
    }


# -----------------------------
# Hospital Recommendation
# -----------------------------
class HospitalRequest(BaseModel):
    emergency_type: str


@app.post("/recommend-hospital")
def recommend_hospital(data: HospitalRequest):

    emergency = data.emergency_type.lower()

    if emergency == "heart attack":
        hospital = "Cardiac Care Hospital"

    elif emergency == "pregnancy":
        hospital = "Mother Care Hospital"

    elif emergency == "accident":
        hospital = "Trauma Center"

    else:
        hospital = "General Hospital"

    return {
        "recommended_hospital": hospital
    }


# -----------------------------
# Ambulance Assignment
# -----------------------------
@app.get("/assign-ambulance")
def assign_ambulance():

    return {
        "driver": "Rajesh Kumar",
        "ambulance_number": "RJ14AB1080",
        "distance_km": 1.2,
        "eta_minutes": 4
    }