"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Panel = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Panel {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.collapsed = props.collapsed ?? false;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle || 'line',
            label: props.title || props.label,
        }, 'panel');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.setupPanelStructure();
    }
    setupPanelStructure() {
        const { title, collapsible, headerHeight = 3 } = this.props;
        if (title || collapsible) {
            // Create header
            this.headerBox = blessed_1.default.box({
                parent: this.el,
                top: 0,
                left: 0,
                right: 0,
                height: headerHeight,
                border: { type: 'line' },
                style: {
                    bg: this.theme.background,
                    fg: this.theme.foreground,
                },
            });
            if (title) {
                blessed_1.default.text({
                    parent: this.headerBox,
                    content: title,
                    top: 1,
                    left: 2,
                    style: { fg: this.theme.foreground, bold: true },
                });
            }
            // Create content area below header
            this.contentBox = blessed_1.default.box({
                parent: this.el,
                top: headerHeight,
                left: 0,
                right: 0,
                bottom: 0,
                style: {
                    bg: this.theme.background,
                    fg: this.theme.foreground,
                },
            });
            // Setup collapse functionality
            if (collapsible) {
                this.el.key(['space', 'enter'], () => this.toggleCollapse());
                this.updateCollapsedState();
            }
        }
    }
    updateCollapsedState() {
        if (this.contentBox) {
            this.contentBox.hidden = this.collapsed;
            if (this.collapsed) {
                this.el.height = (this.props.headerHeight || 3) + 2; // Header + border
            }
            else {
                this.el.height = this.props.height || 10;
            }
            this.el.screen.render();
        }
    }
    // Method to set panel title
    setTitle(title) {
        this.props.title = title;
        this.el.setLabel(title);
        if (this.headerBox && this.headerBox.children?.[0]) {
            const titleText = this.headerBox.children[0];
            titleText.setContent(title);
            this.el.screen.render();
        }
    }
    // Method to toggle collapse
    toggleCollapse() {
        if (this.props.collapsible) {
            this.collapsed = !this.collapsed;
            this.updateCollapsedState();
        }
    }
    // Method to set collapsed state
    setCollapsed(collapsed) {
        if (this.props.collapsible) {
            this.collapsed = collapsed;
            this.updateCollapsedState();
        }
    }
    // Method to check if collapsed
    isCollapsed() {
        return this.collapsed;
    }
    // Method to get content area
    getContentArea() {
        return this.contentBox;
    }
    // Method to get header area
    getHeaderArea() {
        return this.headerBox;
    }
    // Method to set header height
    setHeaderHeight(height) {
        this.props.headerHeight = height;
        if (this.headerBox) {
            this.headerBox.height = height;
            if (this.contentBox) {
                this.contentBox.top = height;
            }
            this.updateCollapsedState();
        }
    }
    // Method to make panel collapsible
    setCollapsible(collapsible) {
        this.props.collapsible = collapsible;
        if (collapsible && !this.headerBox) {
            this.setupPanelStructure();
        }
    }
    // Static method to create panel with specific configuration
    static create(props) {
        return new Panel(props);
    }
}
exports.Panel = Panel;
//# sourceMappingURL=Panel.js.map