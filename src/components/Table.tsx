import React from "react";

interface TableProps {
  table: {
    id: number;
    maxSeats: number;
    isOccupied: boolean;
    location: string;
  };
}

const Table = ({ table }: TableProps) => {
  const isAvailable = !table.isOccupied;
  const isOutside = table.location === "outside";
  
  return (
    <div style={{
      background: "white",
      border: `2px solid ${isAvailable ? '#10b981' : '#ef4444'}`,
      borderRadius: "12px",
      padding: "24px",
      transition: "all 0.2s ease",
      cursor: "pointer",
      boxShadow: "0 1px 3px rgba(0, 0, 0, 0.1)"
    }}>
      <div style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: "16px"
      }}>
        <div>
          <h3 style={{
            fontSize: "18px",
            fontWeight: "600",
            color: "#1a1a1a",
            margin: "0 0 4px 0"
          }}>
            שולחן {table.id}
          </h3>
          <p style={{
            fontSize: "14px",
            color: "#666",
            margin: "0"
          }}>
            {table.maxSeats} מושבים
          </p>
        </div>
        
        <div style={{
          display: "flex",
          alignItems: "center",
          gap: "8px"
        }}>
          <span style={{
            fontSize: "12px",
            color: "#666",
            fontWeight: "500"
          }}>
            {isOutside ? "חיצוני" : "פנימי"}
          </span>
          <div style={{
            width: "8px",
            height: "8px",
            borderRadius: "50%",
            background: isOutside ? "#10b981" : "#6b7280"
          }} />
        </div>
      </div>
      
      <div style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between"
      }}>
        <span style={{
          fontSize: "14px",
          fontWeight: "500",
          color: isAvailable ? "#10b981" : "#ef4444"
        }}>
          {isAvailable ? "פנוי" : "תפוס"}
        </span>
        
        <div style={{
          width: "12px",
          height: "12px",
          borderRadius: "50%",
          background: isAvailable ? "#10b981" : "#ef4444"
        }} />
      </div>
    </div>
  );
};

export default Table;