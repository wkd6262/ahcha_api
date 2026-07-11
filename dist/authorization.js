"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.checkToken = exports.verifyTokenJustCheck = exports.verifyToken = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
const config_1 = __importDefault(require("./config"));
const checkToken = (accessToken) => {
    try {
        if (accessToken == undefined || accessToken == "") {
            return "";
        }
        const secret_key = config_1.default.jwtSecretKey;
        //토큰을 검증한다.
        const decoded = jsonwebtoken_1.default.verify(accessToken, secret_key);
        if (decoded) {
            return decoded.id;
        }
        else {
            return "";
        }
    }
    catch (err) {
        //token expired
        return "";
    }
};
exports.checkToken = checkToken;
const verifyToken = (request, response, next) => {
    try {
        if (!request.headers['authorization']) {
            return response.status(403).json({
                success: false,
                message: 'not logged in'
            });
        }
        //const token: string = request.headers['authorization'].toString();
        const token = request.headers['authorization'].toString().split('Bearer ')[1];
        const secret_key = config_1.default.jwtSecretKey;
        // token does not exist
        if (!token) {
            return response.status(403).json({
                success: false,
                message: 'not logged in'
            });
        }
        //토큰을 검증한다.
        const decoded = jsonwebtoken_1.default.verify(token, secret_key);
        if (decoded) {
            response.locals = {
                ...response.locals,
                id: decoded.id,
                type: decoded.type,
                authLevel: decoded.authLevel
            };
            next();
        }
        else {
            response.status(401).json({ error: 'unauthorized' });
        }
    }
    catch (err) {
        response.status(401).json({ error: 'token expired' });
    }
};
exports.verifyToken = verifyToken;
const verifyTokenJustCheck = (request, response, next) => {
    try {
        if (!request.headers['authorization']) {
            next();
            return;
        }
        //const token: string = request.headers['authorization'].toString();
        const token = request.headers['authorization'].toString().split('Bearer ')[1];
        const secret_key = config_1.default.jwtSecretKey;
        // token does not exist
        if (!token) {
            return response.status(403).json({
                success: false,
                message: 'not logged in'
            });
        }
        //토큰을 검증한다.
        const decoded = jsonwebtoken_1.default.verify(token, secret_key);
        if (decoded) {
            response.locals = {
                ...response.locals,
                id: decoded.id,
                type: decoded.type,
                authLevel: decoded.authLevel
            };
            next();
        }
        else {
            next();
        }
    }
    catch (err) {
        next();
    }
};
exports.verifyTokenJustCheck = verifyTokenJustCheck;
//# sourceMappingURL=authorization.js.map