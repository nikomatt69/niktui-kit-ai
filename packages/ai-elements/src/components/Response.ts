import { Box, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { ResponseProps } from '../types';
import { Loader } from './Loader';

export class Response {
  public el: Widgets.BoxElement;
  private container: Box;
  private contentBox: Box;
  private loader?: Loader;
  private props: ResponseProps;

  constructor(props: ResponseProps) {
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
      borderColor: 'blue',
      padding: [1, 1],
      focusable: props.focusable ?? false,
      keys: props.keys,
      mouse: props.mouse,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private render() {
    const { content, isLoading } = this.props;
    
    if (isLoading) {
      this.showLoader();
    } else {
      this.showContent(content);
    }
  }

  private showLoader() {
    // Clear content
    if (this.contentBox) {
      this.contentBox.el.detach();
    }

    this.loader = new Loader({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 3,
      type: 'dots',
      text: 'Generating response...',
      size: 'medium',
    });
  }

  private showContent(content: string) {
    // Clear loader
    if (this.loader) {
      this.loader.destroy();
    }

    this.contentBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      bottom: 0,
      scrollable: true,
      alwaysScroll: true,
      borderStyle: 'line',
      borderColor: 'green',
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    const formattedContent = this.formatContent(content);
    this.contentBox.el.setContent(formattedContent);
    
    this.container.el.screen?.render();
  }

  private formatContent(content: string): string {
    // Basic markdown-like formatting for terminal
    return content
      .replace(/\*\*(.*?)\*\*/g, '{bold}$1{/bold}')
      .replace(/\*(.*?)\*/g, '{italic}$1{/italic}')
      .replace(/`(.*?)`/g, '{cyan-fg}$1{/cyan-fg}')
      .replace(/```([\s\S]*?)```/g, '{cyan-fg}$1{/cyan-fg}')
      .replace(/\n/g, '\n');
  }

  setContent(content: string) {
    this.props.content = content;
    this.props.isLoading = false;
    this.render();
  }

  setLoading(isLoading: boolean) {
    this.props.isLoading = isLoading;
    this.render();
  }

  appendContent(chunk: string) {
    this.props.content += chunk;
    if (!this.props.isLoading) {
      this.showContent(this.props.content);
    }
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.loader?.destroy();
    this.contentBox?.destroy();
    this.container.el.detach();
  }
}