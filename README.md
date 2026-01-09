# Tours & Travel Packages App

Small React project that showcases a list of curated tour packages with dynamic UI interactions, suitable for a portfolio / resume bullet.

## Features

- **Dynamic tour listing**: Renders cards from a mocked API (`fetchTours`) instead of hard‑coding data in the component.
- **Client-side “API” fetching**: Simulates network latency and error handling with a Promise-based API.
- **Card removal**: Each tour card has a **Remove** button that updates state and removes the card from the grid.
- **Conditional rendering**:
  - Loading state while tours are being fetched.
  - Error state if something goes wrong.
  - Empty state with a **Reload tours** button when all cards are removed.
- **Filter control**: Toggle to show only featured tours.
- **Reusable components**: `TourCard` component used by the main `App` listing.
- **Modern UI**: Responsive, glassmorphism-inspired layout with smooth hover and toggle interactions.

## Getting started

```bash
# Install dependencies
npm install

# Start dev server
npm run dev
```

Then open the URL shown in the terminal (by default `http://localhost:5173`).

## Files to look at

- `src/App.jsx` – main app logic, state management, conditional rendering, and interactions.
- `src/components/TourCard.jsx` – reusable tour card component with remove action.
- `src/data/tours.js` – mocked API data and a `fetchTours` function.
- `src/styles.css` – overall layout and card styling for a smooth UI.

