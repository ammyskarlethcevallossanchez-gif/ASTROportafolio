import { useState } from "react";

export default function BotonInteractivo() {
  const [clicked, setClicked] = useState(false);

  return (
    <button
      onClick={() => setClicked(!clicked)}
      style={{
        backgroundColor: clicked ? "#4CAF50" : "#008CBA",
        color: "white",
        padding: "12px 24px",
        fontSize: "16px",
        border: "none",
        borderRadius: "8px",
        cursor: "pointer",
        transition: "background-color 0.3s ease, transform 0.2s ease",
        transform: clicked ? "scale(1.1)" : "scale(1)",
      }}
    >
      {clicked ? "¡Gracias! 💚" : "Haz clic aquí 💙"}
    </button>
  );
}    
