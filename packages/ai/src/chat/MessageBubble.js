"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageBubble = void 0;
const blessed_1 = __importDefault(require("blessed"));
class MessageBubble {
    constructor(props) {
        const label = props.role === 'user' ? 'You' : 'AI';
        this.el = blessed_1.default.box({ parent: props.parent, border: 'line', label: ` ${label} `, tags: true, content: props.content });
    }
}
exports.MessageBubble = MessageBubble;
//# sourceMappingURL=MessageBubble.js.map