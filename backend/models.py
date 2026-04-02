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
