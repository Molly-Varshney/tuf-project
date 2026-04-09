# 🗓️ Premium Interactive Calendar

A high-fidelity, interactive, glassmorphic calendar application designed to replicate the tactile feedback and visual aesthetic of a physical wall calendar merged with a premium cinematic digital UI. Built with **React**, **TypeScript**, **Tailwind CSS**, and **Vite**.

## ✨ Features

- **Cinematic Glassmorphic UI:** Features a 2/3 split layout, blending a beautifully masked Unsplash hero image (dynamically changing per month) with a deeply saturated, frosted glass calendar panel.
- **Smart Sticky Notes:** Select date ranges on the grid and instantly append rich sticky notes. Your notes are saved locally and fully persisted across sessions.
- **Edge-Sliding Stickers Drawer:** Access a history of all your notes by opening the fluidly animated right-side drawer. Each "Sticker" represents a cached note with perfectly aligned indicator dots, symmetric padding, and subtle z-axis hover physics.
- **Contextual Categorization Themes:** Organize your date selections with predefined operational themes (Work, Vacation, Personal), which smoothly transition the grid's highlight marker gradients between pastel blue, bright emerald, and light lavender!
- **Accessibility & Keyboard Navigation:** Effortlessly drive the calendar using your keyboard. Arrow keys pan focus across grid limits, and hitting *Enter* locks in specific dates natively.
- **Contextual Event Engine:** Displays distinct dot indicators for predefined holidays (Yellow) and personal events (Purple) accompanied by elegant hover portals/tooltips seamlessly rendered using Framer Motion.
- **Smart Metric Calculation Pill:** Instantly computes range lengths (e.g. `Selected: 6 Days (1 Weekend)`) and pushes the grid elements dynamically so metrics never cluster text arrays.
- **Native Print Ready:** Includes sophisticated `@media print` rules, safely stripping out rich box-shadows, animations, and image grids to render clean standard A4 calendar exports.

## 🛠️ Built With

*   **[React](https://reactjs.org/)** - Core frontend framework.
*   **[TypeScript](https://www.typescriptlang.org/)** - Static type enforcement and interface logic.
*   **[Vite](https://vitejs.dev/)** - Lightning fast bundler and dev server.
*   **[Tailwind CSS](https://tailwindcss.com/)** - Utility-first styling enabling the deep glassmorphism aesthetics.
*   **[framer-motion](https://www.framer.com/motion/)** - Orchestrating layout springs, presence exits, and z-axis depth transitions.
*   **[date-fns](https://date-fns.org/)** - Immutable core date calculation grid mapping and complex leap year / date spanning mechanics.

## 🚀 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed on your machine.

### Installation

1. Clone or download this repository.
2. Navigate into the project directory:
   ```bash
   cd tuf
   ```
3. Install project dependencies:
   ```bash
   npm install
   ```

### Running Locally

To start the Vite development server:
```bash
npm run dev
```
Navigate to `http://localhost:5173/` in your browser.

### Building for Production

To create an optimized production build:
```bash
npm run build
```
This compiles the Typescript definitions and Vite executes the minification pass resulting in an optimized output in the `dist/` directory.

## 📝 Architecture Notes

- **CalendarContainer.tsx:** The primary layout orchestrator driving the 2/3 grid split, merging the `HeroImage` layer with the blurring effect wrapper mapping to the Grid and Header.
- **CalendarGrid.tsx:** Handles date iterations, keyboard hooks, smart metric rendering, selection math, and complex contextual styling blocks.
- **NotesSidebar.tsx:** Manages localized `localStorage` extraction, hydrating your parsed key arrays into the beautifully balanced visual stickers list wrapper.
