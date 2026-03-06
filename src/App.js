import React from "react";
import PatientDashboard from "./pages/PatientDashboard";
import StaffDashboard from "./pages/StaffDashboard";
import "./styles/dashboard.css";
function App() {

  return (
    <div>

      <PatientDashboard/>

      <hr/>

      <StaffDashboard/>

    </div>
  );
}

export default App;