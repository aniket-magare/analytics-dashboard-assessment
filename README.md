# Electric Vehicle Analytics Dashboard

A React-based dashboard that visualizes key insights from the Electric Vehicle (EV) Population dataset. This project demonstrates data analysis, transformation, and interactive visualization using modern frontend technologies.

## Live Demo

[View the deployed dashboard](https://aniket-magare.github.io/analytics-dashboard-assessment)

---

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Dataset](#dataset)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Data Processing](#data-processing)
- [Tech Stack](#tech-stack)
- [Deployment](#deployment)
- [License](#license)

---

## Overview

This dashboard provides visual insights into the electric vehicle population data, including trends by model year, make/model popularity, range distribution, utility distribution, and more. The goal is to make EV data exploration intuitive and visually engaging.

---

## Features

- **Summary Cards:** Total EVs, unique states, and top vehicle makes.
- **Charts:**  
  - Model Year Distribution  
  - Make & Model Popularity  
  - CAFV Eligibility Breakdown  
  - Electric Range Distribution  
  - Utility Distribution  
  - EV Usage Over Time (sample)
- **Responsive Design:** Built with Tailwind CSS for modern, mobile-friendly layouts.
- **Data-Driven:** All visualizations are powered by pre-processed JSON data.

---

## Dataset

- **Source:** [Electric Vehicle Population Data (CSV)](./data-to-visualize/Electric_Vehicle_Population_Data.csv)
- **Original:** [Kaggle Dataset](https://www.kaggle.com/datasets/willianoliveiragibin/electric-vehicle-population)
- **Note:** The dataset has been reduced for optimal frontend performance.

---

## Project Structure

```
├── public/
├── src/
│   ├── components/         # React components for charts and layout
│   ├── data/               # Processed JSON data and scripts
│   ├── scripts/            # Data exploration scripts (Node.js)
│   ├── App.js              # Main app entry
│   ├── index.js            # ReactDOM entry
│   └── ...                 # Styles, tests, etc.
├── data-to-visualize/      # Raw CSV data
├── package.json
├── tailwind.config.js
└── README.md
```

---

## Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) (v14 or newer recommended)
- [npm](https://www.npmjs.com/)

### Installation

1. **Clone the repository:**
   ```sh
   git clone https://github.com/aniket-magare/analytics-dashboard-assessment.git
   cd analytics-dashboard-assessment
   ```

2. **Install dependencies:**
   ```sh
   npm install
   ```

3. **Start the development server:**
   ```sh
   npm start
   ```
   Open [http://localhost:3000](http://localhost:3000) to view the app.

---

## Available Scripts

- `npm start` — Runs the app in development mode.
- `npm run build` — Builds the app for production to the `build` folder.
- `npm test` — Launches the test runner.
- `npm run deploy` — Deploys the app to GitHub Pages (see [Deployment](#deployment)).

---

## Data Processing

Raw CSV data is transformed into JSON files for efficient frontend use.

- **Scripts:**  
  - [`src/scripts/exploreData.js`](src/scripts/exploreData.js) — Explore and summarize the CSV data.
  - [`src/data/generateDashboardData.js`](src/data/generateDashboardData.js) — Generate JSON files for dashboard charts.

- **How to process data:**
  1. Place the raw CSV in `data-to-visualize/`.
  2. Run the data processing scripts with Node.js to generate JSON files in `src/data/`.
