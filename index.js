 import express from "express";
import bodyParser from "body-parser";
import fs from "fs";
import { parse } from "csv-parse";
import pg from "pg";
import path from "path";
import quiz from "./data.json" with { type: "json" };

const app = express();
const port = 3000;
const parser = parse({ columns: true }, function (err, results) {});

app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.static("public"));
app.use(express.json());

const filePath = path.join(process.cwd(), "data.json");

async function checkVisisted() {
    const result = await quiz; // أو JSON المقروء

    let countries = [];

    result.forEach((country, index) => {
        if (country && country.country_code) {
            countries.push(country.country_code.toUpperCase());
        } else {
            console.warn("Skipped invalid country at index:", index, country);
        }
    });

    return countries;
}

app.get("/", async (req, res) => {
    //Write your code here.
    const countries = await checkVisisted();
    console.log(countries);

    res.render("index.ejs", { countries: countries, total: countries.length });
});

app.post("/add", async (req, res) => {
    try {
        const newCountry = req.body.country_code?.toUpperCase();

        if (!newCountry) {
            console.warn("Empty country_code received!");
            return res.redirect("/");
        }

        const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

        // منع التكرار
        const exists = data.some(c => c.country_code === newCountry);

        if (!exists) {
            const newId = data.length
                ? Math.max(...data.map(c => c.id)) + 1
                : 1;

            data.push({
                id: newId,
                country_code: newCountry
            });

            fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
        }

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error adding country");
    }
});

app.post("/delete", (req, res) => {
    try {
        const codeToDelete = req.body.country_code?.toUpperCase();
        if (!codeToDelete) return res.redirect("/");

        const data = JSON.parse(fs.readFileSync(filePath, "utf-8"));

        const newData = data.filter(c => c.country_code !== codeToDelete);

        fs.writeFileSync(filePath, JSON.stringify(newData, null, 2));

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting country");
    }
});

app.post("/clearAll", (req, res) => {
    try {
        const emptyData = [];
        fs.writeFileSync(filePath, JSON.stringify(emptyData, null, 2));

        res.redirect("/");
    } catch (err) {
        console.error(err);
        res.status(500).send("Error deleting country");
    }
});

app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
