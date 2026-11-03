require("dotenv").config();
const express = require("express");
const cors = require("cors");
const crawlRoutes = require("./routes/crawlRoutes");
const searchRoutes = require("./routes/searchRoutes");


const pool = require("./config/db");

pool.query("SELECT NOW()")
    .then(() => console.log("Database connected successfully!"))
    .catch(err => console.log("Database connection error:", err.message));

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/search", searchRoutes);
app.use("/api/crawl", crawlRoutes);

const PORT = process.env.PORT || 5000;

app.get("/", (req, res) => {
    res.send("NovaSearch Backend is running!");
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});