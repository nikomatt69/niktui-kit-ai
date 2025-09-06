"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StreamingText = void 0;
const blessed_1 = __importDefault(require("blessed"));
class StreamingText {
    constructor(props) {
        this.buffer = "";
        this.prefix = "";
        this.el = blessed_1.default.box({
            parent: props.parent,
            tags: false,
            scrollable: true,
            alwaysScroll: true,
        });
        this.prefix = props.prefix || "";
    }
    append(chunk) {
        this.buffer += chunk;
        this.el.setContent(`${this.prefix}${this.buffer}`);
        this.el.setScrollPerc(100);
        this.el.screen.render();
    }
    reset() {
        this.buffer = "";
        this.el.setContent("");
        this.el.screen.render();
    }
}
exports.StreamingText = StreamingText;
//# sourceMappingURL=StreamingText.js.map