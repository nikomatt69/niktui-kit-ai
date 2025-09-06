"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Breadcrumb = void 0;
const BaseComponent_1 = require("./BaseComponent");
const component_validator_1 = require("../validation/component-validator");
class Breadcrumb {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        const validation = (0, component_validator_1.validateComponent)('breadcrumb', props);
        if (!validation.success) {
            console.error('Invalid breadcrumb props:', validation.errors?.issues);
            throw new Error(`Invalid breadcrumb props: ${validation.errors?.issues.map(i => i.message).join(', ')}`);
        }
        this.props = props;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: "none",
            height: 1,
        }, "breadcrumb");
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.renderItems();
    }
    renderItems() {
        const separator = this.props.separator || " › ";
        const text = (this.props.items || []).map(i => i.label).join(separator);
        this.el.setContent(text);
        this.el.screen.render();
    }
    setItems(items) {
        this.props.items = items;
        this.renderItems();
    }
    addItem(item) {
        this.props.items.push(item);
        this.renderItems();
    }
    removeLastItem() {
        this.props.items.pop();
        this.renderItems();
    }
    clear() {
        this.props.items = [];
        this.renderItems();
    }
    // Static method to create breadcrumb with specific configuration
    static create(props) {
        return new Breadcrumb(props);
    }
}
exports.Breadcrumb = Breadcrumb;
//# sourceMappingURL=Breadcrumb.js.map