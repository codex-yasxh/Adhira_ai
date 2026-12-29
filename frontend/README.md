# Health Assistant UI

Modern, futuristic health assistant web app built with React + TailwindCSS.

## Features

- 🎨 Dark modern theme with animated gradients
- 💬 AI Chat interface with voice input (STT/TTS ready)
- 📊 Health Dashboard with metrics and charts
- 💊 Medicine management
- 🔔 Reminders with toggle on/off
- 🆘 Emergency SOS page
- 📱 Fully responsive

## Setup

1. **Install dependencies:**

   ```bash
   npm install
   ```

2. **Run development server:**

   ```bash
   npm run dev
   ```

3. **Build for production:**

   ```bash
   npm run build
   ```

## Project Structure

```
frontend/
├── src/
│   ├── components/     # Reusable UI components
│   │   ├── Layout.jsx
│   │   ├── Sidebar.jsx
│   │   ├── Header.jsx
│   │   ├── AnimatedBackground.jsx
│   │   ├── QuickChips.jsx
│   │   ├── MessageBubble.jsx
│   │   ├── HealthCard.jsx
│   │   └── MedicineModal.jsx
│   ├── pages/         # Page components
│   │   ├── ChatPage.jsx
│   │   ├── Dashboard.jsx
│   │   ├── Medicines.jsx
│   │   ├── Reminders.jsx
│   │   └── SOS.jsx
│   ├── App.jsx        # Main app with routing
│   ├── main.jsx       # Entry point
│   └── index.css      # Global styles
├── package.json
└── tailwind.config.js
```

## Tech Stack

- React 18
- TailwindCSS
- React Router
- Framer Motion (animations)
- Lucide React (icons)
- Vite (build tool)

## Notes

- All components use placeholder data
- Backend integration ready (API calls can be added)
- STT/TTS functionality ready for implementation
- Database integration points are marked
