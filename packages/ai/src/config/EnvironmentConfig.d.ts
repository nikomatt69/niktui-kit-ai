import type { AIServiceConfig } from '../streaming/AIService';
export type EnvironmentVariables = {
    OPENAI_API_KEY?: string;
    OPENAI_BASE_URL?: string;
    OPENAI_MODEL?: string;
    ANTHROPIC_API_KEY?: string;
    ANTHROPIC_BASE_URL?: string;
    ANTHROPIC_MODEL?: string;
    OLLAMA_BASE_URL?: string;
    OLLAMA_MODEL?: string;
    TUI_AI_TIMEOUT_MS?: string;
    TUI_AI_MAX_RETRIES?: string;
    TUI_AI_DEBUG?: string;
    TUI_AI_DEFAULT_PROVIDER?: string;
};
export type ProviderConfigValidation = {
    isValid: boolean;
    provider: string;
    errors: string[];
    warnings: string[];
};
export declare class EnvironmentConfig {
    private env;
    constructor(customEnv?: Partial<EnvironmentVariables>);
    getOpenAIConfig(): AIServiceConfig | null;
    getAnthropicConfig(): AIServiceConfig | null;
    getOllamaConfig(): AIServiceConfig;
    getAllAvailableConfigs(): AIServiceConfig[];
    getDefaultConfig(): AIServiceConfig | null;
    validateProviderConfig(provider: 'openai' | 'anthropic' | 'ollama'): ProviderConfigValidation;
    validateAllConfigs(): ProviderConfigValidation[];
    getDiagnostics(): {
        configuredProviders: string[];
        missingEnvVars: string[];
        recommendedEnvVars: string[];
        debugMode: boolean;
        timeout: number;
        maxRetries: number;
    };
    private isValidUrl;
    static checkRequiredEnvVars(requiredVars: string[]): {
        missing: string[];
        present: string[];
    };
    static generateEnvTemplate(): string;
}
