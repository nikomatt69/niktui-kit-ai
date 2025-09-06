"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MessageList = void 0;
const core_1 = require("@tui-kit-ai/core");
const blessed_1 = __importDefault(require("blessed"));
class MessageList {
    constructor(props) {
        this.messages = [];
        this.options = {
            scrollable: true,
            avatars: {
                user: "👤",
                assistant: "🤖",
                system: "ℹ️",
            },
            timestampFormat: "short",
            groupSimilarRoles: false,
            maxMessageLength: 500,
            ...props,
        };
        const { parent, bg, fg, border = true, borderColor, scrollable, ...restProps } = this.options;
        this.el = blessed_1.default.box({
            parent,
            scrollable,
            style: {
                bg: bg ? (0, core_1.resolveBlessedColor)(bg, {}) : undefined,
                fg: fg ? (0, core_1.resolveBlessedColor)(fg, {}) : "#ffffff",
            },
            border: border
                ? {
                    type: "line",
                    fg: borderColor
                        ? (0, core_1.resolveBlessedColor)(borderColor, {})
                        : "#14b8a6",
                }
                : undefined,
            // Enable mouse scrolling
            mouse: true,
            keys: true,
            // Padding for better text display
            padding: {
                left: 1,
                right: 1,
                top: 0,
                bottom: 0,
            },
            ...restProps,
        });
        // Set initial messages
        if (props.messages) {
            this.setMessages(props.messages);
        }
        // Handle streaming updates
        if (props.streaming && props.currentStreamingMessage) {
            this.updateStreamingMessage(props.currentStreamingMessage);
        }
    }
    // Update messages
    setMessages(messages) {
        this.messages = [...messages];
        this.render();
    }
    // Add a single message
    addMessage(message) {
        this.messages.push(message);
        this.render();
        this.scrollToBottom();
    }
    // Update streaming message
    updateStreamingMessage(content) {
        const tempMessage = {
            id: "streaming",
            role: "assistant",
            content,
            createdAt: new Date(),
        };
        // Replace or add streaming message
        const messagesWithoutStreaming = this.messages.filter((m) => m.id !== "streaming");
        this.setMessages([...messagesWithoutStreaming, tempMessage]);
    }
    // Clear all messages
    clear() {
        this.messages = [];
        this.render();
    }
    // Scroll to bottom
    scrollToBottom() {
        this.el.setScrollPerc(100);
        this.el.screen?.render();
    }
    // Private render method
    render() {
        const content = this.generateContent();
        this.el.setContent(content);
        if (this.el.screen) {
            this.el.screen.render();
        }
    }
    generateContent() {
        if (this.messages.length === 0) {
            return "{center}No messages yet. Start a conversation!{/center}";
        }
        const lines = [];
        let lastRole = null;
        let lastTimestamp = null;
        for (let i = 0; i < this.messages.length; i++) {
            const message = this.messages[i];
            const avatar = this.options.avatars[message.role] || "•";
            const timestamp = message.createdAt
                ? new Date(message.createdAt)
                : new Date();
            // Group similar roles if enabled
            const shouldGroup = this.options.groupSimilarRoles &&
                message.role === lastRole &&
                lastTimestamp &&
                timestamp.getTime() - lastTimestamp.getTime() < 60000; // 1 minute
            if (!shouldGroup) {
                // Add role header
                const roleColor = this.getRoleColor(message.role);
                const timestampStr = this.formatTimestamp(timestamp);
                const header = `{${roleColor}}${avatar} ${message.role.toUpperCase()}{/}`;
                lines.push(header);
            }
            // Process message content
            let content = message.content;
            // Truncate if too long
            if (this.options.maxMessageLength &&
                content.length > this.options.maxMessageLength) {
                content = content.substring(0, this.options.maxMessageLength) + "...";
            }
            // Word wrap for long lines
            const wrappedLines = this.wrapText(content, this.el.width - 4);
            // Add content with proper indentation
            const isStreaming = message.id === "streaming";
            const contentColor = isStreaming ? "yellow-fg" : "white-fg";
            wrappedLines.forEach((line) => {
                lines.push(`  {${contentColor}}${line}{/}`);
            });
            // Add spacing between different roles
            if (!shouldGroup && i < this.messages.length - 1) {
                lines.push("");
            }
            lastRole = message.role;
            lastTimestamp = timestamp;
        }
        return lines.join("\\n");
    }
    getRoleColor(role) {
        const colors = {
            user: "blue-fg",
            assistant: "green-fg",
            system: "yellow-fg",
            function: "magenta-fg",
            tool: "cyan-fg",
        };
        return colors[role] || "white-fg";
    }
    formatTimestamp(date) {
        switch (this.options.timestampFormat) {
            case "short":
                return date.toLocaleTimeString("en-US", {
                    hour12: false,
                    hour: "2-digit",
                    minute: "2-digit",
                });
            case "long":
                return date.toLocaleString();
            case "none":
                return "";
            default:
                return "";
        }
    }
    wrapText(text, width) {
        if (width <= 0)
            return [text];
        const words = text.split(" ");
        const lines = [];
        let currentLine = "";
        for (const word of words) {
            if (currentLine.length + word.length + 1 <= width) {
                currentLine += (currentLine ? " " : "") + word;
            }
            else {
                if (currentLine) {
                    lines.push(currentLine);
                }
                currentLine = word;
            }
        }
        if (currentLine) {
            lines.push(currentLine);
        }
        return lines.length > 0 ? lines : [""];
    }
    // Utility methods
    focus() {
        this.el.focus();
    }
    getLastMessage() {
        return this.messages[this.messages.length - 1];
    }
    // Export messages for saving
    exportMessages() {
        return [...this.messages];
    }
    // Get message count
    getMessageCount() {
        return this.messages.length;
    }
}
exports.MessageList = MessageList;
exports.default = MessageList;
//# sourceMappingURL=MessageList.js.map