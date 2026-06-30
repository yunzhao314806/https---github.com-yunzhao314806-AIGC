import json
from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text, func, TypeDecorator
from app.core.database import Base


class JSONEncodedList(TypeDecorator):
    impl = Text

    def process_bind_param(self, value, dialect):
        if value is not None:
            return json.dumps(value)
        return None

    def process_result_value(self, value, dialect):
        if value is not None:
            return json.loads(value)
        return None


class MatchResult(Base):
    __tablename__ = "match_results"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    job_id = Column(String, ForeignKey("jobs.id"), nullable=False)
    match_score = Column(Integer, nullable=False)
    structured_score = Column(Integer, nullable=False)
    rule_score = Column(Integer, nullable=False)
    education_penalty = Column(Float, default=0.0)
    highlights = Column(JSONEncodedList, nullable=False)
    gaps = Column(JSONEncodedList, nullable=False)
    suggestions = Column(JSONEncodedList, nullable=False)
    created_at = Column(DateTime(timezone=True), server_default=func.now())