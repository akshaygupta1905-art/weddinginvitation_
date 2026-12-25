import { useState } from "react";
import "./TempleDoors.css";
import "./TempleDoors.css";
function TempleDoors({ onEnter }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleEnter = () => {
    if (isOpen) return;

    setIsOpen(true);

    setTimeout(() => {
      onEnter?.();
    }, 1600);
  };

  return (
    <section className={`temple-scene ${isOpen ? "doors-open" : ""}`}>
      <div className="temple-heading">
        <p>WELCOME TO THE ROYAL CELEBRATION</p>
        <h1>
          Nandani <span>&</span> Aditya
        </h1>
      </div>

      <div className="temple-doors">
        <div className="door left-door">
          <div className="door-design">❖</div>
        </div>

        <div className="door right-door">
          <div className="door-design">❖</div>
        </div>
      </div>

      <button className="enter-button" onClick={handleEnter} disabled={isOpen}>
        {isOpen ? "Welcome..." : "Enter Wedding ✦"}
      </button>
    </section>
  );
}

export default TempleDoors;
