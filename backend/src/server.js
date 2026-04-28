import "dotenv/config";
import cors from "cors";
import express from "express";
import mongoose from "mongoose";
import { spawn } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Run } from "./runModel.js";

const app = express();
app.use(cors());
app.use(express.json());

const PORT = Number(process.env.PORT || 4000);
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/education_mas";
const PYTHON_EXEC = process.env.PYTHON_EXEC || "python";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, "..", "..");

app.get("/api/health", (_req, res) => {
  res.json({ ok: true });
});

app.post("/api/runs", async (req, res) => {
  try {
    const { goal, learnerLevel, weeklyHours } = req.body;
    if (!goal || !learnerLevel || !weeklyHours) {
      return res.status(400).json({ error: "goal, learnerLevel, weeklyHours are required" });
    }

    const run = await Run.create({
      goal,
      learnerLevel,
      weeklyHours,
      status: "queued"
    });

    run.status = "running";
    await run.save();

    const args = [
      "-m",
      "src.education_mas.main",
      "--goal",
      String(goal),
      "--level",
      String(learnerLevel),
      "--hours",
      String(weeklyHours)
    ];

    const child = spawn(PYTHON_EXEC, args, { cwd: projectRoot });
    let stdout = "";
    let stderr = "";
    child.stdout.on("data", (d) => {
      stdout += d.toString();
    });
    child.stderr.on("data", (d) => {
      stderr += d.toString();
    });

    child.on("close", async (code) => {
      try {
        if (code === 0) {
          const line = stdout
            .split("\n")
            .find((l) => l.trim().startsWith("Output file:"));
          const outputPath = line ? line.replace("Output file:", "").trim() : "";
          run.status = "done";
          run.outputPath = outputPath;
          run.error = "";
          await run.save();
        } else {
          run.status = "failed";
          run.error = stderr || `Python process exited with code ${code}`;
          await run.save();
        }
      } catch (_err) {
        // Ignore late persistence errors for demo simplicity.
      }
    });

    return res.status(202).json({ runId: run._id, status: run.status });
  } catch (error) {
    return res.status(500).json({ error: String(error) });
  }
});

app.get("/api/runs/:id", async (req, res) => {
  try {
    const run = await Run.findById(req.params.id).lean();
    if (!run) {
      return res.status(404).json({ error: "Run not found" });
    }
    return res.json(run);
  } catch (error) {
    return res.status(500).json({ error: String(error) });
  }
});

async function main() {
  await mongoose.connect(MONGO_URI);
  app.listen(PORT, () => {
    console.log(`Backend listening on http://localhost:${PORT}`);
  });
}

main().catch((error) => {
  console.error("Failed to start backend:", error);
  process.exit(1);
});
