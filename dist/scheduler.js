"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Scheduler = void 0;
const node_schedule_1 = __importDefault(require("node-schedule"));
const config_1 = __importDefault(require("./config"));
class Scheduler {
    async start() {
        if (config_1.default.serverNumber == "1") { //첫번째 서버만 동작.
            node_schedule_1.default.scheduleJob("*/30 * * * *", async () => {
                if (process.env.NODE_ENV !== 'development') {
                }
            });
        }
    }
}
exports.Scheduler = Scheduler;
//# sourceMappingURL=scheduler.js.map