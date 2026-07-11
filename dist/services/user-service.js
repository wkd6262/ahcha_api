"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UserService = void 0;
const prisma_1 = __importDefault(require("../prisma"));
const crypto_1 = __importDefault(require("crypto"));
const verify_service_1 = require("./verify-service");
class UserService {
    async register(user) {
        const newUserData = await prisma_1.default.user.create({
            data: {
                ...user,
                favorites: undefined,
                link: undefined,
                shared_link: undefined,
                shared_link_reply: undefined,
            },
        });
        return newUserData;
    }
    async count() {
        const count = await prisma_1.default.user.count();
        return count;
    }
    async findUserByNickName(nickName) {
        const user = await prisma_1.default.user.findUnique({
            where: {
                nickname: nickName,
            },
        });
        return user;
    }
    async findUserByEmail(email) {
        const user = await prisma_1.default.user.findUnique({
            where: {
                email: email,
            },
        });
        return user;
    }
    async findUserById(id) {
        const user = await prisma_1.default.user.findUnique({
            where: {
                id: id,
            },
            include: {
                link: true,
                shared_link: true,
            },
        });
        return user;
    }
    async find(page, count) {
        const userList = await prisma_1.default.user.findMany({
            orderBy: {
                join_date: 'desc',
            },
            skip: (page - 1) * count,
            take: count,
        });
        return userList;
    }
    async update(id, user) {
        const userData = await prisma_1.default.user.update({
            where: {
                id: id,
            },
            data: {
                ...user,
                favorites: undefined,
                link: undefined,
                shared_link: undefined,
                shared_link_reply: undefined,
            },
        });
        return userData;
    }
    async delete(id) {
        const deleteUser = prisma_1.default.user.delete({
            where: {
                id: id,
            },
        });
        return deleteUser;
    }
    async requestVerifyCode(name) {
        //저장할 이메일주소 암호화.
        const cryptedName = crypto_1.default.createHash('sha512').update(name).digest('base64');
        //기존 인증번호 데이타 제거.
        await prisma_1.default.verifyCode.deleteMany({
            where: {
                name: cryptedName,
            },
        });
        //이메일 인증번호 요청.
        let randomNumber = this.getRandomInt(100000, 999999);
        //인증번호 발송.
        const verifyService = new verify_service_1.VerifyService();
        if (process.env.NODE_ENV !== 'development') {
            //프로덕션에서만 실제로 전송
            await verifyService.requestEmailVerification(name, randomNumber.toString());
        }
        //DB에 인증코드 저장.
        const newVerifyCode = {
            name: cryptedName,
            type: 'email',
            verify_code: randomNumber.toString(),
            created_date: new Date(),
            expired_date: new Date(new Date().getTime() + 3 * 60 * 1000), //3분 뒤 만료
        };
        await prisma_1.default.verifyCode.create({ data: newVerifyCode });
    }
    async checkVerifyCode(name, verifyCode) {
        //인증번호 확인.
        const cryptedName = crypto_1.default.createHash('sha512').update(name).digest('base64');
        const verifyCodeData = await prisma_1.default.verifyCode.findUnique({
            where: {
                name: cryptedName,
                verify_code: verifyCode,
                expired_date: {
                    gt: new Date(),
                },
            },
        });
        return verifyCodeData != null;
    }
    async deleteExpiredVerifyCode() {
        //이메일 인증번호 확인.
        await prisma_1.default.verifyCode.deleteMany({
            where: {
                expired_date: {
                    lte: new Date(),
                },
            },
        });
    }
    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min)) + min;
    }
}
exports.UserService = UserService;
//# sourceMappingURL=user-service.js.map