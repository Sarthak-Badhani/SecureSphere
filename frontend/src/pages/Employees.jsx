import { useEffect, useState } from "react";
import "./Employees.css";

function Employees() {

  const [employees, setEmployees] = useState([]);

  const [employeeId, setEmployeeId] = useState("");
  const [name, setName] = useState("");
  const [department, setDepartment] = useState("");
  const [vehicleNumber, setVehicleNumber] = useState("");

  const [faceFile, setFaceFile] = useState(null);
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    loadEmployees();
  }, []);

  const loadEmployees = async () => {

    try {

      const response =
        await fetch(
          "http://127.0.0.1:8000/employees"
        );

      const data =
        await response.json();

      setEmployees(data);

    } catch (error) {

      console.error(error);

    }
  };

  const createEmployee = async () => {

    try {

      if (
        !employeeId ||
        !name ||
        !department ||
        !vehicleNumber
      ) {

        alert("Fill all fields");
        return;
      }

      const employeeResponse =
        await fetch(
          "http://127.0.0.1:8000/employees",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json"
            },

            body: JSON.stringify({
              employee_id: employeeId,
              name: name,
              department: department,
              vehicle_number:
                vehicleNumber
            })
          }
        );

      if (!employeeResponse.ok) {

        alert(
          "Failed to create employee"
        );

        return;
      }

      if (faceFile) {

        const formData =
          new FormData();

        formData.append(
          "file",
          faceFile
        );

        await fetch(
          `http://127.0.0.1:8000/upload-face/${employeeId}`,
          {
            method: "POST",
            body: formData
          }
        );
      }

      alert(
        "Employee Added Successfully"
      );

      setEmployeeId("");
      setName("");
      setDepartment("");
      setVehicleNumber("");

      setFaceFile(null);
      setPreview(null);

      loadEmployees();

    } catch (error) {

      console.error(error);

    }
  };

  const deleteEmployee =
    async (id) => {

      const confirmDelete =
        window.confirm(
          "Delete employee?"
        );

      if (!confirmDelete) {
        return;
      }

      try {

        const response =
          await fetch(
            `http://127.0.0.1:8000/employees/${id}`,
            {
              method: "DELETE"
            }
          );

        if (response.ok) {

          loadEmployees();

        }

      } catch (error) {

        console.error(error);

      }
    };

  const handleFileChange =
    (event) => {

      const file =
        event.target.files[0];

      if (!file) return;

      setFaceFile(file);

      setPreview(
        URL.createObjectURL(file)
      );
    };

  return (

    <div className="employee-page">

      <h1 className="employee-title">
        Employee Management
      </h1>

      <div className="employee-layout">

        <div className="form-card">

          <h2>
            Add Employee
          </h2>

          <input
            type="text"
            placeholder="Employee ID"
            value={employeeId}
            onChange={(e) =>
              setEmployeeId(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) =>
              setName(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Department"
            value={department}
            onChange={(e) =>
              setDepartment(
                e.target.value
              )
            }
          />

          <input
            type="text"
            placeholder="Vehicle Number"
            value={vehicleNumber}
            onChange={(e) =>
              setVehicleNumber(
                e.target.value
              )
            }
          />

          {preview && (

            <div className="preview-container">

              <img
                src={preview}
                alt="Preview"
                className="preview-image"
              />

            </div>

          )}

          <label className="upload-label">

            Face Image

            <input
              type="file"
              accept="image/*"
              onChange={
                handleFileChange
              }
            />

          </label>

          <button
            className="create-btn"
            onClick={
              createEmployee
            }
          >
            Create Employee
          </button>

        </div>

        <div className="employee-grid">

          {employees.map((emp) => (

            <div
              className="employee-card"
              key={emp.id}
            >

              {emp.face_image ? (

                <img
                  src={`http://127.0.0.1:8000/${emp.face_image}`}
                  alt={emp.name}
                  className="employee-photo"
                />

              ) : (

                <div className="empty-photo">
                  No Image
                </div>

              )}

              <div className="employee-info">

                <h3>
                  {emp.name}
                </h3>

                <p>
                  <strong>ID:</strong>{" "}
                  {emp.employee_id}
                </p>

                <p>
                  <strong>Department:</strong>{" "}
                  {emp.department}
                </p>

                <p>
                  <strong>Vehicle:</strong>{" "}
                  {emp.vehicle_number}
                </p>

              </div>

              <button
                className="delete-btn"
                onClick={() =>
                  deleteEmployee(
                    emp.id
                  )
                }
              >
                Delete Employee
              </button>

            </div>

          ))}

        </div>

      </div>

    </div>

  );
}

export default Employees;