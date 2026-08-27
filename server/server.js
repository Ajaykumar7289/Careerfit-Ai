import "dotenv/config";
import express from "express";
import cors from "cors";
import apiRoutes from "./routes/api.js";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json({ limit: "5mb" }));

// API routes
app.use("/api", apiRoutes);

// Root route
app.get("/", (req, res) => {
  res.json({
    name: "CareerFit AI Backend API",
    version: "1.0.0",
    status: "running",
    endpoints: [
      "GET /api/health",
      "POST /api/analyze",
      "POST /api/resume/optimize",
      "POST /api/report/generate",
    ],
  });
});

app.listen(PORT, () => {
  console.log(`🚀 CareerFit AI Server running on http://localhost:${PORT}`);
});
