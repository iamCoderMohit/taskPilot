import express from "express";
import { prisma } from "../config/prisma.js";
import validateUser from "../middlewares/auth.js";
const taskRouter = express.Router();
taskRouter.use(validateUser);
taskRouter.post("/create", async (req, res) => {
    const { title, content } = req.body;
    if (!req.user) {
        return res.status(500).json({
            error: "unauthorized",
        });
    }
    const userId = req.user.id;
    try {
        const task = await prisma.tasks.create({
            data: {
                title,
                content,
                userId,
            },
        });
        return res.json({
            task: task,
        });
    }
    catch (error) {
        return res.status(500).json({
            error: error,
        });
    }
});
taskRouter.put("/update/:id", async (req, res) => {
    const id = req.params.id;
    const { title, content } = req.body;
    try {
        const updated = await prisma.tasks.update({
            where: {
                id: Number(id),
            },
            data: {
                title,
                content,
            },
        });
        return res.json({
            updated: updated,
        });
    }
    catch (error) {
        return res.status(500).json({
            error: error,
        });
    }
});
taskRouter.delete("/delete/:id", async (req, res) => {
    const id = req.params.id;
    try {
        await prisma.tasks.delete({
            where: {
                id: Number(id),
            },
        });
        return res.json({
            msg: "deleted",
        });
    }
    catch (error) {
        return res.status(500).json({
            error: error,
        });
    }
});
taskRouter.get("/all", async (req, res) => {
    try {
        const tasks = await prisma.tasks.findMany();
        res.json({
            tasks,
        });
    }
    catch (error) {
        res.status(500).json({
            error,
        });
    }
});
taskRouter.put("/:id", async (req, res) => {
    const { id } = req.params;
    try {
        const task = await prisma.tasks.findUnique({
            where: {
                id: Number(id),
            },
        });
        if (!task) {
            return res.status(500).json({
                error: "task not found",
            });
        }
        const updated = await prisma.tasks.update({
            where: {
                id: Number(id),
            },
            data: {
                completed: !task.completed,
            },
        });
        return res.json({
            updated,
        });
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
});
taskRouter.get("/:id", async (req, res) => {
    const { id } = req.params;
    if (!req.user) {
        return res.status(500).json({
            error: "internal server error"
        });
    }
    try {
        const task = await prisma.tasks.findFirst({
            where: {
                userId: req.user.id,
                id: Number(id),
            },
        });
        return res.json({
            task: task,
        });
    }
    catch (error) {
        return res.status(500).json({
            error: error,
        });
    }
});
export default taskRouter;
