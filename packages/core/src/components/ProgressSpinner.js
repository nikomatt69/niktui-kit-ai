"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ProgressSpinner = void 0;
const BaseComponent_1 = require("./BaseComponent");
const bars = ['▁', '▂', '▃', '▄', '▅', '▆', '▇', '█', '▇', '▆', '▅', '▄', '▃', '▂'];
class ProgressSpinner {
    constructor(props) {
        this.idx = 0;
        // Implement required methods by delegating to base component
        this.setVariant = (variant) => this.baseComponent.setVariant(variant);
        this.setSize = (size) => this.baseComponent.setSize(size);
        this.setState = (state) => this.baseComponent.setState(state);
        this.getConfig = () => this.baseComponent.getConfig();
        this.update = (props) => this.baseComponent.update(props);
        this.props = props;
        this.bars = props.bars || bars;
        this.barCount = props.barCount || this.bars.length;
        const comp = (0, BaseComponent_1.createBoxBase)({
            ...props,
            borderStyle: 'none',
        }, 'progress-spinner');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = () => {
            if (this.timer) {
                clearInterval(this.timer);
            }
            comp.destroy();
        };
        this.baseComponent = comp;
        this.start(props.text, props.intervalMs);
    }
    start(text, intervalMs = 80) {
        if (this.timer) {
            clearInterval(this.timer);
        }
        const interval = intervalMs;
        this.timer = setInterval(() => {
            this.idx = (this.idx + 1) % this.barCount;
            this.renderSpinner(text);
        }, interval);
    }
    renderSpinner(text) {
        const bar = this.bars[this.idx] || '';
        const content = `${bar} ${text || ''}`;
        this.el.setContent(content);
        this.el.screen.render();
    }
    // Method to set spinner text
    setText(text) {
        this.props.text = text;
        this.renderSpinner(text);
    }
    // Method to set custom bars
    setBars(bars) {
        this.bars = bars;
        this.barCount = bars.length;
        this.idx = 0;
        this.renderSpinner(this.props.text);
    }
    // Method to set bar count
    setBarCount(count) {
        this.barCount = count;
        this.idx = 0;
        this.renderSpinner(this.props.text);
    }
    // Method to set interval
    setInterval(intervalMs) {
        this.props.intervalMs = intervalMs;
        this.start(this.props.text, intervalMs);
    }
    // Method to stop animation
    stop() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    // Method to pause animation
    pause() {
        if (this.timer) {
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    // Method to resume animation
    resume() {
        if (!this.timer) {
            this.start(this.props.text, this.props.intervalMs);
        }
    }
    // Method to reset animation
    reset() {
        this.idx = 0;
        this.renderSpinner(this.props.text);
    }
    // Method to set custom spinner pattern
    setCustomPattern(pattern) {
        this.bars = pattern;
        this.barCount = pattern.length;
        this.idx = 0;
        this.renderSpinner(this.props.text);
    }
    // Method to get current bar index
    getCurrentBarIndex() {
        return this.idx;
    }
    // Method to get current bar
    getCurrentBar() {
        return this.bars[this.idx] || '';
    }
    // Method to check if running
    isRunning() {
        return this.timer !== undefined;
    }
    // Static method to create progress spinner with specific configuration
    static create(props) {
        return new ProgressSpinner(props);
    }
    // Static method to create simple spinner
    static simple(text) {
        return new ProgressSpinner({ text, intervalMs: 80 });
    }
    // Static method to create fast spinner
    static fast(text) {
        return new ProgressSpinner({ text, intervalMs: 50 });
    }
    // Static method to create slow spinner
    static slow(text) {
        return new ProgressSpinner({ text, intervalMs: 150 });
    }
}
exports.ProgressSpinner = ProgressSpinner;
//# sourceMappingURL=ProgressSpinner.js.map