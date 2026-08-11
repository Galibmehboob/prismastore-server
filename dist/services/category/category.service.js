"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteCategory = exports.updateCategory = exports.getCategoryById = exports.getCategories = exports.createCategory = void 0;
const prisma_1 = __importDefault(require("../../lib/prisma"));
const createCategory = async (name) => {
    return prisma_1.default.category.create({
        data: {
            name,
        },
    });
};
exports.createCategory = createCategory;
const getCategories = async () => {
    return prisma_1.default.category.findMany({
        where: {
            isDeleted: false,
        },
    });
};
exports.getCategories = getCategories;
const getCategoryById = async (id) => {
    return prisma_1.default.category.findFirst({
        where: {
            id,
            isDeleted: false,
        },
    });
};
exports.getCategoryById = getCategoryById;
const updateCategory = async (id, name) => {
    return prisma_1.default.category.update({
        where: {
            id,
        },
        data: {
            name,
        },
    });
};
exports.updateCategory = updateCategory;
const deleteCategory = async (id) => {
    return prisma_1.default.category.update({
        where: {
            id,
        },
        data: {
            isDeleted: true,
        },
    });
};
exports.deleteCategory = deleteCategory;
