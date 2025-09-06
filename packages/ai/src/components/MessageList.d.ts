import type { Message } from "ai";
import blessed from "blessed";
export interface MessageListProps {
    parent?: blessed.Widgets.Node;
    messages?: Message[];
    top?: string | number;
    left?: string | number;
    width?: string | number;
    height?: string | number;
    right?: string | number;
    bottom?: string | number;
    bg?: string;
    fg?: string;
    border?: boolean;
    borderColor?: string;
    scrollable?: boolean;
    streaming?: boolean;
    currentStreamingMessage?: string;
    avatars?: {
        user?: string;
        assistant?: string;
        system?: string;
    };
    timestampFormat?: "short" | "long" | "none";
    groupSimilarRoles?: boolean;
    maxMessageLength?: number;
    onMessageClick?: (message: Message) => void;
}
export declare class MessageList {
    el: blessed.Widgets.BoxElement;
    private messages;
    private options;
    constructor(props: MessageListProps);
    setMessages(messages: Message[]): void;
    addMessage(message: Message): void;
    updateStreamingMessage(content: string): void;
    clear(): void;
    scrollToBottom(): void;
    private render;
    private generateContent;
    private getRoleColor;
    private formatTimestamp;
    private wrapText;
    focus(): void;
    getLastMessage(): Message | undefined;
    exportMessages(): Message[];
    getMessageCount(): number;
}
export default MessageList;
