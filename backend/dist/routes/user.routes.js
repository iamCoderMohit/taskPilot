import express from "express";
import { prisma } from "../config/prisma.js";
import jwt from "jsonwebtoken";
import validateUser from "../middlewares/auth.js";
const userRouter = express.Router();
userRouter.post("/signup", async (req, res) => {
    const { username, email, password } = req.body;
    try {
        const userExist = await prisma.users.findFirst({
            where: {
                OR: [{ email }, { username }],
            },
        });
        if (userExist) {
            return res.status(409).json({
                error: "user already exists",
            });
        }
        const user = await prisma.users.create({
            data: {
                username: username,
                email: email,
                password: password,
            },
        });
        const token = jwt.sign({ email: email, id: user.id }, process.env.JWT_SECRET);
        return res.json({
            user: token,
        });
    }
    catch (error) {
        return res.send({
            msg: error,
        });
    }
});
userRouter.post("/signin", async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await prisma.users.findUnique({
            where: {
                email,
                password,
            },
        });
        if (!user) {
            return res.status(404).json({
                error: "user not found",
            });
        }
        const token = jwt.sign({ email, id: user.id }, process.env.JWT_SECRET);
        return res.json({
            token: token,
        });
    }
    catch (error) {
        return res.status(401).json({
            error: error,
        });
    }
});
userRouter.get("/me", validateUser, async (req, res) => {
    if (!req.user) {
        return res.json({
            error: "unauthorized",
        });
    }
    const { id } = req.user;
    try {
        const user = await prisma.users.findUnique({
            where: { id },
            select: {
                username: true,
                email: true,
            },
        });
        return res.json({
            user,
        });
    }
    catch (error) {
        return res.json({
            error,
        });
    }
});
export default userRouter;
