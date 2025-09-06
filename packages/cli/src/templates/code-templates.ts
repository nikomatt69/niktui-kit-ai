// Code templates using the actual TUI-Kit-AI components

export const CODE_TEMPLATES = {
  'dashboard-main': `#!/usr/bin/env node

import {
  useTerminal,
  Box,
  Panel,
  Tabs,
  Table,
  Gauge,
  ProgressBar,
  StatusIndicator,
  Badge,
  Button,
  Select,
  SearchBox,
  Modal,
  Breadcrumb,
  StatusBar,
  LogViewer,
  Text,
  Heading,
  Card,
  Grid,
  Flex,
  TextInput,
  Notification,
  Tooltip
} from '@tui-kit-ai/core';
import { AIService, EnvironmentConfig, ChatContainer } from '@tui-kit-ai/ai';
import chalk from 'chalk';
import * as dotenv from 'dotenv';

dotenv.config();

class EnterpriseDashboard {
  private terminal: ReturnType<typeof useTerminal>;
  private aiService?: AIService;
  
  constructor() {
    this.terminal = useTerminal();
    this.setupAI();
    this.setupUI();
    this.run();
  }

  private async setupAI() {
    try {
      const envConfig = new EnvironmentConfig();
      const config = envConfig.getDefaultConfig();
      if (config) {
        this.aiService = new AIService(config);
        console.log(chalk.green('✅ AI service connected'));
      }
    } catch (error) {
      console.error(chalk.red('❌ AI setup failed:'), error);
    }
  }

  private setupUI() {
    // Main container
    const mainContainer = new Box({
      parent: this.terminal.screen,
      width: '100%',
      height: '100%'
    });

    // Header with breadcrumbs
    const headerContainer = new Box({
      parent: mainContainer.el,
      top: 0,
      left: 0,
      right: 0,
      height: 4,
      borderStyle: 'line',
      borderColor: 'cyan'
    });

    const title = new Heading({
      parent: headerContainer.el,
      text: '📊 Enterprise Dashboard',
      level: 1,
      color: 'cyan',
      top: 1,
      left: 2
    });

    const breadcrumbs = new Breadcrumb({
      parent: headerContainer.el,
      items: ['Home', 'Dashboard', 'Analytics'],
      top: 2,
      left: 2
    });

    // Main content area with grid layout
    const contentContainer = new Box({
      parent: mainContainer.el,
      top: 4,
      left: 0,
      right: 0,
      bottom: 3
    });

    // Left panel - Metrics
    const metricsPanel = new Panel({
      parent: contentContainer.el,
      title: 'System Metrics',
      width: '33%',
      height: '100%',
      borderColor: 'green'
    });

    const systemLoadGauge = new Gauge({
      parent: metricsPanel.el,
      top: 2,
      left: 2,
      width: '80%',
      height: 8,
      percentage: 75,
      label: 'System Load'
    });

    const statusIndicators = [
      { label: 'API Status', status: 'success' },
      { label: 'Database', status: 'success' },
      { label: 'Cache', status: 'warning' },
      { label: 'Queue', status: 'error' }
    ];

    statusIndicators.forEach((item, index) => {
      new StatusIndicator({
        parent: metricsPanel.el,
        status: item.status as any,
        text: item.label,
        top: 11 + index,
        left: 2
      });
    });

    // Center panel - Data table
    const dataPanel = new Panel({
      parent: contentContainer.el,
      title: 'Data Overview',
      left: '33%',
      width: '34%',
      height: '100%',
      borderColor: 'yellow'
    });

    const dataTable = new Table({
      parent: dataPanel.el,
      top: 2,
      left: 1,
      right: 1,
      bottom: 1,
      headers: ['Service', 'Status', 'Uptime', 'Load'],
      data: [
        ['API Gateway', '🟢 Online', '99.9%', '45%'],
        ['Database', '🟢 Online', '99.8%', '32%'],
        ['Cache Service', '🟡 Warning', '99.5%', '78%'],
        ['Message Queue', '🔴 Error', '95.2%', '12%']
      ]
    });

    // Right panel - AI Insights
    const aiPanel = new Panel({
      parent: contentContainer.el,
      title: 'AI Insights',
      left: '67%',
      width: '33%',
      height: '100%',
      borderColor: 'magenta'
    });

    const insightsText = new Text({
      parent: aiPanel.el,
      top: 2,
      left: 2,
      right: 2,
      content: 'AI insights will appear here...',
      wrap: true
    });

    const generateInsightsButton = new Button({
      parent: aiPanel.el,
      text: '🧠 Generate Insights',
      bottom: 2,
      left: 2,
      right: 2,
      height: 3,
      color: 'magenta'
    });

    generateInsightsButton.on('press', async () => {
      if (this.aiService) {
        insightsText.setContent('Generating AI insights...');
        // AI logic would go here
      }
    });

    // Status bar
    const statusBar = new StatusBar({
      parent: mainContainer.el,
      bottom: 0,
      left: 0,
      right: 0,
      height: 3,
      items: [
        'Dashboard Active',
        'AI: Connected',
        'Users: 1,234',
        'Load: 45%'
      ]
    });

    this.terminal.screen.render();
  }

  run() {
    console.log(chalk.blue('🚀 Enterprise Dashboard started'));
    console.log(chalk.gray('Press Escape to exit'));
    
    this.terminal.screen.key(['escape'], () => {
      process.exit(0);
    });
  }
}

if (require.main === module) {
  new EnterpriseDashboard();
}`,

  'analytics-main': `#!/usr/bin/env node

import {
  useTerminal,
  Box,
  Tabs,
  Table,
  Gauge,
  ProgressBar,
  Select,
  SearchBox,
  Modal,
  Panel,
  Button,
  Text,
  Heading,
  Badge,
  StatusIndicator,
  LogViewer,
  Tree
} from '@tui-kit-ai/core';
import { AIService, EnvironmentConfig } from '@tui-kit-ai/ai';
import chalk from 'chalk';
import * as dotenv from 'dotenv';

dotenv.config();

class DataAnalyticsSuite {
  private terminal: ReturnType<typeof useTerminal>;
  private aiService?: AIService;
  
  constructor() {
    this.terminal = useTerminal();
    this.setupAI();
    this.setupUI();
    this.run();
  }

  private async setupAI() {
    try {
      const envConfig = new EnvironmentConfig();
      const config = envConfig.getDefaultConfig();
      if (config) {
        this.aiService = new AIService(config);
        console.log(chalk.green('✅ AI Analytics Engine connected'));
      }
    } catch (error) {
      console.error(chalk.red('❌ AI setup failed:'), error);
    }
  }

  private setupUI() {
    const mainContainer = new Box({
      parent: this.terminal.screen,
      width: '100%',
      height: '100%'
    });

    const title = new Heading({
      parent: mainContainer.el,
      text: '📈 AI Data Analytics Suite',
      level: 1,
      color: 'blue',
      top: 1,
      left: 2
    });

    // Tab system for different analytics views
    const tabsContainer = new Tabs({
      parent: mainContainer.el,
      top: 4,
      left: 0,
      right: 0,
      bottom: 3,
      tabs: ['Data Explorer', 'Visualizations', 'AI Insights', 'Reports'],
      activeTab: 0
    });

    this.terminal.screen.render();
  }

  run() {
    console.log(chalk.blue('🚀 Data Analytics Suite started'));
    console.log(chalk.gray('Use Tab to navigate, Escape to exit'));
  }
}

if (require.main === module) {
  new DataAnalyticsSuite();
}`,

  'monitoring-main': `#!/usr/bin/env node

import {
  useTerminal,
  Box,
  Panel,
  Tabs,
  Table,
  Gauge,
  ProgressBar,
  StatusIndicator,
  Badge,
  LogViewer,
  Button,
  Select,
  Modal,
  Text,
  Heading,
  Breadcrumb,
  StatusBar
} from '@tui-kit-ai/core';
import { AIService, EnvironmentConfig } from '@tui-kit-ai/ai';
import chalk from 'chalk';
import * as dotenv from 'dotenv';

dotenv.config();

class DevOpsMonitoringSuite {
  private terminal: ReturnType<typeof useTerminal>;
  private aiService?: AIService;
  private systemMetrics = {
    cpu: 0,
    memory: 0,
    disk: 0,
    network: 0
  };
  
  constructor() {
    this.terminal = useTerminal();
    this.setupAI();
    this.setupUI();
    this.startMonitoring();
    this.run();
  }

  private async setupAI() {
    try {
      const envConfig = new EnvironmentConfig();
      const config = envConfig.getDefaultConfig();
      if (config) {
        this.aiService = new AIService(config);
        console.log(chalk.green('✅ AI Monitoring Intelligence connected'));
      }
    } catch (error) {
      console.error(chalk.red('❌ AI setup failed:'), error);
    }
  }

  private setupUI() {
    const mainContainer = new Box({
      parent: this.terminal.screen,
      width: '100%',
      height: '100%'
    });

    const title = new Heading({
      parent: mainContainer.el,
      text: '⚡ DevOps Monitoring Suite',
      level: 1,
      color: 'yellow',
      top: 1,
      left: 2
    });

    // System metrics panel
    const metricsPanel = new Panel({
      parent: mainContainer.el,
      title: 'System Metrics',
      top: 4,
      left: 0,
      width: '50%',
      height: '50%',
      borderColor: 'green'
    });

    // CPU Gauge
    const cpuGauge = new Gauge({
      parent: metricsPanel.el,
      top: 2,
      left: 2,
      width: '40%',
      height: 6,
      percentage: this.systemMetrics.cpu,
      label: 'CPU Usage'
    });

    // Memory Gauge
    const memoryGauge = new Gauge({
      parent: metricsPanel.el,
      top: 2,
      right: 2,
      width: '40%',
      height: 6,
      percentage: this.systemMetrics.memory,
      label: 'Memory Usage'
    });

    // Service status indicators
    const servicesPanel = new Panel({
      parent: mainContainer.el,
      title: 'Services Status',
      top: 4,
      left: '50%',
      width: '50%',
      height: '50%',
      borderColor: 'blue'
    });

    const services = [
      { name: 'Web Server', status: 'success' },
      { name: 'Database', status: 'success' },
      { name: 'Cache', status: 'warning' },
      { name: 'Queue Worker', status: 'error' }
    ];

    services.forEach((service, index) => {
      new StatusIndicator({
        parent: servicesPanel.el,
        status: service.status as any,
        text: service.name,
        top: 2 + index * 2,
        left: 2
      });
    });

    // Log viewer
    const logsPanel = new Panel({
      parent: mainContainer.el,
      title: 'System Logs',
      top: '54%',
      left: 0,
      right: 0,
      bottom: 3,
      borderColor: 'red'
    });

    const logViewer = new LogViewer({
      parent: logsPanel.el,
      top: 1,
      left: 1,
      right: 1,
      bottom: 1,
      logs: [
        { timestamp: new Date().toISOString(), level: 'info', message: 'System monitoring started' },
        { timestamp: new Date().toISOString(), level: 'warning', message: 'High memory usage detected' },
        { timestamp: new Date().toISOString(), level: 'error', message: 'Queue worker connection failed' }
      ]
    });

    // Status bar
    const statusBar = new StatusBar({
      parent: mainContainer.el,
      bottom: 0,
      left: 0,
      right: 0,
      height: 3,
      items: [
        'Monitoring Active',
        'Alerts: 2',
        'Services: 4/4',
        'AI: Connected'
      ]
    });

    this.terminal.screen.render();
  }

  private startMonitoring() {
    // Simulate real-time monitoring
    setInterval(() => {
      this.systemMetrics.cpu = Math.random() * 100;
      this.systemMetrics.memory = Math.random() * 100;
      // Update UI with new metrics
    }, 2000);
  }

  run() {
    console.log(chalk.yellow('⚡ DevOps Monitoring Suite started'));
    console.log(chalk.gray('Monitoring system metrics in real-time...'));
  }
}

if (require.main === module) {
  new DevOpsMonitoringSuite();
}`,

  'chat-main': `#!/usr/bin/env node

import {
  useTerminal,
  Box,
  Panel,
  Tabs,
  Button,
  TextInput,
  SearchBox,
  Modal,
  StatusBar,
  Badge,
  Text,
  Heading,
  ProgressBar
} from '@tui-kit-ai/core';
import { AIService, EnvironmentConfig, ChatContainer } from '@tui-kit-ai/ai';
import chalk from 'chalk';
import * as dotenv from 'dotenv';

dotenv.config();

class EnterpriseAIChatInterface {
  private terminal: ReturnType<typeof useTerminal>;
  private aiService?: AIService;
  private chatContainer?: ChatContainer;
  
  constructor() {
    this.terminal = useTerminal();
    this.setupAI();
    this.setupUI();
    this.run();
  }

  private async setupAI() {
    try {
      const envConfig = new EnvironmentConfig();
      const config = envConfig.getDefaultConfig();
      if (config) {
        this.aiService = new AIService(config);
        console.log(chalk.green('✅ Enterprise AI Chat connected'));
      }
    } catch (error) {
      console.error(chalk.red('❌ AI setup failed:'), error);
    }
  }

  private setupUI() {
    const mainContainer = new Box({
      parent: this.terminal.screen,
      width: '100%',
      height: '100%'
    });

    const title = new Heading({
      parent: mainContainer.el,
      text: '💬 Enterprise AI Chat Interface',
      level: 1,
      color: 'green',
      top: 1,
      left: 2
    });

    // Chat configuration panel
    const configPanel = new Panel({
      parent: mainContainer.el,
      title: 'Chat Configuration',
      top: 4,
      left: 0,
      width: '30%',
      height: '100%',
      borderColor: 'cyan'
    });

    // Main chat area
    const chatPanel = new Panel({
      parent: mainContainer.el,
      title: 'Chat Interface',
      top: 4,
      left: '30%',
      width: '70%',
      bottom: 3,
      borderColor: 'green'
    });

    if (this.aiService) {
      this.chatContainer = new ChatContainer({
        parent: chatPanel.el,
        messages: [
          { role: 'assistant', content: 'Welcome to the Enterprise AI Chat Interface! How can I assist you today?' }
        ],
        ai: this.aiService,
        systemPrompt: 'You are an enterprise AI assistant. Provide professional, helpful responses.',
        onError: (error) => console.error('Chat error:', error)
      });
    }

    this.terminal.screen.render();
  }

  run() {
    console.log(chalk.green('💬 Enterprise AI Chat Interface started'));
    console.log(chalk.gray('Start chatting with the AI assistant...'));
  }
}

if (require.main === module) {
  new EnterpriseAIChatInterface();
}`,

  'api-suite-main': `#!/usr/bin/env node

import {
  useTerminal,
  Box,
  Tabs,
  Table,
  Button,
  TextInput,
  Select,
  Modal,
  Panel,
  Tree,
  Badge,
  Text,
  Heading,
  ProgressBar,
  StatusIndicator,
  LogViewer
} from '@tui-kit-ai/core';
import { AIService, EnvironmentConfig } from '@tui-kit-ai/ai';
import chalk from 'chalk';
import * as dotenv from 'dotenv';

dotenv.config();

class APIDevSuite {
  private terminal: ReturnType<typeof useTerminal>;
  private aiService?: AIService;
  
  constructor() {
    this.terminal = useTerminal();
    this.setupAI();
    this.setupUI();
    this.run();
  }

  private async setupAI() {
    try {
      const envConfig = new EnvironmentConfig();
      const config = envConfig.getDefaultConfig();
      if (config) {
        this.aiService = new AIService(config);
        console.log(chalk.green('✅ AI API Assistant connected'));
      }
    } catch (error) {
      console.error(chalk.red('❌ AI setup failed:'), error);
    }
  }

  private setupUI() {
    const mainContainer = new Box({
      parent: this.terminal.screen,
      width: '100%',
      height: '100%'
    });

    const title = new Heading({
      parent: mainContainer.el,
      text: '🔧 API Development Suite',
      level: 1,
      color: 'blue',
      top: 1,
      left: 2
    });

    // Request builder panel
    const requestPanel = new Panel({
      parent: mainContainer.el,
      title: 'Request Builder',
      top: 4,
      left: 0,
      width: '50%',
      height: '100%',
      borderColor: 'blue'
    });

    // HTTP method selector
    const methodSelect = new Select({
      parent: requestPanel.el,
      top: 2,
      left: 2,
      width: 15,
      height: 3,
      options: [
        { label: 'GET', value: 'GET' },
        { label: 'POST', value: 'POST' },
        { label: 'PUT', value: 'PUT' },
        { label: 'DELETE', value: 'DELETE' }
      ],
      selectedIndex: 0
    });

    // URL input
    const urlInput = new TextInput({
      parent: requestPanel.el,
      top: 2,
      left: 18,
      right: 2,
      height: 3,
      placeholder: 'Enter API endpoint URL...'
    });

    // Send button
    const sendButton = new Button({
      parent: requestPanel.el,
      text: '📤 Send Request',
      top: 6,
      left: 2,
      width: 18,
      height: 3,
      color: 'green'
    });

    // Response panel
    const responsePanel = new Panel({
      parent: mainContainer.el,
      title: 'Response',
      top: 4,
      left: '50%',
      width: '50%',
      bottom: 3,
      borderColor: 'green'
    });

    const responseText = new Text({
      parent: responsePanel.el,
      top: 2,
      left: 2,
      right: 2,
      bottom: 2,
      content: 'Response will appear here...',
      scrollable: true,
      wrap: true
    });

    sendButton.on('press', async () => {
      const url = urlInput.getValue();
      const method = methodSelect.getValue();
      
      if (url) {
        responseText.setContent('Sending request...');
        // API request logic would go here
        setTimeout(() => {
          responseText.setContent(\`\${method} request sent to: \${url}\`);
        }, 1000);
      }
    });

    this.terminal.screen.render();
  }

  run() {
    console.log(chalk.blue('🔧 API Development Suite started'));
    console.log(chalk.gray('Build and test your APIs...'));
  }
}

if (require.main === module) {
  new APIDevSuite();
}`,

  'dashboard-package': `{
  "name": "enterprise-dashboard",
  "version": "1.0.0",
  "description": "Enterprise Dashboard built with TUI-Kit-AI",
  "main": "dist/index.js",
  "scripts": {
    "dev": "tsx src/index.ts",
    "build": "tsc",
    "start": "node dist/index.js",
    "clean": "rimraf dist"
  },
  "dependencies": {
    "@tui-kit-ai/core": "*",
    "@tui-kit-ai/ai": "*",
    "@tui-kit-ai/agents": "*",
    "dotenv": "^16.4.5",
    "chalk": "^5.3.0",
    "date-fns": "^3.6.0",
    "uuid": "^9.0.1",
    "ws": "^8.14.2",
    "node-cron": "^3.0.3"
  },
  "devDependencies": {
    "tsx": "^4.16.5",
    "typescript": "^5.5.4",
    "rimraf": "^6.0.1"
  }
}`,

  'tsconfig': `{
  "compilerOptions": {
    "target": "ES2020",
    "module": "CommonJS",
    "moduleResolution": "node",
    "outDir": "dist",
    "rootDir": "src",
    "strict": true,
    "esModuleInterop": true,
    "skipLibCheck": true,
    "forceConsistentCasingInFileNames": true,
    "declaration": true,
    "declarationMap": true,
    "sourceMap": true
  },
  "include": ["src/**/*"],
  "exclude": ["node_modules", "dist"]
}`,

  'env-example': `# AI Provider Configuration
OPENAI_API_KEY=your_openai_api_key_here
ANTHROPIC_API_KEY=your_anthropic_api_key_here
OLLAMA_BASE_URL=http://localhost:11434

# Application Settings
TUI_AI_DEBUG=0
TUI_AI_TIMEOUT_MS=30000
TUI_AI_MAX_RETRIES=2
TUI_AI_DEFAULT_PROVIDER=openai

# Dashboard Configuration
DASHBOARD_REFRESH_RATE=5000
DASHBOARD_THEME=dark
DASHBOARD_MAX_LOG_ENTRIES=1000`
  ,

  // Enterprise Dashboard components
  'dashboard-component': `import { Box, Panel, Heading, StatusBar } from '@tui-kit-ai/core';
import chalk from 'chalk';

export class DashboardComponent {
  constructor(private root: any) {}

  mount() {
    const container = new Box({ parent: this.root, width: '100%', height: '100%' });
    new Panel({ parent: container.el, title: 'Overview', top: 0, left: 0, right: 0, height: 6 });
    new Heading({ parent: container.el, top: 1, left: 2, level: 2, text: 'Enterprise Dashboard' });
    new StatusBar({ parent: container.el, bottom: 0, left: 0, right: 0, height: 3, items: ['Ready'] });
    console.log(chalk.gray('[DashboardComponent] mounted'));
  }
}
`,

  'metrics-panel': `import { Panel, Gauge, StatusIndicator } from '@tui-kit-ai/core';

export class MetricsPanel {
  constructor(private parent: any) {}
  render() {
    const panel = new Panel({ parent: this.parent, title: 'System Metrics', width: '100%', height: '100%' });
    new Gauge({ parent: panel.el, top: 2, left: 2, width: 30, height: 6, percentage: 65, label: 'CPU' });
    new Gauge({ parent: panel.el, top: 2, left: 34, width: 30, height: 6, percentage: 42, label: 'Memory' });
    ['API', 'DB', 'Cache'].forEach((name, i) => new StatusIndicator({ parent: panel.el, top: 10 + i, left: 2, status: 'success', text: name }));
  }
}
`,

  'analytics-panel': `import { Panel, Table } from '@tui-kit-ai/core';

export class AnalyticsPanel {
  constructor(private parent: any) {}
  render() {
    const panel = new Panel({ parent: this.parent, title: 'Analytics', width: '100%', height: '100%' });
    new Table({ parent: panel.el, top: 2, left: 1, right: 1, bottom: 1, headers: ['Metric', 'Value'], data: [['Users', '1234'], ['Errors', '2%']] });
  }
}
`,

  'alerts-panel': `import { Panel, Text } from '@tui-kit-ai/core';

export class AlertsPanel {
  constructor(private parent: any) {}
  render() {
    const panel = new Panel({ parent: this.parent, title: 'Alerts', width: '100%', height: '100%' });
    new Text({ parent: panel.el, top: 2, left: 2, content: 'No active alerts' });
  }
}
`,

  'metrics-service': `export type MetricSample = { cpu: number; memory: number; ts: number };

export class MetricsService {
  subscribe(cb: (m: MetricSample) => void): () => void {
    const id = setInterval(() => cb({ cpu: Math.random() * 100, memory: Math.random() * 100, ts: Date.now() }), 2000);
    return () => clearInterval(id);
  }
}
`,

  'ai-service': `import { AIService, EnvironmentConfig, type AIServiceConfig } from '@tui-kit-ai/ai';

export class AppAIService {
  private svc: AIService | null = null;
  init(): void {
    const env = new EnvironmentConfig();
    const cfg: AIServiceConfig | null = env.getDefaultConfig();
    if (cfg) this.svc = new AIService(cfg);
  }
  get(): AIService | null { return this.svc; }
}
`,

  'websocket-service': `export class WebSocketService {
  private ws?: any;
  connect(url: string): void {
    try { this.ws = { url }; } catch {}
  }
}
`,

  'dashboard-types': `export type ServiceStatus = 'online' | 'warning' | 'error';
export interface ServiceInfo { name: string; status: ServiceStatus; uptime: string; load: string }
`,

  'env-config': `import * as dotenv from 'dotenv';
dotenv.config();

export const Env = {
  provider: process.env.TUI_AI_DEFAULT_PROVIDER || 'openai',
  debug: process.env.TUI_AI_DEBUG === '1',
};
`,

  // AI Chat components
  'chat-interface': `import { Box, TextInput, Button, Panel } from '@tui-kit-ai/core';
import { ChatContainer, AIService, EnvironmentConfig } from '@tui-kit-ai/ai';

export class ChatInterface {
  private chat?: ChatContainer;
  constructor(private parent: any) {}
  init() {
    const env = new EnvironmentConfig();
    const cfg = env.getDefaultConfig();
    const svc = cfg ? new AIService(cfg) : null;
    const panel = new Panel({ parent: this.parent, title: 'Chat', width: '100%', height: '100%' });
    if (svc) {
      this.chat = new ChatContainer({ parent: panel.el, ai: svc, messages: [{ role: 'assistant', content: 'Hello!' }] });
    } else {
      new Box({ parent: panel.el, top: 2, left: 2, width: 30, height: 3 });
      new TextInput({ parent: panel.el, top: 6, left: 2, width: 30 });
      new Button({ parent: panel.el, top: 6, left: 34, text: 'Send' });
    }
  }
}
`,

  'message-history': `export type Message = { role: 'user' | 'assistant'; content: string; ts?: number };
export class MessageHistory {
  private items: Message[] = [];
  add(m: Message) { this.items.push({ ...m, ts: Date.now() }); }
  all(): Message[] { return this.items; }
}
`,

  // API Suite components
  'request-builder': `import { Panel, TextInput, Select, Button } from '@tui-kit-ai/core';
export class RequestBuilder {
  constructor(private parent: any) {}
  render() {
    const panel = new Panel({ parent: this.parent, title: 'Request', width: '100%', height: '100%' });
    new TextInput({ parent: panel.el, top: 2, left: 2, width: 40, placeholder: 'https://api.example.com' });
    new Select({ parent: panel.el, top: 2, left: 44, items: ['GET', 'POST', 'PUT', 'DELETE'] });
    new Button({ parent: panel.el, top: 6, left: 2, text: 'Send' });
  }
}
`,

  'response-viewer': `import { Panel, Text } from '@tui-kit-ai/core';
export class ResponseViewer {
  constructor(private parent: any) {}
  render() {
    const panel = new Panel({ parent: this.parent, title: 'Response', width: '100%', height: '100%' });
    new Text({ parent: panel.el, top: 2, left: 2, right: 2, bottom: 2, content: 'Response will appear here...', wrap: true });
  }
}
`,

  // Monitoring suite components
  'system-monitor': `import { Panel, Gauge } from '@tui-kit-ai/core';
export class SystemMonitor {
  constructor(private parent: any) {}
  render() {
    const p = new Panel({ parent: this.parent, title: 'System', width: '100%', height: '100%' });
    new Gauge({ parent: p.el, top: 2, left: 2, width: 30, height: 6, percentage: 50, label: 'CPU' });
    new Gauge({ parent: p.el, top: 2, left: 34, width: 30, height: 6, percentage: 40, label: 'Memory' });
  }
}
`,

  'log-monitor': `import { Panel, LogViewer } from '@tui-kit-ai/core';
export class LogMonitor {
  constructor(private parent: any) {}
  render() {
    const p = new Panel({ parent: this.parent, title: 'Logs', width: '100%', height: '100%' });
    new LogViewer({ parent: p.el, top: 1, left: 1, right: 1, bottom: 1, logs: [] });
  }
}
`,

  'service-monitor': `import { Panel, StatusIndicator } from '@tui-kit-ai/core';
export class ServiceMonitor {
  constructor(private parent: any) {}
  render() {
    const p = new Panel({ parent: this.parent, title: 'Services', width: '100%', height: '100%' });
    ['API', 'DB', 'Cache'].forEach((name, i) => new StatusIndicator({ parent: p.el, top: 2 + i * 2, left: 2, status: 'success', text: name }));
  }
}
`
};

export function getTemplate(templateName: string): string {
  return CODE_TEMPLATES[templateName as keyof typeof CODE_TEMPLATES] || '';
}
