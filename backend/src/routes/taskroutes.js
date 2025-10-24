import express from "express";
import {
  getTasks,
  createTask,
  updateTask,
  deleteTask,
  searchTasks,
  getPaginatedTasks,
} from "../controllers/taskcontroller.js";

const router = express.Router();

router.get("/", getTasks); // GET /api/tasks
router.post("/", createTask); // POST /api/tasks
router.put("/:id", updateTask); // PUT /api/tasks/:id
router.delete("/:id", deleteTask); // DELETE /api/tasks/:id

// Optional features
router.get("/search", searchTasks); // GET /api/tasks/search?q=...
router.get("/page", getPaginatedTasks); // GET /api/tasks/page?page=1&limit=10

export default router;
