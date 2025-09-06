import { Box, BaseProps } from "@tui-kit-ai/core";
import type { Widgets } from "blessed";
import { highlightCode } from "../utils/highlight";
import { parseMarkdownBlocks } from "../utils/markdown";

export interface CodeBlockViewerProps extends BaseProps {
}

export class CodeBlockViewer {
  public el: Widgets.BoxElement;
  private lang?: string;
  private code: string = "";
  constructor(props: CodeBlockViewerProps) {
    const box = new Box({
      parent: props.parent,
      top: props.top,
      left: props.left,
      right: props.right,
      bottom: props.bottom,
      width: props.width,
      height: props.height,
      label: " Code ",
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
  }
  updateFromContent(content: string) {
    const parts = parseMarkdownBlocks(content);
    const lastCode = [...parts].reverse().find((p) => p.type === "code") as any;
    if (lastCode) {
      this.lang = lastCode.lang;
      this.code = lastCode.code;
      const title = this.lang ? `{grey-fg}${this.lang}{/grey-fg}` : "";
      const body = highlightCode(this.lang || "text", this.code);
      this.el.setLabel(` Code ${title} ` as any);
      this.el.setContent(body);
    } else {
      this.el.setLabel(" Code " as any);
      this.el.setContent("");
    }
    this.el.screen?.render();
  }
}
