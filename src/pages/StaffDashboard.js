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
  const [activeTab, setActiveTab] = useState("pending");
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

  // Separate queries by status
  const pendingQueries = queries.filter(q => q.status === "pending");
  const resolvedQueries = queries.filter(q => q.status === "resolved");

  // Calculate statistics
  const totalQueries = queries.length;
  const resolvedCount = resolvedQueries.length;
  const pendingCount = pendingQueries.length;

  // Get queries to display based on active tab
  const displayedQueries = activeTab === "pending" ? pendingQueries : resolvedQueries;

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

      <main className="staff-main">
        <div className="dashboard-layout">
          <div className="query-section">
            {/* Tab Navigation */}
            <div className="tab-navigation">
              <button 
                className={`tab-btn ${activeTab === "pending" ? "active" : ""}`}
                onClick={() => setActiveTab("pending")}
              >
                <span className="tab-icon pending">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                </span>
                Pending
                <span className="tab-count">{pendingCount}</span>
              </button>
              <button 
                className={`tab-btn ${activeTab === "resolved" ? "active" : ""}`}
                onClick={() => setActiveTab("resolved")}
              >
                <span className="tab-icon resolved">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                </span>
                Resolved
                <span className="tab-count">{resolvedCount}</span>
              </button>
            </div>

            {/* Query List */}
            <div className="query-list-container">
              {displayedQueries.length === 0 ? (
                <div className="empty-list">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    {activeTab === "pending" ? (
                      <>
                        <circle cx="12" cy="12" r="10"/>
                        <line x1="12" y1="8" x2="12" y2="12"/>
                        <line x1="12" y1="16" x2="12.01" y2="16"/>
                      </>
                    ) : (
                      <>
                        <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
                        <polyline points="22 4 12 14.01 9 11.01"/>
                      </>
                    )}
                  </svg>
                  <p>
                    {activeTab === "pending" 
                      ? "No pending queries" 
                      : "No resolved queries yet"}
                  </p>
                </div>
              ) : (
                <QueryList 
                  queries={displayedQueries} 
                  onSelect={setSelectedQuery}
                  selectedId={selectedQuery?.id}
                />
              )}
            </div>
          </div>

          <div className="response-section">
            <ResponseBox query={selectedQuery} />
          </div>
        </div>
      </main>

      {/* Statistics Section */}
      <footer className="staff-stats">
        <div className="stats-container">
          <div className="stat-card">
            <div className="stat-icon total">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
              </svg>
            </div>
            <div className="stat-info">
              <h3>{totalQueries}</h3>
              <p>Total Requests</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon served">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="20 6 9 17 4 12"/>
              </svg>
            </div>
            <div className="stat-info">
              <h3>{resolvedCount}</h3>
              <p>Requests Served</p>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon remaining">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10"/>
                <polyline points="12 6 12 12 16 14"/>
              </svg>
            </div>
            <div className="stat-info">
              <h3>{pendingCount}</h3>
              <p>Remaining</p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default StaffDashboard;

