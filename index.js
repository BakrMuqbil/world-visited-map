import express from "express";
import bodyParser from "body-parser";
import pkg from 'pg'; 
const { Client } = pkg; 
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const app = express();

// إعداد الاتصال باستخدام DATABASE_URL
const db = new Client({
  connectionString: process.env.DATABASE_URL + "?sslmode=require",
});

async function initDB() {
  try {
    await db.connect();
    console.log("✅ Connected to Neon Database");
    
    // إنشاء الجدول تلقائياً لضمان عمل الأزرار
    await db.query(`
      CREATE TABLE IF NOT EXISTS visited_countries (
        id SERIAL PRIMARY KEY,
        country_code CHAR(2) NOT NULL UNIQUE
      );
    `);
  } catch (err) {
    console.error("❌ Database initialization error:", err.message);
  }
}

initDB();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));

app.get("/", async (req, res) => {
  try {
    const result = await db.query("SELECT country_code FROM visited_countries");
    const countries = result.rows.map(row => row.country_code);
    res.render("index", { countries: countries, total: countries.length });
  } catch (err) {
    res.render("index", { countries: [], total: 0 });
  }
});

app.post("/add", async (req, res) => {
  const input = req.body.country_code?.toUpperCase();
  if (!input) return res.redirect("/");
  try {
    await db.query("INSERT INTO visited_countries (country_code) VALUES ($1) ON CONFLICT DO NOTHING", [input]);
    res.redirect("/");
  } catch (err) {
    res.redirect("/");
  }
});

app.post("/delete", async (req, res) => {
    try {
        const codeToDelete = req.body.country_code?.toUpperCase();
        if (!codeToDelete) return res.redirect("/");

        // بدلاً من Filter على المصفوفة، نستخدم DELETE في قاعدة البيانات
        await db.query("DELETE FROM visited_countries WHERE country_code = $1", [codeToDelete]);

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting country");
    }
});


app.post("/clearAll", async (req, res) => {
    try {
        // بدلاً من كتابة مصفوفة فارغة في ملف، نفرغ الجدول تماماً
        await db.query("DELETE FROM visited_countries");

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error clearing data");
    }
});


export default app;
