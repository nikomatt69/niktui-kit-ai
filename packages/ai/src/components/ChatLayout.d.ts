import type { Message } from "ai";
import blessed from "blessed";
import { ChatTUI } from "../hooks/useChatTUI";
export interface ChatLayoutProps {
    parent?: blessed.Widgets.Node;
    width?: string | number;
    height?: string | number;
    chat?: ChatTUI;
    messages?: Message[];
    showSidebar?: boolean;
    sidebarWidth?: number;
    showStatusBar?: boolean;
    statusBarHeight?: number;
    theme?: "dark" | "light";
    accentColor?: string;
    enableConversationHistory?: boolean;
    enableModelPicker?: boolean;
    enableTokenCounter?: boolean;
    onMessageSubmit?: (message: string) => void;
    onConversationSelect?: (conversationId: string) => void;
    onModelChange?: (model: string) => void;
}
export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
}
export declare class ChatLayout {
    el: blessed.Widgets.BoxElement;
    private messageList;
    private promptEditor;
    private sidebar?;
    private statusBar?;
    private conversationList?;
    private modelPicker?;
    private chat?;
    private conversations;
    private currentConversation?;
    private options;
    private models;
    constructor(props: ChatLayoutProps);
    private createLayout;
    private createSidebar;
    private createConversationList;
    private createModelPicker;
    private createStatusBar;
    private createComponents;
    private setupEventHandlers;
    private setupChatIntegration;
    private handleMessageSubmit;
    private createNewConversation;
    private selectConversation;
    private deleteConversation;
    private updateCurrentConversation;
    private saveCurrentConversation;
    private updateConversationList;
    private getStatusContent;
    private updateStatusBar;
    private showError;
    setChat(chat: ChatTUI): void;
    focusInput(): void;
    clearChat(): void;
    getConversations(): Conversation[];
    exportConversation(conversationId?: string): Conversation | undefined;
}
export default ChatLayout;
