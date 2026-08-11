import prisma from "../../lib/prisma";

export const createReview = async (data: {
  rating: number;
  comment?: string;
  userId: number;
  productId: number;
}) => {
  return prisma.review.create({
    data,
    include: {
      user: {
        select: {
          id: true,
          name: true,
        },
      },
      product: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const getReviews = async () => {
  return prisma.review.findMany({
    where: {
      isDeleted: false,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
        },
      },
      product: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const getReviewById = async (id: number) => {
  return prisma.review.findFirst({
    where: {
      id,
      isDeleted: false,
    },
    include: {
      user: {
        select: {
          id: true,
          name: true,
        },
      },
      product: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  });
};

export const updateReview = async (
  id: number,
  data: {
    rating?: number;
    comment?: string;
  },
) => {
  return prisma.review.update({
    where: {
      id,
    },
    data,
  });
};

export const deleteReview = async (id: number) => {
  return prisma.review.update({
    where: {
      id,
    },
    data: {
      isDeleted: true,
    },
  });
};