import React, { useEffect, useState } from "react";

const HealthMonitor = () => {
  const [resources, setRresources] = useState([]);
  const [isLoading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const fetchData = async () => {
    setLoading(true);
    setError("");
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );
      if (!response.ok) {
        throw new Error("Failed to fetch fleet status from AWS/Azure gateway.");
      }
      const data = await response.json();
      // data aa gay toh uska state ko save kar lete
      setRresources(data);
    } catch (err) {
      setError(err.message); // Agar server crash hua toh error handle karo
    } finally {
      // ab data ya error aa gaya toh loding ka kam khatam
      setLoading(false);
    }
  };

  // 🚀 2. PAGE LOAD LOGIC
  useEffect(() => {
    fetchData(); // Page khulte hi automatic call hoga
  }, []);

  return (
    <div>
      <div>
        <h2>📡 Live Fleet Monitor</h2>
        {/* add the refresh butthon */}
        <button onClick={fetchData}>
          {isLoading ? "Refreshing" : "🔄 Refresh"}
        </button>
      </div>

      {isLoading && <p>tag dikhao: "⏳ Fetching live cluster health...</p>}

      {error && <p>Error : {error}</p>}

      {/* Agar loading nahi ho rahi aur koi error nahi hai, toh resources array ko .map() kijiye */}
      {/* Format kya hona chahiye list item ka: <li> {item.name} - ({item.email}) </li> */}

      {!isLoading && !error && (
        <ul>
          {resources.map((item) => (
            <li key={item.id}>
              <strong>{item.name}</strong>
              <div>{item.email}</div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default HealthMonitor;
