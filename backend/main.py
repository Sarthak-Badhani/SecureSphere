from fastapi import FastAPI
from fastapi import HTTPException
from fastapi import UploadFile, File
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles

from database import SessionLocal
from database import engine
from database import Base

from datetime import datetime
from datetime import timedelta

import shutil
import os
import subprocess
import sys

import models
import schemas
import crud
import recognizer
import vehicle_recognizer

# Create all database tables
Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Smart Campus Security System"
)

app.mount(
    "/uploads",
    StaticFiles(directory="uploads"),
    name="uploads"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173"
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def home():

    return {
        "message": "Smart Campus Security System Running"
    }


@app.post("/employees")
def create_employee(employee: schemas.EmployeeCreate):

    db = SessionLocal()

    try:
        return crud.create_employee(db, employee)

    finally:
        db.close()


@app.get("/employees")
def get_employees():

    db = SessionLocal()

    try:
        return crud.get_employees(db)

    finally:
        db.close()


@app.delete("/employees/{employee_id}")
def delete_employee(employee_id: int):

    db = SessionLocal()

    try:

        deleted = crud.delete_employee(
            db,
            employee_id
        )

        if not deleted:

            raise HTTPException(
                status_code=404,
                detail="Employee not found"
            )

        return {
            "message": "Employee deleted successfully"
        }

    finally:
        db.close()


@app.post("/upload-face/{employee_id}")
def upload_face(
    employee_id: str,
    file: UploadFile = File(...)
):

    db = SessionLocal()

    try:

        file_path = f"uploads/{employee_id}.jpg"

        with open(file_path, "wb") as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        crud.update_face_image(
            db,
            employee_id,
            file_path
        )

        subprocess.run(
    [
        sys.executable,
        "trainer/train_model.py"
    ],
    check=True
)

        return {

            "message":
                "Face uploaded and model retrained successfully",

            "path":
                file_path

        }

    finally:

        db.close()


@app.get("/logs")
def get_logs():

    db = SessionLocal()

    try:

        return db.query(
            models.AccessLog
        ).all()

    finally:

        db.close()


@app.post("/recognize-face")
def recognize_face(
    file: UploadFile = File(...)
):

    temp_path = "temp.jpg"

    with open(temp_path, "wb") as buffer:

        shutil.copyfileobj(
            file.file,
            buffer
        )

    results = recognizer.recognize_face(
        temp_path
    )

    if os.path.exists(temp_path):

        os.remove(temp_path)

    if results is None:

        return {

            "status":
                "Access Denied",

            "message":
                "Unknown Person"

        }

    db = SessionLocal()

    try:

        recognized_people = []

        for result in results:

            employee = (
                crud.get_employee_by_employee_id(
                    db,
                    result["employee_id"]
                )
            )

            if employee is None:

                continue

            last_log = (
                crud.get_last_access_log(
                    db,
                    employee.employee_id
                )
            )

            skip_log = False

            if last_log:

                time_difference = (
                    datetime.utcnow()
                    -
                    last_log.timestamp
                )

                if time_difference < timedelta(seconds=30):

                    skip_log = True

            if skip_log:

                access_type = (
                    last_log.access_type
                )

            else:

                if last_log is None:

                    access_type = "ENTRY"

                elif (
                    last_log.access_type
                    ==
                    "ENTRY"
                ):

                    access_type = "EXIT"

                else:

                    access_type = "ENTRY"

                crud.create_access_log(
                    db,
                    employee.employee_id,
                    employee.name,
                    access_type
                )

            recognized_people.append({

                "employee_id":
                    employee.employee_id,

                "name":
                    employee.name,

                "department":
                    employee.department,

                "access_type":
                    access_type,

                "confidence":
                    result["confidence"]

            })

        if len(recognized_people) == 0:

            return {

                "status":
                    "Access Denied",

                "message":
                    "No Registered Employee Found"

            }

        return {

            "status":
                "Access Granted",

            "count":
                len(recognized_people),

            "people":
                recognized_people

        }

    finally:

        db.close()    

@app.post("/recognize-vehicle")
def recognize_vehicle(
    file: UploadFile = File(...)
):

    db = SessionLocal()

    try:

        file_path = "vehicle_capture.jpg"

        with open(
            file_path,
            "wb"
        ) as buffer:

            shutil.copyfileobj(
                file.file,
                buffer
            )

        vehicle_number = (
            vehicle_recognizer
            .recognize_vehicle_number(
                file_path
            )
        )

        employee = (
            crud.get_employee_by_vehicle(
                db,
                vehicle_number
            )
        )

        if employee:

            last_log = crud.get_last_access_log(
                db,
                employee.employee_id
            )

            if last_log is None:

                access_type = "ENTRY"

            elif last_log.access_type == "ENTRY":

                access_type = "EXIT"

            else:

                access_type = "ENTRY"

            crud.create_access_log(
                db,
                employee.employee_id,
                employee.name,
                access_type
            )

            return {

                "status":
                    "Access Granted",

                "access_type":
                    access_type,

                "employee_id":
                    employee.employee_id,

                "name":
                    employee.name,

                "department":
                    employee.department,

                "vehicle_number":
                    vehicle_number

            }

        return {

            "status":
                "Access Denied",

            "vehicle_number":
                vehicle_number,

            "message":
                "Vehicle Not Registered"

        }

    finally:

        db.close()