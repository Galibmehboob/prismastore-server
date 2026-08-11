import { Router } from "express";
import {
  createReview,
  getReviews,
  getReviewById,
  updateReview,
  deleteReview,
} from "../services/review/review.service";
import { authMiddleware } from "../middleware/auth.middleware";

const router = Router();

router.post("/",authMiddleware, async (req, res) => {
  try {
    const review = await createReview({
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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to create review",
    });
  }
});

router.get("/", async (req, res) => {
  try {
    const reviews = await getReviews();

    res.status(200).json({
      success: true,
      message: "Reviews retrieved successfully",
      data: reviews,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve reviews",
    });
  }
});

router.get("/:id", async (req, res) => {
  try {
    const review = await getReviewById(Number(req.params.id));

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
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to retrieve review",
    });
  }
});

router.patch("/:id",authMiddleware, async (req, res) => {
  try {
    const review = await updateReview(
      Number(req.params.id),
      {
        ...(req.body.rating !== undefined && {
          rating: Number(req.body.rating),
        }),
        ...(req.body.comment !== undefined && {
          comment: req.body.comment,
        }),
      },
    );

    res.status(200).json({
      success: true,
      message: "Review updated successfully",
      data: review,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to update review",
    });
  }
});

router.delete("/:id",authMiddleware, async (req, res) => {
  try {
    await deleteReview(Number(req.params.id));

    res.status(200).json({
      success: true,
      message: "Review deleted successfully",
      data: null,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to delete review",
    });
  }
});

export default router;