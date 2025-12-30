const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./config/db");
const contactRoutes = require("./routes/contactRoutes");

dotenv.config();
connectDB();

const app = express();

// 🔴 THIS MUST COME BEFORE ROUTES
app.use(cors());
app.use(express.json());

// 🔴 ROUTES COME AFTER MIDDLEWARE
app.use("/api/contacts", contactRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
