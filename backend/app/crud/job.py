from sqlalchemy import and_
from sqlalchemy.orm import Session
from uuid import uuid4

from app.models.job import Job, JobStatus
from app.schemas.job import JobCreate, JobUpdate, JobSearchFilters


def get_job_by_id(db: Session, job_id: str) -> Job | None:
    return db.query(Job).filter(Job.id == job_id).first()


def get_jobs_by_company(db: Session, company_id: str) -> list[Job]:
    return db.query(Job).filter(Job.company_id == company_id).all()


def get_all_jobs(db: Session, filters: JobSearchFilters = None) -> list[Job]:
    query = db.query(Job).filter(Job.status == JobStatus.ACTIVE)
    
    if filters:
        if filters.keyword:
            query = query.filter(
                and_(
                    Job.title.contains(filters.keyword),
                    Job.description.contains(filters.keyword)
                )
            )
        if filters.location:
            query = query.filter(Job.location.contains(filters.location))
        if filters.industry:
            query = query.filter(Job.industry == filters.industry)
        if filters.salary_min:
            query = query.filter(Job.salary_max >= filters.salary_min)
        if filters.salary_max:
            query = query.filter(Job.salary_min <= filters.salary_max)
        if filters.education_requirement:
            query = query.filter(Job.education_requirement == filters.education_requirement)
        if filters.experience_requirement:
            query = query.filter(Job.experience_requirement <= filters.experience_requirement)
    
    return query.all()


def create_job(db: Session, company_id: str, job: JobCreate) -> Job:
    db_job = Job(
        id=str(uuid4()),
        company_id=company_id,
        title=job.title,
        description=job.description,
        requirements=job.requirements,
        location=job.location,
        salary_min=job.salary_min,
        salary_max=job.salary_max,
        education_requirement=job.education_requirement,
        experience_requirement=job.experience_requirement,
        industry=job.industry
    )
    db.add(db_job)
    db.commit()
    db.refresh(db_job)
    return db_job


def update_job(db: Session, db_job: Job, job_update: JobUpdate) -> Job:
    if job_update.title is not None:
        db_job.title = job_update.title
    if job_update.description is not None:
        db_job.description = job_update.description
    if job_update.requirements is not None:
        db_job.requirements = job_update.requirements
    if job_update.location is not None:
        db_job.location = job_update.location
    if job_update.salary_min is not None:
        db_job.salary_min = job_update.salary_min
    if job_update.salary_max is not None:
        db_job.salary_max = job_update.salary_max
    if job_update.education_requirement is not None:
        db_job.education_requirement = job_update.education_requirement
    if job_update.experience_requirement is not None:
        db_job.experience_requirement = job_update.experience_requirement
    if job_update.industry is not None:
        db_job.industry = job_update.industry
    if job_update.status is not None:
        db_job.status = job_update.status
    db.commit()
    db.refresh(db_job)
    return db_job


def delete_job(db: Session, db_job: Job) -> None:
    db.delete(db_job)
    db.commit()