import React, { useState, useEffect } from "react";
import { generateSuggestion } from "../services/aiSuggestion";
import { updateResponse } from "../services/queryService";

function ResponseBox({ query }) {
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);

  useEffect(() => {
    if (query) {
      const suggestion = generateSuggestion(query.message);
      setDraft(suggestion);
    }
  }, [query]);

  const sendResponse = async () => {
    setSending(true);
    try {
      await updateResponse(query.id, draft);
      alert("Response sent successfully!");
    } catch (error) {
      console.error("Error sending response:", error);
    } finally {
      setSending(false);
    }
  };

  if (!query) {
    return (
      <div className="response-box-empty">
        <div className="empty-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
          </svg>
        </div>
        <p>Select a query from the list to respond</p>
      </div>
    );
  }

  return (
    <div className="response-box">
      <h3>
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M12 2L2 7l10 5 10-5-10-5z"/>
          <path d="M2 17l10 5 10-5"/>
          <path d="M2 12l10 5 10-5"/>
        </svg>
        AI Suggested Response
      </h3>
      
      <div className="query-details">
        <p><strong>Patient:</strong> {query.name}</p>
        <p><strong>Query:</strong> {query.message}</p>
      </div>

      <textarea
        rows="6"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Edit the suggested response..."
      />

      <button onClick={sendResponse} disabled={sending}>
        {sending ? "Sending..." : "Send Response"}
      </button>
    </div>
  );
}

export default ResponseBox;

