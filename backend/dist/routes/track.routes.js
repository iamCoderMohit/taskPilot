import express from "express";
import { prisma } from "../config/prisma.js";
import validateUser from "../middlewares/auth.js";
const trackRouter = express.Router();
trackRouter.use(validateUser);
trackRouter.get("/daily", async (req, res) => {
    if (!req.user) {
        return res.status(404).json({
            error: "not found",
        });
    }
    try {
        const tasks = await prisma.tasks.findMany({
            where: {
                userId: req.user.id,
                createdAt: {
                    gte: new Date(new Date().setHours(0, 0, 0, 0)),
                    lte: new Date(new Date().setHours(23, 59, 59, 999)),
                },
            },
        });
        return res.json({
            tasks,
        });
    }
    catch (error) {
        return res.status(404).json({
            error,
        });
    }
});
trackRouter.get("/weekly", async (req, res) => {
    if (!req.user) {
        return res.status(404).json({
            error: "not found",
        });
    }
    const now = new Date();
    // Create a copy to avoid mutating 'now'
    const currentDate = new Date(now.getTime());
    // Get day of the week: 0 (Sun) to 6 (Sat)
    const day = currentDate.getDay();
    const diffToMonday = day === 0 ? -6 : 1 - day;
    // Set start of week to local Monday at 00:00:00.000
    const startOfWeek = new Date(currentDate.setDate(currentDate.getDate() + diffToMonday));
    startOfWeek.setHours(0, 0, 0, 0);
    // Set end of week to local Sunday at 23:59:59.999
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    endOfWeek.setHours(23, 59, 59, 999);
    try {
        const tasks = await prisma.tasks.findMany({
            where: {
                userId: req.user.id,
                createdAt: {
                    gte: startOfWeek,
                    lte: endOfWeek,
                },
            },
        });
        const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        const grouped = days.map(day => ({ day, tasks: [] }));
        for (const task of tasks) {
            const taskDate = new Date(task.createdAt);
            const jsDay = taskDate.getDay();
            const index = jsDay === 0 ? 6 : jsDay - 1;
            grouped[index].tasks.push(task);
        }
        return res.json({ tasks: grouped });
    }
    catch (error) {
        return res.status(500).json({ error: "Internal server error" });
    }
});
trackRouter.get("/monthly", async (req, res) => {
    if (!req.user) {
        return res.status(404).json({
            error: "not found",
        });
    }
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    startOfMonth.setHours(0, 0, 0, 0);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0);
    endOfMonth.setHours(23, 59, 59, 999);
    try {
        const tasks = await prisma.tasks.findMany({
            where: {
                userId: req.user.id,
                createdAt: {
                    gte: startOfMonth,
                    lte: endOfMonth,
                },
            },
        });
        const weeks = [[], [], [], [], []];
        for (const task of tasks) {
            const taskDate = new Date(task.createdAt);
            const dayDiff = Math.floor((taskDate.getTime() - startOfMonth.getTime()) / (1000 * 60 * 60 * 24));
            const weekIndex = Math.floor(dayDiff / 7);
            weeks[weekIndex]?.push(task);
        }
        return res.json({
            tasks: weeks,
        });
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
});
trackRouter.get("/completed", async (req, res) => {
    if (!req.user) {
        return res.status(404).json({
            error: "not found",
        });
    }
    try {
        const tasks = await prisma.tasks.findMany({
            where: {
                userId: req.user.id,
                completed: true,
            },
        });
        return res.json({
            tasks,
        });
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
});
trackRouter.get("/uncompleted", async (req, res) => {
    if (!req.user) {
        return res.status(404).json({
            error: "not found",
        });
    }
    try {
        const tasks = await prisma.tasks.findMany({
            where: {
                userId: req.user.id,
                completed: false,
            },
        });
        return res.json({
            tasks,
        });
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
});
trackRouter.get("/jump", async (req, res) => {
    if (!req.user) {
        return res.status(404).json({
            error: "not found",
        });
    }
    const { date } = req.body;
    if (!date) {
        return res.json({
            error: "no date specified",
        });
    }
    const inputDate = new Date(date);
    inputDate.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);
    try {
        const tasks = await prisma.tasks.findMany({
            where: {
                userId: req.user.id,
                createdAt: {
                    gte: inputDate,
                    lte: endOfDay,
                },
            },
        });
        return res.json({
            tasks,
        });
    }
    catch (error) {
        return res.status(500).json({
            error,
        });
    }
});
export default trackRouter;
