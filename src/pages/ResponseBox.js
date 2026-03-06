import React, { useState, useEffect } from "react";
import { generateSuggestion } from "../services/aiSuggestion";
import { updateResponse } from "../services/queryService";

function ResponseBox({ query }) {

  const [draft, setDraft] = useState("");

  useEffect(() => {
    if (query) {
      const suggestion = generateSuggestion(query.message);
      setDraft(suggestion);
    }
  }, [query]);

  const sendResponse = async () => {
    await updateResponse(query.id, draft);
    alert("Response sent");
  };

  if (!query) return null;

  return (
    <div>

      <h3>AI Suggested Response</h3>

      <textarea
        rows="5"
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
      />

      <br/>

      <button onClick={sendResponse}>
        Send Response
      </button>

    </div>
  );
}

export default ResponseBox;