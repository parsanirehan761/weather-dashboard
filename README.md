# Live weather dashboard (React)

Needs Node.js 20.19+ or 22.12+.

    npm install
    npm run dev

Then open the address it prints (usually http://localhost:5173).

- Data: Open-Meteo (no API key; free tier is for non-commercial use).
- Refreshes every 5 minutes, when you return to the tab, and when you come back online.
- Values are weather-model estimates for the location, not a reading from a station next to you.
- "Use my location" works on localhost and HTTPS sites.
- To change the starting city, edit DEFAULT in src/App.jsx.
