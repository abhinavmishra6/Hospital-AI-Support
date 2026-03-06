import React, { useEffect, useState } from "react";
import QueryList from "../components/QueryList";
import ResponseBox from "../components/ResponseBox";
import { getQueries } from "../services/queryService";

function StaffDashboard() {

  const [queries, setQueries] = useState([]);
  const [selectedQuery, setSelectedQuery] = useState(null);

  useEffect(() => {

    async function loadQueries() {
      const data = await getQueries();
      setQueries(data);
    }

    loadQueries();

  }, []);

  return (
    <div>

      <h1>Staff Dashboard</h1>

      <QueryList queries={queries} onSelect={setSelectedQuery} />

      <ResponseBox query={selectedQuery} />

    </div>
  );
}

export default StaffDashboard;