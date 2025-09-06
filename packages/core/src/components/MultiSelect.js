"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.MultiSelect = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class MultiSelect {
    constructor(props) {
        this.selected = new Set();
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.options = props.options;
        if (props.selectedIndices) {
            props.selectedIndices.forEach(index => this.selected.add(index));
        }
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        }, 'multi-select');
        // Create multi-select list
        const el = blessed_1.default.list({
            parent: comp.el,
            items: this.renderSelections(),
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
            height: props.height,
            label: props.label,
            border: props.borderStyle && props.borderStyle !== 'none' ? 'line' : undefined,
        });
        // Setup selection handler
        el.on('select', (_item, index) => {
            this.handleSelection(index);
        });
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
    }
    handleSelection(index) {
        if (this.selected.has(index)) {
            if (this.props.allowDeselect !== false) {
                this.selected.delete(index);
            }
        }
        else {
            if (!this.props.maxSelections || this.selected.size < this.props.maxSelections) {
                this.selected.add(index);
            }
        }
        this.renderSelections();
        this.notifyChange();
    }
    renderSelections() {
        const items = this.options.map((text, idx) => {
            const isSelected = this.selected.has(idx);
            return `${isSelected ? '[x] ' : '[ ] '}${text}`;
        });
        this.el.setItems(items);
        this.el.screen.render();
    }
    notifyChange() {
        if (this.props.onChange) {
            const selectedIndices = Array.from(this.selected).sort((a, b) => a - b);
            const selectedValues = selectedIndices.map(i => this.options[i]);
            this.props.onChange(selectedIndices, selectedValues);
        }
    }
    // Method to set options
    setOptions(options) {
        this.options = options;
        this.selected.clear();
        this.renderSelections();
    }
    // Method to add option
    addOption(option) {
        this.options.push(option);
        this.renderSelections();
    }
    // Method to remove option by index
    removeOption(index) {
        if (index >= 0 && index < this.options.length) {
            this.options.splice(index, 1);
            this.selected.delete(index);
            // Adjust selected indices after removal
            const newSelected = new Set();
            this.selected.forEach(idx => {
                if (idx < index) {
                    newSelected.add(idx);
                }
                else if (idx > index) {
                    newSelected.add(idx - 1);
                }
            });
            this.selected = newSelected;
            this.renderSelections();
            this.notifyChange();
        }
    }
    // Method to set selected indices
    setSelectedIndices(indices) {
        this.selected.clear();
        indices.forEach(index => {
            if (index >= 0 && index < this.options.length) {
                this.selected.add(index);
            }
        });
        this.renderSelections();
        this.notifyChange();
    }
    // Method to get selected indices
    getSelectedIndices() {
        return Array.from(this.selected).sort((a, b) => a - b);
    }
    // Method to get selected values
    getSelectedValues() {
        return this.getSelectedIndices().map(i => this.options[i]);
    }
    // Method to select all
    selectAll() {
        this.options.forEach((_, index) => this.selected.add(index));
        this.renderSelections();
        this.notifyChange();
    }
    // Method to deselect all
    deselectAll() {
        this.selected.clear();
        this.renderSelections();
        this.notifyChange();
    }
    // Method to toggle selection
    toggleSelection(index) {
        if (index >= 0 && index < this.options.length) {
            this.handleSelection(index);
        }
    }
    // Method to check if option is selected
    isSelected(index) {
        return this.selected.has(index);
    }
    // Method to get selection count
    getSelectionCount() {
        return this.selected.size;
    }
    // Static method to create multi-select with specific configuration
    static create(props) {
        return new MultiSelect(props);
    }
}
exports.MultiSelect = MultiSelect;
//# sourceMappingURL=MultiSelect.js.map