# React Data Dashboard — Jotish Assignment

A single-page React application with client-side authentication, live API data consumption, employee detail views, device camera integration, and creative data visualizations (bar chart + interactive map).

---

## Tech Stack

| Layer | Library / Tool |
|---|---|
| Framework | React 18 (Vite) |
| Routing | React Router v6 |
| Styling | Tailwind CSS v4 |
| Animations | @react-spring/web |
| Charts | Recharts |
| Map | react-leaflet + Leaflet.js |
| Camera | react-webcam |
| Icons | lucide-react |

---

## Screens

### 1. Login
- Accepts **username:** `testuser` · **password:** `Test123`
- Client-side validation with error feedback
- Animated card with glow background

### 2. Employee Dashboard (List)
- POSTs to the assignment API on load and renders the employee table
- Live stat cards — total employees, average salary, top salary, unique cities
- Responsive table with **Position**, **Salary**, **City**, **Start Date** columns
- Each row navigates to the Details screen
- "Analytics & Maps" button opens the visualization screen

### 3. Employee Details
- Full profile card with all API fields rendered dynamically
- Fullscreen camera overlay (supports multi-camera device switching)
- Capture button navigates to the Photo Result screen

### 4. Photo Result
- Displays the captured photo
- Download to device (client-side, no backend required)
- Retake / Return to Directory options

### 5. Analytics & Maps *(bonus)*
- **Bar Chart** — salaries of the first 10 employees (Recharts)
- **Interactive Map** — Leaflet markers for every unique city in the dataset, with employee-count popups

---

## Screenshots

### Login Screen
![Login Screen](screenshots/01_login.png)

### Employee Dashboard (List)
![List Dashboard](screenshots/01_list_dashboard.png)

### Employee Details
![Employee Profile](screenshots/02_details_employee_profile.png)

### Camera Capture
![Camera Capture](screenshots/03_camera_capture.png)

### Photo Result
![Photo Result](screenshots/04_photo_result.png)

### Analytics — Bar Chart & Map
![Analytics Chart and Map](screenshots/05_analytics_chart_map.png)

---

## Screen Recording

> End-to-end demo: Login → List → Details → Camera → Photo Result → Analytics

[▶ Watch the screen recording](screenshots/screen_recording.mp4)

---

## API Details

| | Value |
|---|---|
| Endpoint | `https://backend.jotish.in/backend_dev/gettabledata.php` |
| Method | `POST` |
| Body | `{ "username": "test", "password": "123456" }` |

> The API credentials above are used **internally** to fetch data. The app login uses `testuser / Test123` (client-side only).

---

## Running Locally

```bash
# Install dependencies
cd frontend
npm install

# Start dev server
npm run dev
```

Open **http://localhost:5173** in your browser.

> Camera access works on `localhost` without HTTPS. For production deployment, HTTPS is required for `getUserMedia`.

---

##  Project Structure

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx          # Auth screen
│   │   ├── List.jsx           # Employee table + stat cards
│   │   ├── Details.jsx        # Profile view + camera capture
│   │   ├── PhotoResult.jsx    # Captured photo display
│   │   └── Analytics.jsx      # Bar chart + map
│   ├── components/
│   │   ├── EmployeeChart.jsx  # Recharts bar graph
│   │   └── CityMapDP.jsx      # Leaflet map with city markers
│   ├── services/
│   │   └── api.js             # Centralised API client
│   └── App.jsx                # Routes + ProtectedRoute guard
├── package.json
└── vite.config.js
```

---

## Author

**Rachit**
