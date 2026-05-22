const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");

// Load local .env in development. On Vercel, env vars come from Project Settings.
dotenv.config();

const documentRoutes = require("./routes/documentRoutes");

const app = express();

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  process.env.FRONTEND_URL,
].filter(Boolean);

app.use(
  cors({
    origin(origin, callback) {
      // Allow server-to-server tools, curl, Postman, and same-origin requests with no origin.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }

      return callback(new Error(`Not allowed by CORS: ${origin}`));
    },
    methods: ["GET", "POST", "OPTIONS"],
    credentials: true,
  })
);

app.options("*", cors());
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

app.get("/", (req, res) => {
  res.status(200).json({
    message: "DocuFlow AI backend is running",
    status: "OK",
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    message: "Backend health check passed",
    status: "OK",
    hasOpenAIKey: Boolean(process.env.OPENAI_API_KEY),
    nodeVersion: process.version,
  });
});

app.use("/api/documents", documentRoutes);

app.use((err, req, res, next) => {
  console.error("Unhandled backend error:", err);

  res.status(500).json({
    success: false,
    error: err.message || "Internal server error",
  });
});

// Local development only. Vercel imports the exported app instead.
if (require.main === module) {
  const PORT = process.env.PORT || 5000;

  app.listen(PORT, () => {
    console.log(`DocuFlow AI backend running on port ${PORT}`);
  });
}

module.exports = app;
