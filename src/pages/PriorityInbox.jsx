import { useEffect, useState } from "react";
import { fetchNotifications } from "../services/notificationService";
import NotificationCard from "../components/NotificationCard";

const weights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

function PriorityInbox() {
  const [notifications, setNotifications] = useState([]);
  const [limit, setLimit] = useState(10);

  useEffect(() => {
    fetchNotifications().then((data) => {
      const sortedNotifications = [...data].sort((a, b) => {
        const weightDiff =
          weights[b.Type] - weights[a.Type];

        if (weightDiff !== 0) {
          return weightDiff;
        }

        return (
          new Date(b.Timestamp) -
          new Date(a.Timestamp)
        );
      });

      setNotifications(sortedNotifications);
    });
  }, []);

  const topNotifications =
    notifications.slice(0, limit);

  return (
    <div
  style={{
    minHeight: "100vh",
    padding: "20px",
    background:
      "linear-gradient(135deg, #0f172a, #1e293b)",
    color: "white",
  }}
>
      <div
  style={{
    textAlign: "center",
    marginBottom: "30px",
  }}
>
  <h1
    style={{
      fontSize: "2.5rem",
lineHeight: "1.2",
paddingTop: "20px",
      fontWeight: "bold",
      background:
        "linear-gradient(90deg, #f59e0b, #ef4444)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    Priority Inbox
  </h1>

  <p
    style={{
      color: "#cbd5e1",
    }}
  >
    Top priority notifications for
    students 🎯
  </p>
</div>

      <label>
        Show Top:
      </label>

      <select
        value={limit}
        onChange={(e) =>
          setLimit(Number(e.target.value))
        }
        style={{
          marginLeft: "10px",
          marginBottom: "20px",
        }}
      >
        <option value={5}>5</option>
        <option value={10}>10</option>
        <option value={15}>15</option>
        <option value={20}>20</option>
      </select>

      {topNotifications.map((notification) => (
        <NotificationCard
          key={notification.ID}
          notification={notification}
        />
      ))}
    </div>
  );
}

export default PriorityInbox;