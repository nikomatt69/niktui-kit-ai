"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RadioGroup = void 0;
const blessed_1 = __importDefault(require("blessed"));
const BaseComponent_1 = require("./BaseComponent");
class RadioGroup {
    constructor(props) {
        this.buttons = [];
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.options = props.options;
        this.selectedIndex = props.value ?? -1;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'none',
        }, 'radio-group');
        // Create radio set
        const el = blessed_1.default.radioset({
            parent: comp.el,
            style: { fg: comp.theme.foreground },
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            width: props.width,
            height: props.height,
            label: props.label,
        });
        this.el = el;
        this.theme = comp.theme;
        this.destroy = () => {
            el.destroy();
            comp.destroy();
        };
        this.baseComponent = comp;
        this.createRadioButtons();
    }
    createRadioButtons() {
        const { orientation = 'vertical', spacing = 1 } = this.props;
        // Clear existing buttons
        this.buttons.forEach(btn => btn.destroy());
        this.buttons = [];
        this.options.forEach((opt, i) => {
            const rb = blessed_1.default.radiobutton({
                parent: this.el,
                content: opt,
                checked: i === this.selectedIndex,
                style: { fg: this.theme.foreground },
            });
            // Position buttons based on orientation
            if (orientation === 'horizontal') {
                rb.top = 0;
                rb.left = i * (opt.length + spacing + 3); // +3 for radio button
            }
            else {
                rb.top = i * (1 + spacing);
                rb.left = 0;
            }
            // Setup event handler
            rb.on('check', () => {
                this.handleSelection(i, opt);
            });
            this.buttons.push(rb);
        });
    }
    handleSelection(index, value) {
        // Uncheck all other buttons
        this.buttons.forEach((btn, i) => {
            if (i !== index) {
                btn.checked = false;
            }
        });
        this.selectedIndex = index;
        if (this.props.onChange) {
            this.props.onChange(index, value);
        }
    }
    // Method to set options
    setOptions(options) {
        this.options = options;
        this.selectedIndex = -1;
        this.createRadioButtons();
        this.el.screen.render();
    }
    // Method to add option
    addOption(option) {
        this.options.push(option);
        this.createRadioButtons();
        this.el.screen.render();
    }
    // Method to remove option by index
    removeOption(index) {
        if (index >= 0 && index < this.options.length) {
            this.options.splice(index, 1);
            // Adjust selected index
            if (this.selectedIndex === index) {
                this.selectedIndex = -1;
            }
            else if (this.selectedIndex > index) {
                this.selectedIndex--;
            }
            this.createRadioButtons();
            this.el.screen.render();
        }
    }
    // Method to set selected value
    setValue(index) {
        if (index >= 0 && index < this.options.length) {
            this.selectedIndex = index;
            this.buttons.forEach((btn, i) => {
                btn.checked = i === index;
            });
            this.el.screen.render();
        }
    }
    // Method to get selected value
    getValue() {
        if (this.selectedIndex >= 0 && this.selectedIndex < this.options.length) {
            return {
                index: this.selectedIndex,
                value: this.options[this.selectedIndex],
            };
        }
        return null;
    }
    // Method to get selected index
    getSelectedIndex() {
        return this.selectedIndex;
    }
    // Method to get selected text
    getSelectedText() {
        if (this.selectedIndex >= 0 && this.selectedIndex < this.options.length) {
            return this.options[this.selectedIndex];
        }
        return null;
    }
    // Method to set orientation
    setOrientation(orientation) {
        this.props.orientation = orientation;
        this.createRadioButtons();
        this.el.screen.render();
    }
    // Method to set spacing
    setSpacing(spacing) {
        this.props.spacing = spacing;
        this.createRadioButtons();
        this.el.screen.render();
    }
    // Method to enable/disable option
    setOptionDisabled(index, disabled) {
        if (index >= 0 && index < this.buttons.length) {
            this.buttons[index].style.fg = disabled ? 'gray' : this.theme.foreground;
            this.el.screen.render();
        }
    }
    // Method to clear selection
    clearSelection() {
        this.selectedIndex = -1;
        this.buttons.forEach(btn => {
            btn.checked = false;
        });
        this.el.screen.render();
    }
    // Method to check if option is selected
    isOptionSelected(index) {
        return index === this.selectedIndex;
    }
    // Method to get option count
    getOptionCount() {
        return this.options.length;
    }
    // Static method to create radio group with specific configuration
    static create(props) {
        return new RadioGroup(props);
    }
}
exports.RadioGroup = RadioGroup;
//# sourceMappingURL=RadioGroup.js.map