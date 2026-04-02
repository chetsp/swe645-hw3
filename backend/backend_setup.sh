#!/bin/bash
# Creates all backend files for SWE645 HW3

cd ~/swe645-hw3/backend

# ── requirements.txt ──────────────────────────
cat > requirements.txt << 'EOF'
fastapi
uvicorn[standard]
sqlmodel
pymysql
cryptography
pydantic
EOF

# ── database.py ───────────────────────────────
cat > database.py << 'EOF'
# Configures the database engine and session dependency using SQLModel
import os
from sqlmodel import SQLModel, create_engine, Session

DB_USER = os.getenv("DB_USER", "root")
DB_PASS = os.getenv("DB_PASS", "password")
DB_HOST = os.getenv("DB_HOST", "localhost")
DB_PORT = os.getenv("DB_PORT", "3306")
DB_NAME = os.getenv("DB_NAME", "surveysdb")

DATABASE_URL = f"mysql+pymysql://{DB_USER}:{DB_PASS}@{DB_HOST}:{DB_PORT}/{DB_NAME}"

engine = create_engine(DATABASE_URL, echo=True)

def create_db_and_tables():
    SQLModel.metadata.create_all(engine)

def get_session():
    with Session(engine) as session:
        yield session
EOF

# ── models.py ─────────────────────────────────
cat > models.py << 'EOF'
# Defines the Survey database table model using SQLModel
from typing import Optional
from sqlmodel import SQLModel, Field

class Survey(SQLModel, table=True):
    id: Optional[int] = Field(default=None, primary_key=True)
    first_name: str
    last_name: str
    street_address: str
    city: str
    state: str
    zip_code: str
    telephone: str
    email: str
    date_of_survey: str
    campus_liked: str
    interested_through: str
    recommendation: str
    additional_comments: Optional[str] = None
EOF

# ── schemas.py ────────────────────────────────
cat > schemas.py << 'EOF'
# Defines Pydantic schemas for request validation (create and update)
from typing import Optional
from pydantic import BaseModel

class SurveyCreate(BaseModel):
    first_name: str
    last_name: str
    street_address: str
    city: str
    state: str
    zip_code: str
    telephone: str
    email: str
    date_of_survey: str
    campus_liked: str
    interested_through: str
    recommendation: str
    additional_comments: Optional[str] = None

class SurveyUpdate(BaseModel):
    first_name: Optional[str] = None
    last_name: Optional[str] = None
    street_address: Optional[str] = None
    city: Optional[str] = None
    state: Optional[str] = None
    zip_code: Optional[str] = None
    telephone: Optional[str] = None
    email: Optional[str] = None
    date_of_survey: Optional[str] = None
    campus_liked: Optional[str] = None
    interested_through: Optional[str] = None
    recommendation: Optional[str] = None
    additional_comments: Optional[str] = None
EOF

# ── main.py ───────────────────────────────────
cat > main.py << 'EOF'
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
EOF

# ── Dockerfile ────────────────────────────────
cat > Dockerfile << 'EOF'
FROM python:3.11-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt
COPY . .
EXPOSE 8000
CMD ["uvicorn", "main:app", "--host", "0.0.0.0", "--port", "8000"]
EOF

echo "✅ All backend files created successfully!"
ls -la