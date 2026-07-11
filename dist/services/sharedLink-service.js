"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SharedLinkService = void 0;
const prisma_1 = __importDefault(require("../prisma"));
class SharedLinkService {
    async register(data) {
        const newData = await prisma_1.default.sharedLink.create({
            data: {
                ...data,
                like_count: 0,
                favorite_count: 0,
                link: undefined,
                user: undefined,
                favorites: undefined,
                shared_link_reply: undefined,
            },
        });
        return newData;
    }
    // 키 값  폴더이름이 중복될 때 오류 생각해라.
    async findMyList(userId, page, count, sortType) {
        const list = await prisma_1.default.sharedLink.findMany({
            where: {
                user_id: userId,
            },
            include: {
                user: true,
                link: true,
                favorites: true,
                shared_link_reply: true,
            },
            orderBy: sortType === 'created'
                ? {
                    created_date: 'desc',
                }
                : { title: 'asc' },
            skip: (page - 1) * count,
            take: count,
        });
        return list;
    }
    async find(page, count, sortType) {
        const list = await prisma_1.default.sharedLink.findMany({
            include: {
                user: true,
                link: true,
                favorites: true,
                shared_link_reply: true,
            },
            orderBy: sortType === 'created'
                ? {
                    created_date: 'desc',
                }
                : { title: 'asc' },
            skip: (page - 1) * count,
            take: count,
        });
        return list;
    }
    async findById(id) {
        const data = await prisma_1.default.sharedLink.findUnique({
            where: {
                id: id,
            },
        });
        return data;
    }
    async update(id, user_id, data) {
        const newData = await prisma_1.default.sharedLink.update({
            where: {
                id: id,
                user_id: user_id,
            },
            data: {
                ...data,
                user: undefined,
                link: undefined,
                shared_link_reply: undefined,
                favorites: undefined,
            },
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
    async count() {
        const count = await prisma_1.default.sharedLink.count();
        return count;
    }
}
exports.SharedLinkService = SharedLinkService;
//# sourceMappingURL=sharedLink-service.js.map