from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.api.dependencies import get_current_company
from app.core.database import get_db
from app.crud.job import create_job, get_all_jobs, get_job_by_id, update_job, delete_job
from app.models.user import User
from app.schemas.job import JobCreate, JobResponse, JobUpdate, JobSearchFilters

router = APIRouter(prefix="/api/v1/jobs", tags=["jobs"])


@router.get("/", response_model=list[JobResponse])
def get_jobs(
    keyword: str = None,
    location: str = None,
    industry: str = None,
    salary_min: int = None,
    salary_max: int = None,
    education_requirement: str = None,
    experience_requirement: int = None,
    db: Session = Depends(get_db)
):
    filters = JobSearchFilters(
        keyword=keyword,
        location=location,
        industry=industry,
        salary_min=salary_min,
        salary_max=salary_max,
        education_requirement=education_requirement,
        experience_requirement=experience_requirement
    )
    jobs = get_all_jobs(db, filters)
    return jobs


@router.get("/{job_id}", response_model=JobResponse)
def get_job(job_id: str, db: Session = Depends(get_db)):
    job = get_job_by_id(db, job_id)
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found"
        )
    return job


@router.post("/", response_model=JobResponse, status_code=status.HTTP_201_CREATED)
def create_job_api(
    job: JobCreate,
    current_user: User = Depends(get_current_company),
    db: Session = Depends(get_db)
):
    new_job = create_job(db, str(current_user.id), job)
    return new_job


@router.put("/{job_id}", response_model=JobResponse)
def update_job_api(
    job_id: str,
    job_update: JobUpdate,
    current_user: User = Depends(get_current_company),
    db: Session = Depends(get_db)
):
    job = get_job_by_id(db, job_id)
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found"
        )
    
    if str(job.company_id) != str(current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to update this job"
        )
    
    updated_job = update_job(db, job, job_update)
    return updated_job


@router.delete("/{job_id}", status_code=status.HTTP_204_NO_CONTENT)
def delete_job_api(
    job_id: str,
    current_user: User = Depends(get_current_company),
    db: Session = Depends(get_db)
):
    job = get_job_by_id(db, job_id)
    if not job:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Job not found"
        )
    
    if str(job.company_id) != str(current_user.id):
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail="Not authorized to delete this job"
        )
    
    delete_job(db, job)