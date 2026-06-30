from sqlalchemy import Column, DateTime, Float, ForeignKey, Integer, String, Text, func, TypeDecorator
from app.core.database import Base
import json


class SkillType:
    PROFESSIONAL = "professional"
    GENERAL = "general"
    SOFT = "soft"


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


class AbilityNode(Base):
    __tablename__ = "ability_nodes"

    id = Column(String, primary_key=True, index=True)
    user_id = Column(String, ForeignKey("users.id"), nullable=False)
    skill_name = Column(String, nullable=False)
    skill_type = Column(String, nullable=False)
    proficiency = Column(Integer, default=0)
    weight = Column(Float, default=1.0)
    transferable = Column(String, default="false")
    parent_id = Column(String, ForeignKey("ability_nodes.id"), nullable=True)
    created_at = Column(DateTime(timezone=True), server_default=func.now())
    updated_at = Column(DateTime(timezone=True), onupdate=func.now())