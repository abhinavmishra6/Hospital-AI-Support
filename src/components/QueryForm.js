import React, { useState } from "react";
import { addQuery } from "../services/queryService";

function QueryForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      await addQuery({
        name: name,
        message: message
      });

      setName("");
      setMessage("");
      setSubmitted(true);
      
      // Reset success message after 3 seconds
      setTimeout(() => {
        setSubmitted(false);
      }, 3000);
    } catch (error) {
      console.error("Error submitting query:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Submit Your Query</h2>
      
      {submitted && (
        <div className="success-message">
          Query submitted successfully! Our staff will respond shortly.
        </div>
      )}

      <div className="form-group">
        <label htmlFor="name">Patient Name</label>
        <input
          id="name"
          type="text"
          placeholder="Enter your full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>

      <div className="form-group">
        <label htmlFor="message">Your Query</label>
        <textarea
          id="message"
          placeholder="Describe your concern or question..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          required
        />
      </div>

      <button type="submit" disabled={loading}>
        {loading ? "Submitting..." : "Submit Query"}
      </button>
    </form>
  );
}

export default QueryForm;

