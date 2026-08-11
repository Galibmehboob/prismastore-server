"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.getProductById = exports.getProducts = exports.createProduct = void 0;
const prisma_1 = __importDefault(require("../../lib/prisma"));
const createProduct = async (data) => {
    return prisma_1.default.product.create({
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
exports.createProduct = createProduct;
const getProducts = async () => {
    return prisma_1.default.product.findMany({
        where: {
            isDeleted: false,
        },
        include: {
            category: true,
        },
    });
};
exports.getProducts = getProducts;
const getProductById = async (id) => {
    return prisma_1.default.product.findFirst({
        where: {
            id,
            isDeleted: false,
        },
        include: {
            category: true,
        },
    });
};
exports.getProductById = getProductById;
const updateProduct = async (id, data) => {
    return prisma_1.default.product.update({
        where: {
            id,
        },
        data,
        include: {
            category: true,
        },
    });
};
exports.updateProduct = updateProduct;
const deleteProduct = async (id) => {
    return prisma_1.default.product.update({
        where: {
            id,
        },
        data: {
            isDeleted: true,
        },
    });
};
exports.deleteProduct = deleteProduct;
