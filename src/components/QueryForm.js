import React, { useState } from "react";
import { addQuery } from "../services/queryService";

function QueryForm() {

  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    await addQuery({
      name: name,
      message: message
    });

    setName("");
    setMessage("");

    alert("Query submitted");
  };

  return (
    <form onSubmit={handleSubmit}>

      <h2>Submit Query</h2>

      <input
        type="text"
        placeholder="Patient Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <textarea
        placeholder="Enter your query"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button type="submit">Submit</button>

    </form>
  );
}

export default QueryForm;