import json
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text, func, TypeDecorator
from app.core.database import Base


class JobStatus:
    ACTIVE = "active"
    INACTIVE = "inactive"
    FILLED = "filled"


class JSONEncodedDict(TypeDecorator):
    impl = Text

    def process_bind_param(self, value, dialect):
        if value is not None:
            return json.dumps(value)
        return None

    def process_result_value(self, value, dialect):
        if value is not None:
            return json.loads(value)
        return None


class Job(Base):
    __tablename__ = "jobs"

    id = Column(String, primary_key=True, index=True)
    company_id = Column(String, ForeignKey("users.id"), nullable=False)
    title = Column(String, nullable=False)
    description = Column(Text, nullable=False)
    requirements = Column(JSONEncodedDict, nullable=False)
    location = Column(String, nullable=False)
    salary_min = Column(Integer, nullable=False)
    salary_max = Column(Integer, nullable=False)
    education_requirement = Column(String, nullable=False)
    experience_requirement = Column(Integer, nullable=False)
    industry = Column(String, nullable=False)
    status = Column(String, default=JobStatus.ACTIVE, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())