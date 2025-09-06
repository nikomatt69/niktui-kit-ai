import { Box, Button, BaseProps } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { BranchProps, BranchOption } from '../types';

export class Branch {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private optionsBox: Box;
  private buttons: Button[] = [];
  private props: BranchProps;

  constructor(props: BranchProps) {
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
    const { branches } = this.props;
    
    // Header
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

    this.headerBox.el.setContent(`{bold}🌿 Choose a branch:{/bold}`);

    // Options container
    this.optionsBox = new Box({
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

    // Clear existing buttons
    this.buttons.forEach(btn => btn.destroy());
    this.buttons = [];

    // Create option buttons
    branches.forEach((branch, index) => {
      const button = new Button({
        parent: this.optionsBox.el,
        top: index * 3,
        left: 0,
        right: 0,
        height: 3,
        content: this.formatBranchOption(branch),
        bg: branch.selected ? 'green' : 'blue',
        fg: 'white',
        borderStyle: 'line',
        borderColor: branch.selected ? 'green' : 'blue',
      });

      button.el.on('click', () => {
        this.handleBranchSelect(branch);
      });

      button.el.key('enter', () => {
        this.handleBranchSelect(branch);
      });

      this.buttons.push(button);
    });

    this.container.el.screen?.render();
  }

  private formatBranchOption(branch: BranchOption): string {
    const selectedIcon = branch.selected ? '✅' : '⚪';
    const lines = branch.content.split('\n');
    const preview = lines.length > 2 ? lines.slice(0, 2).join('\n') + '...' : branch.content;
    
    return `${selectedIcon} {bold}${branch.label}{/bold}\n${preview}`;
  }

  private handleBranchSelect(branch: BranchOption) {
    if (this.props.onSelect) {
      this.props.onSelect(branch);
    }
  }

  setBranches(branches: BranchOption[]) {
    this.props.branches = branches;
    this.render();
  }

  setSelected(branchId: string) {
    this.props.branches.forEach(branch => {
      branch.selected = branch.id === branchId;
    });
    this.render();
  }

  addBranch(branch: BranchOption) {
    this.props.branches.push(branch);
    this.render();
  }

  removeBranch(branchId: string) {
    this.props.branches = this.props.branches.filter(b => b.id !== branchId);
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.buttons.forEach(btn => btn.destroy());
    this.headerBox?.destroy();
    this.optionsBox?.destroy();
    this.container.el.detach();
  }
}