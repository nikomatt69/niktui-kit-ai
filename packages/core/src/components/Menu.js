"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Menu = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Menu {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.items = props.items;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'menu');
        // Create menu list
        const el = blessed_1.default.list({
            parent: comp.el,
            items: this.renderMenuItems(),
            keys: true,
            mouse: true,
            interactive: true,
            style: {
                selected: { bg: comp.theme.accent, fg: comp.theme.background },
                item: { fg: comp.theme.foreground },
            },
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: props.width,
            height: props.height,
            label: props.label,
            border: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        });
        // Setup event handlers
        el.on('select', (_item, index) => {
            const item = this.items[index];
            if (item && !item.disabled) {
                item.onSelect?.();
                props.onSelect?.(index, item);
            }
        });
        // Set initial selection
        if (props.selectedIndex !== undefined && props.selectedIndex >= 0 && props.selectedIndex < this.items.length) {
            el.select(props.selectedIndex);
        }
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
    }
    renderMenuItems() {
        return this.items.map((item, index) => {
            let label = item.label;
            if (item.disabled) {
                label = `[${label}]`;
            }
            if (item.shortcut) {
                label += ` (${item.shortcut})`;
            }
            return label;
        });
    }
    // Method to set menu items
    setItems(items) {
        this.items = items;
        this.el.setItems(this.renderMenuItems());
        this.el.screen.render();
    }
    // Method to add item
    addItem(item) {
        this.items.push(item);
        this.el.setItems(this.renderMenuItems());
        this.el.screen.render();
    }
    // Method to remove item by index
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
            this.el.setItems(this.renderMenuItems());
            this.el.screen.render();
        }
    }
    // Method to update item
    updateItem(index, item) {
        if (index >= 0 && index < this.items.length) {
            this.items[index] = item;
            this.el.setItems(this.renderMenuItems());
            this.el.screen.render();
        }
    }
    // Method to select item
    selectItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.el.select(index);
            this.el.screen.render();
        }
    }
    // Method to get selected index
    getSelectedIndex() {
        return this.el.selected || 0;
    }
    // Method to get selected item
    getSelectedItem() {
        const index = this.getSelectedIndex();
        return this.items[index];
    }
    // Method to enable/disable item
    setItemDisabled(index, disabled) {
        if (index >= 0 && index < this.items.length) {
            this.items[index].disabled = disabled;
            this.el.setItems(this.renderMenuItems());
            this.el.screen.render();
        }
    }
    // Method to clear all items
    clearItems() {
        this.items = [];
        this.el.setItems([]);
        this.el.screen.render();
    }
    // Static method to create menu with specific configuration
    static create(props) {
        return new Menu(props);
    }
}
exports.Menu = Menu;
//# sourceMappingURL=Menu.js.map