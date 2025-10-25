import React from "react";
import { healthIndicators } from "../data/healthData";
import "../styles/Dashboard.css";
import anatomyImg from "../assets/anatomy.jpg";

export default function AnatomySection() {
  return (
    <div className="anatomy-section">
      <img src={anatomyImg} alt="Anatomy" className="anatomy-img" />
      <ul className="health-indicators">
        {healthIndicators.map((item, index) => (
          <li key={index} className={`indicator ${item.color}`}>
            {item.organ}: {item.status}
          </li>
        ))}
      </ul>
    </div>
  );
}
