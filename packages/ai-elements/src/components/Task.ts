import { Box, Button, BaseProps, ProgressBar } from '@tui-kit-ai/core';
import type { Widgets } from 'blessed';
import type { TaskProps, Task } from '../types';

export class TaskComponent {
  public el: Widgets.BoxElement;
  private container: Box;
  private headerBox: Box;
  private contentBox: Box;
  private progressBox?: ProgressBar;
  private statusBox: Box;
  private props: TaskProps;

  constructor(props: TaskProps) {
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
      borderColor: this.getStatusColor(props.task.status),
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      bg: props.bg ?? 'black',
      fg: props.fg ?? 'white',
    });
    
    this.el = this.container.el;
    this.render();
  }

  private getStatusColor(status: Task['status']): string {
    switch (status) {
      case 'pending':
        return 'yellow';
      case 'running':
        return 'blue';
      case 'completed':
        return 'green';
      case 'failed':
        return 'red';
      default:
        return 'white';
    }
  }

  private getStatusIcon(status: Task['status']): string {
    switch (status) {
      case 'pending':
        return '⏳';
      case 'running':
        return '🔄';
      case 'completed':
        return '✅';
      case 'failed':
        return '❌';
      default:
        return '❓';
    }
  }

  private render() {
    const { task } = this.props;
    
    // Header with status
    this.headerBox = new Box({
      parent: this.container.el,
      top: 0,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: this.getStatusColor(task.status),
      bg: this.getStatusColor(task.status),
      fg: 'black',
    });

    const statusIcon = this.getStatusIcon(task.status);
    this.headerBox.el.setContent(`{bold}${statusIcon} ${task.title}{/bold}`);

    // Status indicator
    this.statusBox = new Box({
      parent: this.container.el,
      top: 1,
      left: 0,
      right: 0,
      height: 1,
      borderStyle: 'line',
      borderColor: this.getStatusColor(task.status),
      bg: 'black',
      fg: this.getStatusColor(task.status),
    });

    let statusText = `Status: {bold}${task.status.toUpperCase()}{/bold}`;
    if (task.progress !== undefined) {
      statusText += ` | Progress: ${task.progress}%`;
    }
    this.statusBox.el.setContent(statusText);

    // Progress bar
    if (task.progress !== undefined) {
      this.progressBox = new ProgressBar({
        parent: this.container.el,
        top: 2,
        left: 0,
        right: 0,
        height: 1,
        value: task.progress,
        bg: 'black',
        fg: this.getStatusColor(task.status),
        borderStyle: 'line',
        borderColor: this.getStatusColor(task.status),
      });
    }

    // Content area
    this.contentBox = new Box({
      parent: this.container.el,
      top: task.progress !== undefined ? 3 : 2,
      left: 0,
      right: 0,
      bottom: 0,
      scrollable: true,
      alwaysScroll: true,
      borderStyle: 'line',
      borderColor: this.getStatusColor(task.status),
      padding: [1, 1],
      focusable: false,
      bg: 'black',
      fg: 'white',
    });

    let content = '';
    if (task.description) {
      content += `{bold}Description:{/bold}\n${task.description}\n\n`;
    }
    if (task.result) {
      content += `{bold}Result:{/bold}\n${task.result}`;
    }

    this.contentBox.el.setContent(content);

    this.container.el.screen?.render();
  }

  setTask(task: Task) {
    this.props.task = task;
    this.render();
  }

  setStatus(status: Task['status']) {
    this.props.task.status = status;
    this.render();
  }

  setProgress(progress: number) {
    this.props.task.progress = progress;
    this.render();
  }

  setResult(result: string) {
    this.props.task.result = result;
    this.render();
  }

  focus() {
    this.container.el.focus();
  }

  destroy() {
    this.progressBox?.destroy();
    this.headerBox?.destroy();
    this.statusBox?.destroy();
    this.contentBox?.destroy();
    this.container.el.detach();
  }
}