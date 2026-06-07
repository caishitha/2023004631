import {
  Card,
  CardContent,
  Typography,
  Chip,
} from "@mui/material";

export default function NotificationCard({
  notification,
}) {
    const borderColor = {
  Placement: "#3b82f6",
  Result: "#10b981",
  Event: "#f59e0b",
}[notification.Type];
  const viewed =
    localStorage.getItem(notification.ID) ===
    "viewed";

  const handleClick = () => {
    localStorage.setItem(
      notification.ID,
      "viewed"
    );

    window.location.reload();
  };

  return (
    <Card
  sx={{
    marginBottom: 3,
    borderRadius: 4,
    boxShadow: 8,
    transition: "0.3s",
    "&:hover": {
      transform: "translateY(-5px)",
      boxShadow: 15,
    },
  }}
  onClick={handleClick}
>
      <CardContent>
        <Chip
          label={viewed ? "VIEWED" : "NEW"}
          color={
            viewed ? "default" : "success"
          }
          sx={{ mb: 1 }}
        />

        <Typography variant="h6">
          {notification.Type}
        </Typography>

        <Typography>
          {notification.Message}
        </Typography>

        <Typography variant="body2">
          {notification.Timestamp}
        </Typography>
      </CardContent>
    </Card>
  );
}