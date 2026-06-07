# Stage 1

## Priority Calculation

Weights:

- Placement = 3
- Result = 2
- Event = 1

Priority Score:

priority = weight * 1000 + recencyScore

Where:

recencyScore = 1 / (age + 1)

More recent notifications receive a higher score.

## Top 10 Selection

Notifications are sorted by priority score in descending order.

The first 10 notifications are selected using:

```javascript
notifications
.sort((a,b)=>calculatePriority(b)-calculatePriority(a))
.slice(0,10)

## Conclusion

The system prioritizes notifications using a combination of notification type weight and recency. Placement notifications receive the highest importance, followed by Results and Events. The Priority Inbox displays the Top N notifications based on the calculated priority score.