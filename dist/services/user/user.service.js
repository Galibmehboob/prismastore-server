"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getUsers = exports.createUser = void 0;
const bcrypt_1 = __importDefault(require("bcrypt"));
const prisma_1 = __importDefault(require("../../lib/prisma"));
const createUser = async (data) => {
    const hashedPassword = await bcrypt_1.default.hash(data.password, 10);
    return prisma_1.default.user.create({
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
exports.createUser = createUser;
const getUsers = async () => {
    return prisma_1.default.user.findMany({
        where: {
            isDeleted: false,
        },
        omit: {
            password: true,
        },
    });
};
exports.getUsers = getUsers;
const getUserById = async (id) => {
    return prisma_1.default.user.findFirst({
        where: {
            id,
            isDeleted: false,
        },
        omit: {
            password: true,
        },
    });
};
exports.getUserById = getUserById;
const updateUser = async (id, data) => {
    return prisma_1.default.user.update({
        where: {
            id,
        },
        data,
        omit: {
            password: true,
        },
    });
};
exports.updateUser = updateUser;
const deleteUser = async (id) => {
    return prisma_1.default.user.update({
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
exports.deleteUser = deleteUser;
