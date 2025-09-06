"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AIService = void 0;
// Configurable stop sequences
const STOP_SEQUENCES = ['</tool>', '</function>', '<|end|>', '<|stop|>', '<|im_end|>'];
class AIService {
    constructor(config, customProvider, client) {
        this.config = config;
        this.provider = customProvider || this.resolveProvider(config);
        this.client = client;
    }
    resolveProvider(config) {
        // Create provider client that implements the unified interface
        const client = this.createProviderClient(config);
        if (client) {
            this.client = client;
            // Return legacy wrapper for backward compatibility
            return {
                async stream(messages) {
                    const result = await client.complete({
                        model: config.model,
                        messages,
                        stream: true,
                    });
                    if (typeof result === 'object' && 'text' in result) {
                        // Non-streaming result, convert to async generator
                        return (async function* () { yield result.text; })();
                    }
                    return result;
                }
            };
        }
        // Fallback for unknown providers
        return { async stream() { async function* gen() { yield ''; } return gen(); } };
    }
    createProviderClient(config) {
        try {
            if (config.provider === 'openai') {
                const { OpenAIProvider } = require('@tui-kit-ai/providers');
                return new OpenAIProvider(config.apiKey, config.model, config.baseUrl);
            }
            if (config.provider === 'anthropic') {
                const { AnthropicProvider } = require('@tui-kit-ai/providers');
                return new AnthropicProvider(config.apiKey, config.model, config.baseUrl);
            }
            if (config.provider === 'ollama') {
                const { OllamaProvider } = require('@tui-kit-ai/providers');
                return new OllamaProvider(config.baseUrl, config.model);
            }
        }
        catch (error) {
            if (process.env.TUI_AI_DEBUG === '1') {
                console.log(`[AIService] Failed to create provider client for ${config.provider}:`, error);
            }
        }
        return null;
    }
    // Robust streaming with backpressure and abort support
    async streamCompletion(messages) {
        const ac = new AbortController();
        // Token budget guardrail
        const maxTokens = this.config.maxTokens || 4000;
        const truncatedMessages = this.truncateMessages(messages, maxTokens);
        if (process.env.TUI_AI_DEBUG === '1') {
            console.log(`[TUI-AI] Streaming with ${truncatedMessages.length} messages, max tokens: ${maxTokens}`);
        }
        let baseStream;
        if (this.client) {
            // Use unified client interface
            const result = await this.client.complete({
                model: this.config.model,
                messages: truncatedMessages,
                stream: true,
                abortSignal: ac.signal,
            });
            if (typeof result === 'object' && 'text' in result) {
                baseStream = (async function* () { yield result.text; }());
            }
            else {
                baseStream = result;
            }
        }
        else {
            // Use legacy provider
            baseStream = await this.provider.stream(truncatedMessages);
        }
        // Backpressure implementation
        const q = [];
        let waiting = false;
        const MAX_QUEUE = 64;
        const iterator = (async function* () {
            try {
                for await (const chunk of baseStream) {
                    if (ac.signal.aborted)
                        break;
                    if (q.length < MAX_QUEUE) {
                        q.push(chunk);
                    }
                    if (!waiting) {
                        waiting = true;
                        await Promise.resolve(); // Yield to event loop
                        while (q.length) {
                            yield q.shift();
                        }
                        waiting = false;
                    }
                }
            }
            catch (error) {
                if (!ac.signal.aborted) {
                    console.error('[TUI-AI] Streaming error:', error);
                }
            }
        })();
        return {
            textStream: iterator,
            abort: () => ac.abort(),
        };
    }
    // Token budget management with sliding window
    truncateMessages(messages, maxTokens) {
        // Simple character-based truncation (in real implementation, use proper tokenizer)
        const charPerToken = 4; // Rough estimate
        const maxChars = maxTokens * charPerToken;
        let totalChars = 0;
        const result = [];
        // Keep system message and recent messages
        for (let i = messages.length - 1; i >= 0; i--) {
            const msg = messages[i];
            const msgChars = msg.content.length;
            if (totalChars + msgChars > maxChars && result.length > 0) {
                break;
            }
            result.unshift(msg);
            totalChars += msgChars;
        }
        return result;
    }
}
exports.AIService = AIService;
//# sourceMappingURL=AIService.js.map