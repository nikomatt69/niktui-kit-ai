"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Badge = void 0;
const BaseComponent_1 = require("./BaseComponent");
const component_validator_1 = require("../validation/component-validator");
class Badge {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        const validation = (0, component_validator_1.validateComponent)('badge', props);
        if (!validation.success) {
            console.error('Invalid badge props:', validation.errors?.issues);
            throw new Error(`Invalid badge props: ${validation.errors?.issues.map(i => i.message).join(', ')}`);
        }
        this.props = props;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            height: 1,
            width: "shrink",
            borderStyle: "none",
        }, "badge");
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        // Set content after creation
        this.el.setContent(` ${props.text} `);
    }
    // Method to set badge text
    setText(text) {
        this.props.text = text;
        this.el.setContent(` ${text} `);
        this.el.screen.render();
    }
    // Method to set badge variant
    setBadgeVariant(variant) {
        this.props.variant = variant;
        this.setVariant(variant);
    }
    // Static method to create badge with specific configuration
    static create(props) {
        return new Badge(props);
    }
}
exports.Badge = Badge;
//# sourceMappingURL=Badge.js.map