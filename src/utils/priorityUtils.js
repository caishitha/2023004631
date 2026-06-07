const weights = {
  Placement: 3,
  Result: 2,
  Event: 1
};

export function calculatePriority(notification) {
  const weight = weights[notification.Type] || 0;

  const age =
    Date.now() - new Date(notification.Timestamp).getTime();

  const recencyScore = 1 / (age + 1);

  return weight * 1000 + recencyScore;
}

export function getTopNotifications(
  notifications,
  count = 10
) {
  return notifications
    .sort(
      (a, b) =>
        calculatePriority(b) -
        calculatePriority(a)
    )
    .slice(0, count);
}