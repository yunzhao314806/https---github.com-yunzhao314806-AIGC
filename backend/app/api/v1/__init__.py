from fastapi import APIRouter

from app.api.v1.users import router as users_router
from app.api.v1.ability_graph import router as ability_graph_router
from app.api.v1.jobs import router as jobs_router
from app.api.v1.job_matches import router as job_matches_router

router = APIRouter()

router.include_router(users_router)
router.include_router(ability_graph_router)
router.include_router(jobs_router)
router.include_router(job_matches_router)