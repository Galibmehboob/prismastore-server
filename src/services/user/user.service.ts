import bcrypt from "bcrypt";
import prisma from "../../lib/prisma";

export const createUser = async (data: {
  name: string;
  email: string;
  password: string;
}) => {
  const hashedPassword = await bcrypt.hash(data.password, 10);

  return prisma.user.create({
    data: {
      name: data.name,
      email: data.email,
      password: hashedPassword,
    },
    omit: {
      password: true,
    },
  });
};

export const getUsers = async () => {
  return prisma.user.findMany({
    where: {
      isDeleted: false,
    },
    omit: {
      password: true,
    },
  });
};

export const getUserById = async (id: number) => {
  return prisma.user.findFirst({
    where: {
      id,
      isDeleted: false,
    },
    omit: {
      password: true,
    },
  });
};

export const updateUser = async (
  id: number,
  data: {
    name?: string;
    email?: string;
  },
) => {
  return prisma.user.update({
    where: {
      id,
    },
    data,
    omit: {
      password: true,
    },
  });
};

export const deleteUser = async (id: number) => {
  return prisma.user.update({
    where: {
      id,
    },
    data: {
      isDeleted: true,
    },
    omit: {
      password: true,
    },
  });
};