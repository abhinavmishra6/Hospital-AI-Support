import React, { useState } from "react";
import { Link } from "react-router-dom";
import QueryForm from "../components/QueryForm";
import { getQueriesByName } from "../services/queryService";

function PatientDashboard() {
  const [searchName, setSearchName] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [searched, setSearched] = useState(false);

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!searchName.trim()) return;

    setSearching(true);
    setSearched(true);
    try {
      const results = await getQueriesByName(searchName.trim());
      setSearchResults(results);
    } catch (error) {
      console.error("Error searching:", error);
    } finally {
      setSearching(false);
    }
  };

  return (
    <div className="patient-dashboard">
      <header className="patient-header">
        <div className="header-content">
          <div className="hospital-brand">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2L2 7l10 5 10-5-10-5z"/>
              <path d="M2 17l10 5 10-5"/>
              <path d="M2 12l10 5 10-5"/>
            </svg>
            <h1>Hospital AI Support</h1>
          </div>
          <Link to="/login" className="staff-link">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
            Staff Portal
          </Link>
        </div>
      </header>

      <main className="patient-main">
        <div className="welcome-section">
          <h2>Welcome to Patient Support</h2>
          <p>Submit your query and our staff will assist you shortly.</p>
        </div>

        <div className="query-form-container">
          <QueryForm />
        </div>

        {/* Response Lookup Section */}
        <div className="response-lookup-container">
          <h2>Check Your Response</h2>
          <p className="lookup-subtitle">Enter your name to view your query responses</p>
          
          <form onSubmit={handleSearch} className="search-form">
            <input
              type="text"
              placeholder="Enter your name"
              value={searchName}
              onChange={(e) => setSearchName(e.target.value)}
              required
            />
            <button type="submit" disabled={searching}>
              {searching ? "Searching..." : "Search"}
            </button>
          </form>

          {searched && (
            <div className="search-results">
              {searchResults.length === 0 ? (
                <div className="no-results">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <line x1="12" y1="8" x2="12" y2="12"/>
                    <line x1="12" y1="16" x2="12.01" y2="16"/>
                  </svg>
                  <p>No queries found for "{searchName}"</p>
                </div>
              ) : (
                searchResults.map((result) => (
                  <div key={result.id} className="result-card">
                    <div className="result-header">
                      <span className={`status-badge ${result.status}`}>
                        {result.status === "resolved" ? "✓ Resolved" : "⏳ Pending"}
                      </span>
                    </div>
                    <div className="result-body">
                      <p><strong>Your Query:</strong> {result.message}</p>
                      {result.response && (
                        <div className="response-content">
                          <strong>Doctor's Response:</strong>
                          <p>{result.response}</p>
                        </div>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        <div className="info-cards">
          <div className="info-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
                <line x1="16" y1="2" x2="16" y2="6"/>
                <line x1="8" y1="2" x2="8" y2="6"/>
                <line x1="3" y1="10" x2="21" y2="10"/>
              </svg>
            </div>
            <h3>Appointments</h3>
            <p>Book appointments through our portal or visit reception</p>
          </div>

          <div className="info-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
              </svg>
            </div>
            <h3>Medical Reports</h3>
            <p>Access your reports within 24 hours of consultation</p>
          </div>

          <div className="info-card">
            <div className="card-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <rect x="1" y="4" width="22" height="16" rx="2" ry="2"/>
                <line x1="1" y1="10" x2="23" y2="10"/>
              </svg>
            </div>
            <h3>Billing</h3>
            <p>Contact billing department for payment inquiries</p>
          </div>
        </div>
      </main>

      <footer className="patient-footer">
        <p>&copy; 2024 Hospital AI Support. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default PatientDashboard;

