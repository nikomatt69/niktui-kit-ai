"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ToolSelector = void 0;
const blessed_1 = __importDefault(require("blessed"));
class ToolSelector {
    constructor(props) {
        this.el = blessed_1.default.list({ parent: props.parent, items: props.tools.map(t => t.name), keys: true, mouse: true, border: 'line', label: ' Tools ' });
        this.el.on('select', (_item, index) => props.onSelect?.(props.tools[index]));
    }
}
exports.ToolSelector = ToolSelector;
//# sourceMappingURL=ToolSelector.js.map