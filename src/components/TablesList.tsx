import React from "react";
import Table from "./Table";

const TablesList = () => {
  const tables = [
    { id: 1, maxSeats: 2, isOccupied: false, location: "inside" },
    { id: 2, maxSeats: 4, isOccupied: true, location: "outside" },
    { id: 3, maxSeats: 6, isOccupied: false, location: "inside" }
  ];

  return (
    <div style={{
      background: "#fafafa",
      minHeight: "100vh",
      padding: "40px 20px",
      fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif"
    }}>
      <div style={{
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <header style={{
          marginBottom: "48px",
          textAlign: "center"
        }}>
          <h1 style={{
            fontSize: "32px",
            fontWeight: "600",
            color: "#1a1a1a",
            margin: "0 0 8px 0",
            letterSpacing: "-0.02em"
          }}>קפה דניה</h1>
          <p style={{
            fontSize: "16px",
            color: "#666",
            margin: "0",
            fontWeight: "400"
          }}>ניהול שולחנות</p>
        </header>
        
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
          gap: "24px"
        }}>
          {tables.map((table) => (
            <Table key={table.id} table={table} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default TablesList;