// import React from "react";
// import { calendarAppointments } from "../data/appointments";

// export default function CalendarView() {
//   return (
//     <div className="calendar-view">
//       <h3>October 2021</h3>
//       <div className="calendar-grid">
//         {[...Array(30)].map((_, i) => {
//           const date = `2021-10-${String(i + 1).padStart(2, "0")}`;
//           const dayAppointments = calendarAppointments.filter(
//             (app) => app.date === date
//           );
//           return (
//             <div key={i} className="calendar-day">
//               <span>{i + 1}</span>
//               {dayAppointments.map((app, idx) => (
//                 <div key={idx} className="calendar-event">
//                   {app.time}
//                 </div>
//               ))}
//             </div>
//           );
//         })}
//       </div>
//     </div>
//   );
// }
import React from "react";
import "../styles/CalendarView.css";
import { calendarAppointments } from "../data/appointments";
import { Calendar as CalendarIcon } from "lucide-react";

export default function CalendarView() {
  const totalDays = 30;

  return (
    <div className="calendar-view">
      <div className="calendar-header">
        <div className="calendar-title">
          <CalendarIcon className="calendar-icon" />
          <h3>October 2021</h3>
        </div>
        <button className="calendar-btn">View All</button>
      </div>

      <div className="calendar-grid">
        {[...Array(totalDays)].map((_, i) => {
          const date = `2021-10-${String(i + 1).padStart(2, "0")}`;
          const dayAppointments = calendarAppointments.filter(
            (app) => app.date === date
          );

          return (
            <div
              key={i}
              className={`calendar-day ${
                dayAppointments.length ? "has-event" : ""
              }`}
            >
              <span className="day-number">{i + 1}</span>
              {dayAppointments.map((app, idx) => (
                <div key={idx} className="calendar-event">
                  {app.time}
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
