"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const swagger_autogen_1 = __importDefault(require("swagger-autogen"));
const doc = {
    info: {
        title: 'Linkrary API',
        description: 'API documentation',
    },
    host: 'localhost:6060',
    schemes: ['http'],
};
const outputFile = './swagger-output.json';
const routes = [
    './src/routes/account-router.ts',
    './src/routes/user-router.ts',
    './src/routes/upload-router.ts',
    './src/routes/etc-router.ts',
];
(0, swagger_autogen_1.default)(outputFile, routes, doc);
//# sourceMappingURL=swagger.js.map