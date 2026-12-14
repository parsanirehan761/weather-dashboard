<p align="center"><img src="<img width="1200" height="1281" alt="desk" src="https://github.com/user-attachments/assets/89775774-de69-4d6a-b40a-a3b0a1bc405b" />
" width="96" alt="App icon" /></p>

<h1 align="center">Live Weather Dashboard</h1>

<p align="center">Live forecasts and air quality for any city. Built with React and Vite. No API key needed.</p>

![Dashboard showing current weather, a 24-hour chart, a 7-day forecast and air quality](docs/screenshot.png)

*Screenshot shows sample data.*

## Contents

- [Features](#features)
- [Tech stack](#tech-stack)
- [Beginner: run it](#beginner-run-it)
- [Beginner: upload to GitHub](#beginner-upload-to-github)
- [Intermediate: how it works](#intermediate-how-it-works)
- [Intermediate: customise it](#intermediate-customise-it)
- [Advanced: deploy](#advanced-deploy)
- [Advanced: extend it](#advanced-extend-it)
- [Troubleshooting](#troubleshooting)

## Features

- City search and "Use my location"
- Current temperature, feels like and sky condition
- Interactive 24-hour temperature and rain chart
- 7-day forecast
- Wind, air quality, humidity, pressure, UV, visibility, sunrise and sunset
- °C / °F switch
- Auto refresh every 5 minutes, on returning to the tab and on reconnecting
- Responsive layout for desktop and mobile

## Tech stack

| Part | Used |
| --- | --- |
| UI | React |
| Build tool | Vite |
| Styling | Plain CSS |
| Charts and icons | Hand-written SVG |
| Data | [Open-Meteo](https://open-meteo.com/) forecast, air quality and geocoding APIs |

## Beginner: run it

**1. Install the tools**

- [Node.js](https://nodejs.org/) 20.19+ or 22.12+ (the LTS version is fine)
- [Git](https://git-scm.com/)
- A code editor such as [VS Code](https://code.visualstudio.com/)

Check the install:

```bash
node -v
npm -v
git --version
```

**2. Get the code**

Unzip the project, or clone it (replace `YOUR-USERNAME`):

```bash
git clone https://github.com/YOUR-USERNAME/weather-dashboard.git
cd weather-dashboard
```

**3. Install and start**

```bash
npm install
npm run dev
```

Open the address shown, usually http://localhost:5173. Press `Ctrl + C` to stop.

## Beginner: upload to GitHub

1. Create an account at [github.com](https://github.com/).
2. Click **New repository**, name it `weather-dashboard`, and create it **without** a README, .gitignore or licence.
3. In the project folder, run:

```bash
git init
git add .
git commit -m "Add live weather dashboard"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/weather-dashboard.git
git push -u origin main
```

If Git asks who you are, run these once and commit again:

```bash
git config --global user.name "Your Name"
git config --global user.email "you@example.com"
```

When you push, sign in through the browser window, or use a [personal access token](https://github.com/settings/tokens) in place of a password.

To publish later changes:

```bash
git add .
git commit -m "Describe your change"
git push
```

> Use Git rather than drag-and-drop on the website, which can miss hidden folders such as `.github`.

## Intermediate: how it works

```
weather-dashboard/
├── .github/workflows/deploy.yml   Auto deploy to GitHub Pages
├── docs/screenshot.png            README image
├── public/                        App icons and web manifest
├── src/
│   ├── main.jsx                   Entry point
│   ├── App.jsx                    Page layout and state
│   ├── api.js                     Requests to Open-Meteo
│   ├── useWeather.js              Loading and auto refresh
│   ├── weather.js                 Weather codes, units, air quality levels
│   ├── Search.jsx                 City search and location
│   ├── Ribbon.jsx                 24-hour chart
│   ├── Panels.jsx                 7-day forecast and current details
│   ├── Icon.jsx                   Weather icons
│   └── styles.css                 All styling
├── index.html
└── vite.config.js
```

**Data flow**

1. You pick a city, and the geocoding API returns its latitude and longitude.
2. `useWeather` requests the forecast and air quality together.
3. `App` passes the results to the chart and panels.
4. A timer repeats the request every 5 minutes. Old requests are cancelled with `AbortController`.

If air quality fails, the rest of the dashboard still loads.

## Intermediate: customise it

| Change | Where |
| --- | --- |
| Starting city | `DEFAULT` in `src/App.jsx` |
| Refresh interval | `REFRESH_MS` in `src/useWeather.js` |
| Colours | `:root` and `.sky` rules in `src/styles.css` |
| Extra weather values | Add the name in `src/api.js`, then show it in `src/Panels.jsx` |
| App name | `index.html` and `public/manifest.webmanifest` |

Available values are listed in the [Open-Meteo docs](https://open-meteo.com/en/docs).

## Advanced: deploy

### GitHub Pages (included)

1. Push the code to the `main` branch.
2. In your repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **GitHub Actions**.
4. Open the **Actions** tab. If the first run failed because Pages was not yet enabled, re-run it.

Your site will be at `https://YOUR-USERNAME.github.io/weather-dashboard/`. Every push to `main` updates it.

`base: './'` in `vite.config.js` lets the build work under any folder path.

### Vercel or Netlify

Import the repository and use:

- Build command: `npm run build`
- Output folder: `dist`

### Test the production build locally

```bash
npm run build
npm run preview
```

## Advanced: extend it

Ideas to try next:

- Save favourite cities
- Add weather alerts
- Add a rain map
- Add unit tests with [Vitest](https://vitest.dev/)
- Add a service worker for offline use
- Move to TypeScript

Work on a branch, then open a pull request:

```bash
git checkout -b feature/favourites
git add .
git commit -m "Add favourite cities"
git push -u origin feature/favourites
```

## Troubleshooting

| Problem | Fix |
| --- | --- |
| `npm` is not recognised | Install Node.js, then reopen the terminal |
| Vite reports an unsupported Node version | Update Node.js |
| Weather does not load | Check your internet, ad blocker or firewall, then press Refresh |
| Location is blocked | Allow it in browser settings. It needs localhost or HTTPS |
| `remote origin already exists` | `git remote set-url origin <your-repo-url>` |
| Push is rejected | Run `git pull --rebase origin main`, then push |
| Deployed page is blank or missing | Check that Pages source is **GitHub Actions** and the run passed |

## Data notes

- Values are weather-model estimates for the location, not sensor readings.
- Open-Meteo's free tier is for non-commercial use.

## Credits

Weather data by [Open-Meteo](https://open-meteo.com/).

## dashbord
<img width="1200" height="1281" alt="desk" src="https://github.com/user-attachments/assets/f75e54f1-1044-4123-b7c8-4dbca30f9441" />


## app download in your android
<img width="668" height="449" alt="image" src="https://github.com/user-attachments/assets/9ca2df9d-263a-4a0c-8136-ad39db49c4ce" />
