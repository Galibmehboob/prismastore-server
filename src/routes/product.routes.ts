import { Router } from "express";
import {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
} from "../services/product/product.service";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/",authMiddleware, async (req, res) => {
  try {
    const product = await createProduct({
      ...req.body,
      price: Number(req.body.price),
      categoryId: Number(req.body.categoryId),
    });

    res.status(201).json({
      success: true,
      message: "Product created successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create product",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const products = await getProducts();

    res.status(200).json({
      success: true,
      message: "Products retrieved successfully",
      data: products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve products",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const product = await getProductById(Number(req.params.id));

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve product",
    });
  }
});

router.patch("/:id",authMiddleware, async (req, res) => {
  try {
    const product = await updateProduct(
      Number(req.params.id),
      {
        ...req.body,
        ...(req.body.price !== undefined && {
          price: Number(req.body.price),
        }),
        ...(req.body.categoryId !== undefined && {
          categoryId: Number(req.body.categoryId),
        }),
      },
    );

    res.status(200).json({
      success: true,
      message: "Product updated successfully",
      data: product,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update product",
    });
  }
});

router.delete("/:id",authMiddleware, async (req, res) => {
  try {
    await deleteProduct(Number(req.params.id));

    res.status(200).json({
      success: true,
      message: "Product deleted successfully",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete product",
    });
  }
});

export default router;