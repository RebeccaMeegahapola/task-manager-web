import { Router, Request, Response } from "express";
import { Task } from "../models/Task.js";

const router: Router = Router();

router.get("/", async (_req: Request, res: Response) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 });
    res.json(tasks);
  } catch {
    res.status(500).json({ error: "Failed to fetch tasks" });
  }
});

router.get("/:id", async (req: Request, res: Response) => {
  try {
    const task = await Task.findById(req.params.id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.json(task);
  } catch {
    res.status(500).json({ error: "Failed to fetch task" });
  }
});

router.post("/", async (req: Request, res: Response) => {
  try {
    const { title, description } = req.body;

    if (!title || typeof title !== "string" || title.trim().length === 0) {
      res.status(400).json({ error: "Title is required" });
      return;
    }

    const task = await Task.create({
      title: title.trim(),
      description: description?.trim() ?? "",
    });

    res.status(201).json(task);
  } catch {
    res.status(500).json({ error: "Failed to create task" });
  }
});

router.put("/:id", async (req: Request, res: Response) => {
  try {
    const { title, description, completed } = req.body;

    if (title !== undefined && (typeof title !== "string" || title.trim().length === 0)) {
      res.status(400).json({ error: "Title must be a non-empty string" });
      return;
    }

    if (completed !== undefined && typeof completed !== "boolean") {
      res.status(400).json({ error: "Completed must be a boolean" });
      return;
    }

    const update: Record<string, unknown> = {};
    if (title !== undefined) update.title = title.trim();
    if (description !== undefined) update.description = description.trim();
    if (completed !== undefined) update.completed = completed;

    const task = await Task.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });

    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }

    res.json(task);
  } catch {
    res.status(500).json({ error: "Failed to update task" });
  }
});

router.delete("/:id", async (req: Request, res: Response) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);
    if (!task) {
      res.status(404).json({ error: "Task not found" });
      return;
    }
    res.status(204).send();
  } catch {
    res.status(500).json({ error: "Failed to delete task" });
  }
});

export default router;
