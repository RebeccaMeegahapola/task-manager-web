import express from "express";
import cors from "cors";
import { connectDB } from "./db.js";
import taskRoutes from "./routes/tasks.js";

const app = express();
const PORT = parseInt(process.env.PORT ?? "4000", 10);

app.use(cors());
app.use(express.json());
app.use("/api/tasks", taskRoutes);
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

await connectDB();

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
