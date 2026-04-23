# Survey & Workforce Management API
**Pentagon / AIQA Labs — Backend v1.0**

Node.js + Express + MongoDB REST API for the Survey & Workforce Management mobile application.

---

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Copy and fill environment variables
cp .env.example .env

# 3. Seed the database with test users
npm run seed

# 4. Start the server
npm run dev      # development (nodemon)
npm start        # production
```

Server runs at **http://localhost:5000**

---

## Environment Variables

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key for JWT signing |
| `JWT_EXPIRES_IN` | Token expiry, e.g. `7d` |
| `SMS_API_KEY` | MSG91 auth key |
| `SMS_SENDER_ID` | SMS sender ID (e.g. `SURVEY`) |

---

## SMS Setup (MSG91)

1. Sign up at [msg91.com](https://msg91.com)
2. Create a flow template (transactional SMS)
3. Set `SMS_API_KEY` and `SMS_SENDER_ID` in `.env`

While `SMS_API_KEY` is the placeholder value, SMS calls are **stubbed** — messages are printed to console only (safe for development).

---

## Notifications

This project uses **in-app notifications only** (stored in MongoDB). The mobile app polls `GET /api/notifications` to fetch unread notifications. No Firebase or external push service is required.

---

## API Reference

All endpoints require `Authorization: Bearer <token>` except `/api/auth/login`, `/api/auth/send-otp`, `/api/auth/verify-otp`.

Report endpoints also accept `?token=<jwt>` in the query string for direct browser downloads.

### Authentication — `/api/auth`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| POST | `/login` | Public | Password login |
| POST | `/send-otp` | Public | Send OTP to mobile |
| POST | `/verify-otp` | Public | Verify OTP, receive token |
| GET | `/me` | Any | Current user profile |
| PUT | `/fcm-token` | Any | Save device token (future use) |
| POST | `/logout` | Any | Logout |
| POST | `/register` | Manager | Create new user |
| GET | `/users` | Manager, Stakeholder | List all users |
| PUT | `/users/:id` | Manager | Update / deactivate user |

### Leads — `/api/leads`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/` | Any | List leads (filtered by role) |
| GET | `/:id` | Any | Get single lead |
| POST | `/` | Manager | Create lead |
| PUT | `/:id` | Manager | Update lead |
| DELETE | `/:id` | Manager | Delete lead |
| POST | `/:id/assign` | Manager | Assign lead to surveyor |
| POST | `/import/excel` | Manager | Bulk import from Excel |

### Surveys — `/api/surveys`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/` | Any | List surveys (filtered by role) |
| GET | `/:id` | Any | Get single survey |
| POST | `/` | Manager | Schedule survey |
| PUT | `/:id/start` | Surveyor | Start survey (capture GPS) |
| PUT | `/:id/submit` | Surveyor | Submit survey + images |
| PUT | `/:id/reassign` | Manager | Reassign to new surveyor |

### Attendance — `/api/attendance`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/` | Manager, Stakeholder, Site Engineer | List records |
| POST | `/checkin` | Site Engineer | Worker check-in |
| PUT | `/:id/checkout` | Site Engineer | Worker check-out |
| PUT | `/:id` | Manager, Site Engineer | Update record |
| POST | `/swap-engineer` | Manager | Swap site engineer |

### Notifications — `/api/notifications`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/` | Any | Get notifications (includes unreadCount) |
| PUT | `/read-all` | Any | Mark all as read |
| PUT | `/:id/read` | Any | Mark single as read |
| DELETE | `/:id` | Any | Delete notification |
| DELETE | `/` | Any | Delete all notifications |

### Dashboards — `/api/dashboard`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/manager` | Manager | Full manager dashboard |
| GET | `/stakeholder` | Manager, Stakeholder | Stakeholder dashboard |
| GET | `/surveyor` | Surveyor | Surveyor own stats |

### Reports — `/api/reports`

All support `?format=excel` (default) or `?format=pdf`

Filters: `from=`, `to=`, `status=`, `disposition=`, `surveyorId=`, `siteEngineer=`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/survey-status` | All surveys with full details |
| GET | `/surveyor-performance` | Per-surveyor stats |
| GET | `/disputes` | Dispute cases only |
| GET | `/out-of-scope` | Out of scope cases only |
| GET | `/attendance` | Attendance records |
| GET | `/engineer-activity` | Site engineer activity summary |

### Geolocation Logs — `/api/geologs`

| Method | Endpoint | Role | Description |
|---|---|---|---|
| GET | `/` | Manager | All geo logs (filterable) |
| GET | `/user/:userId` | Manager | Logs for specific user |

Filters: `userId=`, `event=` (login / survey_start / survey_complete / attendance_checkin / attendance_checkout), `from=`, `to=`

---

## Notification Events

| Event | Recipient(s) | Channel |
|---|---|---|
| Survey scheduled | Surveyor | In-app |
| Survey scheduled | Customer | SMS |
| Survey reassigned | New surveyor | In-app |
| Survey reassigned | Previous surveyor | In-app |
| Survey reassigned | Customer | SMS |
| Survey completed | Manager | In-app |
| Survey not completed | Manager | In-app |
| Dispute flagged | Manager + Stakeholders | In-app |
| Out of scope flagged | Manager | In-app |
| Site engineer swapped | New + Previous engineer | In-app |

---

## Project Structure

```
survey-workforce-backend/
├── config/
│   └── db.js
├── controllers/
│   ├── auth.controller.js
│   ├── attendance.controller.js
│   ├── dashboard.controller.js
│   ├── geoLog.controller.js
│   ├── lead.controller.js
│   ├── notification.controller.js
│   ├── report.controller.js
│   └── survey.controller.js
├── middleware/
│   ├── auth.js
│   ├── upload.js
│   └── uploadExcel.js
├── models/
│   ├── Attendance.js
│   ├── GeoLog.js
│   ├── Lead.js
│   ├── Notification.js
│   ├── Survey.js
│   └── User.js
├── routes/
│   ├── attendance.routes.js
│   ├── auth.routes.js
│   ├── dashboard.routes.js
│   ├── geoLog.routes.js
│   ├── lead.routes.js
│   ├── notification.routes.js
│   ├── report.routes.js
│   └── survey.routes.js
├── utils/
│   ├── geoLogger.js
│   ├── sendNotification.js
│   └── sendSMS.js
├── uploads/            (gitignored)
├── .env                (gitignored)
├── .env.example
├── .gitignore
├── package.json
├── README.md
└── seed.js
```

---

## Seeded Test Users

| Role | Email | Password |
|---|---|---|
| Manager | manager@pentagon.com | Manager@123 |
| Surveyor | surveyor@pentagon.com | Surveyor@123 |
| Site Engineer | engineer@pentagon.com | Engineer@123 |
| Stakeholder | stakeholder@pentagon.com | Stake@123 |
README