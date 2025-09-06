"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Scrollable = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Scrollable {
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
            scrollable: props.scrollable ?? true,
        }, 'scrollable');
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        if (props.content) {
            this.el.setContent(props.content);
        }
        this.setupScrollbar();
    }
    setupScrollbar() {
        const { scrollableOptions } = this.props;
        if (scrollableOptions?.scrollbar) {
            // Note: Blessed scrollbar styling is limited, but we can set basic properties
            if (scrollableOptions.scrollbar.ch) {
                // This would need to be implemented based on Blessed's scrollbar API
                // For now, we'll just store the configuration
            }
        }
    }
    // Method to set content
    setContent(content) {
        this.props.content = content;
        this.el.setContent(content);
        this.el.screen.render();
    }
    // Method to append content
    appendContent(content) {
        const currentContent = this.el.getContent() || '';
        this.props.content = currentContent + content;
        this.el.setContent(this.props.content);
        this.el.screen.render();
    }
    // Method to prepend content
    prependContent(content) {
        const currentContent = this.el.getContent() || '';
        this.props.content = content + currentContent;
        this.el.setContent(this.props.content);
        this.el.screen.render();
    }
    // Method to clear content
    clearContent() {
        this.props.content = '';
        this.el.setContent('');
        this.el.screen.render();
    }
    // Method to scroll to top
    scrollToTop() {
        this.el.setScrollPerc(0);
        this.el.screen.render();
    }
    // Method to scroll to bottom
    scrollToBottom() {
        this.el.setScrollPerc(100);
        this.el.screen.render();
    }
    // Method to scroll to specific percentage
    scrollTo(percentage) {
        const clampedPercentage = Math.max(0, Math.min(100, percentage));
        this.el.setScrollPerc(clampedPercentage);
        this.el.screen.render();
    }
    // Method to scroll up by lines
    scrollUp(lines = 1) {
        const currentScroll = this.el.getScrollPerc();
        const newScroll = Math.max(0, currentScroll - (lines * 5)); // Approximate
        this.scrollTo(newScroll);
    }
    // Method to scroll down by lines
    scrollDown(lines = 1) {
        const currentScroll = this.el.getScrollPerc();
        const newScroll = Math.min(100, currentScroll + (lines * 5)); // Approximate
        this.scrollTo(newScroll);
    }
    // Method to get current scroll position
    getScrollPosition() {
        return this.el.getScrollPerc();
    }
    // Method to get scroll height
    getScrollHeight() {
        const content = this.el.getContent() || '';
        return content.split('\n').length;
    }
    // Method to get visible height
    getVisibleHeight() {
        return this.el.height;
    }
    // Method to check if scrollable
    isScrollable() {
        return this.props.scrollable ?? true;
    }
    // Method to set scrollable
    setScrollable(scrollable) {
        this.props.scrollable = scrollable;
        // Note: Blessed BoxElement doesn't have a direct 'scrollable' property
        // Scrolling is handled through content management
        this.el.screen.render();
    }
    // Method to set always scroll
    setAlwaysScroll(alwaysScroll) {
        this.props.alwaysScroll = alwaysScroll;
        // Note: Blessed BoxElement doesn't have a direct 'alwaysScroll' property
        // Always scroll behavior is handled through content management
        this.el.screen.render();
    }
    // Method to get content
    getContent() {
        return this.props.content || '';
    }
    // Method to get content length
    getContentLength() {
        return this.getContent().length;
    }
    // Method to get line count
    getLineCount() {
        const content = this.getContent();
        return content.split('\n').length;
    }
    // Method to check if at top
    isAtTop() {
        return this.getScrollPosition() === 0;
    }
    // Method to check if at bottom
    isAtBottom() {
        return this.getScrollPosition() === 100;
    }
    // Method to scroll to specific line
    scrollToLine(lineNumber) {
        const totalLines = this.getLineCount();
        if (lineNumber >= 0 && lineNumber < totalLines) {
            const percentage = (lineNumber / totalLines) * 100;
            this.scrollTo(percentage);
        }
    }
    // Static method to create scrollable with specific configuration
    static create(props) {
        return new Scrollable(props);
    }
    // Static method to create log viewer
    static logViewer(content) {
        return new Scrollable({
            content,
            scrollable: true,
            alwaysScroll: true,
            label: ' Logs ',
        });
    }
    // Static method to create text viewer
    static textViewer(content) {
        return new Scrollable({
            content,
            scrollable: true,
            alwaysScroll: false,
            label: ' Text ',
        });
    }
}
exports.Scrollable = Scrollable;
//# sourceMappingURL=Scrollable.js.map