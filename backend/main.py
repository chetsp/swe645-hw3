# FastAPI app providing full CRUD REST API endpoints for student survey data
from fastapi import FastAPI, Depends, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from sqlmodel import Session, select
from database import create_db_and_tables, get_session
from models import Survey
from schemas import SurveyCreate, SurveyUpdate
from typing import List

app = FastAPI(title="Student Survey API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.on_event("startup")
def on_startup():
    create_db_and_tables()

@app.get("/health")
def health():
    return {"status": "ok"}

@app.post("/surveys", response_model=Survey, status_code=201)
def create_survey(payload: SurveyCreate, session: Session = Depends(get_session)):
    survey = Survey(**payload.dict())
    session.add(survey)
    session.commit()
    session.refresh(survey)
    return survey

@app.get("/surveys", response_model=List[Survey])
def list_surveys(session: Session = Depends(get_session)):
    return session.exec(select(Survey)).all()

@app.get("/surveys/{survey_id}", response_model=Survey)
def get_survey(survey_id: int, session: Session = Depends(get_session)):
    survey = session.get(Survey, survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Survey not found")
    return survey

@app.put("/surveys/{survey_id}", response_model=Survey)
def update_survey(survey_id: int, payload: SurveyUpdate, session: Session = Depends(get_session)):
    survey = session.get(Survey, survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Survey not found")
    for k, v in payload.dict(exclude_unset=True).items():
        setattr(survey, k, v)
    session.add(survey)
    session.commit()
    session.refresh(survey)
    return survey

@app.delete("/surveys/{survey_id}", status_code=204)
def delete_survey(survey_id: int, session: Session = Depends(get_session)):
    survey = session.get(Survey, survey_id)
    if not survey:
        raise HTTPException(status_code=404, detail="Survey not found")
    session.delete(survey)
    session.commit()
