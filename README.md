# Cleveland Community Kiosk — Prototype

A static web prototype for a public-facing touchscreen kiosk designed for high-traffic Cleveland locations. The kiosk helps residents discover and access underutilized city and civic services — especially library, school, and tech help services — from a single, approachable interface.

> **This is a UI/UX prototype only.** No real backend integrations, authentication, voice input, printing, or API calls. All data is simulated with realistic placeholder content.

## Product Overview

The kiosk concept targets locations like Tower City, transit centers, and community hubs. It surfaces multiple civic services in one touch-friendly interface so residents can complete several errands in a single session.

### Design Goals

- Fast to understand and navigate
- Welcoming and non-intimidating for all comfort levels with technology
- Large touch targets, high contrast, readable typography
- Accessible design with language/text-size/accessibility placeholders
- Civic, modern, trustworthy visual tone
- Clear step-by-step progress through multi-task flows

## Screens & Flows

### 1. Home Screen

- Hero welcome message introducing the kiosk
- **6 service category tiles**: Library Services, School & Family, Tech Help, Printing & Forms, Reserve Resources, Find a Branch
- **Quick task buttons**: Print a Document, Find a Book, Get Directions, Check Hours
- **Featured services carousel**: Free Tech Help, Summer Reading Program, Free Wi-Fi Hotspots
- **AI Assistant panel** with microphone button placeholder, text input, and suggestion chips
- Footer with language, accessibility, text size controls, session timer, and start over button

### 2. Parent "While You Wait" Flow

A guided 5-step journey for a CMSD parent waiting to pick up a child, demonstrating how the kiosk bundles multiple errands:

1. **Browse & Check Out Books** — Selectable book cards from Cleveland Public Library with availability status
2. **Student Gradebook** — View child's grades, scores, trends, attendance, and upcoming parent-teacher conference (mock CMSD data)
3. **Reserve a Library Hotspot** — Select from available portable Wi-Fi hotspot options with speed and loan period details
4. **Book a Meeting Room** — Choose a library meeting room, pick a date from a calendar, and select a time slot
5. **Confirmation Summary** — Bundled receipt showing all 4 completed tasks with a print summary option

### 3. Tech Help / AI Assistant Flow

A guided journey showing escalation from self-service to in-person support:

1. **Attract Screen** — Bold call-to-action promoting free tech help (simulates motion/visual signage)
2. **AI Assistant Chat** — Simulated conversation interface where:
   - User describes a Wi-Fi problem → Assistant provides step-by-step fix
   - User mentions Gmail lockout and printing needs → Assistant recommends nearest library branch
   - Sidebar progressively reveals: escalation card, nearest branch details, staff notification, and printed directions
3. **Confirmation Screen** — Summary of all actions taken: issue resolved, directions provided, staff notified, printout dispensed, with "what happens next" messaging

### 4. Shared UI Components

- **Kiosk header** with branding, navigation, and live clock
- **Step/progress indicator** for multi-step flows
- **Service category tiles** with icons and descriptions
- **Resource selection cards** (books, hotspots, rooms)
- **Confirmation cards** with green checkmarks
- **Branch info card** with address, phone, hours, distance, and services
- **Staff notification card** with status badge
- **Print preview card** with dashed border treatment
- **Date picker and time slot selector** placeholders
- **Chat bubble interface** for assistant conversations
- **Demo navigation bar** for easy click-through in presentations
- **Footer** with accessibility, language, and session controls

## Tech Stack

- **React 19** (single-page app)
- **Vite** (dev server and build)
- **Framer Motion** (page transitions and chat animations)
- **Lucide React** (icon library, available for extension)
- **Custom CSS** (no CSS framework — civic/public-service design system)
- All mock data in `src/data/mockData.js`

## Project Structure

```
src/
├── App.jsx              # Main app with all screens and navigation
├── index.css            # Full design system and component styles
├── main.jsx             # React entry point
└── data/
    └── mockData.js      # Mock data for branches, books, grades, etc.
```

## Getting Started

```bash
npm install
npm run dev
```

The app runs at `http://localhost:5173`. For the intended experience, view in a **1920×1080 landscape** browser window (or use browser dev tools to set viewport).

## Mock Data Included

- **3 Cleveland Public Library branches** with addresses, hours, services, and distance
- **6 featured books** with availability status
- **Gradebook data** for a sample CMSD 5th grader (5 subjects with grades, scores, trends)
- **3 hotspot options** with speed and loan duration
- **4 meeting rooms** across branches with capacity and amenities
- **6-message AI assistant conversation** demonstrating escalation flow
- **3 promotional service cards**
- **4 quick task shortcuts**

## Navigation

The prototype supports click-through navigation via:

- **Header nav buttons** (Home, Family Services, Tech Help)
- **Service tiles** on the home screen
- **Step indicators** in multi-step flows
- **Back buttons** on each screen
- **Demo navigation bar** (fixed at bottom) for jumping directly between any screen during presentations

## License

Prototype for City of Cleveland / Cleveland Public Library concept demonstration.
