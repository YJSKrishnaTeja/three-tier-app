const Task = require("../models/task");
const express = require("express");
const router = express.Router();

// ADD TASK
router.post("/", async (req, res) => {
    try {
        const task = await new Task(req.body).save();
        console.log("✅ New Task Added:", task);  // <-- Add this line
        res.status(201).json(task);
    } catch (error) {
        console.log("❌ Error adding task:", error);  // Optional error logging
        res.status(400).json({ error });
    }
});

// GET TASKS
router.get("/", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.status(200).json(tasks);
    } catch (error) {
        console.log("❌ Error fetching tasks:", error);  // Optional
        res.status(400).json({ error });
    }
});

// UPDATE TASK
router.put("/:id", async (req, res) => {
    try {
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id },
            req.body,
            { new: true } // return the updated task
        );
        console.log("🔄 Task Updated:", task);  // <-- Add this line
        res.status(200).json(task);
    } catch (error) {
        console.log("❌ Error updating task:", error);  // Optional
        res.status(400).json({ error });
    }
});

// DELETE TASK
router.delete("/:id", async (req, res) => {
    try {
        const task = await Task.findByIdAndDelete(req.params.id);
        console.log("🗑️ Task Deleted:", task);  // <-- Add this line
        res.status(200).json(task);
    } catch (error) {
        console.log("❌ Error deleting task:", error);  // Optional
        res.status(400).json({ error });
    }
});

module.exports = router;
