"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolProgress = void 0;
const blessed_1 = __importDefault(require("blessed"));
class ToolProgress {
    constructor(props) {
        this.el = blessed_1.default.box({ parent: props.parent, label: ` ${props.label || 'Progress'} `, border: 'line' });
        this.bar = blessed_1.default.progressbar({ parent: this.el, left: 1, right: 1, top: 1, height: 1 });
    }
    setValue(v) { this.bar.setProgress(Math.max(0, Math.min(100, v))); this.el.screen.render(); }
}
exports.ToolProgress = ToolProgress;
//# sourceMappingURL=ToolProgress.js.map