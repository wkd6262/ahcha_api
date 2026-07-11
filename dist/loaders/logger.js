"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const winston_1 = require("winston");
require("winston-daily-rotate-file");
const config_1 = __importDefault(require("../config"));
//로그 저장할 방식을 지정한다. 
const transportsList = [];
transportsList.push(new winston_1.transports.DailyRotateFile({
    level: 'http',
    filename: 'log/' + config_1.default.name + '/%DATE%-system_http.log', // log 폴더에 system.log 이름으로 저장
    zippedArchive: true, // 압축여부
    datePattern: "YYYY-MM-DD",
    maxSize: "20m", //최대 20메가.
    maxFiles: "10d", //maxSize를 초과할 경우 최대 10개 파일까지 만든다.
}));
transportsList.push(new winston_1.transports.DailyRotateFile({
    level: 'info',
    filename: 'log/' + config_1.default.name + '/%DATE%-system.log', // log 폴더에 system.log 이름으로 저장
    zippedArchive: true, // 압축여부
    datePattern: "YYYY-MM-DD",
    maxSize: "20m", //최대 20메가.
    maxFiles: "10d", //maxSize를 초과할 경우 최대 10개 파일까지 만든다.
}));
transportsList.push(new winston_1.transports.DailyRotateFile({
    level: 'error',
    filename: 'log/' + config_1.default.name + '/%DATE%-system_error.log', // log 폴더에 system.log 이름으로 저장
    zippedArchive: true, // 압축여부
    datePattern: "YYYY-MM-DD",
    maxSize: "20m", //최대 20메가.
    maxFiles: "10d", //maxSize를 초과할 경우 최대 10개 파일까지 만든다.
}));
if (process.env.NODE_ENV !== 'production') {
    transportsList.push(new winston_1.transports.Console({
        format: winston_1.format.combine(winston_1.format.timestamp({
            format: 'YYYY-MM-DD HH:mm:ss'
        }), winston_1.format.cli(), winston_1.format.splat())
    }));
}
const LoggerInstance = (0, winston_1.createLogger)({
    level: 'custom',
    levels: winston_1.config.npm.levels,
    format: winston_1.format.combine(winston_1.format.timestamp({
        format: 'YYYY-MM-DD HH:mm:ss'
    }), winston_1.format.errors({ stack: true }), winston_1.format.splat(), winston_1.format.json()),
    transports: transportsList
});
exports.default = LoggerInstance;
//# sourceMappingURL=logger.js.map