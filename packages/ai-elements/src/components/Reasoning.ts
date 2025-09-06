import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { ReasoningProps } from '../types';

export class Reasoning {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private contentBox: Box;
  private toggleButton: Button;
  private props: ReasoningProps;

  constructor(props: ReasoningProps) {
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
      borderColor: 'yellow',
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
    const { reasoning, expanded = false } = this.props;
    
    // Header with toggle button
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: 'yellow',
      bg: 'yellow',
      fg: 'black',
    });

    this.headerBox.el.setContent(`{bold}🧠 Reasoning{/bold}`);

    // Toggle button
    this.toggleButton = new Button({
      parent: this.headerBox.el,
      top: 0,
      right: 0,
      width: 12,
      height: 1,
      content: expanded ? '🔽 Hide' : '▶️ Show',
      bg: 'blue',
      fg: 'white',
      borderStyle: 'line',
      borderColor: 'blue',
    });

    this.toggleButton.el.on('click', () => {
      this.toggleExpanded();
    });

    this.toggleButton.el.key('enter', () => {
      this.toggleExpanded();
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
      borderColor: 'yellow',
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    if (expanded) {
      this.showContent(reasoning);
    } else {
      this.hideContent();
    }

    this.container.el.screen?.render();
  }

  private showContent(reasoning: string) {
    const formattedReasoning = this.formatReasoning(reasoning);
    this.contentBox.el.setContent(formattedReasoning);
    this.contentBox.el.show();
  }

  private hideContent() {
    this.contentBox.el.hide();
  }

  private formatReasoning(reasoning: string): string {
    // Format reasoning with proper indentation and styling
    return reasoning
      .split('\n')
      .map(line => {
        if (line.trim().startsWith('-') || line.trim().startsWith('•')) {
          return `  {cyan-fg}${line.trim()}{/cyan-fg}`;
        } else if (line.trim().startsWith('1.') || line.trim().match(/^\d+\./)) {
          return `  {green-fg}${line.trim()}{/green-fg}`;
        } else if (line.trim().startsWith('**') || line.trim().startsWith('##')) {
          return `{bold}${line.trim().replace(/\*\*/g, '')}{/bold}`;
        } else {
          return line;
        }
      })
      .join('\n');
  }

  private toggleExpanded() {
    this.props.expanded = !this.props.expanded;
    this.toggleButton.setContent(this.props.expanded ? '🔽 Hide' : '▶️ Show');
    
    if (this.props.expanded) {
      this.showContent(this.props.reasoning);
    } else {
      this.hideContent();
    }

    if (this.props.onToggle) {
      this.props.onToggle(this.props.expanded);
    }

    this.container.el.screen?.render();
  }

  setReasoning(reasoning: string) {
    this.props.reasoning = reasoning;
    if (this.props.expanded) {
      this.showContent(reasoning);
    }
  }

  setExpanded(expanded: boolean) {
    this.props.expanded = expanded;
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.toggleButton?.destroy();
    this.headerBox?.destroy();
    this.contentBox?.destroy();
    this.container.el.detach();
  }
}