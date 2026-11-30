# HabitFlow — Track Your Habits, Build Your Future

HabitFlow is a habit tracking application built with React. It helps users create daily habits, track their progress, maintain streaks, and build consistent routines.

## Features

- Add, edit, delete and archive habits.
- Set daily or specific weekday schedules.
- Mark habits as completed.
- Track current and best streaks.
- View habit completion statistics for the last 7 and 30 days.
- View a 7-day history.
- Open an individual habit details page using a dynamic route.
- Daily motivational quote using DummyJSON API.
- Fake login and protected routes.
- Save habits and user information in LocalStorage.
- Dark mode support.
- Responsive UI for desktop and mobile.

## Tech Stack

- React
- JavaScript
- Vite
- React Router DOM
- Context API
- React Hooks
- CSS
- LocalStorage
- Lucide React
- DummyJSON Quotes API

## Application Pages and Routes

| Page | Route | Description |
|---|---|---|
| Login | `/login` | User login using a name |
| Today | `/` | Daily habits and progress |
| My Habits | `/habits` | Manage active and archived habits |
| Habit Details | `/habits/:habitId` | View one habit's schedule, streaks and 7-day history |
| Stats | `/stats` | Habit completion statistics |
| Settings | `/settings` | Profile and appearance settings |
| Not Found | `*` | Handles invalid routes |

## Component Architecture

```text
App
├── HabitProvider
├── Login
└── ProtectedRoute
    └── DashboardLayout
        ├── Sidebar
        └── Pages
            ├── Today
            │   ├── Header
            │   ├── HabitCard
            │   ├── StatCard
            │   ├── ProgressBar
            │   ├── WeekGrid
            │   ├── QuoteCard
            │   ├── LoadingSkeleton
            │   ├── EmptyState
            │   └── ConfirmModal
            ├── MyHabits
            │   ├── HabitForm
            │   ├── ConfirmModal
            │   └── EmptyState
            ├── HabitDetails
            │   └── EmptyState
            ├── Stats
            │   └── EmptyState
            └── Settings
```

## State Management

- Context API manages global habit and user state.
- useState manages local component state.
- Custom hook manages habit data.
- LocalStorage persists habits, user information and theme.
- useEffect handles persistence and API operations.

## API Integration

Daily motivational quotes are fetched from:

https://dummyjson.com/quotes/random

The application handles loading and error states while fetching quotes.

## Screenshots

The screenshots below show the latest HabitFlow interface.

### Today Dashboard

![HabitFlow Today Dashboard](screenshots/Today.png.png)

### My Habits

![HabitFlow My Habits](screenshots/My%20habit.png.png)

### Stats

![HabitFlow Statistics](screenshots/Stats.png.png)

### Settings

![HabitFlow Settings](screenshots/setting.png.png)

## Live Demo

[Open HabitFlow](https://habit-tracker-app-rust-five.vercel.app/)

## GitHub Repository

https://github.com/skamma-79/Habit-Tracker-App

## Author

Sandeep
