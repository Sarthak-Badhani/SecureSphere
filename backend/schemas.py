from pydantic import BaseModel


class EmployeeCreate(BaseModel):

    employee_id: str

    name: str

    department: str

    vehicle_number: str


class EmployeeResponse(EmployeeCreate):

    id: int

    class Config:
        from_attributes = True