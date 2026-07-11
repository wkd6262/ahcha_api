"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FavoriteService = void 0;
const prisma_1 = __importDefault(require("../prisma"));
class FavoriteService {
    async register(data) {
        const newData = await prisma_1.default.favorite.create({
            data: {
                ...data,
                user: undefined,
                shared_link: undefined,
            },
        });
        return newData;
    }
    async count() {
        const count = await prisma_1.default.favorite.count();
        return count;
    }
    async findByUserId(userId) {
        const data = await prisma_1.default.favorite.findMany({
            where: {
                user_id: userId,
            },
            include: {
                shared_link: {
                    include: {
                        link: {
                            include: {
                                user: true,
                            },
                        },
                    },
                },
            },
        });
        return data;
    }
    async find(page, count) {
        const list = await prisma_1.default.favorite.findMany({
            orderBy: {
                created_date: 'desc',
            },
            skip: (page - 1) * count,
            take: count,
        });
        return list;
    }
    async update(id, favorite) {
        const favoriteData = await prisma_1.default.favorite.update({
            where: {
                id: id,
            },
            data: {
                ...favorite,
                user: undefined,
                shared_link: undefined,
            },
        });
        return favoriteData;
    }
    async deleteBy(user_id, shared_link_id) {
        const count = prisma_1.default.favorite.deleteMany({
            where: {
                user_id: user_id,
                shared_link_id: shared_link_id,
            },
        });
        return count;
    }
    async delete(id) {
        const count = prisma_1.default.favorite.delete({
            where: {
                id: id,
            },
        });
        return count;
    }
    async deleteByUserId(user_id) {
        const data = prisma_1.default.favorite.deleteMany({
            where: {
                user_id: user_id,
            },
        });
        return data;
    }
}
exports.FavoriteService = FavoriteService;
//# sourceMappingURL=favorite-service.js.map