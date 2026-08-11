import { Router } from "express";
import {
  createCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../services/category/category.service";

const router = Router();

router.post("/", async (req, res) => {
  try {
    const category = await createCategory(req.body.name);

    res.status(201).json({
      success: true,
      message: "Category created successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create category",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const categories = await getCategories();

    res.status(200).json({
      success: true,
      message: "Categories retrieved successfully",
      data: categories,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve categories",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const category = await getCategoryById(
      Number(req.params.id),
    );

    if (!category) {
      res.status(404).json({
        success: false,
        message: "Category not found",
      });
      return;
    }

    res.status(200).json({
      success: true,
      message: "Category retrieved successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve category",
    });
  }
});

router.patch("/:id", async (req, res) => {
  try {
    const category = await updateCategory(
      Number(req.params.id),
      req.body.name,
    );

    res.status(200).json({
      success: true,
      message: "Category updated successfully",
      data: category,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update category",
    });
  }
});

router.delete("/:id", async (req, res) => {
  try {
    await deleteCategory(Number(req.params.id));

    res.status(200).json({
      success: true,
      message: "Category deleted successfully",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete category",
    });
  }
});

export default router;