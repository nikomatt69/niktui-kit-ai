"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __exportStar = (this && this.__exportStar) || function(m, exports) {
    for (var p in m) if (p !== "default" && !Object.prototype.hasOwnProperty.call(exports, p)) __createBinding(exports, m, p);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.bindNav = exports.debouncedResize = exports.SelectionManager = exports.mountScreen = exports.safeRender = exports.KEY = exports.variants = exports.mergeComponentStyles = exports.getComponentTokens = exports.createVariants = exports.createResponsiveVariants = exports.createContextVariants = exports.createCompoundVariants = exports.resolveVariants = exports.resolveBlessedColor = exports.cn = exports.validateComponentProps = exports.ComponentSchemas = exports.ComponentSizeSchema = exports.ComponentVariantSchema = exports.BasePropsSchema = exports.validateWithSuggestions = exports.validateComponentStrict = exports.validateComponent = exports.componentValidator = exports.ComponentValidator = exports.COMPONENT_DEFAULTS = exports.log = exports.mapTo256Color = exports.CAP = exports.themes = exports.ensureContrast = exports.componentTokens = exports.animations = exports.shadows = exports.typography = exports.borderRadius = exports.spacing = exports.colors = exports.tokens = void 0;
// ===== CORE TYPES AND INTERFACES =====
__exportStar(require("./types/core-types"), exports);
// ===== THEME SYSTEM =====
__exportStar(require("./theming/theme-system"), exports);
__exportStar(require("./theming/theme"), exports);
// Unified token system (shadcn-style for terminal)
var design_tokens_1 = require("./theming/design-tokens");
Object.defineProperty(exports, "tokens", { enumerable: true, get: function () { return design_tokens_1.tokens; } });
Object.defineProperty(exports, "colors", { enumerable: true, get: function () { return design_tokens_1.colors; } });
Object.defineProperty(exports, "spacing", { enumerable: true, get: function () { return design_tokens_1.spacing; } });
Object.defineProperty(exports, "borderRadius", { enumerable: true, get: function () { return design_tokens_1.borderRadius; } });
Object.defineProperty(exports, "typography", { enumerable: true, get: function () { return design_tokens_1.typography; } });
Object.defineProperty(exports, "shadows", { enumerable: true, get: function () { return design_tokens_1.shadows; } });
Object.defineProperty(exports, "animations", { enumerable: true, get: function () { return design_tokens_1.animations; } });
Object.defineProperty(exports, "componentTokens", { enumerable: true, get: function () { return design_tokens_1.componentTokens; } });
Object.defineProperty(exports, "ensureContrast", { enumerable: true, get: function () { return design_tokens_1.ensureContrast; } });
Object.defineProperty(exports, "themes", { enumerable: true, get: function () { return design_tokens_1.themes; } });
Object.defineProperty(exports, "CAP", { enumerable: true, get: function () { return design_tokens_1.CAP; } });
Object.defineProperty(exports, "mapTo256Color", { enumerable: true, get: function () { return design_tokens_1.mapTo256Color; } });
Object.defineProperty(exports, "log", { enumerable: true, get: function () { return design_tokens_1.log; } });
// ===== BASE COMPONENT SYSTEM =====
__exportStar(require("./components/BaseComponent"), exports);
var BaseComponent_1 = require("./components/BaseComponent");
Object.defineProperty(exports, "COMPONENT_DEFAULTS", { enumerable: true, get: function () { return BaseComponent_1.COMPONENT_DEFAULTS; } });
// ===== TUI COMPONENTS =====
// Layout Components
__exportStar(require("./components/Box"), exports);
__exportStar(require("./components/Card"), exports);
__exportStar(require("./components/Divider"), exports);
__exportStar(require("./components/Grid"), exports);
__exportStar(require("./components/Panel"), exports);
__exportStar(require("./components/Flex"), exports);
// Interactive Components  
__exportStar(require("./components/Button"), exports);
__exportStar(require("./components/TextInput"), exports);
__exportStar(require("./components/Select"), exports);
__exportStar(require("./components/MultiSelect"), exports);
__exportStar(require("./components/Checkbox"), exports);
__exportStar(require("./components/RadioGroup"), exports);
__exportStar(require("./components/Tabs"), exports);
__exportStar(require("./components/Menu"), exports);
__exportStar(require("./components/Prompt"), exports);
// Display Components
__exportStar(require("./components/Text"), exports);
__exportStar(require("./components/Heading"), exports);
__exportStar(require("./components/Badge"), exports);
__exportStar(require("./components/StatusIndicator"), exports);
__exportStar(require("./components/Avatar"), exports);
__exportStar(require("./components/Paragraph"), exports);
// Feedback Components
__exportStar(require("./components/Spinner"), exports);
__exportStar(require("./components/ProgressBar"), exports);
__exportStar(require("./components/ProgressSpinner"), exports);
__exportStar(require("./components/ProgressDots"), exports);
__exportStar(require("./components/ProgressList"), exports);
__exportStar(require("./components/Notification"), exports);
__exportStar(require("./components/Toast"), exports);
__exportStar(require("./components/Modal"), exports);
__exportStar(require("./components/StatusBar"), exports);
// Navigation Components
__exportStar(require("./components/Breadcrumb"), exports);
__exportStar(require("./components/Stepper"), exports);
// Data Components
__exportStar(require("./components/Table"), exports);
__exportStar(require("./components/Tree"), exports);
__exportStar(require("./components/LogViewer"), exports);
// Utility Components
__exportStar(require("./components/Tooltip"), exports);
__exportStar(require("./components/HelpOverlay"), exports);
__exportStar(require("./components/Scrollable"), exports);
__exportStar(require("./components/SearchBox"), exports);
__exportStar(require("./components/KeyHint"), exports);
__exportStar(require("./components/Collapsible"), exports);
__exportStar(require("./components/Gauge"), exports);
// ===== CONFIGURATION SYSTEM =====
__exportStar(require("./config/tui-config"), exports);
// ===== VALIDATION SYSTEM =====
var component_validator_1 = require("./validation/component-validator");
Object.defineProperty(exports, "ComponentValidator", { enumerable: true, get: function () { return component_validator_1.ComponentValidator; } });
Object.defineProperty(exports, "componentValidator", { enumerable: true, get: function () { return component_validator_1.componentValidator; } });
Object.defineProperty(exports, "validateComponent", { enumerable: true, get: function () { return component_validator_1.validateComponent; } });
Object.defineProperty(exports, "validateComponentStrict", { enumerable: true, get: function () { return component_validator_1.validateComponentStrict; } });
Object.defineProperty(exports, "validateWithSuggestions", { enumerable: true, get: function () { return component_validator_1.validateWithSuggestions; } });
// Selective re-exports of Zod schemas used by other packages
var schemas_1 = require("./types/schemas");
Object.defineProperty(exports, "BasePropsSchema", { enumerable: true, get: function () { return schemas_1.BasePropsSchema; } });
Object.defineProperty(exports, "ComponentVariantSchema", { enumerable: true, get: function () { return schemas_1.ComponentVariantSchema; } });
Object.defineProperty(exports, "ComponentSizeSchema", { enumerable: true, get: function () { return schemas_1.ComponentSizeSchema; } });
// Public schema registry (single source of truth)
var component_schemas_1 = require("./types/component-schemas");
Object.defineProperty(exports, "ComponentSchemas", { enumerable: true, get: function () { return component_schemas_1.ComponentSchemas; } });
// Utility validator for ad-hoc checks (from primitive schemas file)
var schemas_2 = require("./types/schemas");
Object.defineProperty(exports, "validateComponentProps", { enumerable: true, get: function () { return schemas_2.validateComponentProps; } });
// ===== UTILITIES =====
var utils_1 = require("./lib/utils");
Object.defineProperty(exports, "cn", { enumerable: true, get: function () { return utils_1.cn; } });
Object.defineProperty(exports, "resolveBlessedColor", { enumerable: true, get: function () { return utils_1.resolveBlessedColor; } });
Object.defineProperty(exports, "resolveVariants", { enumerable: true, get: function () { return utils_1.resolveVariants; } });
var variants_1 = require("./utils/variants");
Object.defineProperty(exports, "createCompoundVariants", { enumerable: true, get: function () { return variants_1.createCompoundVariants; } });
Object.defineProperty(exports, "createContextVariants", { enumerable: true, get: function () { return variants_1.createContextVariants; } });
Object.defineProperty(exports, "createResponsiveVariants", { enumerable: true, get: function () { return variants_1.createResponsiveVariants; } });
Object.defineProperty(exports, "createVariants", { enumerable: true, get: function () { return variants_1.createVariants; } });
Object.defineProperty(exports, "getComponentTokens", { enumerable: true, get: function () { return variants_1.getComponentTokens; } });
Object.defineProperty(exports, "mergeComponentStyles", { enumerable: true, get: function () { return variants_1.mergeComponentStyles; } });
Object.defineProperty(exports, "variants", { enumerable: true, get: function () { return variants_1.variants; } });
// ===== TERMINAL INTEGRATION =====
__exportStar(require("./terminal/useTerminal"), exports);
var useTerminal_1 = require("./terminal/useTerminal");
Object.defineProperty(exports, "KEY", { enumerable: true, get: function () { return useTerminal_1.KEY; } });
Object.defineProperty(exports, "safeRender", { enumerable: true, get: function () { return useTerminal_1.safeRender; } });
Object.defineProperty(exports, "mountScreen", { enumerable: true, get: function () { return useTerminal_1.mountScreen; } });
Object.defineProperty(exports, "SelectionManager", { enumerable: true, get: function () { return useTerminal_1.SelectionManager; } });
Object.defineProperty(exports, "debouncedResize", { enumerable: true, get: function () { return useTerminal_1.debouncedResize; } });
Object.defineProperty(exports, "bindNav", { enumerable: true, get: function () { return useTerminal_1.bindNav; } });
//# sourceMappingURL=index.js.map