import type { Message } from "ai";
import { EventEmitter } from "events";
export interface UseChatTUIOptions {
    api?: string;
    id?: string;
    initialMessages?: Message[];
    onResponse?: (response: Response) => void;
    onFinish?: (message: Message) => void;
    onError?: (error: Error) => void;
    onUpdate?: () => void;
    maxRetries?: number;
    retryDelay?: number;
    tokenLimit?: number;
}
/**
 * TUI Chat Manager for blessed.js applications
 * Provides chat functionality similar to Vercel AI SDK but optimized for terminal interfaces
 */
export declare class ChatTUI extends EventEmitter {
    private options;
    private _messages;
    private _input;
    private _isLoading;
    private _error?;
    private _streaming;
    private _currentStreamingMessage;
    private _tokenCount;
    private _messageHistory;
    private _queue;
    private _connectionStatus;
    private _retryCount;
    private abortController?;
    private lastUserMessage;
    constructor(options?: UseChatTUIOptions);
    get messages(): Message[];
    get input(): string;
    get isLoading(): boolean;
    get error(): Error | undefined;
    get streaming(): boolean;
    get currentStreamingMessage(): string;
    get tokenCount(): number;
    get messageHistory(): Message[];
    get queue(): Message[];
    get queueLength(): number;
    get connectionStatus(): "connected" | "disconnected" | "connecting";
    get transcript(): string;
    setInput(value: string): void;
    submit(message?: string): Promise<void>;
    retry(): Promise<void>;
    abort(): void;
    append(message: Omit<Message, "id" | "createdAt">): void;
    reload(): void;
    stop(): void;
    clear(): void;
    private updateTokenCount;
    private calculateTokenCount;
    private notifyUpdate;
    saveTranscript(filePath: string): void;
    loadTranscript(filePath: string): void;
}
/**
 * Hook-like function for blessed.js applications
 * Returns a ChatTUI instance with the specified options
 */
export declare function useChatTUI(options?: UseChatTUIOptions): ChatTUI;
export default ChatTUI;
