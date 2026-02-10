# 🌍 World Visited Countries Map

A Node.js + Express web app to track countries you've visited on an
interactive SVG world map.\
Visited countries are highlighted using **ISO 3166-1 alpha-2** country
codes.

![Preview](./preview.png)

------------------------------------------------------------------------

## ✨ Features

-   🌎 Interactive SVG world map
-   ➕ Add a visited country
-   ❌ Delete a specific country
-   🧹 Clear all visited countries
-   🔢 Auto-updating total count
-   💾 Persistent storage with JSON

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   Node.js
-   Express.js
-   EJS
-   SVG
-   File System (fs)

------------------------------------------------------------------------

## 📂 Project Structure

    project-root/
    │
    ├── public/            # Static assets (CSS, images)
    ├── views/             # EJS templates
    │   └── index.ejs
    ├── data.json          # Stored visited countries
    ├── index.js           # Server entry point
    ├── package.json
    └── README.md

------------------------------------------------------------------------

## 📄 Data Format

Countries are stored as objects in `data.json`:

``` json
[
  { "id": 1, "country_code": "US" },
  { "id": 2, "country_code": "FR" }
]
```

> Country codes must be **uppercase** and exactly **two letters**.

------------------------------------------------------------------------

## ▶️ Getting Started

### 1) Install dependencies

``` bash
npm install
```

### 2) Run the server

``` bash
node index.js
# or
nodemon index.js
```

### 3) Open in browser

    http://localhost:3000

------------------------------------------------------------------------

## 🧪 Usage

-   **ADD**: Enter a country code (e.g., `DE`, `YE`, `US`) and click
    **ADD**
-   **DELETE**: Enter a country code and click **DELETE**
-   **CLEAR**: Click **CLEAR** to remove all countries

The map updates automatically.

------------------------------------------------------------------------

## 🧠 Notes

-   SVG paths use `<path id="COUNTRY_CODE">`; the code must match
    exactly.
-   Data persists after page reload.

------------------------------------------------------------------------

## 🚀 Roadmap

-   Country dropdown / autocomplete
-   Database support
-   Confirmation dialogs
-   Mobile responsiveness

------------------------------------------------------------------------

## 👤 Author

**Bakr Mohammed**

------------------------------------------------------------------------

Happy mapping ✈️🌍
