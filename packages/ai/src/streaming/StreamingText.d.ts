import { Widgets } from "blessed";
export type StreamingTextProps = {
    parent: Widgets.Node;
    prefix?: string;
};
export declare class StreamingText {
    el: Widgets.BoxElement;
    private buffer;
    private prefix;
    constructor(props: StreamingTextProps);
    append(chunk: string): void;
    reset(): void;
}
