# backend/database.py
from collections.abc import Generator

from config import DATABASE_URL
from sqlmodel import Session, create_engine

engine = create_engine(DATABASE_URL, pool_pre_ping=True)


def get_session() -> Generator[Session, None, None]:
    with Session(engine) as session:
        yield session
