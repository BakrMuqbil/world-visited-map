import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import quiz from "./data.json" with { type: "json" };

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const filePath = path.join(process.cwd(), "data.json");

// إعدادات المسارات والمحرك لضمان عملها على السيرفر
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.static(path.join(__dirname, "public")));
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// دالة لجلب الأكواد من الملف
async function checkVisisted() {
    try {
        const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        return data.map(country => country.country_code?.toUpperCase()).filter(Boolean);
    } catch (err) {
        console.error("Error reading data.json:", err);
        return [];
    }
}

app.get("/", async (req, res) => {
    const countries = await checkVisisted();
    res.render("index", { countries: countries, total: countries.length });
});

app.post("/add", async (req, res) => {
    try {
        const newCountry = req.body.country_code?.toUpperCase();
        if (!newCountry) return res.redirect("/");

        const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        const exists = data.some(c => c.country_code === newCountry);

        if (!exists) {
            const newId = data.length ? Math.max(...data.map(c => c.id)) + 1 : 1;
            data.push({ id: newId, country_code: newCountry });
            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        }
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error adding country");
    }
});

app.post("/delete", (req, res) => {
    try {
        const codeToDelete = req.body.country_code?.toUpperCase();
        const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));
        const newData = data.filter(c => c.country_code !== codeToDelete);
        fs.writeFileSync(filePath, JSON.stringify(newData, null, 2));
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error deleting country");
    }
});

app.post("/clearAll", (req, res) => {
    try {
        fs.writeFileSync(filePath, JSON.stringify([], null, 2));
        res.redirect("/");
    } catch (err) {
        res.status(500).send("Error clearing data");
    }
});


export default app;

// تشغيل السيرفر محلياً فقط للتطوير
if (process.env.NODE_ENV !== 'production') {
    const port = 3000;
    app.listen(port, () => {
        console.log(`Server running on http://localhost:${port}`);
    });
}
