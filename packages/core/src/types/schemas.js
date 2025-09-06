"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.BaseSchemas = exports.StepperPropsSchema = exports.StepSchema = exports.ListPropsSchema = exports.FormPropsSchema = exports.FormFieldSchema = exports.ModalPropsSchema = exports.TablePropsSchema = exports.TableColumnSchema = exports.SpinnerPropsSchema = exports.BadgePropsSchema = exports.ProgressBarPropsSchema = exports.HeadingPropsSchema = exports.InputPropsSchema = exports.ValidationResultSchema = exports.TextPropsSchema = exports.BoxPropsSchema = exports.ButtonPropsSchema = exports.BasePropsSchema = exports.AccessibilityPropsSchema = exports.AriaRoleSchema = exports.EventPropsSchema = exports.MouseEventSchema = exports.KeyboardEventSchema = exports.VoidEventHandlerSchema = exports.ComponentStateSchema = exports.ComponentSizeSchema = exports.ComponentVariantSchema = exports.StylePropsSchema = exports.AnimationTypeSchema = exports.TextStyleSchema = exports.BorderStyleSchema = exports.ColorSchema = exports.TokenColorReferenceSchema = exports.TerminalColorSchema = exports.PaddingSchema = exports.PositionSchema = exports.TerminalUnitSchema = void 0;
exports.validateComponentProps = validateComponentProps;
const zod_1 = require("zod");
// ===== PRIMITIVE SCHEMAS =====
/**
 * Terminal measurement units
 */
exports.TerminalUnitSchema = zod_1.z.union([
    zod_1.z.number(),
    zod_1.z.string().regex(/^\d+%$/, "Percentage must be in format '50%'"),
    zod_1.z.enum(['center', 'left', 'right', 'top', 'bottom'])
]);
/**
 * Position schema for terminal components
 */
exports.PositionSchema = zod_1.z.object({
    top: exports.TerminalUnitSchema.optional(),
    left: exports.TerminalUnitSchema.optional(),
    right: exports.TerminalUnitSchema.optional(),
    bottom: exports.TerminalUnitSchema.optional(),
    width: exports.TerminalUnitSchema.optional(),
    height: exports.TerminalUnitSchema.optional(),
}).strict();
/**
 * Padding configuration schema
 */
exports.PaddingSchema = zod_1.z.union([
    zod_1.z.number().min(0, "Padding must be non-negative"),
    zod_1.z.tuple([zod_1.z.number().min(0), zod_1.z.number().min(0)]).describe("Tuple: [vertical, horizontal]"),
    zod_1.z.tuple([zod_1.z.number().min(0), zod_1.z.number().min(0), zod_1.z.number().min(0), zod_1.z.number().min(0)])
        .describe("Tuple: [top, right, bottom, left]"),
    zod_1.z.object({
        top: zod_1.z.number().min(0).optional(),
        right: zod_1.z.number().min(0).optional(),
        bottom: zod_1.z.number().min(0).optional(),
        left: zod_1.z.number().min(0).optional(),
    }).strict()
]).optional();
/**
 * Terminal color schema with full type safety
 */
