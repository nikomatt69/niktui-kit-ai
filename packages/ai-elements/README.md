# AI Elements for Terminal UI

AI Elements is a comprehensive collection of terminal UI components inspired by [ai-sdk.dev/elements](https://ai-sdk.dev/elements/overview), built specifically for terminal applications using `blessed` and `@tui-kit-ai/core`.

## Overview

This package provides terminal equivalents of all the AI Elements components, maintaining the same logic and functionality as the web versions while adapting them for terminal interfaces.

## Components

### Core Components

#### Conversation
Manages a complete conversation flow with messages between user and AI assistant.

```typescript
import { Conversation } from '@tui-kit-ai/ai-elements';

const conversation = new Conversation({
  parent: screen,
  top: 0,
  left: 0,
  right: '50%',
  bottom: 4,
  messages: [
    { role: 'user', content: 'Hello!' },
    { role: 'assistant', content: 'Hi there! How can I help you?' }
  ],
  onMessage: (message) => console.log('New message:', message)
});
```

#### Message
Displays individual messages with role indicators and optional actions.

```typescript
import { Message } from '@tui-kit-ai/ai-elements';

const message = new Message({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 5,
  message: { role: 'assistant', content: 'This is a response' },
  showActions: true,
  onAction: (action, message) => console.log('Action:', action)
});
```

#### PromptInput
Interactive input field for user messages with submit functionality.

```typescript
import { PromptInput } from '@tui-kit-ai/ai-elements';

const input = new PromptInput({
  parent: screen,
  left: 0,
  right: 0,
  bottom: 0,
  height: 4,
  placeholder: 'Type your message...',
  onSubmit: (text) => console.log('User input:', text)
});
```

#### Response
Displays AI responses with loading states and streaming support.

```typescript
import { Response } from '@tui-kit-ai/ai-elements';

const response = new Response({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 10,
  content: 'AI response content',
  isLoading: false,
  onComplete: () => console.log('Response complete')
});
```

### Interactive Components

#### Actions
Provides action buttons for message interactions (copy, retry, like, etc.).

```typescript
import { Actions } from '@tui-kit-ai/ai-elements';

const actions = new Actions({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 3,
  actions: [
    { id: 'copy', label: 'Copy', icon: '📋' },
    { id: 'retry', label: 'Retry', icon: '🔄' },
    { id: 'like', label: 'Like', icon: '👍' }
  ],
  onAction: (action) => console.log('Action performed:', action)
});
```

#### Branch
Allows users to choose between multiple response options.

```typescript
import { Branch } from '@tui-kit-ai/ai-elements';

const branch = new Branch({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 10,
  branches: [
    {
      id: 'option1',
      label: 'Option 1',
      content: 'First option description',
      selected: false
    },
    {
      id: 'option2',
      label: 'Option 2',
      content: 'Second option description',
      selected: true
    }
  ],
  onSelect: (branch) => console.log('Selected:', branch)
});
```

#### Suggestion
Provides suggested follow-up prompts or questions.

```typescript
import { Suggestion } from '@tui-kit-ai/ai-elements';

const suggestions = new Suggestion({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 8,
  suggestions: [
    'How do I implement authentication?',
    'What are best practices for error handling?',
    'Can you explain the MVC pattern?'
  ],
  onSelect: (suggestion) => console.log('Selected suggestion:', suggestion)
});
```

### Display Components

#### CodeBlock
Syntax-highlighted code display with copy functionality.

```typescript
import { CodeBlock } from '@tui-kit-ai/ai-elements';

const codeBlock = new CodeBlock({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 15,
  code: `function hello() {
  console.log('Hello, world!');
}`,
  language: 'javascript',
  showLineNumbers: true,
  copyable: true,
  onCopy: () => console.log('Code copied!')
});
```

#### Loader
Animated loading indicators with different styles.

```typescript
import { Loader } from '@tui-kit-ai/ai-elements';

const loader = new Loader({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 3,
  type: 'spinner', // 'spinner', 'dots', or 'pulse'
  text: 'Processing...',
  size: 'medium' // 'small', 'medium', or 'large'
});
```

#### Reasoning
Collapsible component showing AI thought process.

```typescript
import { Reasoning } from '@tui-kit-ai/ai-elements';

const reasoning = new Reasoning({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 10,
  reasoning: `I need to analyze this step by step:

1. First, identify the core issue
2. Consider possible solutions
3. Recommend the best approach`,
  expanded: false,
  onToggle: (expanded) => console.log('Expanded:', expanded)
});
```

#### Sources
Displays reference sources and citations.

```typescript
import { Sources } from '@tui-kit-ai/ai-elements';

const sources = new Sources({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 12,
  sources: [
    {
      id: '1',
      title: 'MDN Web Docs',
      url: 'https://developer.mozilla.org',
      type: 'web'
    },
    {
      id: '2',
      title: 'Node.js Documentation',
      url: 'https://nodejs.org/docs',
      type: 'document'
    }
  ],
  onSourceClick: (source) => console.log('Source clicked:', source)
});
```

#### Task
Task management component with progress tracking.

```typescript
import { Task } from '@tui-kit-ai/ai-elements';

const task = new Task({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 8,
  task: {
    id: '1',
    title: 'Code Review',
    status: 'running',
    progress: 65,
    description: 'Reviewing authentication implementation',
    result: 'Found 3 issues that need addressing'
  },
  onUpdate: (task) => console.log('Task updated:', task)
});
```

#### Tool
Tool integration component for executing AI tools.

```typescript
import { Tool } from '@tui-kit-ai/ai-elements';

const tool = new Tool({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 10,
  tool: {
    name: 'Code Analyzer',
    description: 'Analyzes code for potential issues',
    parameters: { language: 'javascript', strict: true },
    result: { issues: 3, suggestions: 5 }
  },
  onExecute: (tool, args) => console.log('Tool executed:', tool.name)
});
```

#### Image
Image display component (with ASCII representation for terminal).

```typescript
import { Image } from '@tui-kit-ai/ai-elements';

const image = new Image({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 12,
  src: 'https://example.com/image.png',
  alt: 'Example image',
  width: 20,
  height: 10
});
```

#### WebPreview
Web content preview component.

```typescript
import { WebPreview } from '@tui-kit-ai/ai-elements';

const webPreview = new WebPreview({
  parent: screen,
  top: 0,
  left: 0,
  right: 0,
  height: 8,
  url: 'https://github.com/vercel/ai',
  title: 'Vercel AI SDK',
  description: 'Library for building AI-powered applications',
  onOpen: (url) => console.log('Opening URL:', url)
});
```

## Installation

```bash
npm install @tui-kit-ai/ai-elements
```

## Dependencies

- `blessed` - Terminal UI library
- `@tui-kit-ai/core` - Core TUI components
- `@tui-kit-ai/ai` - AI integration utilities
- `ai` - Vercel AI SDK

## Usage Example

```typescript
import blessed from 'blessed';
import { Conversation, PromptInput, Response } from '@tui-kit-ai/ai-elements';

const screen = blessed.screen({ smartCSR: true });

const conversation = new Conversation({
  parent: screen,
  top: 0,
  left: 0,
  right: '50%',
  bottom: 4,
  messages: []
});

const promptInput = new PromptInput({
  parent: screen,
  left: 0,
  right: '50%',
  bottom: 0,
  height: 4,
  onSubmit: (text) => {
    // Handle user input
    conversation.addMessage({ role: 'user', content: text });
  }
});

const response = new Response({
  parent: screen,
  top: 0,
  left: '50%',
  right: 0,
  height: '100%',
  content: 'Welcome to AI Elements!'
});

screen.render();
```

## Demo

Run the demo application to see all components in action:

```bash
npm run tsx:ai-elements-demo
```

## Features

- **Full AI Elements Compatibility**: All components from ai-sdk.dev/elements
- **Terminal Optimized**: Designed specifically for terminal interfaces
- **Interactive**: Full keyboard and mouse support
- **Customizable**: Extensive theming and styling options
- **TypeScript**: Full type safety and IntelliSense support
- **Accessible**: Keyboard navigation and screen reader friendly

## Contributing

Contributions are welcome! Please read our contributing guidelines and submit pull requests for any improvements.

## License

MIT License - see LICENSE file for details.