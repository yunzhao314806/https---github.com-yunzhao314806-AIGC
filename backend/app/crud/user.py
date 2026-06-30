from sqlalchemy.orm import Session
from uuid import uuid4

from app.models.user import User, UserRole
from app.schemas.user import UserCreate, UserUpdate
from app.utils.security import get_password_hash


def get_user_by_email(db: Session, email: str) -> User | None:
    return db.query(User).filter(User.email == email).first()


def get_user_by_id(db: Session, user_id: str) -> User | None:
    return db.query(User).filter(User.id == user_id).first()


def create_user(db: Session, user: UserCreate, role: UserRole = UserRole.JOB_SEEKER) -> User:
    db_user = User(
        id=str(uuid4()),
        email=user.email,
        password_hash=get_password_hash(user.password),
        name=user.name,
        role=role
    )
    db.add(db_user)
    db.commit()
    db.refresh(db_user)
    return db_user


def update_user(db: Session, db_user: User, user_update: UserUpdate) -> User:
    if user_update.name is not None:
        db_user.name = user_update.name
    if user_update.industry is not None:
        db_user.industry = user_update.industry
    db.commit()
    db.refresh(db_user)
    return db_user