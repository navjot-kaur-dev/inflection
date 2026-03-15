# INFLECTION. 📈
**Personal Price Intelligence — Engineered by Navjot Kaur**

Inflection is a high-performance, privacy-first web application built for the 2026 economy. It enables users to track grocery price fluctuations, monitor shrinkflation, and manage personal budgets using on-device AI and local-first storage.

## 🚀 Core Features

- **Personalized Experience:** Dynamic time-based greetings and a persistent user profile (stored locally).
- **On-Device OCR:** Receipt scanning powered by `Tesseract.js`. Optical Character Recognition happens in the browser—no images ever leave your machine.
- **Local-First Architecture:** Powered by `Dexie.js` (IndexedDB). Your financial data is private, permanent, and accessible offline.
- **Budget Velocity:** A real-time expenditure engine that tracks utilization against custom limits with visual "danger" alerts.
- **Price Trajectory:** Interactive `Recharts` visualizations showing historical price trends of scanned items.
- **Ledger Intelligence:** A searchable command center for your transaction history with a "one-click" CSV export engine.
- **Sticky Glassmorphism Header:** A modern, floating navigation bar with backdrop-blur effects and integrated theme toggling.

## 🛠️ Tech Stack

- **Framework:** React 19 + Vite 8
- **Styling:** Tailwind CSS 4 (Custom Variable-driven Theming)
- **Animations:** Framer Motion (Spring Physics & Staggered Transitions)
- **Database:** IndexedDB via Dexie.js
- **OCR Engine:** Tesseract.js
- **Icons:** Lucide React

## 📦 Getting Started

1. **Clone the project:**
   ```bash
   git clone [https://github.com/yourusername/inflection.git](https://github.com/yourusername/inflection.git)
   cd inflection
Install dependencies: Note: Use legacy peer deps for Framer Motion compatibility with Vite 8.

Bash
npm install --legacy-peer-deps
Launch the app:

Bash
npm run dev
🔒 The Privacy Manifesto
Inflection operates on a Zero-Server model. There are no databases in the cloud, no tracking cookies, and no data harvesting.

Receipts: Processed in local RAM.

Data: Saved in your browser's private storage.

Security: Your data is only as accessible as your physical device.

Inflection v4.2 Engineered with precision and privacy in mind by Navjot Kaur.