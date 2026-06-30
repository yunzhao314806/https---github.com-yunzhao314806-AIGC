from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import Optional


class JobBase(BaseModel):
    title: str
    description: str
    requirements: dict
    location: str
    salary_min: int
    salary_max: int
    education_requirement: str
    experience_requirement: int
    industry: str


class JobCreate(JobBase):
    @field_validator('salary_min', 'salary_max')
    def salary_positive(cls, v):
        if v <= 0:
            raise ValueError('Salary must be positive')
        return v

    @field_validator('experience_requirement')
    def experience_non_negative(cls, v):
        if v < 0:
            raise ValueError('Experience requirement must be non-negative')
        return v


class JobUpdate(BaseModel):
    title: Optional[str] = None
    description: Optional[str] = None
    requirements: Optional[dict] = None
    location: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    education_requirement: Optional[str] = None
    experience_requirement: Optional[int] = None
    industry: Optional[str] = None
    status: Optional[str] = None


class JobResponse(JobBase):
    id: str
    company_id: str
    status: str
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class JobSearchFilters(BaseModel):
    keyword: Optional[str] = None
    location: Optional[str] = None
    industry: Optional[str] = None
    salary_min: Optional[int] = None
    salary_max: Optional[int] = None
    education_requirement: Optional[str] = None
    experience_requirement: Optional[int] = None