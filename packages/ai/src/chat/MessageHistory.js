"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageHistory = void 0;
const blessed_1 = __importDefault(require("blessed"));
class MessageHistory {
    constructor(props) {
        this.el = blessed_1.default.box({ parent: props.parent, label: ' History ', border: 'line', scrollable: true, alwaysScroll: true });
        this.list = blessed_1.default.box({ parent: this.el, top: 0, left: 0, right: 0, bottom: 0, tags: true });
        this.render(props.messages || []);
    }
    render(messages) {
        const formatted = messages.map(m => (m.role === 'user' ? `{bold}You:{/bold}` : `{green-fg}AI:{/green-fg}`) + ' ' + m.content).join('\n');
        this.list.setContent(formatted);
        this.list.setScrollPerc(100);
        this.el.screen.render();
    }
}
exports.MessageHistory = MessageHistory;
//# sourceMappingURL=MessageHistory.js.map