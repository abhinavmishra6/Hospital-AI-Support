import React from "react";

function QueryList({ queries, onSelect, selectedId }) {
  return (
    <div className="query-list">
      {queries.map((q) => (
        <div 
          className={`query-card ${selectedId === q.id ? "selected" : ""}`} 
          key={q.id}
          onClick={() => onSelect(q)}
        >
          <div className="query-card-header">
            <span className="patient-name">{q.name}</span>
            <span className={`status-indicator ${q.status}`}>
              {q.status === "resolved" ? "✓ Resolved" : "⏳ Pending"}
            </span>
          </div>
          <p className="query-message">{q.message}</p>
          <button className="respond-btn">
            {q.status === "resolved" ? "View Response" : "Respond"}
          </button>
        </div>
      ))}
    </div>
  );
}

export default QueryList;

