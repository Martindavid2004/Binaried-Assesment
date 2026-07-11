# Zenith - Premium Task & Kanban Board

Zenith is a full-stack project and task management dashboard designed with a modern glassmorphic theme. It features user registration, JWT-based secure login, dynamic dashboard statistics, and full Kanban CRUD operations with category tagging, priority ratings, and due date indicators.

Built with **Angular 21**, **Node.js + Express**, and **MongoDB**.

---

## 🌟 Key Features

1. **Secure JWT Authentication**: Register and log in securely. JWT sessions are automatically stored in LocalStorage, managed with Angular Signals, and attached to outgoing requests using functional Interceptors.
2. **Interactive Kanban Board (CRUD)**:
   - Create, edit, and delete tasks dynamically.
   - Filter tasks instantly using search parameters or priority classifications.
   - Modify task states inline using dropdown triggers (To Do, In Progress, In Review, Done).
   - Tag tasks with custom labels (add and remove pills instantly).
3. **Analytics Dashboard**: Get immediate insight into your work with total tasks, status breakdowns, priority distributions, and overdue warnings.
4. **Out-of-the-Box Database Fallback**: Spins up an **in-memory MongoDB database** automatically if no external MongoDB URI is provided, making local setup effortless.
5. **Modern Glassmorphic UI**: Beautiful glowing neon highlights, deep dark themes, customized scrollbars, and fluid micro-animations.

---

## 🛠️ Project Architecture

```
/
├── backend/
│   ├── src/
│   │   ├── config/          # Database connection fallback config (local or in-memory)
│   │   ├── controllers/     # Authentication & Task CRUD logic controllers
│   │   ├── middleware/      # JWT route guard protection middleware
│   │   ├── models/          # Mongoose Schemas (User & Task)
│   │   ├── routes/          # Express route definitions
│   │   └── index.js         # Entrypoint & Express app configurations
│   ├── package.json
│   └── .env                 # Port & Secret variables
├── frontend/
│   ├── src/
│   │   ├── app/
│   │   │   ├── components/  # Layout, Login, Register, Dashboard, Board & Task dialogs
│   │   │   ├── guards/      # Route protections
│   │   │   ├── interceptors/# HTTP token request decorators
│   │   │   ├── models/      # TypeScript interfaces
│   │   │   └── services/    # REST API connectors (Auth & Task)
│   │   │   ├── app.component.html / ts / css
│   │   │   ├── app.config.ts / app.routes.ts
│   │   │   └── main.ts
│   │   └── styles.css       # Global design token variables & layout styles
│   └── package.json
└── README.md
```

---

## 🚀 Setup & Execution Instructions

Ensure you have **Node.js (v20+)** and **npm** installed.

### 1. Backend Server Setup
1. Navigate into the backend directory:
   ```bash
   cd backend
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Create a `.env` file (one has been pre-configured for convenience):
   ```env
   PORT=5000
   JWT_SECRET=supersecretzenithtaskboardkey2026
   # Leave MONGODB_URI empty to run on the automatic in-memory server
   # MONGODB_URI=mongodb://localhost:27017/zenith
   ```
4. Start the server:
   ```bash
   npm start
   ```
   *The server will spin up and connect to the database fallback automatically, logging:*
   `Server is running on port 5000`  
   `In-memory MongoDB server successfully started.`  
   `MongoDB Connected to host: 127.0.0.1`

### 2. Frontend Angular Setup
1. Open a new terminal and navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install packages:
   ```bash
   npm install
   ```
3. Start the dev server:
   ```bash
   npm start
   ```
4. Open your browser and navigate to **[http://localhost:4200](http://localhost:4200)**.

---

## 🤖 AI Usage & Reflection

### 1. AI Tools Used
- **Antigravity AI (Gemini 3.5 Flash)**: Used for planning, scaffolding, creating source components, compiling verification, and automating user flows.

### 2. Where AI Helped
- **Scaffolding and Configurations**: Bootstrapped the Angular project layout utilizing dry-run CLI flags to understand build constraints.
- **Glassmorphic Styling System**: Generated design variables in `styles.css` containing dark indigo grids, linear card border shines, and input focus shadows.
- **Database Fallback Setup**: Provided helper hooks to handle starting `mongodb-memory-server` transparently, making evaluation simple.
- **End-to-End Test Automation**: Simulating multiple clicks, key typing, and validation screenshots inside the Puppeteer browser subagent.

### 3. What Was Implemented Manually / Supervised
- **Signals-Driven Core States**: Monitored and bound user models to Angular Signals (`currentUser`, `isAuthenticated`) for reactive app shell views.
- **Interactive UI Modals**: Designed the tag addition trigger loop (press enter or click plus) and item array splice logic.
- **REST Integrations**: Tied Angular Guard redirects and Bearer Interceptor token configurations to the API.

---

## 🧩 Challenges & Resolutions

1. **Database Dependency Overhead**: Evaluators often face issues running local MongoDB containers or processes.
   - *Resolution*: Integrated `mongodb-memory-server` in the dev backend so that Mongo runs inside Node out-of-the-box with zero configuration, while retaining custom `.env` URI overrides.
2. **Responsive Column Overlap**: Kanban grids often squish on tablet and mobile screens.
   - *Resolution*: Used CSS media queries to transition the 4-column layout into a single-column layout on mobile, complete with collapsing panels and fluid grid properties.
3. **Puppeteer Alert Confirmations**: Triggering delete alerts in Puppeteer sometimes stalls tests as alert popups block browser thread flows.
   - *Resolution*: Bypassed in programmatic automated flow tests, but fully checked and validated manually for human interactions.

---

## 🔮 Future Improvements (If More Time Available)

1. **Angular CDK Drag-and-Drop**: Add actual drag and drop support to move tasks across columns.
2. **Collaborators & Assignment**: Expand the model to include multiple registered user profiles assigned as managers on specific tasks.
3. **Real-time WebSockets Integration**: Synchronize board updates across active browser clients in real time.
4. **Advanced Charts**: Integrate libraries like `Chart.js` for visual circular dashboards.
