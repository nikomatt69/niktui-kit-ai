# AI Elements Component Mapping

This document provides a comprehensive mapping between the original AI SDK Elements (web components) and our terminal UI equivalents.

## Overview

The AI Elements package provides terminal equivalents of all components from [ai-sdk.dev/elements](https://ai-sdk.dev/elements/overview), maintaining the same logic and functionality while adapting them for terminal interfaces using `blessed` and `@tui-kit-ai/core`.

## Component Mapping Table

| AI SDK Element | Terminal Component | Description | Key Features |
|----------------|-------------------|-------------|--------------|
| `Conversation` | `Conversation` | Manages conversation flow | Message history, streaming, error handling |
| `Message` | `Message` | Individual message display | Role indicators, actions, formatting |
| `PromptInput` | `PromptInput` | User input field | Submit handling, loading states, validation |
| `Response` | `Response` | AI response display | Streaming, loading indicators, formatting |
| `Actions` | `Actions` | Action buttons | Copy, retry, like/dislike, share |
| `Branch` | `Branch` | Multiple response options | Selection, branching logic, navigation |
| `Suggestion` | `Suggestion` | Follow-up suggestions | Clickable suggestions, auto-complete |
| `CodeBlock` | `CodeBlock` | Code display | Syntax highlighting, line numbers, copy |
| `Image` | `Image` | Image display | ASCII representation, metadata |
| `Loader` | `Loader` | Loading indicators | Spinner, dots, pulse animations |
| `Reasoning` | `Reasoning` | AI thought process | Collapsible, formatted reasoning |
| `Sources` | `Sources` | Reference citations | Clickable sources, metadata |
| `Task` | `Task` | Task management | Progress tracking, status updates |
| `Tool` | `Tool` | Tool integration | Execution, parameters, results |
| `WebPreview` | `WebPreview` | Web content preview | URL display, metadata, open action |

## Detailed Component Analysis

### 1. Conversation Component

**Original AI SDK Element:**
- Web-based conversation management
- React component with hooks
- Real-time message updates
- Streaming support

**Terminal Implementation:**
- Blessed-based conversation container
- Message list with scrolling
- Real-time updates via screen rendering
- Streaming support with chunked updates

**Key Adaptations:**
- Terminal-specific scrolling behavior
- ASCII-based role indicators (👤, 🤖)
- Terminal color schemes and borders
- Keyboard navigation support

### 2. Message Component

**Original AI SDK Element:**
- HTML message display
- Rich text formatting
- Action buttons overlay
- Responsive design

**Terminal Implementation:**
- Blessed box with formatted text
- Terminal-safe text formatting
- Action buttons as separate components
- Fixed-width terminal layout

**Key Adaptations:**
- Markdown-like formatting for terminal
- Terminal-safe color codes
- Action buttons as separate UI elements
- Role-based color coding

### 3. PromptInput Component

**Original AI SDK Element:**
- HTML input field
- Auto-resize textarea
- Submit button
- Keyboard shortcuts

**Terminal Implementation:**
- Blessed text input
- Fixed height with scrolling
- Submit button integration
- Terminal keyboard handling

**Key Adaptations:**
- Terminal input handling
- Enter key submission
- Loading state indicators
- Terminal-specific validation

### 4. Actions Component

**Original AI SDK Element:**
- HTML button group
- Icon + text buttons
- Hover states
- Click handlers

**Terminal Implementation:**
- Blessed button array
- Terminal-safe icons (emojis)
- Focus states
- Terminal click/keyboard handling

**Key Adaptations:**
- Emoji-based icons for terminal
- Terminal focus management
- Keyboard navigation
- Terminal-safe color schemes

### 5. CodeBlock Component

**Original AI SDK Element:**
- Syntax highlighting
- Copy to clipboard
- Line numbers
- Language detection

**Terminal Implementation:**
- Terminal syntax highlighting
- Terminal copy simulation
- ASCII line numbers
- Language-specific formatting

**Key Adaptations:**
- Terminal-safe syntax highlighting
- ASCII-based code formatting
- Terminal copy feedback
- Fixed-width code display

### 6. Loader Component

**Original AI SDK Element:**
- CSS animations
- Spinner/dots/pulse
- Smooth transitions
- Responsive sizing

**Terminal Implementation:**
- Terminal animation loops
- ASCII-based animations
- Frame-based updates
- Terminal-safe sizing

**Key Adaptations:**
- ASCII animation characters
- Terminal refresh loops
- Frame-based animation system
- Terminal-safe color schemes

### 7. Reasoning Component

**Original AI SDK Element:**
- Collapsible content
- Rich text formatting
- Smooth expand/collapse
- HTML structure

**Terminal Implementation:**
- Terminal collapsible box
- Terminal text formatting
- Show/hide toggle
- Terminal-safe structure

**Key Adaptations:**
- Terminal toggle mechanism
- ASCII-based formatting
- Terminal-safe text structure
- Keyboard navigation

### 8. Sources Component

**Original AI SDK Element:**
- Clickable links
- Rich metadata display
- Hover effects
- External link handling

**Terminal Implementation:**
- Terminal clickable buttons
- ASCII metadata display
- Focus effects
- Terminal link simulation

**Key Adaptations:**
- Terminal click handling
- ASCII-based metadata
- Terminal focus management
- Link simulation feedback

### 9. Task Component

**Original AI SDK Element:**
- Progress bars
- Status indicators
- Rich task display
- Interactive updates

**Terminal Implementation:**
- Terminal progress bars
- ASCII status indicators
- Terminal task display
- Real-time updates

**Key Adaptations:**
- Terminal progress visualization
- ASCII status symbols
- Terminal-safe task formatting
- Real-time terminal updates

### 10. Tool Component

**Original AI SDK Element:**
- Tool execution interface
- Parameter display
- Result visualization
- Interactive controls

**Terminal Implementation:**
- Terminal tool interface
- ASCII parameter display
- Terminal result formatting
- Terminal controls

**Key Adaptations:**
- Terminal execution feedback
- ASCII parameter formatting
- Terminal result display
- Terminal control handling

## Implementation Patterns

### 1. Component Structure
All terminal components follow a consistent pattern:
- Constructor with props
- Private render method
- Event handler setup
- Public API methods
- Cleanup/destroy methods

### 2. Terminal Adaptations
- **Colors**: Terminal-safe color schemes using blessed color names
- **Layout**: Fixed-width terminal layouts with proper positioning
- **Input**: Terminal keyboard and mouse handling
- **Output**: Terminal-safe text formatting and rendering
- **Navigation**: Keyboard navigation with Tab/Shift+Tab

### 3. Event Handling
- **Keyboard**: Enter, Tab, Escape, Ctrl+C handling
- **Mouse**: Click, hover, scroll handling
- **Focus**: Terminal focus management
- **Updates**: Real-time screen rendering

### 4. Styling
- **Borders**: Terminal-safe border styles
- **Colors**: Blessed color system
- **Typography**: Terminal-safe text formatting
- **Spacing**: Terminal-appropriate padding and margins

## Usage Patterns

### 1. Basic Setup
```typescript
import blessed from 'blessed';
import { Conversation, PromptInput } from '@tui-kit-ai/ai-elements';

const screen = blessed.screen({ smartCSR: true });
// Component setup...
screen.render();
```

### 2. Event Handling
```typescript
const conversation = new Conversation({
  // ... props
  onMessage: (message) => {
    // Handle new message
  }
});
```

### 3. State Management
```typescript
// Update component state
conversation.setMessages(newMessages);
conversation.setLoading(true);
```

### 4. Cleanup
```typescript
// Proper cleanup
conversation.destroy();
```

## Benefits of Terminal Implementation

1. **Consistency**: Same logic as web components
2. **Accessibility**: Terminal-based accessibility
3. **Performance**: Lightweight terminal rendering
4. **Integration**: Seamless integration with existing terminal apps
5. **Customization**: Terminal-specific customization options
6. **Compatibility**: Works with any terminal environment

## Future Enhancements

1. **Theming**: Advanced terminal theming system
2. **Accessibility**: Enhanced screen reader support
3. **Performance**: Optimized rendering for large datasets
4. **Integration**: Better integration with AI SDK core
5. **Documentation**: Enhanced API documentation
6. **Testing**: Comprehensive test suite

## Conclusion

The AI Elements terminal implementation provides a complete, feature-rich alternative to the web-based components while maintaining the same logical structure and functionality. The terminal adaptations ensure optimal performance and user experience in terminal environments while preserving the core AI Elements philosophy and design patterns.