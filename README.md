# 🚀 COSMOS

### Space Dashboard

A responsive space dashboard built with **HTML, Tailwind CSS and vanilla JavaScript**.
See NASA's picture of the day, follow upcoming rocket launches and explore the planets, all from live APIs.

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

🔗 **[Live Demo](https://bassanthassan-14.github.io/assignment-10-cosmos-space-dashboard/)**

---

## ✨ Features

### 🌌 Today in Space
- **Astronomy Picture of the Day** from NASA with its title, explanation, date and copyright
- **Loading state** while the data is on the way
- **Error state** with a friendly message when the service is unavailable

### 🛰️ Launches
- **Featured launch** with a days countdown, date, time, location, country and mission description
- **Cards** for the other upcoming launches with image and status
- **Live counter** in the header

### 🪐 Planets
- **Planet cards** generated from the API, with a colored border on hover
- **Detailed view** on click: size, mass, gravity, moons, discovery and orbital data
- **Quick facts** for the selected planet
- **Comparison table** with color dots, type badges and a highlighted Earth row

### 📱 Responsive Design
- Sidebar navigation with an **active link** effect
- On small screens the sidebar opens from a **menu button** and closes on outside click
- The comparison table scrolls horizontally on narrow screens

---

## 🛠️ Built With

| Technology | Usage |
| --- | --- |
| **HTML5** | Page structure |
| **Tailwind CSS v4** | Styling and responsive layout |
| **JavaScript (ES6+)** | Fetch API, async/await and DOM manipulation |
| **Font Awesome** | Icons |
| **Google Fonts** | Space Grotesk and Inter |

---

## 🌐 APIs

| Section | API |
| --- | --- |
| Today in Space | [NASA APOD](https://api.nasa.gov/) |
| Launches | [Launch Library 2 by The Space Devs](https://thespacedevs.com/llapi) (development endpoint) |
| Planets | [Solar System OpenData proxy](https://solar-system-opendata-proxy.vercel.app/api/planets) |

---

## 📁 Project Structure

```
assignment10/
├── assets/
│   ├── css/
│   │   └── style.css          # Compiled Tailwind styles
│   ├── images/                # Planets, favicon and placeholders
│   └── js/
│       └── index.js           # App logic
├── index.html                 # Main page
└── README.md
```

---

## 🚀 Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/BassantHassan-14/assignment-10-cosmos-space-dashboard.git

# 2. Go to the project folder
cd assignment-10-cosmos-space-dashboard
```

3. Get a free API key from [api.nasa.gov](https://api.nasa.gov/) and set it in `assets/js/index.js`.
4. Open `index.html` in your browser, or run it with the **Live Server** extension in VS Code.

No installation or build step is needed.

> **Note:** External APIs can be temporarily unavailable or rate limited. `DEMO_KEY` has a low request limit, and the launches development endpoint may return outdated data.

---

## 📖 How to Use

1. Use the sidebar to switch between **Today in Space**, **Launches** and **Planets**.
2. Open **Launches** to see the featured mission and the upcoming ones.
3. Open **Planets** and click any planet to see its details.
4. Scroll down to compare all the planets side by side.

---

## 🧠 What I Learned

- Fetching data from APIs with **async/await**
- Handling errors with `try` / `catch` and `response.ok`
- Rendering dynamic HTML with **template literals** and loops
- Designing **loading and error states**
- Attaching events to elements **after** they are created dynamically

---

## 👩‍💻 Author

**Bassant Hassan**

[![GitHub](https://img.shields.io/badge/GitHub-BassantHassan--14-181717?style=flat&logo=github)](https://github.com/BassantHassan-14)
