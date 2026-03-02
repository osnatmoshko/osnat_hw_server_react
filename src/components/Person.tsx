import React, { useState } from "react";

interface PersonProps {
  person: {
    id: number;
    name: string;
    image: string;
  };
  onSelect: () => void;
}

const Person = ({ person, onSelect }: PersonProps) => {
  const [isSelected, setIsSelected] = useState(false);

  const handleClick = () => {
    if (!isSelected) {
      setIsSelected(true);
      onSelect();
    }
  };

  return (
    <div style={{
      border: "1px solid #ccc",
      padding: "15px",
      textAlign: "center",
      borderRadius: "8px",
      backgroundColor: "white"
    }}>
      <img
        src={person.image}
        alt={person.name}
        style={{
          width: "100px",
          height: "100px",
          borderRadius: "50%",
          opacity: isSelected ? 1 : 0.7,
          marginBottom: "10px"
        }}
      />
      <h3 style={{ margin: "10px 0", color: "black" }}>
        {person.name}
      </h3>
      <button 
        onClick={handleClick}
        disabled={isSelected}
        style={{
          background: isSelected 
            ? "linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)" 
            : "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
          color: "white",
          border: "none",
          borderRadius: "20px",
          padding: "10px 20px",
          fontSize: "14px",
          fontWeight: "600",
          cursor: isSelected ? "not-allowed" : "pointer",
          boxShadow: isSelected ? "none" : "0 4px 15px rgba(102, 126, 234, 0.4)",
          transition: "all 0.3s ease",
          opacity: isSelected ? 0.7 : 1,
          transform: "translateY(0)"
        }}
        onMouseEnter={(e) => {
          if (!isSelected) {
            e.currentTarget.style.transform = "translateY(-2px)";
            e.currentTarget.style.boxShadow = "0 6px 20px rgba(102, 126, 234, 0.6)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isSelected) {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 4px 15px rgba(102, 126, 234, 0.4)";
          }
        }}
      >
        {isSelected ? "✓ נבחר" : "👤 בחר לקוח"}
      </button>
    </div>
  );
};

export default Person;