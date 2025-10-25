// import React from "react";
// import { upcoming } from "../data/appointments";
// import SimpleAppointmentCard from "./SimpleAppointmentCard";

// export default function UpcomingSchedule() {
//   return (
//     <div className="upcoming-schedule">
//       <h3>The Upcoming Schedule</h3>
//       <div className="appointments-list">
//         {upcoming.map((item, idx) => (
//           <SimpleAppointmentCard key={idx} {...item} />
//         ))}
//       </div>
//     </div>
//   );
// }
import React from "react";
import { FaCalendarCheck, FaUserMd, FaHeartbeat, FaEye } from "react-icons/fa";
import "../styles/UpcomingSchedule.css";

export default function UpcomingSchedule() {
  const schedule = [
    {
      day: "Thursday",
      tasks: [
        { time: "11:00 AM", title: "Health checkup complete", icon: <FaHeartbeat />, color: "blue" },
        { time: "02:00 PM", title: "Ophthalmologist", icon: <FaEye />, color: "purple" },
      ],
    },
    {
      day: "Saturday",
      tasks: [
        { time: "12:00 AM", title: "Cardiologist", icon: <FaUserMd />, color: "red" },
        { time: "04:00 PM", title: "Neurologist", icon: <FaUserMd />, color: "orange" },
      ],
    },
  ];

  return (
    <div className="upcoming-schedule">
      <div className="schedule-header">
        <FaCalendarCheck className="header-icon" />
        <h3>The Upcoming Schedule</h3>
      </div>

      {schedule.map((dayItem, index) => (
        <div key={index} className="schedule-day">
          <h4>{dayItem.day}</h4>
          <div className="schedule-tasks">
            {dayItem.tasks.map((task, i) => (
              <div key={i} className={`task-card ${task.color}`}>
                <div className="task-icon">{task.icon}</div>
                <div className="task-info">
                  <p className="task-title">{task.title}</p>
                  <span className="task-time">{task.time}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
