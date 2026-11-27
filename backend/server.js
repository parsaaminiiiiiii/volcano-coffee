const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
    origin: [
        "https://parsaaminiiiiiii.github.io"
    ]
}));

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        success: true,
        message: "Volcano Coffee Backend is running ☕🔥"
    });
});

app.get("/api/health", (req, res) => {
    res.json({
        success: true,
        status: "online"
    });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Volcano Coffee server running on port ${PORT}`);
});
