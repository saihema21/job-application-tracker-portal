const express = require("express");
const cors = require("cors");
const appRoutes = require("./routes/appRoutes");

const app = express();

// ✅ CORS FIX (frontend connection allowed)
app.use(cors({
  origin: "http://localhost:5173",
  credentials: true
}));

app.use(express.json());

// routes
app.use("/api/apps", appRoutes);

app.get("/", (req, res) => {
  res.send("Job Tracker API Running 🚀 (No DB mode)");
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log("Server running on port 5000");
});