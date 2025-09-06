"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SearchBox = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class SearchBox {
    constructor(props) {
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            width: props.width || '100%',
            height: props.height || 3,
            borderStyle: 'line',
            label: ' Search ',
        }, 'search-box');
        this.searchContainer = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            this.el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        this.createSearchInput();
    }
    createSearchInput() {
        const { placeholder, value, searchIcon = '🔍', clearable = true } = this.props;
        // Create search icon
        if (searchIcon) {
            blessed_1.default.text({
                parent: this.searchContainer,
                content: searchIcon,
                top: 1,
                left: 2,
                style: { fg: this.theme.foreground },
            });
        }
        // Create input field
        const inputLeft = searchIcon ? 4 : 2;
        this.el = blessed_1.default.textbox({
            parent: this.searchContainer,
            top: 1,
            left: inputLeft,
            right: clearable ? 8 : 2,
            height: 1,
            // Default to false to prevent duplicate key handling
            inputOnFocus: this.props.inputOnFocus ?? false,
            border: { type: 'line' },
            value: value || '',
            placeholder: placeholder || 'Search...',
            style: {
                bg: this.theme.background,
                fg: this.theme.foreground,
                border: { fg: this.theme.border },
            },
        });
        // Create clear button if clearable
        if (clearable) {
            const clearButton = blessed_1.default.button({
                parent: this.searchContainer,
                content: '✕',
                top: 1,
                right: 2,
                width: 3,
                height: 1,
                style: {
                    bg: this.theme.muted,
                    fg: this.theme.foreground,
                },
            });
            clearButton.on('press', () => {
                this.clear();
            });
        }
        this.setupEventHandlers();
    }
    setupEventHandlers() {
        const { onChange, onSearch } = this.props;
        // Handle input changes
        if (onChange) {
            this.el.on('input', () => {
                const value = this.getValue();
                onChange(value);
            });
        }
        // Handle search (enter key)
        if (onSearch) {
            // Use Blessed's submit event; avoid duplicating with keypress
            this.el.on('submit', () => {
                const value = this.getValue();
                onSearch(value);
            });
        }
    }
    // Method to get current search value
    getValue() {
        return this.el.getValue() || '';
    }
    // Method to set search value
    setValue(value) {
        this.props.value = value;
        this.el.setValue(value);
        this.el.screen.render();
    }
    // Method to clear search
    clear() {
        this.setValue('');
        this.el.focus();
    }
    // Method to set placeholder
    setPlaceholder(placeholder) {
        this.props.placeholder = placeholder;
        // Note: Blessed TextboxElement doesn't have a 'placeholder' property
        // Placeholder is handled through the initial value
        this.el.screen.render();
    }
    // Method to focus search box
    focus() {
        this.el.focus();
    }
    // Method to blur search box
    blur() {
        // Note: Blessed TextboxElement doesn't have a 'blur' method
        // Focus management is handled differently in Blessed
    }
    // Method to set search icon
    setSearchIcon(icon) {
        this.props.searchIcon = icon;
        // Note: Would need to recreate the search container to update icon
        // For now, just store the new value
    }
    // Method to set clearable
    setClearable(clearable) {
        this.props.clearable = clearable;
        // Note: Would need to recreate the search container to update clear button
        // For now, just store the new value
    }
    // Method to trigger search
    search() {
        const value = this.getValue();
        if (this.props.onSearch) {
            this.props.onSearch(value);
        }
    }
    // Method to check if search box is empty
    isEmpty() {
        return this.getValue().trim() === '';
    }
    // Method to get search box dimensions
    getDimensions() {
        return {
            width: this.el.width,
            height: this.el.height,
        };
    }
    // Method to set search box dimensions
    setDimensions(width, height) {
        this.props.width = width;
        this.props.height = height;
        this.searchContainer.width = width;
        this.searchContainer.height = height;
        this.el.screen.render();
    }
    // Method to show search box
    show() {
        this.searchContainer.show();
        this.el.screen.render();
    }
    // Method to hide search box
    hide() {
        this.searchContainer.hide();
        this.el.screen.render();
    }
    // Static method to create search box with specific configuration
    static create(props) {
        return new SearchBox(props);
    }
    // Static method to create simple search box
    static simple(placeholder, onSearch) {
        return new SearchBox({ placeholder, onSearch });
    }
    // Static method to create search box with icon
    static withIcon(icon, placeholder, onSearch) {
        return new SearchBox({ searchIcon: icon, placeholder, onSearch });
    }
}
exports.SearchBox = SearchBox;
//# sourceMappingURL=SearchBox.js.map