"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatContainer = void 0;
const blessed_1 = __importDefault(require("blessed"));
const core_1 = require("@tui-kit-ai/core");
class ChatContainer {
    constructor(props) {
        this.currentStream = null;
        this.messages = [];
        this.messages = [...props.messages];
        this.root = blessed_1.default.box({
            parent: props.parent,
            keys: true,
            mouse: true,
            border: { type: 'line' },
            label: ' Chat '
        });
        this.history = blessed_1.default.box({
            parent: this.root,
            top: 0,
            left: 0,
            right: 0,
            bottom: 4,
            scrollable: true,
            alwaysScroll: true,
            tags: true
        });
        this.statusBar = blessed_1.default.box({
            parent: this.root,
            bottom: 3,
            left: 0,
            right: 0,
            height: 1,
            content: '⌨︎ Enter: send • Esc: clear • Ctrl+C: abort',
            style: { fg: 'gray' }
        });
        // Error toast (hidden by default)
        this.errorToast = blessed_1.default.box({
            parent: this.root,
            top: 1,
            left: 1,
            right: 1,
            height: 3,
            content: '',
            style: { fg: 'white', bg: 'red', border: { fg: 'red' } },
            hidden: true
        });
        this.input = blessed_1.default.textbox({
            parent: this.root,
            bottom: 0,
            left: 0,
            right: 0,
            height: 3,
            inputOnFocus: true,
            border: { type: 'line' },
            label: ' Message ',
            borderStyle: 'line',
            borderColor: 'cyan',
            focusable: true,
        });
        this.renderMessages();
        // Enhanced key handling with abort support
        this.root.key([core_1.KEY.enter], async () => {
            const content = this.input.getValue();
            if (!content)
                return;
            this.input.clearValue();
            this.addMessage({ role: 'user', content });
            if (props.onMessageSubmit) {
                await props.onMessageSubmit(content);
            }
            else if (props.ai) {
                await this.handleAIResponse(props.ai, props.systemPrompt, props.onError);
            }
        });
        // Abort current stream with Ctrl+C
        this.root.key([core_1.KEY.ctrlC], () => {
            if (this.currentStream) {
                this.currentStream.abort();
                this.currentStream = null;
                this.statusBar.setContent('⏹️  aborted');
                (0, core_1.safeRender)(this.root.screen);
            }
        });
        // Ctrl+R to retry last message
        this.root.key(['C-r'], () => {
            if (this.messages.length > 0 && props.ai) {
                const lastUserMessage = [...this.messages].reverse().find(m => m.role === 'user');
                if (lastUserMessage) {
                    this.handleAIResponse(props.ai, props.systemPrompt, props.onError);
                }
            }
        });
    }
    addMessage(message) {
        this.messages.push(message);
        this.renderMessages();
    }
    async handleAIResponse(ai, systemPrompt, onError) {
        try {
            this.statusBar.setContent('🤖 Streaming...');
            (0, core_1.safeRender)(this.root.screen);
            const messages = systemPrompt
                ? [{ role: 'system', content: systemPrompt }, ...this.messages]
                : this.messages;
            const result = await ai.streamCompletion(messages);
            this.currentStream = result;
            let assistantContent = '';
            let chunkBuffer = '';
            this.addMessage({ role: 'assistant', content: '' });
            for await (const chunk of result.textStream) {
                // Filter unwanted ANSI sequences from AI output
                const cleanChunk = chunk.replace(/\x1B\[[0-9;]*[A-Za-z]/g, '');
                chunkBuffer += cleanChunk;
                // Check for stop sequences
                const stopSequences = ['</tool>', '</function>', '<|end|>', '<|stop|>'];
                const shouldStop = stopSequences.some(seq => chunkBuffer.includes(seq));
                if (shouldStop) {
                    // Trim content at stop sequence
                    const stopIndex = Math.min(...stopSequences.map(seq => {
                        const idx = chunkBuffer.indexOf(seq);
                        return idx === -1 ? Infinity : idx;
                    }));
                    chunkBuffer = chunkBuffer.substring(0, stopIndex);
                    assistantContent += chunkBuffer;
                    this.messages[this.messages.length - 1].content = assistantContent;
                    this.renderMessages();
                    break; // Stop streaming
                }
                // Coalesce chunks until semantically complete (sentence end or 40-80 chars)
                const isSentenceEnd = /[.!?…)]\s$/.test(chunkBuffer);
                const isLongEnough = chunkBuffer.length >= 40;
                const isWordBoundary = chunk.includes(' ') || chunk.includes('\n');
                if (isSentenceEnd || isLongEnough || (chunkBuffer.length >= 10 && isWordBoundary)) {
                    assistantContent += chunkBuffer;
                    this.messages[this.messages.length - 1].content = assistantContent;
                    this.renderMessages();
                    chunkBuffer = '';
                }
            }
            // Flush remaining buffer
            if (chunkBuffer) {
                assistantContent += chunkBuffer;
                this.messages[this.messages.length - 1].content = assistantContent;
                this.renderMessages();
            }
            this.currentStream = null;
            this.statusBar.setContent('✅ Complete');
            (0, core_1.safeRender)(this.root.screen);
        }
        catch (error) {
            this.currentStream = null;
            this.statusBar.setContent('❌ Error');
            (0, core_1.safeRender)(this.root.screen);
            if (onError) {
                onError(error);
            }
            else {
                console.error('Chat error:', error);
            }
        }
    }
    renderMessages() {
        const formatted = this.messages
            .map((m) => (m.role === 'user' ? `{bold}You:{/bold} ` + m.content : `{green-fg}AI:{/green-fg} ` + m.content))
            .join('\n');
        this.history.setContent(formatted);
        this.history.setScrollPerc(100);
        (0, core_1.safeRender)(this.root.screen);
    }
    showError(message, backoffMs) {
        const backoffText = backoffMs ? ` Riprova tra ${Math.ceil(backoffMs / 1000)}s (Ctrl+R).` : '';
        this.errorToast.setContent(`⚠️ ${message}${backoffText}`);
        this.errorToast.show();
        (0, core_1.safeRender)(this.root.screen);
        // Auto-hide after 5 seconds
        setTimeout(() => {
            this.errorToast.hide();
            (0, core_1.safeRender)(this.root.screen);
        }, 5000);
    }
    // Public methods
    addUserMessage(content) {
        this.addMessage({ role: 'user', content });
    }
    addAssistantMessage(content) {
        this.addMessage({ role: 'assistant', content });
    }
    clearMessages() {
        this.messages = [];
        this.renderMessages();
    }
    destroy() {
        if (this.currentStream) {
            this.currentStream.abort();
        }
        this.root.destroy();
    }
}
exports.ChatContainer = ChatContainer;
//# sourceMappingURL=ChatContainer.js.map