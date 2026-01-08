# Job Scheduler & Automation System

A **mini job scheduling and automation system** built using **React.js, Node.js (Express), and SQLite**.

It allows users to:

- Create jobs
- Store jobs in a database
- Run jobs manually
- Track job status (Pending → Running → Completed)
- Automatically trigger a webhook when a job completes
- View job details
- Delete jobs

---

## 🛠 Tech Stack

### Frontend
- React.js
- Fetch API
- React Router
- CSS

### Backend
- Node.js
- Express.js
- SQLite (Database)
- webhook.site (Webhook testing)

---

## ⭐ Features

### 🔹 Job Creation
Users can create a job with:
- Task name
- Priority (Low / Medium / High)
- JSON payload field

### 🔹 Job Lifecycle
    Jobs move through the following states: pending → running → completed


### 🔹 Webhook Trigger
When a job completes, the backend automatically sends a POST request to a configured webhook URL containing:
- Job ID
- Task name
- Status
- Payload
- Timestamps

### 🔹 Dashboard View
- View all jobs in a table
- Filter jobs by status
- See priority tags
- Auto-refresh job list every few seconds

### 🔹 Job Actions
- Run job manually
- Delete job
- Open job details page

### 🔹 Job Details Screen
Displays:
- Task name
- Status
- Priority
- JSON payload (formatted)
- Created, updated, and completed timestamps

---

## 📁 Project Structure

```text
job-scheduler/
├── backend/
│   ├── app.js
│   ├── db.js
│   ├── jobs.db
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── App.js
    │   ├── JobDetail.js
    │   ├── App.css
    │   └── index.js
    └── package.json

```

## ⚙️ How To Run Locally

### 1️⃣ Clone Repository

```bash
git clone https://github.com/your-username/job-scheduler.git
cd job-scheduler
```

### 2️⃣ Run Backend
    cd backend
    npm install
    
    Start server: node app.js
    Backend runs at: http://localhost:5000

    Set Webhook URL
    In app.js: const WEBHOOK_URL = "https://webhook.site/YOUR_UNIQUE_URL"
    Get one from: https://webhook.site


### 3️⃣ Run Frontend
    Open new terminal: cd frontend 
    npm install
    npm start

    Frontend runs at: http://localhost:3000

## Usage Flow 
### 📝Create a Job
#### Enter:
  - Task name 
  - Priority 
  - Payload JSON (example: { "email": "rahul@example.com" })
   ### ▶ Run a Job 
   #### Click Run 
    It will update like: pending → running → completed 
   
#### Webhook Trigger
 Once completed, webhook.site receives data automatically.

### 🗑 Delete a Job
 Press delete to remove job from DB


## 🖼 Screenshots 
### 📊 Dashboard ![Dashboard](screenshots/dashboard.png) 
### ➕ Create Job ![Create Job](screenshots/create-job.png) 
### 📄 Job Details ![Job Details](screenshots/job-details.png) 