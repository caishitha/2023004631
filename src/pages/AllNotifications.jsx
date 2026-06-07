import { useEffect, useState } from "react";
import NotificationCard from "../components/NotificationCard";
import { fetchNotifications } from "../services/notificationService";

function AllNotifications() {
  const [notifications, setNotifications] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchNotifications().then((data) => {
      setNotifications(data);
    });
  }, []);

  const filteredNotifications =
    filter === "All"
      ? notifications
      : notifications.filter(
          (item) => item.Type === filter
        );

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
        "linear-gradient(90deg, #60a5fa, #a78bfa)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    }}
  >
    Campus Notification Center
  </h1>

  <p
    style={{
      color: "#cbd5e1",
    }}
  >
    Stay updated with placements,
    results and events 🚀
  </p>
</div>

      <label>
        Filter:
      </label>

      <select
        value={filter}
        onChange={(e) =>
          setFilter(e.target.value)
        }
        style={{
          marginLeft: "10px",
          marginBottom: "20px",
        }}
      >
        <option value="All">All</option>
        <option value="Placement">
          Placement
        </option>
        <option value="Result">
          Result
        </option>
        <option value="Event">
          Event
        </option>
      </select>

      {filteredNotifications.map(
        (notification) => (
          <NotificationCard
            key={notification.ID}
            notification={notification}
          />
        )
      )}
    </div>
  );
}

export default AllNotifications;