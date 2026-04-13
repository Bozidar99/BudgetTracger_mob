# Budget Tracker 💸

A mobile-first personal budget tracking app built with React, Redux Toolkit, and Recharts. Track your income and expenses, visualize spending by category, and stay within your monthly budget.

🔗 **Live Demo:** *(deploy to Vercel and add link here)*

---

## 📱 Features

- 💰 **Dashboard** — balance overview, income vs expenses, budget progress bar
- ➕ **Add transactions** — expense or income, with category, note and date
- 📊 **Statistics** — bar chart (last 7 days) + pie chart by category
- ⚙️ **Settings** — set your monthly budget limit
- 💾 **Local storage** — data persists between sessions
- 📱 **Mobile-first design** — bottom navigation, touch-friendly UI

## 🗂️ Categories

🍔 Food · 🚗 Transport · 📄 Bills · 💊 Health · 🛍️ Shopping · 🎮 Fun · 💡 Other

---

## 🛠️ Tech Stack

| Technology | Purpose |
|---|---|
| React 18 | UI framework |
| Vite | Build tool |
| Redux Toolkit | State management |
| React Router DOM | Navigation |
| Recharts | Charts & statistics |
| Tailwind CSS | Styling |
| LocalStorage | Data persistence |

---

## 🚀 Installation

```bash
# Clone the repository
git clone https://github.com/Bozidar99/budget-tracker.git
cd budget-tracker

# Install dependencies
npm install

# Start development server
npm run dev
```

App runs at `http://localhost:5173`

---

## 📦 Build

```bash
npm run build
npm run preview
```

---

## 📁 Project Structure

```
budget-tracker/
├── src/
│   ├── pages/
│   │   ├── HomePage.jsx       # Dashboard & transaction list
│   │   ├── AddPage.jsx        # Add new transaction
│   │   ├── StatsPage.jsx      # Charts & statistics
│   │   └── SettingsPage.jsx   # Budget settings
│   ├── store/
│   │   ├── store.js           # Redux store
│   │   └── budgetSlice.js     # Budget state & actions
│   ├── App.jsx                # Layout + bottom navigation
│   ├── main.jsx               # Entry point + router
│   └── index.css              # Global styles
├── package.json
└── vite.config.js
```

---

## Author

**Bozidar Bajovic** — [@Bozidar99](https://github.com/Bozidar99)

---

## License

ISC
