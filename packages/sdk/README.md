# @cadcamfun/tui-ai-sdk

Pacchetto unico che raggruppa Core, AI, Agents, Providers, Chat‑TUI, AI Elements e CLI in un solo SDK.

- Node: >= 18 (richiesto per `fetch` e streaming)
- Import modulari tramite subpath exports: `@cadcamfun/tui-ai-sdk/core`, `@cadcamfun/tui-ai-sdk/ai`, `@cadcamfun/tui-ai-sdk/agents`, `@cadcamfun/tui-ai-sdk/providers`, `@cadcamfun/tui-ai-sdk/chat-tui`, `@cadcamfun/tui-ai-sdk/ai-elements`
- CLI inclusa: eseguibile come `tui`

## Installazione

```bash
npm install @cadcamfun/tui-ai-sdk
# oppure
yarn add @tui-kit-ai/sdk
pnpm add @tui-kit-ai/sdk
```

## Quickstart

### Core (componenti TUI di base)
```ts
import { useTerminal, Box } from '@cadcamfun/tui-ai-sdk/core';

const { screen } = useTerminal();
const root = new Box({ parent: screen, label: ' Hello ', borderStyle: 'line' });
screen.render();
```

### AI (servizio unificato + chat)
```ts
import { AIService, ChatContainer } from '@cadcamfun/tui-ai-sdk/ai';
import { useTerminal } from '@cadcamfun/tui-ai-sdk/core';

const { screen } = useTerminal();

const ai = new AIService({
  provider: 'openai',
  apiKey: process.env.OPENAI_API_KEY,
  model: 'gpt-4o-mini'
});

const chat = new ChatContainer({ parent: screen, messages: [], ai });
screen.append(chat.root);
screen.render();
```

### Providers (OpenAI, Anthropic, Ollama)
```ts
import { OpenAIProvider, AnthropicProvider, OllamaProvider } from '@cadcamfun/tui-ai-sdk/providers';
import { AIService } from '@cadcamfun/tui-ai-sdk/ai';

const openaiClient = new OpenAIProvider(process.env.OPENAI_API_KEY, 'gpt-4o-mini');
const ai = new AIService({ provider: 'openai', model: 'gpt-4o-mini' }, undefined, openaiClient);
```

### Agents (sistema agenti)
```ts
import { AgentManager, TodoAgent } from '@cadcamfun/tui-ai-sdk/agents';

const manager = new AgentManager();
const todos = new TodoAgent({ name: 'todos' });
manager.registerAgent(todos);
await manager.startAllAgents();
```

### Chat‑TUI (componenti preconfezionati)
```ts
import { ChatLayout, MessageList, PromptEditor } from '@cadcamfun/tui-ai-sdk/ai';
// oppure componenti dedicati da '@cadcamfun/tui-ai-sdk/chat-tui' se presenti
```

### AI Elements (componenti terminal per AI)
```ts
import { 
  Conversation, 
  Message, 
  PromptInput, 
  Actions, 
  CodeBlock, 
  Loader,
  Reasoning,
  Sources,
  Task,
  Tool
} from '@cadcamfun/tui-ai-sdk/ai-elements';

// Componenti terminal equivalenti a ai-sdk.dev/elements
const conversation = new Conversation({
  parent: screen,
  messages: [],
  onMessage: (msg) => console.log('New message:', msg)
});
```

### CLI
- Esecuzione: `npx @cadcamfun/tui-ai-sdk tui`
- Installazione globale: `npm i -g @cadcamfun/tui-ai-sdk` quindi `tui`

La CLI fornisce:
- init: creare un progetto TUI‑Kit‑AI
- add: aggiungere componenti
- preset/update: gestire preset o aggiornare componenti

## Variabili ambiente
- `OPENAI_API_KEY`: per OpenAI
- `ANTHROPIC_API_KEY`: per Anthropic
- `TUI_AI_TIMEOUT_MS`, `TUI_AI_MAX_RETRIES`: timeout e retry dei provider (opzionale)
- `TUI_AI_DEBUG=1`: log diagnostici del layer AI

## Streaming e Abort
```ts
const { textStream, abort } = await ai.streamCompletion(history);
for await (const chunk of textStream) process.stdout.write(chunk);
// abort(); // annulla la richiesta in corso
```

## Import modulari
- `@cadcamfun/tui-ai-sdk/core`: componenti TUI di base
- `@cadcamfun/tui-ai-sdk/ai`: ChatContainer, AIService, StreamingText, ecc.
- `@cadcamfun/tui-ai-sdk/providers`: OpenAIProvider, AnthropicProvider, OllamaProvider
- `@cadcamfun/tui-ai-sdk/agents`: BaseAgent, AgentManager, TodoAgent
- `@cadcamfun/tui-ai-sdk/chat-tui`: componenti/chat preconfezionati (se applicabile)
- `@cadcamfun/tui-ai-sdk/ai-elements`: componenti terminal equivalenti a ai-sdk.dev/elements
- `@cadcamfun/tui-ai-sdk/cli`: accesso programmatico all’entry della CLI

## Requisiti
- Node >= 18
- Terminale con supporto UTF‑8

## Licenza
MIT
