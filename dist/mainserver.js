"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MainServer = void 0;
const express_1 = __importDefault(require("express"));
const typedi_1 = require("typedi");
const config_1 = __importDefault(require("./config"));
const logger_1 = __importDefault(require("./loaders/logger"));
const express_2 = __importDefault(require("./loaders/express"));
// import swaggerFile from './swagger-output.json';
const scheduler_1 = require("./scheduler");
class MainServer {
    app;
    constructor() {
        this.app = (0, express_1.default)();
    }
    async start() {
        // Swagger
        // this.app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerFile));
        const scheduler = new scheduler_1.Scheduler();
        scheduler.start();
        console.log("Scheduler running...");
        //싱글톤처럼 쓰기 위해 logger 객체를 보관해놓는다.
        typedi_1.Container.set('logger', logger_1.default);
        //express 기본 세팅.
        (0, express_2.default)({ app: this.app });
        const httpServer = this.app.listen(config_1.default.port, () => {
            logger_1.default.info(`Server listening on port: ${config_1.default.port}`);
        }).on('error', (err) => {
            logger_1.default.error(err);
            process.exit(1);
        });
    }
}
exports.MainServer = MainServer;
//# sourceMappingURL=mainserver.js.map