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
