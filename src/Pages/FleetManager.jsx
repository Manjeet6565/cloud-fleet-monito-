import React, { useState } from "react";

const FleetManager = () => {
  const [node, setNode] = useState([
    {
      id: 1,
      name: "dp-primary-cluster",
      isActive: true,
    },
    { id: 2, name: "api-getway-node", isActive: false },
  ]);
  const [nodeName, setNodeName] = useState("");
  const [error, setError] = useState(null);

  const totalNodes = node.length;
  const activeNode = node.filter((item) => item.isActive).length; // matric card ke liye length jaruri hai
  const onfflineNode = node.filter((item) => !item.isActive).length;

  const handleNode = (e) => {
    e.preventDefault();
    if (nodeName.trim() === "") {
      setError("node name can't be blank");
      return;
    }
    const newNode = {
      id: Date.now(),
      name: nodeName,
      isActive: true,
    };
    setNode([...node, newNode]);
  };
  const toggleNodeStatus = (targetId) => {
    const updateStatus = node.map((item) => {
      if (item.id === targetId) {
        // 🌟 Matching server mil gaya! Purane properties ko copy karo (...item)
        // aur isActive ko flip kar do (!item.isActive)
        return { ...item, isActive: !item.isActive };
      }
      // 🌟 Agar ID match nahi karti, toh baki servers ko bina touch kiye waisa hi return kar do
      return item;
    });
    setNode(updateStatus);
  };

  const deleteNode = (targetId) => {
    // ❓ TODO: Filter lagakar sirf un items ko rakhiye jinki item.id clicks wale targetId ke barabar NAHI hai (!==)
    const cleendFleet = node.filter((item) => item.id !== targetId);
    setNode(cleendFleet);
  };
  return (
    <div
      style={{
        background: "linear-gradient(135deg, #0f172a 0%, #1e293b 100%)",
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
        fontFamily: "'Segoe UI', Roboto, sans-serif",
        color: "#fff",
      }}
    >
      <div
        style={{
          background: "rgba(30, 41, 59, 0.7)",
          backdropFilter: "blur(12px)",
          border: "1px solid rgba(255, 255, 255, 0.1)",
          borderRadius: "16px",
          padding: "30px",
          width: "100%",
          maxWidth: "500px",
          boxShadow: "0 20px 40px rgba(0, 0, 0, 0.4)",
        }}
      >
        <h2
          style={{
            textAlign: "center",
            marginBottom: "25px",
            color: "#f8fafc",
          }}
        >
          🚀 Infrastructure Fleet Manager
        </h2>

        {/* 📊 GLOBAL METRICS DISPLAY ROW (Derived Live) */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            gap: "10px",
            marginBottom: "25px",
          }}
        >
          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.05)",
              padding: "12px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>TOTAL</span>
            <h3 style={{ margin: "5px 0 0 0", color: "#38bdf8" }}>
              {totalNodes}
            </h3>
          </div>
          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.05)",
              padding: "12px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>ACTIVE</span>
            <h3 style={{ margin: "5px 0 0 0", color: "#4ade80" }}>
              {activeNode}
            </h3>
          </div>
          <div
            style={{
              flex: 1,
              background: "rgba(255,255,255,0.05)",
              padding: "12px",
              borderRadius: "8px",
              textAlign: "center",
            }}
          >
            <span style={{ fontSize: "12px", color: "#94a3b8" }}>OFFLINE</span>
            <h3 style={{ margin: "5px 0 0 0", color: "#f87171" }}>
              {onfflineNode}
            </h3>
          </div>
        </div>

        {/* INPUT FORM */}
        <form
          onSubmit={handleNode}
          style={{ display: "flex", gap: "10px", marginBottom: "10px" }}
        >
          <input
            type="text"
            placeholder="Enter server node name..."
            value={nodeName}
            onChange={(e) => setNodeName(e.target.value)}
            style={{
              flex: 1,
              padding: "12px",
              background: "rgba(15, 23, 42, 0.6)",
              border: "1px solid rgba(255, 255, 255, 0.2)",
              borderRadius: "8px",
              color: "#fff",
              outline: "none",
            }}
          />
          <button
            type="submit"
            style={{
              padding: "12px 20px",
              background: "#0284c7",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              fontWeight: "600",
              cursor: "pointer",
            }}
          >
            Add
          </button>
        </form>

        {error && (
          <p
            style={{
              color: "#f87171",
              fontSize: "14px",
              margin: "5px 0 20px 0",
            }}
          >
            ⚠️ {error}
          </p>
        )}

        {/* FLEET LOG DISPLAY ROW */}
        <ul style={{ listStyle: "none", padding: 0, margin: "20px 0 0 0" }}>
          {node.map((item) => (
            <li
              key={item.id}
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "rgba(255, 255, 255, 0.02)",
                padding: "12px 16px",
                marginBottom: "10px",
                borderRadius: "8px",
                borderLeft: item.isActive
                  ? "4px solid #4ade80"
                  : "4px solid #f87171",
              }}
            >
              <div>
                <span
                  style={{
                    fontWeight: "500",
                    color: item.isActive ? "#f1f5f9" : "#64748b",
                    textDecoration: item.isActive ? "none" : "line-through",
                  }}
                >
                  {item.name}
                </span>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button
                  type="button"
                  onClick={() => toggleNodeStatus(item.id)}
                  style={{
                    background: item.isActive
                      ? "rgba(248, 113, 113, 0.1)"
                      : "rgba(74, 222, 128, 0.1)",
                    color: item.isActive ? "#f87171" : "#4ade80",
                    border: "none",
                    padding: "6px 12px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontWeight: "600",
                  }}
                >
                  {item.isActive ? "Stop" : "Start"}
                </button>

                <button
                  type="button"
                  onClick={() => deleteNode(item.id)}
                  style={{
                    background: "rgba(255,255,255,0.05)",
                    color: "#cbd5e1",
                    border: "none",
                    padding: "6px 10px",
                    borderRadius: "6px",
                    cursor: "pointer",
                    fontSize: "12px",
                  }}
                >
                  🗑️
                </button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default FleetManager;
