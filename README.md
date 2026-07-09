# ChatAnalytics — AI Chat Analytics Dashboard

A frontend analytics dashboard for monitoring AI chatbot performance. Built with **React (Vite)**, **Tailwind CSS**, **React Router**, **Recharts**, and **Lucide React**.

---

## Features

- **Dashboard** — KPI stat cards, line chart (chat activity), pie chart (model usage), recent conversations table, and top active users
- **Conversations** — Full conversation list with live search and status filter (All / Completed / Processing / Failed)
- **Users** — User management table with search, role badges, and summary counts
- **Settings** — Profile, theme, notification, and AI configuration preferences saved to `localStorage`
- **Dark / Light Mode** — Toggle with `localStorage` persistence across page refreshes
- **Responsive Design** — Sidebar becomes a slide-in drawer on mobile; cards and charts adapt to screen size
- **Notifications Panel** — Dropdown with unread badge count and type-based icons (warning, success, info)

---

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 19 (Vite) | UI framework and fast dev server |
| Tailwind CSS v3 | Utility-first styling |
| React Router DOM v7 | Client-side routing |
| Recharts | Line chart and pie chart |
| Lucide React | Icon library |
| localStorage | Theme and settings persistence |

---

## Folder Structure

```
src/
├── components/
│   ├── ActiveUsers.jsx
│   ├── ChatActivityChart.jsx
│   ├── ConversationTable.jsx
│   ├── ModelUsageChart.jsx
│   ├── Navbar.jsx
│   ├── NotificationPanel.jsx
│   ├── SearchBar.jsx
│   ├── Sidebar.jsx
│   ├── StatCard.jsx
│   └── ThemeToggle.jsx
├── data/
│   ├── dashboard.json
│   ├── conversations.json
│   └── users.json
├── pages/
│   ├── Dashboard.jsx
│   ├── Conversations.jsx
│   ├── Users.jsx
│   └── Settings.jsx
├── App.jsx
├── index.css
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
npm run lint       # Run the linter
```

---

## Key Concepts Used

| Concept | Where Used |
|---------|-----------|
| `useState` | Theme toggle, search, filter, sidebar state, settings |
| `useEffect` | Dark mode sync with `document.documentElement` |
| `useRef` | Notification panel click-outside detection |
| Props | Every component receives data through props |
| `Array.filter()` | Search and status filtering in Conversations and Users |
| `Array.map()` | Rendering nav links, stat cards, table rows |
| `localStorage` | Theme and settings persistence between sessions |
| React Router | `BrowserRouter`, `Routes`, `Route`, `NavLink` |

---

## Design System

| Token | Light Mode | Dark Mode |
|-------|-----------|-----------|
| Page background | `#FAFAFA` | `#09090B` |
| Card background | `#FFFFFF` | `#18181B` |
| Border | `#E5E7EB` | `#27272A` |
| Primary | `#2563EB` | `#2563EB` |
| Text | `#111827` | `#F4F4F5` |

---

## Future Improvements

- [ ] Real API integration
- [ ] Pagination for the conversations table
- [ ] Date range picker for charts
- [ ] CSV export for conversations and users
- [ ] Unit tests with Vitest
- [ ] Loading skeletons while data fetches
