import prisma from "../../lib/prisma";

export const createCategory = async (name: string) => {
  return prisma.category.create({
    data: {
      name,
    },
  });
};

export const getCategories = async () => {
  return prisma.category.findMany({
    where: {
      isDeleted: false,
    },
  });
};

export const getCategoryById = async (id: number) => {
  return prisma.category.findFirst({
    where: {
      id,
      isDeleted: false,
    },
  });
};

export const updateCategory = async (
  id: number,
  name: string,
) => {
  return prisma.category.update({
    where: {
      id,
    },
    data: {
      name,
    },
  });
};

export const deleteCategory = async (id: number) => {
  return prisma.category.update({
    where: {
      id,
    },
    data: {
      isDeleted: true,
    },
  });
};