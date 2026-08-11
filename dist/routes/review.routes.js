"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const review_service_1 = require("../services/review/review.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/", auth_middleware_1.authMiddleware, async (req, res) => {
    try {
        const review = await (0, review_service_1.createReview)({
            rating: Number(req.body.rating),
            comment: req.body.comment,
            userId: Number(req.body.userId),
            productId: Number(req.body.productId),
        });
        res.status(201).json({
            success: true,
            message: "Review created successfully",
            data: review,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create review",
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const reviews = await (0, review_service_1.getReviews)();
        res.status(200).json({
            success: true,
            message: "Reviews retrieved successfully",
            data: reviews,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve reviews",
        });
    }
});
router.get("/:id", async (req, res) => {
    try {
        const review = await (0, review_service_1.getReviewById)(Number(req.params.id));
        if (!review) {
            res.status(404).json({
                success: false,
                message: "Review not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Review retrieved successfully",
            data: review,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve review",
        });
    }
});
router.patch("/:id", auth_middleware_1.authMiddleware, async (req, res) => {
    try {
        const review = await (0, review_service_1.updateReview)(Number(req.params.id), {
            ...(req.body.rating !== undefined && {
                rating: Number(req.body.rating),
            }),
            ...(req.body.comment !== undefined && {
                comment: req.body.comment,
            }),
        });
        res.status(200).json({
            success: true,
            message: "Review updated successfully",
            data: review,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update review",
        });
    }
});
router.delete("/:id", auth_middleware_1.authMiddleware, async (req, res) => {
    try {
        await (0, review_service_1.deleteReview)(Number(req.params.id));
        res.status(200).json({
            success: true,
            message: "Review deleted successfully",
            data: null,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete review",
        });
    }
});
exports.default = router;
