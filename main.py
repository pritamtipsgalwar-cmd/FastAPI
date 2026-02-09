from fastapi import FastAPI, Path, HTTPException, Query
from fastapi.responses import FileResponse
from fastapi.staticfiles import StaticFiles
from pydantic import BaseModel
import json
import os

app = FastAPI()



app = FastAPI()

# Mount static files (CSS/JS)
app.mount("/static", StaticFiles(directory="aap/static"), name="static")

@app.get("/")
def read_root():
    return FileResponse("aap/static/dashboard.html")

@app.get('/patient/{patient_id}') 
def view_patient(patient_id: int = Path(..., description="The ID of the patient to retrieve", examples={"default": {"summary": "Example ID", "value": 1}})):
    data = load_data()
    for patient in data:
        if patient.get("id") == patient_id:
            return patient
    # return {"detail": "Patient not found"}, 404
    raise HTTPException(status_code=404, detail="Patient not found")    
 
@app.get('/about')
def about():
    return {"About": "This is a sample FastAPI application."}

def load_data():
    with open('patients.json','r') as f:
        data = json.load(f)
    return data

@app.get('/view')
def view():
    data = load_data()
    return data

@app.get('/sort')
def sort_patients(sort_by: str = Query(..., description="sort on  the basic of weight ,height, bmi, age"),order: str = Query('asc', description="Order of sorting: 'asc' for ascending, 'desc' for descending")):
    valid_fields = {'age', 'weight', 'height', 'bmi'}
    if sort_by not in valid_fields:
        raise HTTPException(status_code=400, detail=f"Invalid sort field. Must be one of {(valid_fields)}")
    if order not in {'asc', 'desc'}:
        raise HTTPException(status_code=400, detail="Invalid order. Must be 'asc' or 'desc'")
    data = load_data()
    sort_order=True if order=='desc' else False
    sorted_data = sorted(data, key=lambda x: x.get(sort_by,0),reverse=sort_order)
    return sorted_data