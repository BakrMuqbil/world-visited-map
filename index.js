import express from "express";
import bodyParser from "body-parser";
import { pg } from "pg"; // نستخدم مكتبة pg للاتصال بالقاعدة
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// إعداد الاتصال بقاعدة البيانات باستخدام المتغيرات التي حقنها Vercel تلقائياً
const db = new pg.Client({
  connectionString: process.env.POSTGRES_URL + "?sslmode=require",
});
db.connect();
db.connect();

// إضافة هذا الجزء لإنشاء الجدول تلقائياً
db.query(`
  CREATE TABLE IF NOT EXISTS visited_countries (
    id SERIAL PRIMARY KEY,
    country_code CHAR(2) NOT NULL UNIQUE
  );
`).then(() => console.log("Table is ready"))
  .catch(err => console.error("Error creating table:", err));


app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// جلب البلاد التي تمت زيارتها من قاعدة البيانات
async function checkVisited() {
  const result = await db.query("SELECT country_code FROM visited_countries");
  let countries = [];
  result.rows.forEach((country) => {
    countries.push(country.country_code);
  });
  return countries;
}

app.get("/", async (req, res) => {
  const countries = await checkVisited();
  res.render("index", { countries: countries, total: countries.length });
});

// إضافة بلد جديد
app.post("/add", async (req, res) => {
  const input = req.body.country_code?.toUpperCase();

  try {
    // التحقق من وجود الكود في جدول البلاد الأصلي (إذا كان لديك جدول حواصم) أو إضافته مباشرة
    await db.query("INSERT INTO visited_countries (country_code) VALUES ($1)", [input]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.redirect("/"); // قد يكون الخطأ بسبب تكرار البلد
  }
});

// حذف بلد معين
app.post("/delete", async (req, res) => {
  const codeToDelete = req.body.country_code?.toUpperCase();
  try {
    await db.query("DELETE FROM visited_countries WHERE country_code = $1", [codeToDelete]);
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
});

// مسح كل البلاد
app.post("/clearAll", async (req, res) => {
  try {
    await db.query("DELETE FROM visited_countries");
    res.redirect("/");
  } catch (err) {
    console.log(err);
    res.redirect("/");
  }
});

export default app;

if (process.env.NODE_ENV !== 'production') {
  app.listen(3000, () => console.log("Server running on port 3000"));
}
