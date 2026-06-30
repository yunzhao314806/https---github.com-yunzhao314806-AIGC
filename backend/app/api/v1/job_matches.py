from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_job_seeker
from app.core.database import get_db
from app.crud.job import get_job_by_id
from app.models.user import User
from app.schemas.match import JobMatchResponse, MatchReportResponse
from app.services.match_engine import MatchEngine

router = APIRouter(prefix="/api/v1/job-matches", tags=["job-matches"])


@router.get("/recommend", response_model=list[JobMatchResponse])
def get_recommended_jobs(
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    user_info = {
        "education": "本科",
        "location": current_user.industry or "",
        "salary_expectation": 0
    }

    match_engine = MatchEngine(db)
    results = match_engine.match_all_jobs(str(current_user.id), user_info)

    job_matches = []
    for result in results[:20]:
        job = get_job_by_id(db, str(result.job_id))
        if job:
            job_matches.append(JobMatchResponse(
                job_id=result.job_id,
                title=job.title,
                company_name="",
                location=job.location,
                salary_min=job.salary_min,
                salary_max=job.salary_max,
                industry=job.industry,
                match_score=result.match_score,
                highlights=result.highlights,
                gaps=result.gaps
            ))

    return job_matches


@router.get("/search", response_model=list[JobMatchResponse])
def search_jobs(
    keyword: str = None,
    location: str = None,
    industry: str = None,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    user_info = {
        "education": "本科",
        "location": location or "",
        "salary_expectation": 0
    }

    match_engine = MatchEngine(db)
    results = match_engine.match_all_jobs(str(current_user.id), user_info)

    filtered_results = results
    if keyword:
        filtered_results = [r for r in filtered_results 
                           if keyword.lower() in r.job.title.lower()]
    if industry:
        filtered_results = [r for r in filtered_results 
                           if r.job.industry == industry]

    job_matches = []
    for result in filtered_results[:20]:
        job = get_job_by_id(db, str(result.job_id))
        if job:
            job_matches.append(JobMatchResponse(
                job_id=result.job_id,
                title=job.title,
                company_name="",
                location=job.location,
                salary_min=job.salary_min,
                salary_max=job.salary_max,
                industry=job.industry,
                match_score=result.match_score,
                highlights=result.highlights,
                gaps=result.gaps
            ))

    return job_matches


@router.get("/{job_id}/report", response_model=MatchReportResponse)
def get_match_report(
    job_id: str,
    current_user: User = Depends(get_current_job_seeker),
    db: Session = Depends(get_db)
):
    job = get_job_by_id(db, job_id)
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found"
        )

    user_info = {
        "education": "本科",
        "location": "",
        "salary_expectation": 0
    }

    match_engine = MatchEngine(db)
    result = match_engine.match_job(str(current_user.id), user_info, job)

    return MatchReportResponse(
        job_id=result.job_id,
        job_title=job.title,
        company_name="",
        match_score=result.match_score,
        structured_score=result.structured_score,
        rule_score=result.rule_score,
        education_penalty=result.education_penalty,
        highlights=result.highlights,
        gaps=result.gaps,
        suggestions=result.suggestions
    )