import React, { useEffect, useState } from "react";

const LogMonitor = () => {
  const [resources, setRresources] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFliter, setStatusFilter] = useState("All"); //Options: ALL, ACTIVE, OFFLINE
  const [isLoading, setIsLoading] = useState(false);

  const fetchLog = async () => {
    setIsLoading(true);
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      const data = await response.json();

      const updateStructureData = data.map((user, index) => ({
        id: user.id,
        name: user.name,
        email: user.email,
        status: index % 2 === 0 ? "Active" : "Offline",
      }));
      setRresources(updateStructureData);
    } catch (err) {
      console.error("Error fetching logs", err);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    fetchLog();
  }, []);

  // 🔍 1. LIVE DERIVED FILTERING LOGIC
  const filteringResources = resources.filter((item) => {
    // Check 1: Search Match (Lower case karke substring match check karenge)
    const matachingSearch = item.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    // Dropdown status match

    const matchingStatus =
      statusFliter === "All" || item.status === statusFliter;

    return matachingSearch && matchingStatus;
  });
  return (
    <>
      <div>
        <div>
          <h1>📡 Cloud Live Log Monitor</h1>
        </div>
        {/* 🛠️ FILTER CONTROL PANEL */}
        <div>
          <input
            type="text"
            placeholder="Search by node name..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />

          <select
            value={statusFliter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">All Status</option>
            <option value="Active">Active Only</option>
            <option value="Offline">Offline Only</option>
          </select>

          {isLoading && <p>⏳ Loading cloud data logs...</p>}

          {!isLoading && (
            <ul>
              {filteringResources.map((item) => (
                <li key={item.id}>
                  <strong>{item.name}</strong>
                  <div>
                    {item.email} | {item.status}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </>
  );
};

export default LogMonitor;
