SMART CAMPUS SECURITY SYSTEM

        Face Recognition + Vehicle Number Recognition + FastAPI

         AI Powered Entry & Exit Management for Smart Campuses


PROJECT OVERVIEW

The Smart Campus Security System is an AI-powered campus access management solution that automates entry and exit using two independent authentication methods:

🚶 Pedestrian Entry using Face Recognition
🚗 Vehicle Entry using Automatic Number Plate Recognition (ANPR)

Both systems operate independently, allowing employees to enter on foot or by vehicle. Every successful authentication is recorded in the access logs and reflected on the live dashboard.


# Project Setup and How to Run the Project

## 1️⃣ Clone the Repository

```bash
git clone https://github.com/Sarthak-Badhani/smart-campus-security.git

cd smart-campus-security
```

---

# Backend Setup

Open a terminal.

Navigate to the backend folder.

```bash
cd backend
```

---

### Create a Virtual Environment (Recommended)

#### Windows

```bash
python -m venv venv
```

Activate the virtual environment.

```bash
venv\Scripts\activate
```

---

### Install Required Python Packages

```bash
pip install -r requirements.txt
```

---

### Start the FastAPI Backend

```bash
python -m uvicorn main:app --reload
```

The backend will start at

```
http://127.0.0.1:8000
```

Swagger API Documentation

```
http://127.0.0.1:8000/docs
```

Keep this terminal running.

---

# Frontend Setup

Open **another terminal**.

Navigate to the frontend folder.

```bash
cd frontend
```

Install Node.js dependencies.

```bash
npm install
```

Run the React application.

```bash
npm run dev
```

Frontend will start at

```
http://localhost:5173
```

Open this URL in your browser.

---

# Running the Application

After both backend and frontend are running:

### Step 1

Open

```
http://localhost:5173
```

---

### Step 2

Navigate to **Employee Management**

- Add Employee ID
- Add Name
- Add Department
- Add Vehicle Number

Click

```
Add Employee
```

---

### Step 3

Upload the employee's face image.

After upload, the system automatically:

- Stores the face image
- Retrains the Face Recognition model

---

### Step 4

Open **Pedestrian Gate**

- Allow webcam access.
- The camera starts automatically.
- Employees are recognized using Face Recognition.
- Entry/Exit logs are generated automatically.

---

### Step 5

Open **Vehicle Gate**

- Allow webcam access.
- Point the camera toward the vehicle number plate.
- The system performs OCR.
- Registered vehicles are granted access.
- Entry/Exit logs are generated automatically.

---

### Step 6

Open **Logs**

View complete access history including:

- Employee ID
- Employee Name
- Entry/Exit Status
- Timestamp

---

### Step 7

Open **Dashboard**

Monitor live statistics:

- Total Employees
- Total Entries
- Total Exits
- Employees Currently Inside Campus

---

# Stopping the Project

To stop the application:

Backend terminal

```
CTRL + C
```

Frontend terminal

```
CTRL + C
```

---

# Default URLs

| Service | URL |
|----------|-----|
| Frontend | http://localhost:5173 |
| Backend | http://127.0.0.1:8000 |
| Swagger Documentation | http://127.0.0.1:8000/docs |

---

# Project Demonstration Flow

```text
Start Backend
        │
        ▼
Start Frontend
        │
        ▼
Open Dashboard
        │
        ▼
Register Employee
        │
        ▼
Upload Face Image
        │
        ▼
Automatic Model Training
        │
        ▼
Pedestrian Recognition
        │
        ▼
Vehicle Recognition
        │
        ▼
Access Logs Updated
        │
        ▼
Dashboard Updated
```



SYSTEM ARCHITECTURE

                           +--------------------+
                           |     React UI       |
                           +--------------------+
                                      |
                     -----------------------------------
                     |                                 |
             Pedestrian Gate                    Vehicle Gate
                     |                                 |
               Webcam Capture                  Webcam Capture
                     |                                 |
             Face Recognition                Number Plate OCR
                     |                                 |
          Employee Verification           Vehicle Verification
                     |                                 |
                     -----------FastAPI Backend---------
                                   |
                    -------------------------------
                    |                             |
             Employee Database              Access Logs
                    |
             SQLite Database


