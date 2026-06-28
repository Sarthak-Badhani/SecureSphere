from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import DateTime

from database import Base

from datetime import datetime


class Employee(Base):

    __tablename__ = "employees"

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(String, unique=True, nullable=False)

    name = Column(String, nullable=False)

    department = Column(String)

    vehicle_number = Column(String)

    face_image = Column(String)


class AccessLog(Base):

    __tablename__ = "access_logs"

    id = Column(Integer, primary_key=True, index=True)

    employee_id = Column(String)

    employee_name = Column(String)

    access_type = Column(String)

    timestamp = Column(
        DateTime,
        default=datetime.utcnow
    )