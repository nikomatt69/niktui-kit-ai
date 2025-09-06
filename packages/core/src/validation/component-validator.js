"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.validateWithSuggestions = exports.validateComponentStrict = exports.validateComponent = exports.componentValidator = exports.ComponentValidator = void 0;
const zod_1 = require("zod");
const component_schemas_1 = require("../types/component-schemas");
// Component validator class
class ComponentValidator {
    constructor() {
        this.schemas = component_schemas_1.ComponentSchemas;
    }
    // Singleton pattern
    static getInstance() {
        if (!ComponentValidator.instance) {
            ComponentValidator.instance = new ComponentValidator();
        }
        return ComponentValidator.instance;
    }
    // Validate component props using the appropriate schema
    validateComponent(componentName, props) {
        try {
            const schema = this.schemas[componentName];
            if (!schema) {
                return {
                    success: false,
                    errors: null,
                    warnings: [`Unknown component: ${componentName}`],
                    data: props,
                };
            }
            // Validate props
            const validatedData = schema.parse(props);
            return {
                success: true,
                errors: null,
                warnings: [],
                data: validatedData,
            };
        }
        catch (error) {
            if (error instanceof zod_1.z.ZodError) {
                return {
                    success: false,
                    errors: error,
                    warnings: [],
                    data: props,
                };
            }
            return {
                success: false,
                errors: null,
                warnings: [`Validation error: ${error}`],
                data: props,
            };
        }
    }
    // Validate component props with warnings for unknown properties
    validateComponentStrict(componentName, props) {
        const result = this.validateComponent(componentName, props);
        if (result.success) {
            const warnings = this.checkUnknownProperties(componentName, props);
            return {
                ...result,
                warnings: [...result.warnings, ...warnings],
            };
        }
        return result;
    }
    // Check for unknown properties that might indicate typos or deprecated props
    checkUnknownProperties(componentName, props) {
        const warnings = [];
        const schema = this.schemas[componentName];
        if (!schema)
            return warnings;
        // Get all valid property names from the schema
        const validProps = this.getSchemaProperties(schema);
        // Check for unknown properties
        Object.keys(props).forEach((prop) => {
            if (!validProps.includes(prop)) {
                warnings.push(`Unknown property '${prop}' for component '${componentName}'`);
            }
        });
        return warnings;
    }
    // Extract property names from a Zod schema
    getSchemaProperties(schema) {
        try {
            const shape = schema._def?.shape;
            if (shape) {
                return Object.keys(shape);
            }
            return [];
        }
        catch {
            return [];
        }
    }
    // Validate multiple components at once
    validateComponents(components) {
        return components.map((component) => this.validateComponent(component.name, component.props));
    }
    // Get validation schema for a specific component
    getSchema(componentName) {
        return this.schemas[componentName];
    }
    // Check if a component has a specific property
    hasProperty(componentName, propertyName) {
        const schema = this.schemas[componentName];
        if (!schema)
            return false;
        const properties = this.getSchemaProperties(schema);
        return properties.includes(propertyName);
    }
    // Get all available component names
    getAvailableComponents() {
        return Object.keys(this.schemas);
    }
    // Validate component props and provide suggestions for common mistakes
    validateWithSuggestions(componentName, props) {
        const result = this.validateComponent(componentName, props);
        const suggestions = [];
        if (!result.success && result.errors) {
            // Provide helpful suggestions based on validation errors
            result.errors.issues.forEach((issue) => {
                switch (issue.code) {
                    case "invalid_type":
                        if (issue.received === "undefined") {
                            suggestions.push(`Property '${issue.path.join(".")}' is required`);
                        }
                        else {
                            suggestions.push(`Property '${issue.path.join(".")}' should be of type ${issue.expected}`);
                        }
                        break;
                    case "invalid_string":
                        if (issue.validation === "regex") {
                            suggestions.push(`Property '${issue.path.join(".")}' has invalid format`);
                        }
                        break;
                    case "too_small":
                        suggestions.push(`Property '${issue.path.join(".")}' is too small (minimum: ${issue.minimum})`);
                        break;
                    case "too_big":
                        suggestions.push(`Property '${issue.path.join(".")}' is too big (maximum: ${issue.maximum})`);
                        break;
                    case "invalid_enum_value":
                        suggestions.push(`Property '${issue.path.join(".")}' must be one of: ${issue.options.join(", ")}`);
                        break;
                }
            });
        }
        return {
            ...result,
            suggestions,
        };
    }
}
exports.ComponentValidator = ComponentValidator;
// Export singleton instance
exports.componentValidator = ComponentValidator.getInstance();
// Export convenience functions
const validateComponent = (componentName, props) => exports.componentValidator.validateComponent(componentName, props);
exports.validateComponent = validateComponent;
const validateComponentStrict = (componentName, props) => exports.componentValidator.validateComponentStrict(componentName, props);
exports.validateComponentStrict = validateComponentStrict;
const validateWithSuggestions = (componentName, props) => exports.componentValidator.validateWithSuggestions(componentName, props);
exports.validateWithSuggestions = validateWithSuggestions;
//# sourceMappingURL=component-validator.js.map