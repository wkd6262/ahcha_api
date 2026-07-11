"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactService = void 0;
const prisma_1 = __importDefault(require("../prisma"));
class ContactService {
    async register(data) {
        const newData = await prisma_1.default.contact.create({ data: data });
        return newData;
    }
    async count() {
        const count = await prisma_1.default.contact.count();
        return count;
    }
    async findByUserId(user_id) {
        const list = await prisma_1.default.contact.findMany({
            where: {
                user_id: user_id
            },
            orderBy: {
                created_date: 'desc'
            },
        });
        return list;
    }
    async find() {
        const list = await prisma_1.default.contact.findMany({
            orderBy: {
                created_date: 'desc'
            },
        });
        return list;
    }
    async update(id, data) {
        const newData = await prisma_1.default.contact.update({
            where: {
                id: id
            },
            data: data
        });
        return newData;
    }
    async delete(id) {
        const data = prisma_1.default.contact.delete({
            where: {
                id: id
            }
        });
        return data;
    }
}
exports.ContactService = ContactService;
//# sourceMappingURL=contact-service.js.map