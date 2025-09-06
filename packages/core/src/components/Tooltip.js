"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Tooltip = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Tooltip {
    constructor(props) {
        this.isVisible = false;
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.target = props.target;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            width: 'shrink',
            height: 'shrink',
            borderStyle: 'line',
        }, 'tooltip');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            this.clearTimers();
            comp.destroy();
        };
        this.baseComponent = comp;
        const txt = props.content || props.text || '';
        this.el.setContent(` ${txt} `);
        this.setupTooltipBehavior();
        this.hide(); // Start hidden
    }
    setupTooltipBehavior() {
        const { showDelay = 500, hideDelay = 100 } = this.props;
        // Show tooltip on mouse enter
        this.target.on('mouseover', () => {
            this.clearTimers();
            this.showTimer = setTimeout(() => {
                this.show();
            }, showDelay);
        });
        // Hide tooltip on mouse leave
        this.target.on('mouseout', () => {
            this.clearTimers();
            this.hideTimer = setTimeout(() => {
                this.hide();
            }, hideDelay);
        });
        // Hide tooltip when target is destroyed
        this.target.on('destroy', () => {
            this.destroy();
        });
    }
    clearTimers() {
        if (this.showTimer) {
            clearTimeout(this.showTimer);
            this.showTimer = undefined;
        }
        if (this.hideTimer) {
            clearTimeout(this.hideTimer);
            this.hideTimer = undefined;
        }
    }
    calculatePosition() {
        const { position = 'top', offset = 1, arrow = true } = this.props;
        const targetTop = this.target.top;
        const targetLeft = this.target.left;
        const targetWidth = this.target.width;
        const targetHeight = this.target.height;
        const tooltipWidth = this.el.width;
        const tooltipHeight = this.el.height;
        let top;
        let left;
        switch (position) {
            case 'top':
                top = targetTop - tooltipHeight - offset;
                left = targetLeft + (targetWidth / 2) - (tooltipWidth / 2);
                break;
            case 'bottom':
                top = targetTop + targetHeight + offset;
                left = targetLeft + (targetWidth / 2) - (tooltipWidth / 2);
                break;
            case 'left':
                top = targetTop + (targetHeight / 2) - (tooltipHeight / 2);
                left = targetLeft - tooltipWidth - offset;
                break;
            case 'right':
                top = targetTop + (targetHeight / 2) - (tooltipHeight / 2);
                left = targetLeft + targetWidth + offset;
                break;
            default:
                top = targetTop - tooltipHeight - offset;
                left = targetLeft + (targetWidth / 2) - (tooltipWidth / 2);
        }
        // Add arrow indicator if enabled
        if (arrow) {
            let arrowContent = '';
            switch (position) {
                case 'top':
                    arrowContent = ` ${this.props.content || this.props.text} ↓`;
                    break;
                case 'bottom':
                    arrowContent = ` ↑ ${this.props.content || this.props.text}`;
                    break;
                case 'left':
                    arrowContent = ` ${this.props.content || this.props.text} →`;
                    break;
                case 'right':
                    arrowContent = ` ← ${this.props.content || this.props.text}`;
                    break;
            }
            this.el.setContent(arrowContent);
        }
        return { top, left };
    }
    // Method to show tooltip
    show() {
        if (this.isVisible)
            return;
        const { top, left } = this.calculatePosition();
        this.el.top = top;
        this.el.left = left;
        this.el.show();
        this.isVisible = true;
        this.el.screen.render();
    }
    // Method to hide tooltip
    hide() {
        if (!this.isVisible)
            return;
        this.el.hide();
        this.isVisible = false;
        this.el.screen.render();
    }
    // Method to set tooltip text
    setText(text) {
        this.props.content = text;
        this.el.setContent(` ${text} `);
        this.el.screen.render();
    }
    // Method to set tooltip position
    setPosition(position) {
        this.props.position = position;
        if (this.isVisible) {
            this.show(); // Recalculate position
        }
    }
    // Method to set offset
    setOffset(offset) {
        this.props.offset = offset;
        if (this.isVisible) {
            this.show(); // Recalculate position
        }
    }
    // Method to set show delay
    setShowDelay(delay) {
        this.props.showDelay = delay;
        this.setupTooltipBehavior();
    }
    // Method to set hide delay
    setHideDelay(delay) {
        this.props.hideDelay = delay;
        this.setupTooltipBehavior();
    }
    // Method to set max width
    setMaxWidth(width) {
        this.props.maxWidth = width;
        const t = this.props.content || this.props.text || '';
        this.el.width = Math.min(width, t.length + 4);
        this.el.screen.render();
    }
    // Method to set arrow
    setArrow(arrow) {
        this.props.arrow = arrow;
        if (this.isVisible) {
            this.show(); // Recalculate position with new arrow setting
        }
    }
    // Method to set target
    setTarget(target) {
        // Remove old event listeners
        this.target.off('mouseover', () => { });
        this.target.off('mouseout', () => { });
        this.target.off('destroy', () => { });
        this.target = target;
        this.setupTooltipBehavior();
    }
    // Method to check if tooltip is visible
    isTooltipVisible() {
        return this.isVisible;
    }
    // Method to get tooltip text
    getText() {
        return this.props.content || this.props.text || '';
    }
    // Method to get tooltip position
    getPosition() {
        return this.props.position || 'top';
    }
    // Method to get tooltip offset
    getOffset() {
        return this.props.offset || 1;
    }
    // Method to get show delay
    getShowDelay() {
        return this.props.showDelay || 500;
    }
    // Method to get hide delay
    getHideDelay() {
        return this.props.hideDelay || 100;
    }
    // Method to force show tooltip
    forceShow() {
        this.clearTimers();
        this.show();
    }
    // Method to force hide tooltip
    forceHide() {
        this.clearTimers();
        this.hide();
    }
    // Method to toggle tooltip
    toggle() {
        if (this.isVisible) {
            this.hide();
        }
        else {
            this.show();
        }
    }
    // Static method to create tooltip with specific configuration
    static create(props) {
        return new Tooltip(props);
    }
    // Static method to create simple tooltip
    static simple(text, target) {
        return new Tooltip({ content: text, target });
    }
    // Static method to create tooltip with position
    static positioned(text, target, position) {
        return new Tooltip({ content: text, target, position });
    }
}
exports.Tooltip = Tooltip;
//# sourceMappingURL=Tooltip.js.map