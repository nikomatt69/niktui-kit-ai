"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.StatusBar = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class StatusBar {
    constructor(props) {
        this.itemElements = [];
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
            borderStyle: 'none',
            height: 1,
        }, 'status-bar');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.renderItems();
    }
    renderItems() {
        // Clear existing item elements
        this.itemElements.forEach(el => el.destroy());
        this.itemElements = [];
        const { separator = '  |  ', showIcons = false, itemSpacing = 2 } = this.props;
        let currentLeft = 0;
        this.items.forEach((item, index) => {
            let content = '';
            if (showIcons && item.icon) {
                content += `${item.icon} `;
            }
            content += item.text;
            const itemElement = blessed_1.default.text({
                parent: this.el,
                content,
                top: 0,
                left: currentLeft,
                height: 1,
                style: {
                    fg: item.color || this.theme.foreground,
                },
            });
            // Make item clickable if specified
            if (item.clickable && item.onClick) {
                itemElement.enableMouse();
                itemElement.on('click', item.onClick);
                // Add hover effect
                itemElement.on('mouseover', () => {
                    itemElement.style.fg = this.theme.accent;
                    this.el.screen.render();
                });
                itemElement.on('mouseout', () => {
                    itemElement.style.fg = item.color || this.theme.foreground;
                    this.el.screen.render();
                });
            }
            this.itemElements.push(itemElement);
            currentLeft += content.length + separator.length;
        });
        this.el.screen.render();
    }
    // Method to set status bar items
    setItems(items) {
        this.items = items;
        this.renderItems();
    }
    // Method to add item
    addItem(item) {
        this.items.push(item);
        this.renderItems();
    }
    // Method to remove item by index
    removeItem(index) {
        if (index >= 0 && index < this.items.length) {
            this.items.splice(index, 1);
            this.renderItems();
        }
    }
    // Method to update item
    updateItem(index, item) {
        if (index >= 0 && index < this.items.length) {
            this.items[index] = item;
            this.renderItems();
        }
    }
    // Method to set item text
    setItemText(index, text) {
        if (index >= 0 && index < this.items.length) {
            this.items[index].text = text;
            this.renderItems();
        }
    }
    // Method to set item color
    setItemColor(index, color) {
        if (index >= 0 && index < this.items.length) {
            this.items[index].color = color;
            const itemEl = this.itemElements[index];
            if (itemEl) {
                itemEl.style = itemEl.style || {};
                itemEl.style.fg = color;
                this.el.screen.render();
            }
            else {
                // If element not present yet, fallback to full render
                this.renderItems();
            }
        }
    }
    // Method to set item icon
    setItemIcon(index, icon) {
        if (index >= 0 && index < this.items.length) {
            this.items[index].icon = icon;
            this.renderItems();
        }
    }
    // Method to set item clickable
    setItemClickable(index, clickable, onClick) {
        if (index >= 0 && index < this.items.length) {
            this.items[index].clickable = clickable;
            if (onClick) {
                this.items[index].onClick = onClick;
            }
            this.renderItems();
        }
    }
    // Method to set separator
    setSeparator(separator) {
        this.props.separator = separator;
        this.renderItems();
    }
    // Method to set show icons
    setShowIcons(show) {
        this.props.showIcons = show;
        this.renderItems();
    }
    // Method to set item spacing
    setItemSpacing(spacing) {
        this.props.itemSpacing = spacing;
        this.renderItems();
    }
    // Method to clear all items
    clearItems() {
        this.items = [];
        this.renderItems();
    }
    // Method to get item count
    getItemCount() {
        return this.items.length;
    }
    // Method to get item by index
    getItem(index) {
        return this.items[index];
    }
    // Method to get all items
    getAllItems() {
        return [...this.items];
    }
    // Method to find item by text
    findItemByText(text) {
        return this.items.find(item => item.text === text);
    }
    // Method to get status bar width
    getStatusBarWidth() {
        return this.el.width;
    }
    // Method to set status bar width
    setStatusBarWidth(width) {
        this.el.width = width;
        this.renderItems();
    }
    // Static method to create status bar with specific configuration
    static create(props) {
        return new StatusBar(props);
    }
    // Static method to create simple status bar
    static simple(items) {
        const statusItems = items.map(text => ({ text }));
        return new StatusBar({ items: statusItems });
    }
    // Static method to create status bar with icons
    static withIcons(items) {
        return new StatusBar({ items, showIcons: true });
    }
}
exports.StatusBar = StatusBar;
//# sourceMappingURL=StatusBar.js.map