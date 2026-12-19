require("dotenv").config();

const express = require("express");
const cors = require("cors");
const mainRouter = require("./routs/index");
const { connectDB } = require("./db");
const { JWT_SECREATE } = require("./config");

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
    res.json({ status: "ok", message: "Pocket Money backend is running" });
});

app.use("/api/v1", mainRouter);

const PORT = process.env.PORT || 3000;

async function startServer() {
    if (!JWT_SECREATE) {
        console.error("Missing required environment variable: JWT_SECREATE");
        process.exit(1);
    }

    try {
        await connectDB();
        app.listen(PORT, "0.0.0.0", () => {
            console.log(`Server listening on port ${PORT}`);
        });
    } catch (err) {
        console.error("Failed to start server:", err.message);
        process.exit(1);
    }
}

startServer();
