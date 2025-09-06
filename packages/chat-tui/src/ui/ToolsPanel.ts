import { Box, BaseProps } from "@tui-kit-ai/core";
import type { Widgets } from "blessed";

export type ToolEvent = {
  tool: string;
  action: string;
  input?: any;
  output?: any;
  status?: "start" | "success" | "error";
};

export interface ToolsPanelProps extends BaseProps {
}

export class ToolsPanel {
  public el: Widgets.BoxElement;
  private events: ToolEvent[] = [];
  constructor(props: ToolsPanelProps) {
    const box = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      label: " Tools ",
      borderStyle: "line",
      padding: [0, 1],
      focusable: props.focusable ?? true,
      keys: props.keys,
      mouse: props.mouse,
      scrollable: props.scrollable,
      bg: props.bg,
      fg: props.fg,
    });
    this.el = box.el;
    this.render();
  }
  log(event: ToolEvent) {
    this.events.push(event);
    this.render();
  }
  clear() {
    this.events = [];
    this.render();
  }
  private render() {
    if (this.events.length === 0) {
      this.el.setContent("{grey-fg}No tool activity{/grey-fg}");
      return;
    }
    const lines = this.events.slice(-50).map((e) => {
      const status =
        e.status === "error"
          ? "{red-fg}error{/red-fg}"
          : e.status === "success"
          ? "{green-fg}ok{/green-fg}"
          : "{yellow-fg}start{/yellow-fg}";
      return `• {bold}${e.tool}{/bold}.{cyan-fg}${e.action}{/cyan-fg} - ${status}`;
    });
    this.el.setContent(lines.join("\n"));
    this.el.screen?.render();
  }
}
