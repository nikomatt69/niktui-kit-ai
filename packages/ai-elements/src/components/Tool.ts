import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { ToolProps, ToolDefinition } from '../types';

export class Tool {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private contentBox: Box;
  private executeButton: Button;
  private props: ToolProps;

  constructor(props: ToolProps) {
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
    const { tool, isExecuting = false } = this.props;
    
    // Header
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: 'cyan',
      bg: 'cyan',
      fg: 'black',
    });

    this.headerBox.el.setContent(`{bold}🔧 ${tool.name}{/bold}`);

    // Execute button
    this.executeButton = new Button({
      parent: this.headerBox.el,
      top: 0,
      right: 0,
      width: 12,
      height: 1,
      content: isExecuting ? '⏳ Running' : '▶️ Execute',
      disabled: isExecuting,
      bg: isExecuting ? 'yellow' : 'green',
      fg: 'white',
      borderStyle: 'line',
      borderColor: isExecuting ? 'yellow' : 'green',
    });

    this.executeButton.el.on('click', () => {
      this.handleExecute();
    });

    this.executeButton.el.key('enter', () => {
      this.handleExecute();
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
      borderColor: 'cyan',
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    let content = '';
    if (tool.description) {
      content += `{bold}Description:{/bold}\n${tool.description}\n\n`;
    }
    if (tool.parameters) {
      content += `{bold}Parameters:{/bold}\n${JSON.stringify(tool.parameters, null, 2)}\n\n`;
    }
    if (tool.result) {
      content += `{bold}Result:{/bold}\n${JSON.stringify(tool.result, null, 2)}`;
    }

    this.contentBox.el.setContent(content);

    this.container.el.screen?.render();
  }

  private handleExecute() {
    if (!this.props.isExecuting && this.props.onExecute) {
      this.props.onExecute(this.props.tool, this.props.tool.parameters);
    }
  }

  setTool(tool: ToolDefinition) {
    this.props.tool = tool;
    this.render();
  }

  setExecuting(isExecuting: boolean) {
    this.props.isExecuting = isExecuting;
    this.executeButton.setContent(isExecuting ? '⏳ Running' : '▶️ Execute');
    this.executeButton.setDisabled(isExecuting);
    this.executeButton.setBg(isExecuting ? 'yellow' : 'green');
    this.executeButton.setBorderColor(isExecuting ? 'yellow' : 'green');
    this.container.el.screen?.render();
  }

  setResult(result: any) {
    this.props.tool.result = result;
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.executeButton?.destroy();
    this.headerBox?.destroy();
    this.contentBox?.destroy();
    this.container.el.detach();
  }
}