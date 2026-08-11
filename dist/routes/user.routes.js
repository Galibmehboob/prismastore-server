"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const user_service_1 = require("../services/user/user.service");
const router = (0, express_1.Router)();
router.post("/", async (req, res) => {
    try {
        const user = await (0, user_service_1.createUser)(req.body);
        res.status(201).json({
            success: true,
            message: "User created successfully",
            data: user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create user",
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const users = await (0, user_service_1.getUsers)();
        res.status(200).json({
            success: true,
            message: "Users retrieved successfully",
            data: users,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve users",
        });
    }
});
router.get("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const user = await (0, user_service_1.getUserById)(id);
        if (!user) {
            res.status(404).json({
                success: false,
                message: "User not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "User retrieved successfully",
            data: user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve user",
        });
    }
});
router.patch("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        const user = await (0, user_service_1.updateUser)(id, req.body);
        res.status(200).json({
            success: true,
            message: "User updated successfully",
            data: user,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update user",
        });
    }
});
router.delete("/:id", async (req, res) => {
    try {
        const id = Number(req.params.id);
        await (0, user_service_1.deleteUser)(id);
        res.status(200).json({
            success: true,
            message: "User deleted successfully",
            data: null,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete user",
        });
    }
});
exports.default = router;
