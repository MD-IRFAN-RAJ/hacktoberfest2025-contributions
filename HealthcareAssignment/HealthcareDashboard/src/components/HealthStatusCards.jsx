// import React from "react";
// import { healthIndicators } from "../data/healthData";

// export default function HealthStatusCards() {
//   return (
//     <div className="health-cards">
//       {healthIndicators.map((item, index) => (
//         <div key={index} className={`health-card ${item.color}`}>
//           <h4>{item.organ}</h4>
//           <p>Status: {item.status}</p>
//         </div>
//       ))}
//     </div>
//   );
// }

import React from "react";
import { healthIndicators } from "../data/healthData";
import "../styles/HealthStatusCards.css"; // make sure this CSS is imported

export default function HealthStatusCards() {
  return (
    <section className="health-cards-container">
      <h3 className="section-title">Organ Health Status</h3>
      <div className="health-cards">
        {healthIndicators.map((item, index) => (
          <div
            key={index}
            className={`health-card ${item.color}`}
            role="region"
            aria-label={`${item.organ} health status`}
          >
            <div className="card-content">
              <h4>{item.organ}</h4>
              <p className={`status-text ${item.status.toLowerCase()}`}>
                Status: {item.status}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
