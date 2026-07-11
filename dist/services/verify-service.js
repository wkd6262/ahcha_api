"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.VerifyService = void 0;
const nodemailer_1 = require("nodemailer");
const config_1 = __importDefault(require("../config"));
class VerifyService {
    constructor() {
    }
    async requestEmailVerification(email, verifyCode) {
        let message = '';
        message = "[Linkrary] The authentication number is " + verifyCode + ".";
        try {
            // ... 회원가입 관련 로직들
            const transporter = (0, nodemailer_1.createTransport)({
                service: "gmail",
                host: "smtp.gmail.com",
                port: 587,
                secure: true,
                auth: {
                    type: "OAuth2",
                    user: config_1.default.gmailOAuthUser,
                    clientId: config_1.default.gmailOAuthClientId,
                    clientSecret: config_1.default.gmailOAuthClientSecret,
                    refreshToken: config_1.default.gmailOAuthRefreshToken,
                },
            });
            const mailOptions = {
                from: 'Linkrary <linkrary_official@bravestudio.co.kr>',
                to: email,
                subject: "[Linkrary] Email Verification Code",
                html: message,
            };
            await transporter.sendMail(mailOptions);
            return true;
        }
        catch (err) {
            console.error(err);
        }
        return false;
    }
    getRandomInt(min, max) {
        return Math.floor(Math.random() * (max - min)) + min;
    }
}
exports.VerifyService = VerifyService;
//# sourceMappingURL=verify-service.js.map