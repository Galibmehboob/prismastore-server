"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteReview = exports.updateReview = exports.getReviewById = exports.getReviews = exports.createReview = void 0;
const prisma_1 = __importDefault(require("../../lib/prisma"));
const createReview = async (data) => {
    return prisma_1.default.review.create({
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
exports.createReview = createReview;
const getReviews = async () => {
    return prisma_1.default.review.findMany({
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
exports.getReviews = getReviews;
const getReviewById = async (id) => {
    return prisma_1.default.review.findFirst({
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
exports.getReviewById = getReviewById;
const updateReview = async (id, data) => {
    return prisma_1.default.review.update({
        where: {
            id,
        },
        data,
    });
};
exports.updateReview = updateReview;
const deleteReview = async (id) => {
    return prisma_1.default.review.update({
        where: {
            id,
        },
        data: {
            isDeleted: true,
        },
    });
};
exports.deleteReview = deleteReview;
