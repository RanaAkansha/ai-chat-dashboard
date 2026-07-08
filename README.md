# ChatAnalytics — AI Chat Analytics Dashboard

A production-quality AI chatbot analytics dashboard built with **React (Vite)**, **Tailwind CSS**, **React Router**, **Recharts**, and **Lucide React**.

Built as a frontend internship assessment — the code is intentionally written to be **clean, readable, and beginner-friendly**.

---

## Features

- **Dashboard** — KPI stat cards, line chart, pie chart, recent conversations table, and top active users
- **Conversations** — Full conversation list with search and status filter
- **Users** — User management table with search, role badges, and summary stats
- **Settings** — Profile, theme, notification, and AI configuration preferences (saved to localStorage)
- **Dark / Light Mode** — Toggle with localStorage persistence across page refreshes
- **Responsive Design** — Sidebar becomes a drawer on mobile; cards and charts adapt to screen size
- **Notifications Panel** — Dropdown with unread badge count and type-based icons

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React (Vite) | UI framework + fast dev server |
| Tailwind CSS v3 | Utility-first styling |
| React Router DOM v6 | Client-side routing |
| Recharts | Line chart and pie chart |
| Lucide React | Icon library |
| Local Storage | Theme and settings persistence |

---

## Folder Structure

```
src/
├── assets/
├── components/
│   ├── Sidebar/Sidebar.jsx
│   ├── Navbar/Navbar.jsx
│   ├── StatCard/StatCard.jsx
│   ├── Charts/
│   │   ├── ChatActivityChart/ChatActivityChart.jsx
│   │   └── ModelUsageChart/ModelUsageChart.jsx
│   ├── ConversationTable/ConversationTable.jsx
│   ├── NotificationPanel/NotificationPanel.jsx
│   ├── ActiveUsers/ActiveUsers.jsx
│   ├── SearchBar/SearchBar.jsx
│   └── ThemeToggle/ThemeToggle.jsx
├── context/ThemeContext.jsx
├── data/
│   ├── dashboard.json
│   ├── users.json
│   └── conversations.json
├── pages/
│   ├── Dashboard.jsx
│   ├── Conversations.jsx
│   ├── Users.jsx
│   └── Settings.jsx
├── App.jsx
└── main.jsx
```

---

## Installation

```bash
# 1. Clone the repository
git clone https://github.com/your-username/ai-chat-dashboard.git
cd ai-chat-dashboard

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

The app will be available at **http://localhost:5173**

---

## Running Locally

```bash
npm run dev        # Start development server
npm run build      # Build for production
npm run preview    # Preview the production build locally
```

---

## Key Learning Concepts

| Concept | Where Used |
|---------|-----------|
| useState | Theme toggle, search, filter, sidebar state |
| useEffect | Dark mode sync, click-outside detection |
| useContext | Theme available to all components via useTheme() |
| useRef | Notification panel click-outside |
| props | Every component receives data through props |
| .filter() | Search and status filtering in Conversations |
| .map() | Rendering lists (nav links, cards, table rows) |
| localStorage | Theme and settings persistence |
| React Router | BrowserRouter, Routes, Route, NavLink |

---

## Design System

| Token | Light Mode | Dark Mode |
|-------|-----------|-----------|
| Background | #FAFAFA | #09090B |
| Card | #FFFFFF | #18181B |
| Border | #E5E7EB | #27272A |
| Primary | #2563EB | #2563EB |
| Text | #111827 | #F4F4F5 |

---

## Future Improvements

- [ ] Real API integration
- [ ] Pagination for conversations table
- [ ] Date range picker for charts
- [ ] CSV export functionality
- [ ] Unit tests with Vitest
- [ ] Loading skeletons
- [ ] Real-time WebSocket updates
