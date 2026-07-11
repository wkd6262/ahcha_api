"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Global = void 0;
class Global {
    static instance;
    static getInstance() {
        if (!Global.instance) {
            Global.instance = new Global();
        }
        return Global.instance;
    }
}
exports.Global = Global;
//# sourceMappingURL=global.js.map