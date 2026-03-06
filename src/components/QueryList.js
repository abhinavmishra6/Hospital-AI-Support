import React from "react";

function QueryList({ queries, onSelect }) {

  return (
    <div>

      <h2>Patient Queries</h2>

      {queries.map((q) => (

        <div className="query-card" key={q.id}>

          <p><b>Name:</b> {q.name}</p>
          <p><b>Query:</b> {q.message}</p>
          <p><b>Status:</b> {q.status}</p>

          <button onClick={() => onSelect(q)}>
            Respond
          </button>

        </div>

      ))}

    </div>
  );
}

export default QueryList;