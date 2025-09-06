import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { CodeBlockProps } from '../types';

export class CodeBlock {
  public el: Widgets.BoxElement;
  private container: Box;
  private contentBox: Box;
  private headerBox: Box;
  private copyButton?: Button;
  private props: CodeBlockProps;

  constructor(props: CodeBlockProps) {
    this.props = props;
    
    this.container = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      borderStyle: 'line',
      borderColor: 'cyan',
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private render() {
    const { code, language, showLineNumbers = true, copyable = true } = this.props;
    
    // Header with language info
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: 'cyan',
      bg: 'blue',
      fg: 'white',
    });

    const languageText = language ? `{bold}${language}{/bold}` : '{bold}code{/bold}';
    this.headerBox.el.setContent(`{cyan-fg}┌─ ${languageText}{/cyan-fg}`);

    // Copy button
    if (copyable) {
      this.copyButton = new Button({
        parent: this.headerBox.el,
        top: 0,
        right: 0,
        width: 8,
        height: 1,
        content: '📋 Copy',
        bg: 'green',
        fg: 'white',
        borderStyle: 'line',
        borderColor: 'green',
      });

      this.copyButton.el.on('click', () => {
        this.handleCopy();
      });

      this.copyButton.el.key('enter', () => {
        this.handleCopy();
      });
    }

    // Content area
    this.contentBox = new Box({
      parent: this.container.el,
      top: 1,
      left: 0,
      right: 0,
      bottom: 0,
      scrollable: true,
      alwaysScroll: true,
      borderStyle: 'line',
      borderColor: 'cyan',
      padding: [0, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    const formattedCode = this.formatCode(code, showLineNumbers);
    this.contentBox.el.setContent(formattedCode);

    this.container.el.screen?.render();
  }

  private formatCode(code: string, showLineNumbers: boolean): string {
    const lines = code.split('\n');
    
    if (showLineNumbers) {
      const maxLineNumber = lines.length.toString().length;
      return lines
        .map((line, index) => {
          const lineNumber = (index + 1).toString().padStart(maxLineNumber, ' ');
          return `{grey-fg}${lineNumber} │{/grey-fg} ${line}`;
        })
        .join('\n');
    }
    
    return lines.join('\n');
  }

  private handleCopy() {
    if (this.props.onCopy) {
      this.props.onCopy();
    } else {
      // Default copy behavior - could integrate with clipboard
      this.copyButton?.setContent('✅ Copied!');
      setTimeout(() => {
        this.copyButton?.setContent('📋 Copy');
      }, 1000);
    }
  }

  setCode(code: string, language?: string) {
    this.props.code = code;
    this.props.language = language;
    this.render();
  }

  setLanguage(language: string) {
    this.props.language = language;
    this.render();
  }

  setShowLineNumbers(show: boolean) {
    this.props.showLineNumbers = show;
    this.render();
  }

  setCopyable(copyable: boolean) {
    this.props.copyable = copyable;
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.copyButton?.destroy();
    this.contentBox?.destroy();
    this.headerBox?.destroy();
    this.container.el.detach();
  }
}