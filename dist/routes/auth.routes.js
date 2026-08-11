"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const auth_service_1 = require("../services/auth/auth.service");
const router = (0, express_1.Router)();
router.post("/register", async (req, res) => {
    try {
        const user = await (0, auth_service_1.registerUser)(req.body);
        res.status(201).json({
            success: true,
            message: "Registration successful",
            data: user,
        });
    }
    catch (error) {
        res.status(400).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Registration failed",
        });
    }
});
router.post("/login", async (req, res) => {
    try {
        const result = await (0, auth_service_1.loginUser)(req.body);
        res.status(200).json({
            success: true,
            message: "Login successful",
            data: result,
        });
    }
    catch (error) {
        res.status(401).json({
            success: false,
            message: error instanceof Error
                ? error.message
                : "Login failed",
        });
    }
});
exports.default = router;
