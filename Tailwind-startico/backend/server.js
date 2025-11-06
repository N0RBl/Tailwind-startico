import express from "express";
import cors from "cors";
import pkg from "pg";

const { Pool } = pkg;
const app = express();

app.use(cors());
app.use(express.json());

const pool = new Pool({
    user: "postgres",
    host: "localhost",
    database: "postgres",
    password: "1234",
    port: 5432,
});
export default async function handler(req, res) {
    try {
        const client = await pool.connect();
        const result = await client.query('SELECT * FROM pricing_plans ORDER BY id');
        client.release();

        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Database error:', error);
        res.status(500).json({ error: 'Failed to fetch pricing plans' });
    }
}

app.get("/api/reviews", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM reviews ORDER BY id ASC");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});
app.get("/api/pricing-plans", async (req, res) => {
    try {
        const result = await pool.query("SELECT * FROM pricing_plans ORDER BY id");
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).send("Server error");
    }
});

app.listen(5000, () => {
    console.log("Server running on http://localhost:5000");
});
