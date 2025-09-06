"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.Paragraph = void 0;
const BaseComponent_1 = require("./BaseComponent");
class Paragraph {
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
            borderStyle: "none",
        }, "paragraph");
        this.el = comp.el;
        this.theme = comp.theme;
        this.destroy = comp.destroy;
        this.baseComponent = comp;
        this.el.setContent(props.text || "");
        this.applyTextStyling();
    }
    applyTextStyling() {
        const { wrap, align, lineSpacing } = this.props;
        if (wrap !== undefined) {
            // Note: Blessed BoxElement doesn't have a direct 'wrap' property
            // Wrapping is handled through content formatting
        }
        if (align) {
            // Note: Blessed doesn't have direct text alignment, but we can simulate it
            // by adjusting the content formatting
            this.formatTextAlignment();
        }
        if (lineSpacing) {
            this.applyLineSpacing();
        }
    }
    formatTextAlignment() {
        const { align, text } = this.props;
        const width = typeof this.el.width === "number" ? this.el.width : 50;
        if (align === "center") {
            const lines = text?.split("\n") || [];
            const centeredLines = lines.map((line) => {
                const padding = Math.max(0, Math.floor((width - line.length) / 2));
                return " ".repeat(padding) + line;
            });
            this.el.setContent(centeredLines.join("\n"));
        }
        else if (align === "right") {
            const lines = text?.split("\n") || [];
            const rightAlignedLines = lines.map((line) => {
                const padding = Math.max(0, width - line.length);
                return " ".repeat(padding) + line;
            });
            this.el.setContent(rightAlignedLines.join("\n"));
        }
    }
    applyLineSpacing() {
        const { lineSpacing, text } = this.props;
        if (lineSpacing && lineSpacing > 1) {
            const lines = text?.split("\n") || [];
            const spacedLines = lines.map((line) => line + "\n".repeat(lineSpacing - 1));
            this.el.setContent(spacedLines.join(""));
        }
    }
    // Method to set paragraph text
    setText(text) {
        this.props.text = text;
        this.el.setContent(text);
        this.applyTextStyling();
        this.el.screen.render();
    }
    // Method to set text alignment
    setAlignment(align) {
        this.props.align = align;
        this.applyTextStyling();
        this.el.screen.render();
    }
    // Method to set line spacing
    setLineSpacing(spacing) {
        this.props.lineSpacing = spacing;
        this.applyTextStyling();
        this.el.screen.render();
    }
    // Method to set text wrapping
    setWrap(wrap) {
        this.props.wrap = wrap;
        // Note: Blessed BoxElement doesn't have a direct 'wrap' property
        // Wrapping is handled through content formatting
        this.el.screen.render();
    }
    // Method to append text
    appendText(text) {
        const currentText = this.el.getContent() || "";
        this.props.text = currentText + text;
        this.el.setContent(this.props.text);
        this.applyTextStyling();
        this.el.screen.render();
    }
    // Method to prepend text
    prependText(text) {
        const currentText = this.el.getContent() || "";
        this.props.text = text + currentText;
        this.el.setContent(this.props.text);
        this.applyTextStyling();
        this.el.screen.render();
    }
    // Method to get current text
    getText() {
        return this.props.text || "";
    }
    // Method to get text length
    getTextLength() {
        return this.props.text?.length || 0;
    }
    // Method to get line count
    getLineCount() {
        return this.props.text?.split("\n").length || 0;
    }
    // Static method to create paragraph with specific configuration
    static create(props) {
        return new Paragraph(props);
    }
}
exports.Paragraph = Paragraph;
//# sourceMappingURL=Paragraph.js.map