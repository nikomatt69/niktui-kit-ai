import type { BaseProps } from '@tui-kit-ai/core';
import type { Message } from 'ai';

// Base types
export interface AIElementProps extends BaseProps {
  className?: string;
}

// Conversation Component
export interface ConversationProps extends AIElementProps {
  messages: Message[];
  onMessage?: (message: Message) => void;
  isLoading?: boolean;
  error?: string;
}

// Message Component
export interface MessageProps extends AIElementProps {
  message: Message;
  showActions?: boolean;
  onAction?: (action: string, message: Message) => void;
}

// PromptInput Component
export interface PromptInputProps extends AIElementProps {
  onSubmit: (message: string) => void;
  placeholder?: string;
  disabled?: boolean;
  isLoading?: boolean;
}

// Response Component
export interface ResponseProps extends AIElementProps {
  content: string;
  isLoading?: boolean;
  onComplete?: () => void;
}

// Actions Component
export interface ActionsProps extends AIElementProps {
  actions: ActionItem[];
  onAction?: (action: string) => void;
  message?: Message;
}

export interface ActionItem {
  id: string;
  label: string;
  icon?: string;
  disabled?: boolean;
}

// Branch Component
export interface BranchProps extends AIElementProps {
  branches: BranchOption[];
  onSelect?: (branch: BranchOption) => void;
}

export interface BranchOption {
  id: string;
  label: string;
  content: string;
  selected?: boolean;
}

// Suggestion Component
export interface SuggestionProps extends AIElementProps {
  suggestions: string[];
  onSelect?: (suggestion: string) => void;
}

// CodeBlock Component
export interface CodeBlockProps extends AIElementProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  copyable?: boolean;
  onCopy?: () => void;
}

// Image Component
export interface ImageProps extends AIElementProps {
  src: string;
  alt?: string;
  width?: number;
  height?: number;
}

// Loader Component
export interface LoaderProps extends AIElementProps {
  type?: 'spinner' | 'dots' | 'pulse';
  text?: string;
  size?: 'small' | 'medium' | 'large';
}

// Reasoning Component
export interface ReasoningProps extends AIElementProps {
  reasoning: string;
  expanded?: boolean;
  onToggle?: (expanded: boolean) => void;
}

// Sources Component
export interface SourcesProps extends AIElementProps {
  sources: Source[];
  onSourceClick?: (source: Source) => void;
}

export interface Source {
  id: string;
  title: string;
  url?: string;
  content?: string;
  type?: 'web' | 'document' | 'file';
}

// Task Component
export interface TaskProps extends AIElementProps {
  task: Task;
  onUpdate?: (task: Task) => void;
}

export interface Task {
  id: string;
  title: string;
  status: 'pending' | 'running' | 'completed' | 'failed';
  progress?: number;
  description?: string;
  result?: string;
}

// Tool Component
export interface ToolProps extends AIElementProps {
  tool: ToolDefinition;
  onExecute?: (tool: ToolDefinition, args: any) => void;
  isExecuting?: boolean;
}

export interface ToolDefinition {
  name: string;
  description: string;
  parameters?: Record<string, any>;
  result?: any;
}

// WebPreview Component
export interface WebPreviewProps extends AIElementProps {
  url: string;
  title?: string;
  description?: string;
  onOpen?: (url: string) => void;
}