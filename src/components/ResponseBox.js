import React, { useState, useEffect } from "react";
import { generateSuggestion } from "../services/aiSuggestion";
import { updateResponse } from "../services/queryService";

function ResponseBox({ query }) {
  const [draft, setDraft] = useState("");
  const [sending, setSending] = useState(false);
  const [aiData, setAiData] = useState(null);

  useEffect(() => {
    if (query) {
      // Get keyword-based suggestion
      const result = generateSuggestion(query.message);
      setDraft(result.reply);
      setAiData(result.meta);
    }
  }, [query]);

  const sendResponse = async () => {
    setSending(true);
    try {
      await updateResponse(query.id, draft);
      alert("Response sent successfully!");
    } catch (error) {
      console.error("Error:", error);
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
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="20" height="20">
          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>
        </svg>
        Suggested Response
      </h3>

      {aiData && (
        <div className="ai-meta">
          <span className="ai-category">{aiData.category}</span>
          <span className="ai-confidence">{aiData.confidence}%</span>
        </div>
      )}

      <div className="query-details">
        <p><strong>Patient:</strong> {query.name}</p>
        <p><strong>Query:</strong> {query.message}</p>
      </div>

      {aiData?.guideline && (
        <div className="guideline-box">
          <strong>Guideline:</strong> {aiData.guideline}
        </div>
      )}

      <textarea
        rows="5"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        placeholder="Edit the response..."
      />

      <button onClick={sendResponse} disabled={sending}>
        {sending ? "Sending..." : "Send Response"}
      </button>
    </div>
  );
}

export default ResponseBox;