exports.TerminalColorSchema = zod_1.z.union([
    // Standard terminal colors
    zod_1.z.enum([
        'black', 'red', 'green', 'yellow', 'blue', 'magenta', 'cyan', 'white',
        'brightblack', 'brightred', 'brightgreen', 'brightyellow',
        'brightblue', 'brightmagenta', 'brightcyan', 'brightwhite',
        'grey', 'gray'
    ]),
    // Hex colors
    zod_1.z.string().regex(/^#[0-9A-Fa-f]{6}$/, "Hex color must be in format '#RRGGBB'"),
    zod_1.z.string().regex(/^#[0-9A-Fa-f]{3}$/, "Short hex color must be in format '#RGB'"),
    // RGB colors  
    zod_1.z.string().regex(/^rgb\(\s*\d{1,3}\s*,\s*\d{1,3}\s*,\s*\d{1,3}\s*\)$/, "RGB must be in format 'rgb(r,g,b)'"),
    // 256-color palette
    zod_1.z.number().min(0).max(255).describe("256-color palette index")
]);
/**
 * Design token color reference schema
 */
exports.TokenColorReferenceSchema = zod_1.z.union([
    zod_1.z.string().regex(/^[a-zA-Z][a-zA-Z0-9]*\.[a-zA-Z][a-zA-Z0-9]*$/, "Token reference: 'namespace.token'"),
    zod_1.z.string().regex(/^[a-zA-Z][a-zA-Z0-9]*\.[a-zA-Z][a-zA-Z0-9]*\.[a-zA-Z0-9]+$/, "Token reference: 'namespace.token.variant'")
]);
/**
 * Combined color schema
 */
exports.ColorSchema = zod_1.z.union([
    exports.TerminalColorSchema,
    exports.TokenColorReferenceSchema
]);
/**
 * Border style schema with enhanced type safety
 */
exports.BorderStyleSchema = zod_1.z.union([
    zod_1.z.enum(['line', 'bg', 'none']),
    zod_1.z.object({
        type: zod_1.z.enum(['line', 'bg']),
        fg: exports.ColorSchema.optional()
    }).strict()
]).optional();
/**
 * Text style schema
 */
exports.TextStyleSchema = zod_1.z.object({
    bold: zod_1.z.boolean().optional(),
    underline: zod_1.z.boolean().optional(),
    blink: zod_1.z.boolean().optional(),
    inverse: zod_1.z.boolean().optional(),
    invisible: zod_1.z.boolean().optional()
}).strict().optional();
/**
 * Animation type schema
 */
exports.AnimationTypeSchema = zod_1.z.enum([
    'none', 'fade', 'slide', 'bounce', 'pulse', 'spin'
]).optional();
/**
 * Style properties schema
 */
exports.StylePropsSchema = zod_1.z.object({
    bg: exports.ColorSchema.optional(),
    fg: exports.ColorSchema.optional(),
    border: exports.BorderStyleSchema,
    borderColor: exports.ColorSchema.optional(),
    // allow borderStyle helper prop used across components (mapped internally)
    borderStyle: zod_1.z.enum(['line', 'double', 'round', 'bold', 'classic', 'none']).optional(),
    style: exports.TextStyleSchema,
    animation: exports.AnimationTypeSchema,
}).strict();
// ===== COMPONENT VARIANT SCHEMAS =====
/**
 * Component variant schema with comprehensive variants
 */
exports.ComponentVariantSchema = zod_1.z.enum([
    "default",
    "primary",
    "secondary",
    "destructive",
    "outline",
    "ghost",
    "link",
    "success",
    "warning",
    "error",
    "info"
]);
/**
 * Component size schema
 */
exports.ComponentSizeSchema = zod_1.z.enum(["xs", "sm", "md", "lg", "xl"]);
/**
 * Component state schema
 */
exports.ComponentStateSchema = zod_1.z.enum([
    "default",
    "hover",
    "focus",
    "active",
    "disabled",
    "loading",
    "selected"
]);
// ===== EVENT HANDLER SCHEMAS =====
/**
 * Event handler schema for functions with no parameters
 */
exports.VoidEventHandlerSchema = zod_1.z.function().args().returns(zod_1.z.void()).optional();
/**
 * Keyboard event schema
 */
exports.KeyboardEventSchema = zod_1.z.object({
    key: zod_1.z.string(),
    sequence: zod_1.z.string(),
    ctrl: zod_1.z.boolean().optional(),
    shift: zod_1.z.boolean().optional(),
    alt: zod_1.z.boolean().optional()
}).strict();
/**
 * Mouse event schema
 */
exports.MouseEventSchema = zod_1.z.object({
    button: zod_1.z.string(),
    action: zod_1.z.string(),
    x: zod_1.z.number(),
    y: zod_1.z.number()
}).strict();
/**
 * Event properties schema
 */
exports.EventPropsSchema = zod_1.z.object({
    onClick: exports.VoidEventHandlerSchema,
    onFocus: exports.VoidEventHandlerSchema,
    onBlur: exports.VoidEventHandlerSchema,
    onKeypress: zod_1.z.function().args(exports.KeyboardEventSchema).returns(zod_1.z.void()).optional(),
    onMouse: zod_1.z.function().args(exports.MouseEventSchema).returns(zod_1.z.void()).optional()
}).strict().optional();
// ===== ACCESSIBILITY SCHEMAS =====
/**
 * ARIA role schema for terminal components
 */
exports.AriaRoleSchema = zod_1.z.enum([
    'button', 'textbox', 'checkbox', 'radio', 'listbox', 'option',
    'menu', 'menuitem', 'dialog', 'alert', 'status', 'progressbar', 'slider'
]).optional();
/**
 * Accessibility properties schema
 */
exports.AccessibilityPropsSchema = zod_1.z.object({
    role: exports.AriaRoleSchema,
    label: zod_1.z.string().optional(),
    description: zod_1.z.string().optional(),
    keyboardShortcut: zod_1.z.string().optional()
}).strict().optional();
// ===== BASE COMPONENT SCHEMA =====
/**
 * Base component props schema - foundation for all components
 */
exports.BasePropsSchema = exports.StylePropsSchema.extend({
    // Core blessed.js properties
    parent: zod_1.z.any().optional(), // blessed.Widgets.Node - can't be more specific due to circular deps
    // Identification
    className: zod_1.z.string().optional(),
    id: zod_1.z.string().optional(),
    // Layout and positioning  
    padding: exports.PaddingSchema,
    margin: exports.PaddingSchema, // reuse padding schema structure
    // Component system properties
    variant: exports.ComponentVariantSchema.optional(),
    size: exports.ComponentSizeSchema.optional(),
    // Behavior
    disabled: zod_1.z.boolean().optional(),
    hidden: zod_1.z.boolean().optional(),
    focusable: zod_1.z.boolean().default(true),
    scrollable: zod_1.z.boolean().default(false),
    // Advanced properties
    theme: zod_1.z.any().optional(), // Partial<ThemeConfig> - will be refined later
    responsive: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
    // Legacy blessed.js integration
    keys: zod_1.z.boolean().optional(),
    mouse: zod_1.z.boolean().optional(),
    blessedProps: zod_1.z.object({
        style: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional()
    }).strict().optional()
}).merge(exports.PositionSchema).strict();
// ===== COMPONENT-SPECIFIC SCHEMAS =====
/**
 * Button component props schema
 */
exports.ButtonPropsSchema = exports.BasePropsSchema.extend({
    // Content
    text: zod_1.z.string().min(1, "Button text cannot be empty"),
    children: zod_1.z.string().optional(),
    // Button type
    type: zod_1.z.enum(['button', 'submit', 'reset']).default('button'),
    // Loading state
    loading: zod_1.z.boolean().default(false),
    loadingText: zod_1.z.string().optional(),
    // Icons
    leftIcon: zod_1.z.string().optional(),
    rightIcon: zod_1.z.string().optional(),
    // Events
    onClick: exports.VoidEventHandlerSchema,
    onPress: exports.VoidEventHandlerSchema
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Box component props schema - foundational container
 */
exports.BoxPropsSchema = exports.BasePropsSchema.extend({
    content: zod_1.z.string().optional(),
    children: zod_1.z.array(zod_1.z.any()).optional(), // Child components
    label: zod_1.z.string().optional()
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Text component props schema
 */
exports.TextPropsSchema = exports.BasePropsSchema.extend({
    content: zod_1.z.string().min(1, "Text content cannot be empty"),
    align: zod_1.z.enum(['left', 'center', 'right']).default('left'),
    wrap: zod_1.z.boolean().default(false),
    selectable: zod_1.z.boolean().default(false),
    tags: zod_1.z.boolean().default(false) // blessed tags support
}).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Validation result schema
 */
exports.ValidationResultSchema = zod_1.z.object({
    isValid: zod_1.z.boolean(),
    errors: zod_1.z.array(zod_1.z.string())
}).strict();
/**
 * Input component props schema
 */
exports.InputPropsSchema = exports.BasePropsSchema.extend({
    // Value management
    value: zod_1.z.string().optional(),
    defaultValue: zod_1.z.string().optional(),
    placeholder: zod_1.z.string().optional(),
    // Input behavior
    password: zod_1.z.boolean().default(false),
    multiline: zod_1.z.boolean().default(false),
    rows: zod_1.z.number().min(1).optional(),
    maxLength: zod_1.z.number().min(1).optional(),
    readonly: zod_1.z.boolean().default(false),
    // Events
    onChange: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onSubmit: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    // Validation
    validate: zod_1.z.function().args(zod_1.z.string()).returns(exports.ValidationResultSchema).optional()
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Heading component props schema
 */
exports.HeadingPropsSchema = exports.BasePropsSchema.extend({
    text: zod_1.z.string().min(1, "Heading text cannot be empty"),
    level: zod_1.z.enum(['1', '2', '3', '4', '5', '6']).default('1'),
    align: zod_1.z.enum(['left', 'center', 'right']).default('left')
}).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Progress bar component props schema
 */
exports.ProgressBarPropsSchema = exports.BasePropsSchema.extend({
    value: zod_1.z.number().min(0).max(100),
    max: zod_1.z.number().min(1).default(100),
    label: zod_1.z.string().optional(),
    showPercentage: zod_1.z.boolean().default(false),
    animated: zod_1.z.boolean().default(false),
    orientation: zod_1.z.enum(['horizontal', 'vertical']).default('horizontal')
}).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Badge component props schema
 */
exports.BadgePropsSchema = exports.BasePropsSchema.extend({
    text: zod_1.z.string().min(1, "Badge text cannot be empty"),
    dot: zod_1.z.boolean().default(false), // Show as dot badge
    count: zod_1.z.number().min(0).optional() // Show count instead of text
}).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Spinner component props schema
 */
exports.SpinnerPropsSchema = exports.BasePropsSchema.extend({
    type: zod_1.z.enum(['dots', 'bars', 'spinner', 'pulse', 'bounce']).default('spinner'),
    speed: zod_1.z.number().min(0.1).max(10).default(1),
    text: zod_1.z.string().optional(),
    color: exports.ColorSchema.optional()
}).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Table column definition schema
 */
exports.TableColumnSchema = zod_1.z.object({
    key: zod_1.z.string(),
    title: zod_1.z.string(),
    width: exports.TerminalUnitSchema.optional(),
    align: zod_1.z.enum(['left', 'center', 'right']).default('left'),
    sortable: zod_1.z.boolean().default(false)
}).strict();
/**
 * Table component props schema
 */
exports.TablePropsSchema = exports.BasePropsSchema.extend({
    columns: zod_1.z.array(exports.TableColumnSchema).min(1, "Table must have at least one column"),
    data: zod_1.z.array(zod_1.z.record(zod_1.z.string(), zod_1.z.any())).default([]),
    sortable: zod_1.z.boolean().default(false),
    selectable: zod_1.z.boolean().default(false),
    multiSelect: zod_1.z.boolean().default(false),
    selectedRows: zod_1.z.array(zod_1.z.number()).default([]),
    onRowSelect: zod_1.z.function().args(zod_1.z.object({ row: zod_1.z.any(), index: zod_1.z.number() })).returns(zod_1.z.void()).optional(),
    onSort: zod_1.z.function().args(zod_1.z.object({ column: zod_1.z.string(), direction: zod_1.z.enum(['asc', 'desc']) })).returns(zod_1.z.void()).optional()
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Modal component props schema
 */
exports.ModalPropsSchema = exports.BasePropsSchema.extend({
    title: zod_1.z.string().min(1, "Modal title cannot be empty"),
    content: zod_1.z.string().optional(),
    show: zod_1.z.boolean().default(false),
    closable: zod_1.z.boolean().default(true),
    maskClosable: zod_1.z.boolean().default(true),
    keyboard: zod_1.z.boolean().default(true), // Close on Escape
    centered: zod_1.z.boolean().default(true),
    onClose: exports.VoidEventHandlerSchema,
    onConfirm: exports.VoidEventHandlerSchema,
    onCancel: exports.VoidEventHandlerSchema
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Form field schema
 */
exports.FormFieldSchema = zod_1.z.object({
    name: zod_1.z.string().min(1, "Field name cannot be empty"),
    label: zod_1.z.string().optional(),
    type: zod_1.z.enum(['text', 'number', 'email', 'password', 'textarea', 'select', 'checkbox', 'radio']),
    required: zod_1.z.boolean().default(false),
    placeholder: zod_1.z.string().optional(),
    defaultValue: zod_1.z.any().optional(),
    options: zod_1.z.array(zod_1.z.object({
        label: zod_1.z.string(),
        value: zod_1.z.any()
    }).strict()).optional(), // for select/radio
    validate: zod_1.z.function().args(zod_1.z.any()).returns(exports.ValidationResultSchema).optional()
}).strict();
/**
 * Form component props schema
 */
exports.FormPropsSchema = exports.BasePropsSchema.extend({
    fields: zod_1.z.array(exports.FormFieldSchema).min(1, "Form must have at least one field"),
    layout: zod_1.z.enum(['vertical', 'horizontal', 'inline']).default('vertical'),
    submitText: zod_1.z.string().default('Submit'),
    cancelText: zod_1.z.string().default('Cancel'),
    showCancel: zod_1.z.boolean().default(true),
    onSubmit: zod_1.z.function().args(zod_1.z.record(zod_1.z.string(), zod_1.z.any())).returns(zod_1.z.void()).optional(),
    onCancel: exports.VoidEventHandlerSchema,
    onFieldChange: zod_1.z.function().args(zod_1.z.object({ name: zod_1.z.string(), value: zod_1.z.any() })).returns(zod_1.z.void()).optional()
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * List component props schema
 */
exports.ListPropsSchema = exports.BasePropsSchema.extend({
    items: zod_1.z.array(zod_1.z.any()).default([]),
    selectedIndex: zod_1.z.number().min(0).optional(),
    multiSelect: zod_1.z.boolean().default(false),
    selectedIndices: zod_1.z.array(zod_1.z.number().min(0)).default([]),
    search: zod_1.z.boolean().default(false),
    searchPlaceholder: zod_1.z.string().default('Search...'),
    emptyText: zod_1.z.string().default('No items'),
    renderItem: zod_1.z.function().args(zod_1.z.any(), zod_1.z.number(), zod_1.z.boolean()).returns(zod_1.z.string()).optional(),
    onSelect: zod_1.z.function().args(zod_1.z.object({ item: zod_1.z.any(), index: zod_1.z.number() })).returns(zod_1.z.void()).optional(),
    onSelectionChange: zod_1.z.function().args(zod_1.z.object({ items: zod_1.z.array(zod_1.z.any()), indices: zod_1.z.array(zod_1.z.number()) })).returns(zod_1.z.void()).optional()
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
/**
 * Stepper step schema
 */
exports.StepSchema = zod_1.z.object({
    label: zod_1.z.string().min(1, "Step label cannot be empty"),
    description: zod_1.z.string().optional(),
    icon: zod_1.z.string().optional(),
    completed: zod_1.z.boolean().default(false)
}).strict();
/**
 * Stepper component props schema
 */
exports.StepperPropsSchema = exports.BasePropsSchema.extend({
    steps: zod_1.z.array(exports.StepSchema).min(1, "Stepper must have at least one step"),
    activeIndex: zod_1.z.number().min(0).default(0),
    orientation: zod_1.z.enum(['horizontal', 'vertical']).default('vertical'),
    showDescriptions: zod_1.z.boolean().default(false),
    clickable: zod_1.z.boolean().default(false),
    onStepClick: zod_1.z.function().args(zod_1.z.number()).returns(zod_1.z.void()).optional()
}).merge(exports.EventPropsSchema.unwrap()).merge(exports.AccessibilityPropsSchema.unwrap()).strict();
// ===== SCHEMA REGISTRY =====
/**
 * Complete registry of all component schemas
 */
// NOTE: This registry has been renamed to avoid conflicts with the public
// registry used by the validator (see types/component-schemas.ts).
// Keep this as an internal/primitive registry if needed by utilities.
exports.BaseSchemas = {
    base: exports.BasePropsSchema,
    button: exports.ButtonPropsSchema,
    box: exports.BoxPropsSchema,
    text: exports.TextPropsSchema,
    input: exports.InputPropsSchema,
    heading: exports.HeadingPropsSchema,
    progressBar: exports.ProgressBarPropsSchema,
    badge: exports.BadgePropsSchema,
    spinner: exports.SpinnerPropsSchema,
    table: exports.TablePropsSchema,
    modal: exports.ModalPropsSchema,
    form: exports.FormPropsSchema,
    list: exports.ListPropsSchema,
    stepper: exports.StepperPropsSchema
};
/**
 * Utility function for schema validation with proper typing
 */
function validateComponentProps(schemaName, props) {
    const schema = exports.BaseSchemas[schemaName];
    const result = schema.safeParse(props);
    if (result.success) {
        return { success: true, data: result.data };
    }
    else {
        return { success: false, errors: result.error };
    }
}
//# sourceMappingURL=schemas.js.map