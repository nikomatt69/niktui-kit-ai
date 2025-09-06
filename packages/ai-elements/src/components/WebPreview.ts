import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { WebPreviewProps } from '../types';

export class WebPreview {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private contentBox: Box;
  private openButton: Button;
  private props: WebPreviewProps;

  constructor(props: WebPreviewProps) {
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
    const { url, title, description } = this.props;
    
    // Header
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: 'blue',
      bg: 'blue',
      fg: 'black',
    });

    this.headerBox.el.setContent(`{bold}🌐 Web Preview{/bold}`);

    // Open button
    this.openButton = new Button({
      parent: this.headerBox.el,
      top: 0,
      right: 0,
      width: 10,
      height: 1,
      content: '🔗 Open',
      bg: 'green',
      fg: 'white',
      borderStyle: 'line',
      borderColor: 'green',
    });

    this.openButton.el.on('click', () => {
      this.handleOpen();
    });

    this.openButton.el.key('enter', () => {
      this.handleOpen();
    });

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
      borderColor: 'blue',
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    let content = '';
    if (title) {
      content += `{bold}${title}{/bold}\n\n`;
    }
    if (description) {
      content += `${description}\n\n`;
    }
    content += `{grey-fg}URL: {cyan-fg}${url}{/cyan-fg}{/grey-fg}\n\n`;
    content += `{yellow-fg}Note: This is a preview. Click "Open" to view the full content.{/yellow-fg}`;

    this.contentBox.el.setContent(content);

    this.container.el.screen?.render();
  }

  private handleOpen() {
    if (this.props.onOpen) {
      this.props.onOpen(this.props.url);
    } else {
      // Default behavior - could open in browser
      this.openButton.setContent('✅ Opened');
      setTimeout(() => {
        this.openButton.setContent('🔗 Open');
      }, 1000);
    }
  }

  setUrl(url: string) {
    this.props.url = url;
    this.render();
  }

  setTitle(title: string) {
    this.props.title = title;
    this.render();
  }

  setDescription(description: string) {
    this.props.description = description;
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.openButton?.destroy();
    this.headerBox?.destroy();
    this.contentBox?.destroy();
    this.container.el.detach();
  }
}