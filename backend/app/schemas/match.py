from pydantic import BaseModel
from uuid import UUID


class MatchResultResponse(BaseModel):
    id: UUID
    user_id: UUID
    job_id: UUID
    match_score: int
    structured_score: int
    rule_score: int
    education_penalty: float
    highlights: list[str]
    gaps: list[str]
    suggestions: list[str]
    created_at: str


class MatchReportResponse(BaseModel):
    job_id: UUID
    job_title: str
    company_name: str
    match_score: int
    structured_score: int
    rule_score: int
    education_penalty: float
    highlights: list[str]
    gaps: list[str]
    suggestions: list[str]


class JobMatchResponse(BaseModel):
    job_id: UUID
    title: str
    company_name: str
    location: str
    salary_min: int
    salary_max: int
    industry: str
    match_score: int
    highlights: list[str]
    gaps: list[str]