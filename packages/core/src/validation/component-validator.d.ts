import { z } from "zod";
import { ComponentSchemas } from "../types/component-schemas";
export type ValidationResult = {
    success: boolean;
    errors: z.ZodError | null;
    warnings: string[];
    data: any;
};
export declare class ComponentValidator {
    private static instance;
    private schemas;
    private constructor();
    static getInstance(): ComponentValidator;
    validateComponent<T extends keyof typeof ComponentSchemas>(componentName: T, props: any): ValidationResult;
    validateComponentStrict<T extends keyof typeof ComponentSchemas>(componentName: T, props: any): ValidationResult;
    private checkUnknownProperties;
    private getSchemaProperties;
    validateComponents(components: Array<{
        name: string;
        props: any;
    }>): ValidationResult[];
    getSchema<T extends keyof typeof ComponentSchemas>(componentName: T): z.ZodSchema;
    hasProperty<T extends keyof typeof ComponentSchemas>(componentName: T, propertyName: string): boolean;
    getAvailableComponents(): string[];
    validateWithSuggestions<T extends keyof typeof ComponentSchemas>(componentName: T, props: any): ValidationResult & {
        suggestions: string[];
    };
}
export declare const componentValidator: ComponentValidator;
export declare const validateComponent: <T extends keyof typeof ComponentSchemas>(componentName: T, props: any) => ValidationResult;
export declare const validateComponentStrict: <T extends keyof typeof ComponentSchemas>(componentName: T, props: any) => ValidationResult;
export declare const validateWithSuggestions: <T extends keyof typeof ComponentSchemas>(componentName: T, props: any) => ValidationResult & {
    suggestions: string[];
};
//# sourceMappingURL=component-validator.d.ts.map