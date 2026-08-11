"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = require("express");
const product_service_1 = require("../services/product/product.service");
const auth_middleware_1 = require("../middleware/auth.middleware");
const router = (0, express_1.Router)();
router.post("/", auth_middleware_1.authMiddleware, async (req, res) => {
    try {
        const product = await (0, product_service_1.createProduct)({
            ...req.body,
            price: Number(req.body.price),
            categoryId: Number(req.body.categoryId),
        });
        res.status(201).json({
            success: true,
            message: "Product created successfully",
            data: product,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to create product",
        });
    }
});
router.get("/", async (req, res) => {
    try {
        const products = await (0, product_service_1.getProducts)();
        res.status(200).json({
            success: true,
            message: "Products retrieved successfully",
            data: products,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve products",
        });
    }
});
router.get("/:id", async (req, res) => {
    try {
        const product = await (0, product_service_1.getProductById)(Number(req.params.id));
        if (!product) {
            res.status(404).json({
                success: false,
                message: "Product not found",
            });
            return;
        }
        res.status(200).json({
            success: true,
            message: "Product retrieved successfully",
            data: product,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to retrieve product",
        });
    }
});
router.patch("/:id", auth_middleware_1.authMiddleware, async (req, res) => {
    try {
        const product = await (0, product_service_1.updateProduct)(Number(req.params.id), {
            ...req.body,
            ...(req.body.price !== undefined && {
                price: Number(req.body.price),
            }),
            ...(req.body.categoryId !== undefined && {
                categoryId: Number(req.body.categoryId),
            }),
        });
        res.status(200).json({
            success: true,
            message: "Product updated successfully",
            data: product,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to update product",
        });
    }
});
router.delete("/:id", auth_middleware_1.authMiddleware, async (req, res) => {
    try {
        await (0, product_service_1.deleteProduct)(Number(req.params.id));
        res.status(200).json({
            success: true,
            message: "Product deleted successfully",
            data: null,
        });
    }
    catch (error) {
        res.status(500).json({
            success: false,
            message: "Failed to delete product",
        });
    }
});
exports.default = router;
