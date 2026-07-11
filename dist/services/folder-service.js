"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.FolderService = void 0;
const prisma_1 = __importDefault(require("../prisma"));
class FolderService {
    async register(data) {
        const newData = await prisma_1.default.folder.create({
            data: {
                ...data,
                link: undefined,
            },
        });
        return newData;
    }
    async duplicatedFolder(userId, folderName) {
        const folders = await prisma_1.default.folder.findMany({
            where: {
                user_id: userId, // 특정 사용자 ID에 해당하는 폴더
                name: folderName, // 폴더 이름이 folderName인 경우
            },
        });
        return folders.length === 0;
    }
    // public async createDefaultFolder(userId: number): Promise<Folder> {
    //   // 기본 폴더를 생성
    //   const folder: Folder = {
    //     user_id: userId,
    //     name: 'default',
    //     use_protection: false,
    //     password: '',
    //     created_date: new Date(),
    //   };
    //   const defaultFolder: Folder = await prisma.folder.create({
    //     data: folder,
    //   });
    //   return defaultFolder;
    // }
    async findMyList(userId) {
        const list = await prisma_1.default.folder.findMany({
            where: {
                user_id: userId,
            },
            include: {
                link: true,
            },
        });
        return list;
    }
}
exports.FolderService = FolderService;
//# sourceMappingURL=folder-service.js.map