# Nako Tourism

A curated editorial tourism web application for **Nako** (3,625m) in Hangrang Valley, Kinnaur, Himachal Pradesh — gateway between Kinnaur and Spiti Valley.

## Features

- **Editorial Landing Experience** — Full-viewport hero with GSAP entrance choreography, Lenis smooth scrolling, and animated valley statistics.
- **Live Weather Bar** — Real-time weather for Nako (`31.88°N, 78.63°E`) via Open-Meteo API plus seasonal guidance.
- **Interactive Amphitheater Map** ([`NakoMapExplorer.jsx`](src/components/NakoMapExplorer.jsx)) — Clickable landmarks including Nako Lake, Lotsawa Lhakhang Monastery (1025 CE), Tashigang Ridge, Reo Purgyil (6,816m), Khab Sangam, and Sumdo.
- **Multi-Page Guides** — Dedicated routes for `/experiences`, `/experiences/:id`, `/events`, `/stays`, `/reviews`, `/planning`, `/faq`, and `/contact`.
- **Interactive Itinerary Builder** ([`ItineraryBuilder.jsx`](src/components/ItineraryBuilder.jsx)) — Customizable 2-, 3-, and 5-day plans with seasonal packing checklists and clipboard export.
- **NakoGuide AI Chat** ([`ChatWidget.jsx`](src/components/ChatWidget.jsx) + [`api/chat.js`](api/chat.js)) — Streaming OpenAI GPT-4o assistant with offline local guide fallback.

## Development

```bash
npm install
npm run dev
npm run lint
npm run build
```
