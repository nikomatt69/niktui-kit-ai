"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolOutput = void 0;
const blessed_1 = __importDefault(require("blessed"));
class ToolOutput {
    constructor(props) {
        this.el = blessed_1.default.box({ parent: props.parent, label: ` ${props.title || 'Tool Output'} `, border: 'line', scrollable: true, alwaysScroll: true });
    }
    append(line) {
        const prev = this.el.getContent() || '';
        this.el.setContent(prev ? prev + '\n' + line : line);
        this.el.setScrollPerc(100);
        this.el.screen.render();
    }
}
exports.ToolOutput = ToolOutput;
//# sourceMappingURL=ToolOutput.js.map