import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import PedestrianGate from "./pages/PedestrianGate";
import VehicleGate from "./pages/VehicleGate";
import Employees from "./pages/Employees";
import Logs from "./pages/Logs";

import "./App.css";

function App() {

  return (

    <BrowserRouter>

      <div className="navbar">

        <Link to="/">Dashboard</Link>

        <Link to="/pedestrian">
          Pedestrian Gate
        </Link>

        <Link to="/vehicle">
          Vehicle Gate
        </Link>

        <Link to="/employees">
          Employees
        </Link>

        <Link to="/logs">
          Logs
        </Link>

      </div>

      <Routes>

        <Route
          path="/"
          element={<Dashboard />}
        />

        <Route
          path="/pedestrian"
          element={<PedestrianGate />}
        />

        <Route
          path="/vehicle"
          element={<VehicleGate />}
        />

        <Route
          path="/employees"
          element={<Employees />}
        />

        <Route
          path="/logs"
          element={<Logs />}
        />

      </Routes>

    </BrowserRouter>

  );
}

export default App;