PROJECT FLOW

                Employee Registration

                        │

                        ▼

              Upload Employee Face

                        │

                        ▼

          Train Face Recognition Model

                        │

        ┌───────────────┴───────────────┐
        │                               │
        ▼                               ▼

 Pedestrian Entry                Vehicle Entry

        │                               │

        ▼                               ▼

 Webcam Capture                 Webcam Capture

        │                               │

        ▼                               ▼

 Face Recognition          Number Plate Recognition

        │                               │

        ▼                               ▼

 Employee Verification      Vehicle Verification

        │                               │

        ▼                               ▼

 Access Granted / Denied     Access Granted / Denied

        │                               │

        └──────────────┬────────────────┘
                       ▼

               Access Log Generated

                       ▼

             Dashboard Updated



FOLDER STRUCTURE

smart-campus-security/

│
├── backend/
│   │
│   ├── main.py
│   ├── crud.py
│   ├── models.py
│   ├── schemas.py
│   ├── database.py
│   ├── recognizer.py
│   ├── vehicle_recognizer.py
│   │
│   ├── trainer/
│   │      ├── train_model.py
│   │      ├── trainer.yml
│   │      └── labels.txt
│   │
│   ├── uploads/
│   │
│   └── security.db
│
├── frontend/
│   │
│   ├── src/
│   │     ├── pages/
│   │     ├── components/
│   │     ├── App.jsx
│   │     └── main.jsx
│   │
│   └── package.json
│
├── README.md
└── requirements.txt



TECHNOLOGY STACK
                    Technology Stack

               +----------------------+
               |      Frontend        |
               +----------------------+
               | React               |
               | Vite                |
               | React Router        |
               +----------------------+

                          │

               +----------------------+
               |      Backend         |
               +----------------------+
               | FastAPI             |
               | SQLAlchemy          |
               | SQLite              |
               +----------------------+

                          │

               +-------------------------+
               | Artificial Intelligence |
               +-------------------------+
               | OpenCV              |
               | Haar Cascade        |
               | LBPH                |
               | EasyOCR             |
               +----------------------+


FUNCTIONAL MODULES

Smart Campus Security System
│
├── Dashboard
│      ├── Employee Count
│      ├── Entries
│      ├── Exits
│      └── Inside Campus
│
├── Employee Management
│      ├── Add Employee
│      ├── Delete Employee
│      ├── Upload Face
│      └── Register Vehicle
│
├── Face Recognition
│      ├── Face Detection
│      ├── Multi Face Recognition
│      ├── Auto Scan
│      ├── Duplicate Prevention
│      └── Entry/Exit Detection
│
├── Vehicle Recognition
│      ├── Webcam
│      ├── OCR
│      ├── Vehicle Matching
│      └── Entry/Exit
│
└── Access Logs
       ├── Timestamp
       ├── Employee ID
       ├── Name
       ├── Entry
       └── Exit


DATABASE SCHEMA

+--------------------------------------------------+
|                  Employee                        |
+--------------------------------------------------+
| id                                               |
| employee_id                                      |
| name                                             |
| department                                       |
| vehicle_number                                   |
| face_image                                       |
+--------------------------------------------------+

                     │
                     │
                     ▼

+--------------------------------------------------+
|                AccessLog                         |
+--------------------------------------------------+
| id                                               |
| employee_id                                      |
| employee_name                                    |
| access_type                                      |
| timestamp                                        |
+--------------------------------------------------+


API Architecture

React Frontend

        │

        ▼

FastAPI REST APIs

        │

        ├──────────────► Employee APIs

        ├──────────────► Face Recognition API

        ├──────────────► Vehicle Recognition API

        ├──────────────► Logs API

        └──────────────► Dashboard API

                    │

                    ▼

               SQLite Database


FUTURE ENHANCEMENTS

AI Attendance System

↓

Visitor Management

↓

Mobile Application

↓

Cloud Database

↓

RFID Integration

↓

Email Alerts

↓

SMS Notifications

↓

CCTV Analytics