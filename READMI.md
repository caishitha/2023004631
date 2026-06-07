# Campus Notification System

## Overview

This project is a React-based Campus Notification System developed as part of the Campus Hiring Evaluation.

The application fetches notifications from the provided API and displays them in two views:

1. **All Notifications**
2. **Priority Inbox**

The Priority Inbox displays the top N notifications based on notification type priority and recency.

---

## Features

### Stage 1

* Fetch notifications from the provided API.
* Calculate notification priority using:

  * Placement = Weight 3
  * Result = Weight 2
  * Event = Weight 1
* Consider recency while calculating priority.
* Display Top N notifications in Priority Inbox.

### Stage 2

* Responsive React application.
* All Notifications page.
* Priority Inbox page.
* Filter notifications by type:

  * All
  * Placement
  * Result
  * Event
* Select number of notifications displayed in Priority Inbox:

  * 5
  * 10
  * 15
  * 20
* Viewed / New notification indicator.
* Material UI based interface.

---

## Project Structure

```text
src/
├── components/
│   └── NotificationCard.jsx
├── pages/
│   ├── AllNotifications.jsx
│   └── PriorityInbox.jsx
├── services/
│   └── notificationService.js
├── utils/
│   └── priorityUtils.js
├── App.jsx
```

---

## Installation

```bash
npm install
npm run dev
```

Application runs locally on:

```text
http://localhost:5173
```

---

## Screenshots

Screenshots are available in the `screenshots` folder.

---

## Demo Video

Demo video is available in the `video` folder.

---

## Author

Chakka Aishitha
