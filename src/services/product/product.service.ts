import prisma from "../../lib/prisma";

export const createProduct = async (data: {
  name: string;
  description?: string;
  price: number;
  image?: string;
  categoryId: number;
}) => {
  return prisma.product.create({
    data: {
      name: data.name,
      description: data.description,
      price: data.price,
      image: data.image,
      categoryId: data.categoryId,
    },
    include: {
      category: true,
    },
  });
};

export const getProducts = async () => {
  return prisma.product.findMany({
    where: {
      isDeleted: false,
    },
    include: {
      category: true,
    },
  });
};

export const getProductById = async (id: number) => {
  return prisma.product.findFirst({
    where: {
      id,
      isDeleted: false,
    },
    include: {
      category: true,
    },
  });
};

export const updateProduct = async (
  id: number,
  data: {
    name?: string;
    description?: string;
    price?: number;
    image?: string;
    status?: "ACTIVE" | "INACTIVE";
    categoryId?: number;
  },
) => {
  return prisma.product.update({
    where: {
      id,
    },
    data,
    include: {
      category: true,
    },
  });
};

export const deleteProduct = async (id: number) => {
  return prisma.product.update({
    where: {
      id,
    },
    data: {
      isDeleted: true,
    },
  });
};