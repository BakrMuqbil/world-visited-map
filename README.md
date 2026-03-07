# 🌍 World Visited Countries Map

A Node.js + Express web app to track countries you've visited on an
interactive SVG world map.\
Visited countries are highlighted using **ISO 3166-1 alpha-2** country
codes.

![Preview](./preview.png)

------------------------------------------------------------------------

## ✨ Features

-   🌎 **Interactive Map**: Visualize your travels on a dynamic SVG
    world map.
-   💾 **Persistent SQL Storage**: Data is stored securely in a
    **PostgreSQL** database (Neon), ensuring it remains permanent on
    Vercel.
-   🛠️ **Full CRUD**: Add, delete, and clear visited countries with
    real-time updates.
-   🚀 **Cloud Optimized**: Fully compatible with ES Modules and Vercel
    Serverless Functions.

------------------------------------------------------------------------

## 🛠️ Tech Stack

-   **Backend**: Node.js, Express.js
-   **Frontend**: EJS, CSS, SVG
-   **Database**: PostgreSQL (Neon Serverless)
-   **Deployment**: Vercel

------------------------------------------------------------------------

## 📂 Project Structure

``` text
project-root/
├── public/            # Static assets (CSS, images)
├── views/             # EJS templates (index.ejs)
├── index.js           # Server logic & Database connection
├── vercel.json        # Vercel deployment config
├── package.json       # Dependencies (express, pg, ejs)
└── README.md          # Project documentation
```

------------------------------------------------------------------------

## ⚙️ Database Setup (PostgreSQL)

### 1) Environment Variables

Add your connection string to your `.env` file or Vercel Environment
Variables:

    DATABASE_URL=postgres://user:password@hostname/dbname?sslmode=require

### 2) Table Schema

The app automatically initializes the table, but you can create it
manually using this SQL command:

``` sql
CREATE TABLE IF NOT EXISTS visited_countries (
    id SERIAL PRIMARY KEY,
    country_code CHAR(2) NOT NULL UNIQUE
);
```

### 3) Connection Logic (ES Modules)

``` javascript
import pkg from 'pg';
const { Client } = pkg;

const db = new Client({
  connectionString: process.env.DATABASE_URL + "?sslmode=require",
});

await db.connect();
```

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

Access the app at:

http://localhost:3000

------------------------------------------------------------------------

## 🧪 Usage

-   **ADD:** Enter a 2-letter country code (e.g., `DE`, `YE`, `US`) and
    click **ADD**.
-   **DELETE:** Enter the country code and click **DELETE** to remove it
    from your map.
-   **CLEAR:** Click **CLEAR** to wipe all records from the database.

------------------------------------------------------------------------

## 🚀 Roadmap

-   [x] Persistent Database support (PostgreSQL)
-   [ ] Country dropdown / autocomplete
-   [ ] Mobile responsiveness
-   [ ] Multi-user support

------------------------------------------------------------------------

## 👤 Author

**Bakr Mohammed Muqbil**\
Full-stack Software Developer

Happy mapping ✈️🌍
