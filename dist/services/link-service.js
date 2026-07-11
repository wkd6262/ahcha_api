"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkService = void 0;
const prisma_1 = __importDefault(require("../prisma"));
class LinkService {
    async register(data) {
        const newData = await prisma_1.default.link.create({
            data: {
                ...data,
                user: undefined,
                shared_link: undefined,
                folder: undefined,
            },
        });
        return newData;
    }
    async findMyList(userId, folderId, page, count, sortType) {
        const list = await prisma_1.default.link.findMany({
            where: {
                user_id: userId,
                folder_id: folderId,
            },
            orderBy: sortType === 'created' ? { created_date: 'desc' } : { title: 'asc' },
            include: {
                user: true,
            },
            skip: (page - 1) * count,
            take: count,
        });
        return list;
    }
    async findById(id) {
        const data = await prisma_1.default.link.findUnique({
            where: {
                id: id,
            },
        });
        return data;
    }
    async update(id, user_id, data) {
        const newData = await prisma_1.default.link.update({
            where: {
                id: id,
                user_id: user_id,
            },
            data: { ...data, user: undefined, folder: undefined, shared_link: undefined },
        });
        return newData;
    }
    async delete(id, user_id) {
        const data = prisma_1.default.link.delete({
            where: {
                id: id,
                user_id: user_id,
            },
        });
        return data;
    }
}
exports.LinkService = LinkService;
//# sourceMappingURL=link-service.js.map