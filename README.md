# 📟 Retro Text Flipping Board

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind_CSS-v4.0-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Vite](https://img.shields.io/badge/Vite-6.0-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Motion](https://img.shields.io/badge/Motion-12.4-FF007F?style=for-the-badge&logo=framer&logoColor=white)](https://motion.dev/)
[![Radix UI](https://img.shields.io/badge/Radix_UI-1.5-121212?style=for-the-badge&logo=radix-ui&logoColor=white)](https://www.radix-ui.com/)

A highly tactile, modern, and visually stunning split-flap text display board component. Heavily inspired by classic airport and train station information boards, it brings mechanical authenticity to the web with fluid 3D card flips, realistic random character scrambling, and custom inline color block support.

---

## ✨ Features

* **Tactile 3D mechanical animations:** Leverages CSS 3D perspectives, backface visibility, and Framer Motion spring physics to simulate realistic mechanical card transitions.
* **Dynamic scrambling cycle:** On text change, cards cycle through random letters and symbols, building kinetic tension before settling onto target characters.
* **Smart word wrapping:** Automatically parses inputs, wraps long words, and horizontally/vertically centers the final text layout on a customizable grid.
* **Rich inline color blocks:** Express decorative patterns, borders, or custom flags using simple color tokens (e.g. `{R}`, `{B}`) that render solid colored mechanical tiles.
* **Seamless Light & Dark mode:** Built with a custom React theme provider and transition-smooth dark mode variables.
* **Fluid responsiveness:** Employs dynamic viewport unit sizing (`clamp`), fitting small mobile screens and scaling up to large monitors without layout breakage.

---

## 📂 Project Structure

```bash
RETRO-KEYBOARD/
├── src/
│   ├── components/
│   │   ├── ui/
│   │   │   └── text-flipping-board.jsx   # Core split-flap board component
│   │   ├── text-flipping-board-demo.jsx  # Demo showcasing scrolling messages
│   │   ├── theme-provider.jsx            # Dark/light mode theme provider & hook
│   │   └── theme-toggle.jsx              # Sleek toggle button with smooth icons
│   ├── lib/
│   │   └── utils.js                      # Tailwind merging helper (cn)
│   ├── App.jsx                           # Application entry & layout
│   ├── index.css                         # Tailwind v4 configuration & 3D utility layers
│   └── main.jsx                          # React DOM mount point
├── index.html                            # Main HTML layout wrapper
├── vite.config.js                        # Vite configuration with @ path alias
└── package.json                          # Project manifest and dependency declarations
```

---

## 🚀 Getting Started

### Prerequisites

* [Node.js](https://nodejs.org/) (v18+ recommended)
* npm, yarn, or pnpm

### Installation

1. Clone or copy this project repository to your local directory.
2. Install the package dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build the application for production:
   ```bash
   npm run build
   ```

---

## 🛠️ Components & API Reference

### 1. `TextFlippingBoard`

The central component that renders the split-flap grid. It automatically formats, wraps, and scrolls target strings onto physical-looking mechanical rows.

#### Props

| Prop | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `text` | `string` | `undefined` | The string to display. If provided, lines are auto-wrapped to fit columns, and vertical centering is applied. Newlines (`\n`) force line breaks. |
| `rows` | `string[]` | `undefined` | Alternately, pass raw lines of text manually. Each element represents a row. Text is clipped to the board width. |
| `duration` | `number` | `0.35` (base) | Total animation cycle time factor. Adjusts the delays and step timings relatively. |
| `className` | `string` | `""` | Additional CSS class names to apply to the board container wrapper. |

#### Syntax & Color Tokens

In addition to standard alphanumeric characters, you can display solid colored status tiles by using specific brace-wrapped code tokens. This is ideal for adding accents, dividing lines, or flags:

| Token | Color | Hex Value | Preview |
| :--- | :--- | :--- | :--- |
| `{R}` | Red | `#D32F2F` | 🟥 |
| `{O}` | Orange | `#F57C00` | 🟧 |
| `{Y}` | Yellow | `#FBC02D` | 🟨 |
| `{G}` | Green | `#43A047` | 🟩 |
| `{B}` | Blue | `#1E88E5` | 🟦 |
| `{V}` | Violet | `#8E24AA` | 🟪 |
| `{W}` | White | `#FAFAFA` | ⬜ |

*Example String containing inline colors:*
```javascript
const text = "STATUS: {G} ONLINE \nALERT: {R} DANGER";
```

---

### 2. `ThemeProvider` & `useTheme`

A simple wrapper context for handling application dark and light modes. It syncs the chosen state into local storage and handles smooth class toggling on the document layout root.

#### Basic Usage

```jsx
import { ThemeProvider } from "./components/theme-provider";

export default function Root() {
  return (
    <ThemeProvider>
      <App />
    </ThemeProvider>
  );
}
```

```jsx
import { useTheme } from "./components/theme-provider";

const { theme, toggleTheme } = useTheme();
```

---

### 3. `ThemeToggle`

A modern floating bubble switch component using `lucide-react` icons. Features responsive scaling, spring-like interactive micro-animations on hover, and smooth rotation transforms between the sun and moon icons.

---

## 💻 Code Examples

### Standard Demo Setup

Create an alternating banner that loops through airport notification messages every few seconds:

```jsx
import React, { useState, useEffect, useCallback } from "react";
import { TextFlippingBoard } from "@/components/ui/text-flipping-board";

const TRANSITS = [
  "FLIGHT LHR-342 \nSTATUS: {G} BOARDING \nGATE: B12",
  "FLIGHT CDG-891 \nSTATUS: {Y} DELAYED \nDELAY: 45 MINS",
  "FLIGHT JFK-102 \nSTATUS: {R} CANCELLED \nSEE AGENT"
];

export default function AirportBoard() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % TRANSITS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-950 p-8">
      <TextFlippingBoard text={TRANSITS[index]} />
    </div>
  );
}
```

---

## 🎨 Customizing Styles & Theme Settings

### Core Grid Sizing

The board's grid proportions can be adjusted by editing the configuration constants at the top of `src/components/ui/text-flipping-board.jsx`:

```javascript
// Rows and columns of the physical board display
const BOARD_ROWS = 6;
const BOARD_COLS = 22;

// Timing metrics (in milliseconds/seconds)
const BASE_COL_DELAY = 30; // Shift delay between columns (stagger effect)
const BASE_ROW_DELAY = 20; // Shift delay between rows
const BASE_STEP_MS = 55;   // Scrambling character cycle speed
```

### Custom 3D CSS Utilities

This project extends Tailwind CSS v4 using custom CSS utilities for 3D card flips. They are located inside `src/index.css`:

```css
@utility perspective-dramatic {
  perspective: 1000px;
}

@utility transform-3d {
  transform-style: preserve-3d;
}

@utility backface-hidden {
  backface-visibility: hidden;
  -webkit-backface-visibility: hidden;
}
```

---

## 📄 License

This project is licensed under the MIT License. Feel free to use and adapt it for personal or commercial projects.
