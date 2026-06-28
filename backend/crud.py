from models import Employee
from models import AccessLog


def create_employee(db, employee):

    new_employee = Employee(
        employee_id=employee.employee_id,
        name=employee.name,
        department=employee.department,
        vehicle_number=employee.vehicle_number,
        face_image=""
    )

    db.add(new_employee)

    db.commit()

    db.refresh(new_employee)

    return new_employee


def get_employees(db):

    return db.query(Employee).all()


def delete_employee(db, employee_id):

    employee = db.query(Employee).filter(
        Employee.id == employee_id
    ).first()

    if employee:

        db.delete(employee)

        db.commit()

        return True

    return False


def get_employee_by_employee_id(
    db,
    employee_id
):

    return db.query(Employee).filter(
        Employee.employee_id == employee_id
    ).first()


def get_last_access_log(
    db,
    employee_id
):

    return db.query(AccessLog).filter(
        AccessLog.employee_id == employee_id
    ).order_by(
        AccessLog.id.desc()
    ).first()


def create_access_log(
    db,
    employee_id,
    employee_name,
    access_type
):

    log = AccessLog(
        employee_id=employee_id,
        employee_name=employee_name,
        access_type=access_type
    )

    db.add(log)

    db.commit()

    db.refresh(log)

    return log


def update_face_image(
    db,
    employee_id,
    file_path
):

    employee = db.query(Employee).filter(
        Employee.employee_id == employee_id
    ).first()

    if employee:

        employee.face_image = file_path

        db.commit()

        db.refresh(employee)

        return employee

    return None

def get_employee_by_vehicle(
    db,
    vehicle_number
):

    return db.query(Employee).filter(
        Employee.vehicle_number == vehicle_number
    ).first()