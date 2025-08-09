DoDaily

- Register name,mail,password
- Login mail,password
- Dodaily startdate,streak len count,daily report notes,mail alert for dailydo.
- Todos addtodo,removetodo,accomplished,failed, final report of weekly and montly.
- Dodaily streak 
- Profile (name,mail,change password,change mail,change name),daily do streak of each task according order,Insight piechart of todos accomplishment and failure data of weekly.list of dailydos
- 

# DoDaily


### Personal productivity tracker built for individuals who want to build consistency and stay committed to their goals, habits, or daily tasks.
<!-- ### -->
### The app helps you log your daily actions, track progress through streaks, manage todos, and receive insights about your performance — all in one place.

### 🧠 Ideal For

- Individuals trying to build strong habits
- People tracking daily learning, workouts, or routines
- Anyone who values discipline and wants a minimal, focused self-tracking tool

---
### 1.🔑 Key Features

- **User Authentication**
  - Register with name, email, and password
  - Login using email and password

- **DoDaily Tracker**
  - Start tracking a daily activity (start date, streak count)
  - Add daily notes/reports
  - Receive email alerts/reminders for daily check-ins

- **ToDo Management**
  - Add, remove, and update todos
  - Mark todos as accomplished or failed
  - View weekly and monthly reports of task performance

- **Streak System**
  - Track your consistency with streak counters for each task
  - Reset or extend streaks based on daily completion

- **User Profile**
  - View and update profile details (name, email, password)
  - View streak progress and history of all your daily tasks
  - Visual insights (pie charts) of accomplishments vs. failures weekly
  - List of all DoDaily tasks in one view

  - Track DoDaily streaks:
    - See ongoing streaks for each task with date-wise history
    - View progress in order of task creation or priority
  - Access historical data:
    - List of all DoDaily tasks (active, inactive, completed)
    - Daily notes or reports linked with each task
  - Performance Insights:
    - Weekly summary of completed vs. failed todos
    - Pie chart visualization of task outcomes (success vs. failure)

---


### 2.Services (Backend Logic or Background Systems)
These are the engines behind the features.


| **Service**               | **Why it's a service**                                                                |
| ------------------------- | ------------------------------------------------------------------------------------- |
| Authentication system     | Handles login, registration, password hashing — logic layer.                          |
| Streak calculation engine | Calculates ongoing streaks, resets them if missed — runs behind the scenes.           |
| Email alert system        | Sends daily reminders via mail — likely using a scheduler + mail service.             |
| Reporting engine          | Aggregates data weekly/monthly — backend service compiles this.                       |
| Todo evaluation logic     | Determines if a todo was failed/accomplished based on time or user input.             |
| Analytics service         | Gathers data for the insight pie chart — performs calculations, not visible directly. |

---



### 3.Needs (User Motivations for Building/Using This)
These are why this project exists.

| **Need**                     | **Why it's a need**                                     |
| ---------------------------- | ------------------------------------------------------- |
| To stay consistent           | Root purpose — user wants to maintain daily discipline. |
| To track personal goals      | User wants measurable, trackable progress.              |
| To visualize performance     | Helps with motivation and improvement.                  |
| To be reminded automatically | Avoid forgetting, maintain habit loop.                  |


---

### 4.Requirements (What the System Must Have/Implement)
These can be technical, functional, or non-functional.

| **Requirement**                     | **Why it's a requirement**                      |
| ----------------------------------- | ----------------------------------------------- |
| User authentication system          | Needed for secure personal use — protect data.  |
| Database (users, todos, streaks)    | Persistent data store — absolutely necessary.   |
| Scheduler or CRON jobs              | To trigger daily mail alerts and streak checks. |
| Mail service (SMTP / SendGrid)      | To send alert emails to users.                  |
| Chart library (for pie charts)      | To generate visual insights.                    |
| Backend framework (Node.js/Express) | To build APIs and services for features.        |
| Frontend interface (React/HTML/CSS) | So users can interact with all features easily. |



---




<!-- ## System Architecture

![System Architecture and ER Diagram](./architecture-er-diagram.png) -->


## 🖼️ System Architecture & ER Diagram

The diagram below shows the complete high-level architecture and data model of the DoDaily application.

<!-- ![System Architecture and ER Diagram](./architecture-er-diagram.png) -->
<img src="./architecture-er-diagram.png" alt="System and ER Diagram" width="300" height="400"/>

## 🏗️ System Architecture
```


[ User (Web/Mobile) ]
         |
         ↓
[ Frontend UI (React.js / HTML+CSS) ]
         |
         ↓
[ Backend API (Node.js + Express) ]
         |
         ↓
[ Application Services ]
     ├── Auth Service (Login/Register)
     ├── Todo Service (CRUD Todos)
     ├── Streak Tracker Service
     ├── Reminder Service (Mail Alerts)
     ├── Report & Insight Service (Weekly/Monthly + Charts)
         |
         ↓
[ Database (MongoDB / PostgreSQL) ]
     ├── Users Collection/Table
     ├── DoDailyTasks
     ├── Todos
     ├── StreakLogs
     ├── Notes
     ├── Reports
         |
         ↓
[ External Services ]
     ├── Mail Service (SendGrid / Nodemailer / SMTP)
     └── Chart Library (Chart.js / D3.js)

```
