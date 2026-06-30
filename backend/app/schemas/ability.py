from pydantic import BaseModel, field_validator
from datetime import datetime
from typing import Optional


class AbilityNodeBase(BaseModel):
    skill_name: str
    skill_type: str
    proficiency: int = 0
    weight: float = 1.0
    transferable: bool = False


class AbilityNodeCreate(AbilityNodeBase):
    parent_id: Optional[str] = None

    @field_validator('proficiency')
    def proficiency_range(cls, v):
        if v < 0 or v > 100:
            raise ValueError('Proficiency must be between 0 and 100')
        return v


class AbilityNodeUpdate(BaseModel):
    proficiency: Optional[int] = None
    weight: Optional[float] = None
    transferable: Optional[bool] = None

    @field_validator('proficiency')
    def proficiency_range(cls, v):
        if v is not None and (v < 0 or v > 100):
            raise ValueError('Proficiency must be between 0 and 100')
        return v


class AbilityNodeResponse(AbilityNodeBase):
    id: str
    user_id: str
    parent_id: Optional[str]
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class IndustryTemplateResponse(BaseModel):
    name: str
    professional_skills: list[str]
    general_skills: list[str]
    soft_skills: list[str]