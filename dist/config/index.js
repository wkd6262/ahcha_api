"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const dotenv_1 = __importDefault(require("dotenv"));
const envFound = dotenv_1.default.config();
if (envFound.error) {
    throw new Error("Couldn't find .env file");
}
exports.default = {
    name: process.env.NAME,
    //Server Port.
    port: process.env.PORT,
    jwtSecretKey: process.env.JWT_SECRET_KEY,
    //for winston logger
    logs: {
        level: process.env.LOG_LEVEL,
    },
    serverNumber: process.env.SERVER_NUM,
    gmailOAuthUser: process.env.GMAIL_OAUTH_USER,
    gmailOAuthClientId: process.env.GMAIL_OAUTH_CLIENT_ID,
    gmailOAuthClientSecret: process.env.GAMIL_OAUTH_CLIENT_SECRET,
    gmailOAuthRefreshToken: process.env.GAMIL_OAUTH_REFRESH_TOKEN,
};
//# sourceMappingURL=index.js.map