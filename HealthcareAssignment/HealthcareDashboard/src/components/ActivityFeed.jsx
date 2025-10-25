// import React from "react";

// export default function ActivityFeed() {
//   return (
//     <div className="activity-feed">
//       <h3>Activity</h3>
//       <p>3 appointments on this week</p>
//       <div className="bar-chart">
//         {[30, 50, 70, 20, 40, 60, 80].map((val, i) => (
//           <div key={i} className="bar" style={{ height: `${val}px` }}></div>
//         ))}
//       </div>
//     </div>
//   );
// }
import React from "react";
import "../styles/ActivityFeed.css";
import { BarChart2 } from "lucide-react";

export default function ActivityFeed() {
  const activityData = [30, 55, 70, 25, 60, 45, 80];

  return (
    <div className="activity-feed">
      <div className="activity-header">
        <BarChart2 className="activity-icon" />
        <div>
          <h3>Activity</h3>
          <p>3 appointments this week</p>
        </div>
      </div>

      <div className="bar-chart">
        {activityData.map((val, i) => (
          <div key={i} className="bar-container">
            <div
              className="bar"
              style={{ height: `${val}px`, animationDelay: `${i * 0.1}s` }}
            ></div>
            <span className="day-label">
              {["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"][i]}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
