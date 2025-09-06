"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ComponentSchemas = exports.PanelSchema = exports.CardSchema = exports.DividerSchema = exports.MenuSchema = exports.BreadcrumbSchema = exports.TabsSchema = exports.ToastSchema = exports.TooltipSchema = exports.ModalSchema = exports.ListSchema = exports.TreeSchema = exports.TableSchema = exports.StatusIndicatorSchema = exports.BadgeSchema = exports.SpinnerSchema = exports.ProgressBarSchema = exports.RadioGroupSchema = exports.CheckboxSchema = exports.SelectSchema = exports.TextareaSchema = exports.TextInputSchema = exports.ButtonSchema = exports.AvatarSchema = exports.ParagraphSchema = exports.HeadingSchema = exports.TextSchema = exports.StackSchema = exports.GridSchema = exports.FlexSchema = exports.BoxSchema = void 0;
const zod_1 = require("zod");
const schemas_1 = require("./schemas");
// ===== LAYOUT COMPONENTS =====
// Box Component Schema
exports.BoxSchema = schemas_1.BasePropsSchema.extend({
    content: zod_1.z.string().optional(),
    label: zod_1.z.string().optional(),
    scrollable: zod_1.z.boolean().optional(),
    alwaysScroll: zod_1.z.boolean().optional(),
    scrollableOptions: zod_1.z
        .object({
        scrollbar: zod_1.z
            .object({
            ch: zod_1.z.string().optional(),
            style: zod_1.z.record(zod_1.z.string(), zod_1.z.any()).optional(),
        })
            .optional(),
    })
        .optional(),
});
// Flex Component Schema
exports.FlexSchema = schemas_1.BasePropsSchema.extend({
    direction: zod_1.z
        .enum(["row", "column", "row-reverse", "column-reverse"])
        .optional(),
    wrap: zod_1.z.boolean().optional(),
    justify: zod_1.z
        .enum(["start", "end", "center", "between", "around", "evenly"])
        .optional(),
    align: zod_1.z.enum(["start", "end", "center", "baseline", "stretch"]).optional(),
    gap: zod_1.z.number().optional(),
    children: zod_1.z.array(zod_1.z.any()).optional(), // Component instances
});
// Grid Component Schema
exports.GridSchema = schemas_1.BasePropsSchema.extend({
    columns: zod_1.z.number().optional(),
    rows: zod_1.z.number().optional(),
    gap: zod_1.z.number().optional(),
    children: zod_1.z.array(zod_1.z.any()).optional(),
    autoFit: zod_1.z.boolean().optional(),
    autoFill: zod_1.z.boolean().optional(),
});
// Stack Component Schema
exports.StackSchema = schemas_1.BasePropsSchema.extend({
    direction: zod_1.z.enum(["vertical", "horizontal"]).optional(),
    spacing: zod_1.z.number().optional(),
    align: zod_1.z.enum(["start", "center", "end", "stretch"]).optional(),
    justify: zod_1.z.enum(["start", "center", "end", "between", "around"]).optional(),
    children: zod_1.z.array(zod_1.z.any()).optional(),
});
// ===== DISPLAY COMPONENTS =====
// Text Component Schema
exports.TextSchema = schemas_1.BasePropsSchema.extend({
    content: zod_1.z.string().optional(),
    align: zod_1.z.enum(["left", "center", "right"]).optional(),
    wrap: zod_1.z.boolean().optional(),
    shrink: zod_1.z.boolean().optional(),
    bold: zod_1.z.boolean().optional(),
    italic: zod_1.z.boolean().optional(),
    underline: zod_1.z.boolean().optional(),
    blink: zod_1.z.boolean().optional(),
});
// Heading Component Schema
exports.HeadingSchema = schemas_1.BasePropsSchema.extend({
    text: zod_1.z.string().optional(),
    level: zod_1.z.enum(["1", "2", "3", "4", "5", "6"]).optional(),
    align: zod_1.z.enum(["left", "center", "right"]).optional(),
    color: zod_1.z.string().optional(),
    bold: zod_1.z.boolean().optional(),
});
// Paragraph Component Schema
exports.ParagraphSchema = schemas_1.BasePropsSchema.extend({
    text: zod_1.z.string().optional(),
    align: zod_1.z.enum(["left", "center", "right", "justify"]).optional(),
    lineHeight: zod_1.z.number().optional(),
    indent: zod_1.z.number().optional(),
    wrap: zod_1.z.boolean().optional(),
});
// Avatar Component Schema
exports.AvatarSchema = schemas_1.BasePropsSchema.extend({
    initials: zod_1.z.string(),
    size: zod_1.z.enum(["sm", "md", "lg"]).optional(),
});
// ===== INTERACTIVE COMPONENTS =====
// Button Component Schema
exports.ButtonSchema = schemas_1.BasePropsSchema.extend({
    text: zod_1.z.string().optional(),
    onClick: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    disabled: zod_1.z.boolean().optional(),
    loading: zod_1.z.boolean().optional(),
    loadingText: zod_1.z.string().optional(),
    icon: zod_1.z.string().optional(),
    iconPosition: zod_1.z.enum(["left", "right"]).optional(),
    fullWidth: zod_1.z.boolean().optional(),
    pressed: zod_1.z.boolean().optional(),
    hover: zod_1.z.boolean().optional(),
});
// TextInput Component Schema
exports.TextInputSchema = schemas_1.BasePropsSchema.extend({
    value: zod_1.z.string().optional(),
    placeholder: zod_1.z.string().optional(),
    password: zod_1.z.boolean().optional(),
    multiline: zod_1.z.boolean().optional(),
    maxLength: zod_1.z.number().optional(),
    minLength: zod_1.z.number().optional(),
    required: zod_1.z.boolean().optional(),
    pattern: zod_1.z.string().optional(),
    onChange: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onSubmit: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onFocus: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    onBlur: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    onKeyPress: zod_1.z
        .function()
        .args(zod_1.z.string(), zod_1.z.any())
        .returns(zod_1.z.void())
        .optional(),
});
// Textarea Component Schema
exports.TextareaSchema = schemas_1.BasePropsSchema.extend({
    value: zod_1.z.string().optional(),
    placeholder: zod_1.z.string().optional(),
    rows: zod_1.z.number().optional(),
    cols: zod_1.z.number().optional(),
    maxLength: zod_1.z.number().optional(),
    minLength: zod_1.z.number().optional(),
    readonly: zod_1.z.boolean().optional(),
    resize: zod_1.z.enum(["none", "both", "horizontal", "vertical"]).optional(),
    onChange: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onFocus: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    onBlur: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
});
// Select Component Schema
exports.SelectSchema = schemas_1.BasePropsSchema.extend({
    options: zod_1.z.union([
        zod_1.z.array(zod_1.z.string()),
        zod_1.z.array(zod_1.z.object({
            value: zod_1.z.string(),
            label: zod_1.z.string(),
            disabled: zod_1.z.boolean().optional(),
        })),
    ]),
    value: zod_1.z.string().optional(),
    placeholder: zod_1.z.string().optional(),
    multiple: zod_1.z.boolean().optional(),
    searchable: zod_1.z.boolean().optional(),
    clearable: zod_1.z.boolean().optional(),
    onChange: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onFocus: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    onBlur: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
});
// Checkbox Component Schema
exports.CheckboxSchema = schemas_1.BasePropsSchema.extend({
    checked: zod_1.z.boolean().optional(),
    label: zod_1.z.string().optional(),
    disabled: zod_1.z.boolean().optional(),
    indeterminate: zod_1.z.boolean().optional(),
    onChange: zod_1.z.function().args(zod_1.z.boolean()).returns(zod_1.z.void()).optional(),
});
// RadioGroup Component Schema
exports.RadioGroupSchema = schemas_1.BasePropsSchema.extend({
    options: zod_1.z.array(zod_1.z.object({
        value: zod_1.z.string(),
        label: zod_1.z.string(),
        disabled: zod_1.z.boolean().optional(),
    })),
    value: zod_1.z.string().optional(),
    name: zod_1.z.string().optional(),
    onChange: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
});
// ===== FEEDBACK COMPONENTS =====
// ProgressBar Component Schema
exports.ProgressBarSchema = schemas_1.BasePropsSchema.extend({
    value: zod_1.z.number().min(0).max(100),
    max: zod_1.z.number().optional(),
    min: zod_1.z.number().optional(),
    label: zod_1.z.string().optional(),
    showPercentage: zod_1.z.boolean().optional(),
    animated: zod_1.z.boolean().optional(),
    striped: zod_1.z.boolean().optional(),
    color: zod_1.z.string().optional(),
    size: zod_1.z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
});
// Spinner Component Schema
exports.SpinnerSchema = schemas_1.BasePropsSchema.extend({
    type: zod_1.z.enum(["dots", "bars", "spinner", "pulse", "ring"]).optional(),
    speed: zod_1.z.number().optional(),
    text: zod_1.z.string().optional(),
    size: zod_1.z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
    color: zod_1.z.string().optional(),
});
// Badge Component Schema
exports.BadgeSchema = schemas_1.BasePropsSchema.extend({
    text: zod_1.z.string(),
    variant: schemas_1.ComponentVariantSchema.optional(),
    size: schemas_1.ComponentSizeSchema.optional(),
    color: zod_1.z.string().optional(),
    rounded: zod_1.z.boolean().optional(),
    dot: zod_1.z.boolean().optional(),
});
// StatusIndicator Component Schema
exports.StatusIndicatorSchema = schemas_1.BasePropsSchema.extend({
    status: zod_1.z.enum(["idle", "running", "success", "warning", "error"]),
    text: zod_1.z.string().optional(),
    animated: zod_1.z.boolean().optional(),
    size: zod_1.z.enum(["xs", "sm", "md", "lg", "xl"]).optional(),
});
// ===== DATA DISPLAY COMPONENTS =====
// Table Component Schema
exports.TableSchema = schemas_1.BasePropsSchema.extend({
    headers: zod_1.z.array(zod_1.z.string()),
    rows: zod_1.z.array(zod_1.z.array(zod_1.z.union([zod_1.z.string(), zod_1.z.number()]))),
    sortable: zod_1.z.boolean().optional(),
    selectable: zod_1.z.boolean().optional(),
    pagination: zod_1.z.boolean().optional(),
    pageSize: zod_1.z.number().optional(),
    currentPage: zod_1.z.number().optional(),
    onRowSelect: zod_1.z.function().args(zod_1.z.number()).returns(zod_1.z.void()).optional(),
    onSort: zod_1.z
        .function()
        .args(zod_1.z.string(), zod_1.z.enum(["asc", "desc"]))
        .returns(zod_1.z.void())
        .optional(),
    onPageChange: zod_1.z.function().args(zod_1.z.number()).returns(zod_1.z.void()).optional(),
});
// Tree Component Schema
exports.TreeSchema = schemas_1.BasePropsSchema.extend({
    data: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        label: zod_1.z.string(),
        children: zod_1.z.array(zod_1.z.any()).optional(),
        expanded: zod_1.z.boolean().optional(),
        selected: zod_1.z.boolean().optional(),
        disabled: zod_1.z.boolean().optional(),
    })),
    selectable: zod_1.z.boolean().optional(),
    multiSelect: zod_1.z.boolean().optional(),
    expandable: zod_1.z.boolean().optional(),
    onNodeSelect: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onNodeExpand: zod_1.z
        .function()
        .args(zod_1.z.string(), zod_1.z.boolean())
        .returns(zod_1.z.void())
        .optional(),
});
// List Component Schema
exports.ListSchema = schemas_1.BasePropsSchema.extend({
    items: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        label: zod_1.z.string(),
        value: zod_1.z.any().optional(),
        disabled: zod_1.z.boolean().optional(),
        selected: zod_1.z.boolean().optional(),
    })),
    selectable: zod_1.z.boolean().optional(),
    multiSelect: zod_1.z.boolean().optional(),
    searchable: zod_1.z.boolean().optional(),
    onItemSelect: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
    onItemClick: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
});
// ===== OVERLAY COMPONENTS =====
// Modal Component Schema
exports.ModalSchema = schemas_1.BasePropsSchema.extend({
    title: zod_1.z.string(),
    content: zod_1.z.string().optional(),
    show: zod_1.z.boolean().optional(),
    closable: zod_1.z.boolean().optional(),
    backdrop: zod_1.z.boolean().optional(),
    size: zod_1.z.enum(["sm", "md", "lg", "xl", "full"]).optional(),
    onClose: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    onConfirm: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    onCancel: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
});
// Tooltip Component Schema
exports.TooltipSchema = schemas_1.BasePropsSchema.extend({
    content: zod_1.z.string(),
    position: zod_1.z.enum(["top", "bottom", "left", "right"]).optional(),
    show: zod_1.z.boolean().optional(),
    delay: zod_1.z.number().optional(),
    duration: zod_1.z.number().optional(),
    arrow: zod_1.z.boolean().optional(),
    theme: zod_1.z.enum(["light", "dark"]).optional(),
});
// Toast Component Schema
exports.ToastSchema = schemas_1.BasePropsSchema.extend({
    message: zod_1.z.string(),
    type: zod_1.z.enum(["success", "error", "warning", "info"]).optional(),
    duration: zod_1.z.number().optional(),
    closable: zod_1.z.boolean().optional(),
    position: zod_1.z
        .enum([
        "top",
        "bottom",
        "top-left",
        "top-right",
        "bottom-left",
        "bottom-right",
    ])
        .optional(),
    onClose: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
});
// ===== NAVIGATION COMPONENTS =====
// Tabs Component Schema
exports.TabsSchema = schemas_1.BasePropsSchema.extend({
    tabs: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        label: zod_1.z.string(),
        content: zod_1.z.any().optional(),
        disabled: zod_1.z.boolean().optional(),
    })),
    activeTab: zod_1.z.string().optional(),
    orientation: zod_1.z.enum(["horizontal", "vertical"]).optional(),
    onTabChange: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
});
// Breadcrumb Component Schema
exports.BreadcrumbSchema = schemas_1.BasePropsSchema.extend({
    items: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        label: zod_1.z.string(),
        href: zod_1.z.string().optional(),
        disabled: zod_1.z.boolean().optional(),
    })),
    separator: zod_1.z.string().optional(),
    onItemClick: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
});
// Menu Component Schema
exports.MenuSchema = schemas_1.BasePropsSchema.extend({
    items: zod_1.z.array(zod_1.z.object({
        id: zod_1.z.string(),
        label: zod_1.z.string(),
        icon: zod_1.z.string().optional(),
        disabled: zod_1.z.boolean().optional(),
        children: zod_1.z.array(zod_1.z.any()).optional(),
        action: zod_1.z.function().args().returns(zod_1.z.void()).optional(),
    })),
    orientation: zod_1.z.enum(["horizontal", "vertical"]).optional(),
    onItemClick: zod_1.z.function().args(zod_1.z.string()).returns(zod_1.z.void()).optional(),
});
// ===== UTILITY COMPONENTS =====
// Divider Component Schema
exports.DividerSchema = schemas_1.BasePropsSchema.extend({
    orientation: zod_1.z.enum(["horizontal", "vertical"]).optional(),
    text: zod_1.z.string().optional(),
    color: zod_1.z.string().optional(),
    style: zod_1.z.enum(["solid", "dashed", "dotted"]).optional(),
});
// Card Component Schema
exports.CardSchema = schemas_1.BasePropsSchema.extend({
    title: zod_1.z.string().optional(),
    subtitle: zod_1.z.string().optional(),
    content: zod_1.z.string().optional(),
    footer: zod_1.z.string().optional(),
    header: zod_1.z.any().optional(),
    actions: zod_1.z.array(zod_1.z.any()).optional(),
    hoverable: zod_1.z.boolean().optional(),
    selectable: zod_1.z.boolean().optional(),
    selected: zod_1.z.boolean().optional(),
    onSelect: zod_1.z.function().args(zod_1.z.boolean()).returns(zod_1.z.void()).optional(),
});
// Panel Component Schema
exports.PanelSchema = schemas_1.BasePropsSchema.extend({
    title: zod_1.z.string().optional(),
    collapsible: zod_1.z.boolean().optional(),
    collapsed: zod_1.z.boolean().optional(),
    content: zod_1.z.any().optional(),
    onToggle: zod_1.z.function().args(zod_1.z.boolean()).returns(zod_1.z.void()).optional(),
});
// Export all component schemas
exports.ComponentSchemas = {
    // Layout
    box: exports.BoxSchema,
    flex: exports.FlexSchema,
    grid: exports.GridSchema,
    stack: exports.StackSchema,
    // Display
    text: exports.TextSchema,
    heading: exports.HeadingSchema,
    paragraph: exports.ParagraphSchema,
    avatar: exports.AvatarSchema,
    // Interactive
    button: exports.ButtonSchema,
    textInput: exports.TextInputSchema,
    textarea: exports.TextareaSchema,
    select: exports.SelectSchema,
    checkbox: exports.CheckboxSchema,
    radioGroup: exports.RadioGroupSchema,
    // Feedback
    progressBar: exports.ProgressBarSchema,
    spinner: exports.SpinnerSchema,
    badge: exports.BadgeSchema,
    statusIndicator: exports.StatusIndicatorSchema,
    // Data Display
    table: exports.TableSchema,
    tree: exports.TreeSchema,
    list: exports.ListSchema,
    // Overlay
    modal: exports.ModalSchema,
    tooltip: exports.TooltipSchema,
    toast: exports.ToastSchema,
    // Navigation
    tabs: exports.TabsSchema,
    breadcrumb: exports.BreadcrumbSchema,
    menu: exports.MenuSchema,
    // Utility
    divider: exports.DividerSchema,
    card: exports.CardSchema,
    panel: exports.PanelSchema,
};
//# sourceMappingURL=component-schemas.js.map