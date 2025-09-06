"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.Select = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class Select {
    constructor(props) {
        this.searchMode = false;
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.options = props.options;
        this.selectedIndex = props.selectedIndex ?? -1;
        this.filteredOptions = [...this.options];
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'select');
        // Create select list
        const el = blessed_1.default.list({
            parent: comp.el,
            items: this.renderOptions(),
            keys: props.keys ?? true,
            mouse: props.mouse ?? true,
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
            height: props.height || props.maxHeight || 10,
            label: props.label,
            border: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        });
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        this.setupEventHandlers();
        this.updateDisplay();
    }
    setupEventHandlers() {
        const { onSelect, searchable } = this.props;
        // Handle selection
        if (onSelect) {
            this.el.on('select', (_item, index) => {
                const actualIndex = this.getActualIndex(index);
                if (actualIndex >= 0 && actualIndex < this.options.length) {
                    this.selectedIndex = actualIndex;
                    onSelect(actualIndex, this.options[actualIndex]);
                    this.updateDisplay();
                }
            });
        }
        // Handle search mode if searchable
        if (searchable) {
            this.el.key(['/'], () => {
                this.enterSearchMode();
            });
            this.el.key(['escape'], () => {
                this.exitSearchMode();
            });
        }
    }
    renderOptions() {
        if (this.props.placeholder && this.selectedIndex === -1) {
            return [this.props.placeholder, ...this.filteredOptions];
        }
        return this.filteredOptions;
    }
    getActualIndex(displayIndex) {
        if (this.props.placeholder && this.selectedIndex === -1) {
            return displayIndex - 1; // Adjust for placeholder
        }
        return displayIndex;
    }
    updateDisplay() {
        this.el.setItems(this.renderOptions());
        if (this.selectedIndex >= 0) {
            const displayIndex = this.props.placeholder && this.selectedIndex === -1 ?
                this.selectedIndex + 1 : this.selectedIndex;
            this.el.select(displayIndex);
        }
        this.el.screen.render();
    }
    enterSearchMode() {
        if (!this.props.searchable)
            return;
        this.searchMode = true;
        // Note: In a real implementation, you might want to show a search input
        // For now, we'll just highlight that search mode is active
        this.el.style.border = { type: 'line', fg: this.theme.accent };
        this.el.screen.render();
    }
    exitSearchMode() {
        this.searchMode = false;
        this.el.style.border = { type: 'line', fg: this.theme.border };
        this.el.screen.render();
    }
    // Method to set options
    setOptions(options) {
        this.options = options;
        this.filteredOptions = [...options];
        this.selectedIndex = -1;
        this.updateDisplay();
    }
    // Method to add option
    addOption(option) {
        this.options.push(option);
        this.filteredOptions.push(option);
        this.updateDisplay();
    }
    // Method to remove option by index
    removeOption(index) {
        if (index >= 0 && index < this.options.length) {
            this.options.splice(index, 1);
            this.filteredOptions = [...this.options];
            // Adjust selected index
            if (this.selectedIndex === index) {
                this.selectedIndex = -1;
            }
            else if (this.selectedIndex > index) {
                this.selectedIndex--;
            }
            this.updateDisplay();
        }
    }
    // Method to set selected index
    setSelectedIndex(index) {
        if (index >= -1 && index < this.options.length) {
            this.selectedIndex = index;
            this.updateDisplay();
        }
    }
    // Method to get selected index
    getSelectedIndex() {
        return this.selectedIndex;
    }
    // Method to get selected value
    getSelectedValue() {
        if (this.selectedIndex >= 0 && this.selectedIndex < this.options.length) {
            return this.options[this.selectedIndex];
        }
        return null;
    }
    // Method to filter options
    filterOptions(filter) {
        if (!filter) {
            this.filteredOptions = [...this.options];
        }
        else {
            this.filteredOptions = this.options.filter(option => option.toLowerCase().includes(filter.toLowerCase()));
        }
        this.updateDisplay();
    }
    // Method to clear filter
    clearFilter() {
        this.filteredOptions = [...this.options];
        this.updateDisplay();
    }
    // Method to set placeholder
    setPlaceholder(placeholder) {
        this.props.placeholder = placeholder;
        this.updateDisplay();
    }
    // Method to set searchable
    setSearchable(searchable) {
        this.props.searchable = searchable;
        if (!searchable) {
            this.searchMode = false;
            this.exitSearchMode();
        }
    }
    // Method to set max height
    setMaxHeight(height) {
        this.props.maxHeight = height;
        this.el.height = height;
        this.el.screen.render();
    }
    // Method to select next option
    selectNext() {
        if (this.filteredOptions.length === 0)
            return;
        let newIndex = this.selectedIndex + 1;
        if (newIndex >= this.filteredOptions.length) {
            newIndex = 0;
        }
        const actualIndex = this.options.indexOf(this.filteredOptions[newIndex]);
        this.setSelectedIndex(actualIndex);
    }
    // Method to select previous option
    selectPrevious() {
        if (this.filteredOptions.length === 0)
            return;
        let newIndex = this.selectedIndex - 1;
        if (newIndex < 0) {
            newIndex = this.filteredOptions.length - 1;
        }
        const actualIndex = this.options.indexOf(this.filteredOptions[newIndex]);
        this.setSelectedIndex(actualIndex);
    }
    // Method to check if option is selected
    isOptionSelected(index) {
        return index === this.selectedIndex;
    }
    // Method to get option count
    getOptionCount() {
        return this.options.length;
    }
    // Method to get filtered option count
    getFilteredOptionCount() {
        return this.filteredOptions.length;
    }
    // Method to check if in search mode
    isInSearchMode() {
        return this.searchMode;
    }
    // Static method to create select with specific configuration
    static create(props) {
        return new Select(props);
    }
    // Static method to create simple select
    static simple(options, onSelect) {
        return new Select({ options, onSelect });
    }
    // Static method to create searchable select
    static searchable(options, onSelect) {
        return new Select({ options, onSelect, searchable: true });
    }
}
exports.Select = Select;
//# sourceMappingURL=Select.js.map