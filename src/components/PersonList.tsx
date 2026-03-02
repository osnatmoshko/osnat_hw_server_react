import React, { useState } from "react";
import Person from "./Person";

const PersonList = () => {
  const [nightMode, setNightMode] = useState(false);
  const [selectedCount, setSelectedCount] = useState(0);

  const persons = [
    { id: 1, name: "Yael", image: "/src/assets/1.jpg" },
    { id: 2, name: "Noa", image: "/src/assets/2.jpg" },
    { id: 3, name: "Michal", image: "/src/assets/3.jpg" },
    { id: 4, name: "Osnat", image: "/src/assets/4.jpg" },
    { id: 5, name: "Avital", image: "/src/assets/5.jpg" },
  ];

  const handleSelect = () => {
    setSelectedCount(selectedCount + 1);
  };

  return (
    <div
      style={{
        backgroundColor: nightMode ? "#333" : "#000",
        minHeight: "100vh",
        padding: "20px"
      }}
    >
      <button 
        onClick={() => setNightMode(!nightMode)}
        style={{
          background: nightMode ? "linear-gradient(135deg, #667eea 0%, #764ba2 100%)" : "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
          color: "white",
          border: "none",
          borderRadius: "25px",
          padding: "12px 24px",
          fontSize: "14px",
          fontWeight: "600",
          cursor: "pointer",
          boxShadow: "0 4px 15px rgba(0, 0, 0, 0.2)",
          transition: "all 0.3s ease",
          marginBottom: "20px",
          transform: "translateY(0)"
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = "translateY(-2px)";
          e.currentTarget.style.boxShadow = "0 6px 20px rgba(0, 0, 0, 0.3)";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = "translateY(0)";
          e.currentTarget.style.boxShadow = "0 4px 15px rgba(0, 0, 0, 0.2)";
        }}
      >
        {nightMode ? "☀️ מצב יום" : "🌙 מצב לילה"}
      </button>

      <h1 style={{
        color: nightMode ? "white" : "blue",
        marginBottom: "20px"
      }}>
        מספר האנשים שנבחרו: {selectedCount}
      </h1>

      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {persons.map((p) => (
          <Person key={p.id} person={p} onSelect={handleSelect} />
        ))}
      </div>
    </div>
  );
};

export default PersonList;