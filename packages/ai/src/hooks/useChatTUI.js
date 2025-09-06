"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ChatTUI = void 0;
exports.useChatTUI = useChatTUI;
const events_1 = require("events");
/**
 * TUI Chat Manager for blessed.js applications
 * Provides chat functionality similar to Vercel AI SDK but optimized for terminal interfaces
 */
class ChatTUI extends events_1.EventEmitter {
    constructor(options = {}) {
        super();
        this._messages = [];
        this._input = "";
        this._isLoading = false;
        // TUI-specific state
        this._streaming = false;
        this._currentStreamingMessage = "";
        this._tokenCount = 0;
        this._messageHistory = [];
        this._queue = [];
        this._connectionStatus = "disconnected";
        this._retryCount = 0;
        this.lastUserMessage = "";
        this.options = {
            api: "/api/chat",
            maxRetries: 3,
            retryDelay: 1000,
            tokenLimit: 4000,
            ...options,
        };
        if (options.initialMessages) {
            this._messages = [...options.initialMessages];
            this._messageHistory = [...options.initialMessages];
            this.updateTokenCount();
        }
    }
    // Getters for state
    get messages() {
        return [...this._messages];
    }
    get input() {
        return this._input;
    }
    get isLoading() {
        return this._isLoading;
    }
    get error() {
        return this._error;
    }
    get streaming() {
        return this._streaming;
    }
    get currentStreamingMessage() {
        return this._currentStreamingMessage;
    }
    get tokenCount() {
        return this._tokenCount;
    }
    get messageHistory() {
        return [...this._messageHistory];
    }
    get queue() {
        return [...this._queue];
    }
    get queueLength() {
        return this._queue.length;
    }
    get connectionStatus() {
        return this._connectionStatus;
    }
    get transcript() {
        return this._messages
            .map((m) => {
            const timestamp = m.createdAt
                ? new Date(m.createdAt).toISOString()
                : "";
            return `[${timestamp}] ${m.role.toUpperCase()}: ${m.content}`;
        })
            .join("\n");
    }
    // Set input
    setInput(value) {
        this._input = value;
        this.notifyUpdate();
    }
    // Submit message
    async submit(message) {
        const messageToSend = message || this._input.trim();
        if (!messageToSend || this._isLoading)
            return;
        this._isLoading = true;
        this._streaming = true;
        this._connectionStatus = "connecting";
        this._error = undefined;
        this._retryCount = 0;
        this.lastUserMessage = messageToSend;
        // Add user message
        const userMessage = {
            id: Date.now().toString(),
            role: "user",
            content: messageToSend,
            createdAt: new Date(),
        };
        this._messages.push(userMessage);
        this._messageHistory.push(userMessage);
        this._input = "";
        this.updateTokenCount();
        this.notifyUpdate();
        // Create abort controller
        this.abortController = new AbortController();
        try {
            // Make API request
            const response = await fetch(this.options.api, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    messages: this._messages,
                    id: this.options.id,
                }),
                signal: this.abortController.signal,
            });
            if (!response.ok) {
                throw new Error(`HTTP ${response.status}: ${response.statusText}`);
            }
            this._connectionStatus = "connected";
            this.options.onResponse?.(response);
            this.emit("response", response);
            // Handle streaming response
            const reader = response.body?.getReader();
            const decoder = new TextDecoder();
            let assistantMessage = "";
            if (reader) {
                try {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done)
                            break;
                        const chunk = decoder.decode(value, { stream: true });
                        const lines = chunk.split("\n");
                        for (const line of lines) {
                            if (line.startsWith("data: ")) {
                                const data = line.slice(6);
                                if (data === "[DONE]")
                                    break;
                                try {
                                    const parsed = JSON.parse(data);
                                    if (parsed.choices?.[0]?.delta?.content) {
                                        assistantMessage += parsed.choices[0].delta.content;
                                        this._currentStreamingMessage = assistantMessage;
                                        this.emit("stream", assistantMessage);
                                        this.notifyUpdate();
                                    }
                                }
                                catch (e) {
                                    // Ignore parsing errors for malformed chunks
                                }
                            }
                        }
                    }
                }
                finally {
                    reader.releaseLock();
                }
            }
            // Add final assistant message
            const finalAssistantMessage = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: assistantMessage,
                createdAt: new Date(),
            };
            this._messages.push(finalAssistantMessage);
            this._messageHistory.push(finalAssistantMessage);
            this.updateTokenCount();
            this.options.onFinish?.(finalAssistantMessage);
            this.emit("finish", finalAssistantMessage);
        }
        catch (err) {
            if (err instanceof Error && err.name !== "AbortError") {
                this._error = err;
                this._connectionStatus = "disconnected";
                this.options.onError?.(err);
                this.emit("error", err);
                // Auto-retry logic
                if (this._retryCount < this.options.maxRetries) {
                    setTimeout(() => {
                        this._retryCount++;
                        this.submit(messageToSend);
                    }, this.options.retryDelay * Math.pow(2, this._retryCount));
                }
            }
        }
        finally {
            this._isLoading = false;
            this._streaming = false;
            this._currentStreamingMessage = "";
            this.notifyUpdate();
        }
    }
    // Retry last message
    async retry() {
        if (this.lastUserMessage) {
            await this.submit(this.lastUserMessage);
        }
    }
    // Abort current request
    abort() {
        if (this.abortController) {
            this.abortController.abort();
        }
        this._isLoading = false;
        this._streaming = false;
        this._currentStreamingMessage = "";
        this._connectionStatus = "disconnected";
        this.emit("abort");
        this.notifyUpdate();
    }
    // Add message to conversation
    append(message) {
        const newMessage = {
            id: Date.now().toString(),
            createdAt: new Date(),
            ...message,
        };
        this._messages.push(newMessage);
        this._messageHistory.push(newMessage);
        this.updateTokenCount();
        this.emit("append", newMessage);
        this.notifyUpdate();
    }
    // Reload conversation (regenerate last assistant message)
    reload() {
        if (this._messages.length > 0) {
            const lastAssistantIndex = this._messages
                .map((m) => m.role)
                .lastIndexOf("assistant");
            if (lastAssistantIndex > -1) {
                this._messages = this._messages.slice(0, lastAssistantIndex);
                this.updateTokenCount();
                // Find the user message that prompted the assistant response
                const userMessage = this._messages[this._messages.length - 1];
                if (userMessage?.role === "user") {
                    this.submit(userMessage.content);
                }
            }
        }
        this.emit("reload");
        this.notifyUpdate();
    }
    // Stop current generation
    stop() {
        this.abort();
    }
    // Clear conversation
    clear() {
        this._messages = [];
        this._messageHistory = [];
        this._input = "";
        this._error = undefined;
        this._currentStreamingMessage = "";
        this._queue = [];
        this._tokenCount = 0;
        this.emit("clear");
        this.notifyUpdate();
    }
    // Private methods
    updateTokenCount() {
        const totalText = this._messages.map((m) => m.content).join(" ");
        this._tokenCount = this.calculateTokenCount(totalText);
    }
    calculateTokenCount(text) {
        // Simple token estimation: ~4 characters per token for English
        return Math.ceil(text.length / 4);
    }
    notifyUpdate() {
        this.options.onUpdate?.();
        this.emit("update");
    }
    // Save conversation to file (JSONL format)
    saveTranscript(filePath) {
        const fs = require("fs");
        const jsonl = this._messages.map((m) => JSON.stringify(m)).join("\n");
        fs.writeFileSync(filePath, jsonl, "utf8");
        this.emit("save", filePath);
    }
    // Load conversation from file
    loadTranscript(filePath) {
        const fs = require("fs");
        try {
            const jsonl = fs.readFileSync(filePath, "utf8");
            const messages = jsonl
                .split("\n")
                .filter((line) => line.trim())
                .map((line) => JSON.parse(line));
            this._messages = messages;
            this._messageHistory = [...messages];
            this.updateTokenCount();
            this.emit("load", filePath);
            this.notifyUpdate();
        }
        catch (error) {
            this._error = error;
            this.emit("error", error);
        }
    }
}
exports.ChatTUI = ChatTUI;
/**
 * Hook-like function for blessed.js applications
 * Returns a ChatTUI instance with the specified options
 */
function useChatTUI(options = {}) {
    return new ChatTUI(options);
}
exports.default = ChatTUI;
//# sourceMappingURL=useChatTUI.js.map