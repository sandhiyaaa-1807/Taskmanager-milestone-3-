
// 1. Import packages
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

// 2. Initialize Express
const app = express();
const PORT = process.env.PORT || 5001;

// 3. Middleware
app.use(express.json());

app.use(cors({
    origin: "http://localhost:3000",
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"]
}));

// 4. Category Schema
const categorySchema = new mongoose.Schema({
    categoryId: Number,
    name: String,
    description: String
});

const Category = mongoose.model(
    "Category",
    categorySchema,
    "categories"
);

// 5. User Schema
const userSchema = new mongoose.Schema({
    userId: Number,
    name: String,
    email: String,
    role: String
});

const User = mongoose.model(
    "User",
    userSchema,
    "users"
);

// 6. Task Schema
const taskSchema = new mongoose.Schema({
    taskId: Number,
    title: String,
    description: String,
    userId: String,
    categoryId: String,
    status: String,
    priority: String,
    dueDate: Date
}, {
    timestamps: true
});

const Task = mongoose.model(
    "Task",
    taskSchema,
    "tasks"
);

// 7. Home Route
app.get("/", (req, res) => {
    res.send("Task Management System is running successfully.");
});

// ==============================
// CATEGORY APIs
// ==============================

// Add Category
app.post("/categories", async (req, res) => {
    try {
        const category = new Category(req.body);
        const savedCategory = await category.save();
        res.status(201).json(savedCategory);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Categories
app.get("/categories", async (req, res) => {
    try {
        const categories = await Category.find();
        res.json(categories);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Category By ID
app.get("/categories/:id", async (req, res) => {
    try {
        const category = await Category.findOne({
            categoryId: Number(req.params.id)
        });

        if (!category) {
            return res.status(404).json({
                error: "Category not found"
            });
        }

        res.json(category);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete Category
app.delete("/categories/:id", async (req, res) => {
    try {
        const category = await Category.findOneAndDelete({
            categoryId: Number(req.params.id)
        });

        if (!category) {
            return res.status(404).json({
                error: "Category not found"
            });
        }

        res.json({ message: "Category deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==============================
// USER APIs
// ==============================

// Add User
app.post("/users", async (req, res) => {
    try {
        const user = new User(req.body);
        const savedUser = await user.save();
        res.status(201).json(savedUser);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Users
app.get("/users", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get User By ID
app.get("/users/:id", async (req, res) => {
    try {
        const user = await User.findOne({
            userId: Number(req.params.id)
        });

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete User
app.delete("/users/:id", async (req, res) => {
    try {
        const user = await User.findOneAndDelete({
            userId: Number(req.params.id)
        });

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==============================
// TASK APIs
// ==============================

// Add Task
app.post("/tasks", async (req, res) => {
    try {
        const task = new Task(req.body);
        const savedTask = await task.save();

        res.status(201).json({
            message: "Task added successfully",
            data: savedTask
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get All Tasks
app.get("/tasks", async (req, res) => {
    try {
        const tasks = await Task.find();
        res.json(tasks);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Get Task By ID
app.get("/tasks/:id", async (req, res) => {
    try {
        const task = await Task.findOne({
            taskId: Number(req.params.id)
        });

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.json(task);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Update Task
app.put("/tasks/:id", async (req, res) => {
    try {
        const {
            taskId,
            createdAt,
            updatedAt,
            _id,
            __v,
            ...updateData
        } = req.body;

        const task = await Task.findOneAndUpdate(
            {
                taskId: Number(req.params.id)
            },
            {
                $set: updateData
            },
            {
                new: true,
                runValidators: true
            }
        );

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.json({
            message: "Task updated successfully",
            data: task
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Delete Task
app.delete("/tasks/:id", async (req, res) => {
    try {
        const task = await Task.findOneAndDelete({
            taskId: Number(req.params.id)
        });

        if (!task) {
            return res.status(404).json({
                error: "Task not found"
            });
        }

        res.json({
            message: "Task deleted successfully"
        });

    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// ==============================
// CONNECT DATABASE
// ==============================

mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error);
    });
