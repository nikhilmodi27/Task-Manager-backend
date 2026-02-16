const { Router } = require("express");
const Task = require("../model/task");
const { userAuth } = require("../middleware/auth");

const taskRouter = Router();

taskRouter.post("/create", userAuth, (req, res) => {
  try {
    const userId = req.user._id; // Get the authenticated user's ID
    const { title, description, status } = req.body;
    const task = new Task({
      title,
      description,
      status,
      user: userId, // Associate the task with the authenticated user
    });
    task.save();
    res.status(201).json({ message: "Task created successfully", task });
  } catch (err) {
    console.error("Task Creation Error:", err);
    return res.status(500).json({ error: "Server error: " + err.message });
  }
});

taskRouter.get("/list", userAuth, async (req, res) => {
  try {
    const skip = parseInt(req.query.skip) || 0;
    const limit = parseInt(req.query.limit) || 10;

    const userId = req.user._id;
    const tasks = await Task.find({ user: userId }).skip(skip).limit(limit);
    res.json({ tasks });
  } catch (err) {
    console.error("Error fetching tasks:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

taskRouter.put("/update/:id", userAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;
    const { title, description, status } = req.body;

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    if (task.user.toString() !== userId.toString()) {
      return res.status(403).json({ error: "Not authorized to update this task" });
    }

    const updatedTask = await Task.findByIdAndUpdate(
      id,
      { title, description, status },
      { returnDocument: "after", runValidators: true },
    );
    res.json({ message: "Task updated successfully", task: updatedTask });
  } catch (err) {
    console.error("Error updating task:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

taskRouter.delete("/delete/:id", userAuth, async (req, res) => {
  try {
    const { id } = req.params;
    const userId = req.user._id;

    const task = await Task.findById(id);
    if (!task) {
      return res.status(404).json({ error: "Task not found" });
    }
    if (task.user.toString() !== userId.toString()) {
      return res.status(403).json({ error: "Not authorized to delete this task" });
    }

    await Task.findByIdAndDelete(id);
    res.json({ message: "Task deleted successfully" });
  } catch (err) {
    console.error("Error deleting task:", err);
    res.status(500).json({ error: "Server error: " + err.message });
  }
});

module.exports = taskRouter;
