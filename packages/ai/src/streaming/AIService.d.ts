export type Message = {
    role: 'system' | 'user' | 'assistant';
    content: string;
};
export type ProviderClient = {
    name: 'openai' | 'anthropic' | 'ollama';
    complete(opts: {
        model: string;
        messages: Message[];
        stream?: boolean;
        abortSignal?: AbortSignal;
    }): Promise<AsyncIterable<string> | {
        text: string;
    }>;
};
export type StreamResult = {
    textStream: AsyncIterable<string>;
    abort: () => void;
};
export type AIServiceConfig = {
    provider: 'openai' | 'anthropic' | 'ollama' | 'custom';
    model: string;
    apiKey?: string;
    baseUrl?: string;
    maxTokens?: number;
    temperature?: number;
};
type Provider = {
    stream: (messages: Message[]) => Promise<AsyncIterable<string>>;
};
export declare class AIService {
    private config;
    private provider;
    private client?;
    constructor(config: AIServiceConfig, customProvider?: Provider, client?: ProviderClient);
    private resolveProvider;
    private createProviderClient;
    streamCompletion(messages: Message[]): Promise<StreamResult>;
    private truncateMessages;
}
export {};
