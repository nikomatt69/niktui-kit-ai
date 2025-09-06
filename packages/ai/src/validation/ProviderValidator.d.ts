import type { AIServiceConfig } from '../streaming/AIService';
export type ValidationResult = {
    isValid: boolean;
    provider: string;
    error?: string;
    latency?: number;
    model?: string;
};
export type ValidationOptions = {
    timeout?: number;
    testMessage?: string;
    skipConnectivityTest?: boolean;
};
export declare class ProviderValidator {
    private defaultTestMessage;
    validateProvider(config: AIServiceConfig, options?: ValidationOptions): Promise<ValidationResult>;
    validateAllProviders(configs: AIServiceConfig[], options?: ValidationOptions): Promise<ValidationResult[]>;
    validateStreamingProvider(config: AIServiceConfig, options?: ValidationOptions): Promise<ValidationResult & {
        streamChunks?: number;
    }>;
    private createProviderClient;
    isProviderHealthy(config: AIServiceConfig): Promise<boolean>;
    getProviderLatency(config: AIServiceConfig): Promise<number | null>;
}
