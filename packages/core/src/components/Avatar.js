"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Avatar = void 0;
const BaseComponent_1 = require("./BaseComponent");
const component_validator_1 = require("../validation/component-validator");
class Avatar {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        // Validate props using Zod schema
        const validation = (0, component_validator_1.validateComponent)('avatar', props);
        if (!validation.success) {
            console.error('Invalid avatar props:', validation.errors?.issues);
            throw new Error(`Invalid avatar props: ${validation.errors?.issues.map(i => i.message).join(', ')}`);
        }
        this.props = props;
        const size = props.size || "md";
        const dimensions = size === "sm"
            ? { width: 3, height: 2 }
            : size === "lg"
                ? { width: 7, height: 4 }
                : { width: 5, height: 3 };
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            ...dimensions,
            borderStyle: "line",
        }, "avatar");
        // Set content after creation
        this.el = comp.el;
        this.el.setContent(` ${props.initials} `);
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
    }
    // Method to set avatar initials
    setInitials(initials) {
        this.props.initials = initials;
        this.el.setContent(` ${initials} `);
        this.el.screen.render();
    }
    // Method to set avatar size
    setAvatarSize(size) {
        this.props.size = size;
        const dimensions = size === "sm"
            ? { width: 3, height: 2 }
            : size === "lg"
                ? { width: 7, height: 4 }
                : { width: 5, height: 3 };
        this.el.width = dimensions.width;
        this.el.height = dimensions.height;
        this.el.screen.render();
    }
    // Static method to create avatar with specific configuration
    static create(props) {
        return new Avatar(props);
    }
}
exports.Avatar = Avatar;
//# sourceMappingURL=Avatar.js.map