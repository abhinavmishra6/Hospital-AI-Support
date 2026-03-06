import React, { useEffect, useState } from "react";
import QueryList from "../components/QueryList";
import ResponseBox from "../components/ResponseBox";
import { getQueries } from "../services/queryService";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";

function StaffDashboard() {
  const [queries, setQueries] = useState([]);
  const [selectedQuery, setSelectedQuery] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    async function loadQueries() {
      const data = await getQueries();
      setQueries(data);
    }

    loadQueries();
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/login");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  return (
    <div className="staff-dashboard">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Staff Dashboard</h1>
          <button className="logout-btn" onClick={handleLogout}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
              <polyline points="16 17 21 12 16 7"/>
              <line x1="21" y1="12" x2="9" y2="12"/>
            </svg>
            Logout
          </button>
        </div>
      </header>

      <main className="dashboard-content">
        <div className="query-section">
          <div className="section-header">
            <h2>Patient Queries</h2>
            <span className="query-count">{queries.length} pending</span>
          </div>
          <QueryList queries={queries} onSelect={setSelectedQuery} />
        </div>

        <div className="response-section">
          <ResponseBox query={selectedQuery} />
        </div>
      </main>
    </div>
  );
}

export default StaffDashboard;

