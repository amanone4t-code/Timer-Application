# ⏱ Timer & Stopwatch

A sleek, premium **Timer & Stopwatch** web application built with React and Vite. Featuring a dark glassmorphism UI, fluid animations, and a pleasant audio alarm — all in one lightweight package.

---

## Features

### Stopwatch
- **Precision timing** — tracks minutes, seconds, and centiseconds (10 ms resolution)
- **Start / Pause / Reset** controls with instant response
- Animated separator blink while running

### Countdown Timer
- **Inline editable inputs** — click directly on the display to set minutes and seconds
- Automatic countdown with **Pause** and **Reset** support
- **Audio alarm** on completion using the Web Audio API (three ascending chime notes: C5 → E5 → G5)
- Visual "✓ Time Completed" badge with fade-in animation

### Design & UX
- **Dark glassmorphism** — frosted-glass cards with subtle glow on hover
- **Curated color palette** — violet, emerald, amber, and rose accents
- **Premium typography** — [Inter](https://fonts.google.com/specimen/Inter) for UI, [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono) for the time display
- **Micro-animations** — hover lift, active press, pulsing glow on timer completion, blinking separators
- **Fully responsive** — looks great on mobile, tablet, and desktop

---

## Tech Stack

| Layer        | Technology                             |
| ------------ | -------------------------------------- |
| **Framework** | [React 19](https://react.dev)         |
| **Bundler**   | [Vite 8](https://vite.dev)            |
| **Styling**   | [Tailwind CSS 4](https://tailwindcss.com) + Custom CSS Design Tokens |
| **Fonts**     | Google Fonts (Inter, JetBrains Mono)   |
| **Audio**     | Web Audio API                          |
| **Linting**   | ESLint 10                              |

---

## Project Structure

```
Timer-Application/
├── index.html                  # Entry HTML with meta tags & font imports
├── package.json                # Dependencies & scripts
├── vite.config.js              # Vite configuration
├── eslint.config.js            # ESLint rules
└── src/
    ├── main.jsx                # React entry point
    ├── App.jsx                 # Root component (header + cards layout)
    ├── index.css               # Global styles, design tokens, animations
    └── components/
        ├── Stopwatch.jsx       # Stopwatch component (mm:ss:cs)
        └── Timer.jsx           # Countdown timer component (mm:ss)
```

---

## Getting Started

### Prerequisites

- **Node.js** ≥ 18
- **npm** ≥ 9

### Installation

```bash
# Clone the repository
git clone https://github.com/<your-username>/Timer-Application.git
cd Timer-Application

# Install dependencies
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build

```bash
npm run build
npm run preview     # Preview the production build locally
```

### Lint

```bash
npm run lint
```

---

## Design Tokens

The entire color scheme and spacing system is managed through CSS custom properties in [`index.css`](src/index.css), making theming straightforward:

| Token                | Value                     | Usage              |
| -------------------- | ------------------------- | ------------------ |
| `--bg-primary`       | `#0a0e1a`                 | Page background    |
| `--accent-violet`    | `#8b5cf6`                 | Stopwatch accent   |
| `--accent-emerald`   | `#10b981`                 | Start / Timer accent |
| `--accent-amber`     | `#f59e0b`                 | Pause button       |
| `--accent-rose`      | `#f43f5e`                 | Reset / Alarm glow |
| `--font-mono`        | `JetBrains Mono`          | Time display       |

---
