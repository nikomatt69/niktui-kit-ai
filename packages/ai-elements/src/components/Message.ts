import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { MessageProps } from '../types';
import { Actions } from './Actions';

export class Message {
  public el: Widgets.BoxElement;
  private container: Box;
  private contentBox: Box;
  private actionsBox?: Actions;
  private props: MessageProps;

  constructor(props: MessageProps) {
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
      borderColor: props.message.role === 'user' ? 'green' : 'blue',
      padding: [1, 1],
      focusable: false,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private render() {
    const { message, showActions } = this.props;
    
    // Role indicator
    const roleIcon = message.role === 'user' ? '👤' : '🤖';
    const roleColor = message.role === 'user' ? 'green' : 'blue';
    const roleText = message.role === 'user' ? 'User' : 'Assistant';
    
    // Content
    const content = message.content || '';
    const formattedContent = this.formatContent(content);
    
    // Build display content
    let displayContent = `{${roleColor}-fg}${roleIcon} {bold}${roleText}{/bold}{/${roleColor}-fg}\n`;
    displayContent += formattedContent;
    
    this.container.el.setContent(displayContent);
    
    // Add actions if enabled and message is from assistant
    if (showActions && message.role === 'assistant' && this.props.onAction) {
      this.actionsBox = new Actions({
        parent: this.container.el,
        top: '100%-3',
        left: 0,
        right: 0,
        height: 3,
        actions: [
          { id: 'copy', label: 'Copy', icon: '📋' },
          { id: 'retry', label: 'Retry', icon: '🔄' },
          { id: 'like', label: 'Like', icon: '👍' },
          { id: 'dislike', label: 'Dislike', icon: '👎' },
        ],
        onAction: (action) => {
          this.props.onAction?.(action, this.props.message);
        },
      });
    }
    
    this.container.el.screen?.render();
  }

  private formatContent(content: string): string {
    // Basic markdown-like formatting for terminal
    return content
      .replace(/\*\*(.*?)\*\*/g, '{bold}$1{/bold}')
      .replace(/\*(.*?)\*/g, '{italic}$1{/italic}')
      .replace(/`(.*?)`/g, '{cyan-fg}$1{/cyan-fg}')
      .replace(/\n/g, '\n');
  }

  updateContent(content: string) {
    this.props.message.content = content;
    this.render();
  }

  destroy() {
    this.actionsBox?.destroy();
    this.container.el.detach();
  }
}