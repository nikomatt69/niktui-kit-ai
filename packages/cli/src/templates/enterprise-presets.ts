export type PresetType = 
  | 'dashboard' 
  | 'data-analytics' 
  | 'monitoring' 
  | 'chat-interface' 
  | 'file-manager' 
  | 'api-client' 
  | 'dev-tools'
  | 'admin-panel'
  | 'workflow-manager';

export type PresetTemplate = {
  id: string;
  name: string;
  description: string;
  type: PresetType;
  category: 'business' | 'developer' | 'analytics' | 'ai' | 'infrastructure';
  complexity: 'basic' | 'intermediate' | 'advanced' | 'enterprise';
  features: string[];
  components: string[];
  dependencies: Record<string, string>;
  structure: FileStructure;
  config: PresetConfig;
  examples?: ExampleConfig[];
};

export type FileStructure = {
  [path: string]: {
    type: 'file' | 'directory';
    content?: string;
    template?: string;
    children?: FileStructure;
  };
};

export type PresetConfig = {
  ai?: {
    providers: ('openai' | 'anthropic' | 'ollama')[];
    defaultProvider: string;
    models: string[];
  };
  database?: {
    type: 'sqlite' | 'postgres' | 'mysql' | 'mongodb';
    migrations?: boolean;
  };
  authentication?: {
    type: 'jwt' | 'session' | 'oauth';
    providers?: string[];
  };
  monitoring?: {
    metrics: boolean;
    logging: boolean;
    alerts: boolean;
  };
  theming?: {
    darkMode: boolean;
    customThemes: boolean;
    responsive: boolean;
  };
};

export type ExampleConfig = {
  name: string;
  description: string;
  file: string;
  runCommand: string;
};

// Enterprise Dashboard Template
export const ENTERPRISE_DASHBOARD: PresetTemplate = {
  id: 'enterprise-dashboard',
  name: 'Enterprise Dashboard',
  description: 'Full-featured enterprise dashboard with real-time metrics, analytics, and AI insights',
  type: 'dashboard',
  category: 'business',
  complexity: 'enterprise',
  features: [
    'Real-time metrics dashboard',
    'Interactive charts and graphs',
    'AI-powered insights and recommendations',
    'Multi-tenant support',
    'Role-based access control',
    'Custom widget system',
    'Data export functionality',
    'Alert management system',
    'Customizable layouts',
    'Advanced filtering and search'
  ],
  components: [
    'Box', 'Panel', 'Tabs', 'Table', 'Gauge', 'ProgressBar', 
    'StatusIndicator', 'Badge', 'Button', 'Select', 'SearchBox',
    'Modal', 'Breadcrumb', 'StatusBar', 'LogViewer', 'Text', 'Heading',
    'Card', 'Grid', 'Flex', 'TextInput', 'Notification', 'Tooltip'
  ],
  dependencies: {
    '@tui-kit-ai/core': '*',
    '@tui-kit-ai/ai': '*',
    '@tui-kit-ai/agents': '*',
    'dotenv': '^16.4.5',
    'chalk': '^5.3.0',
    'date-fns': '^3.6.0',
    'uuid': '^9.0.1',
    'ws': '^8.14.2',
    'node-cron': '^3.0.3'
  },
  structure: {
    'src/': { type: 'directory', children: {
      'index.ts': { type: 'file', template: 'dashboard-main' },
      'components/': { type: 'directory', children: {
        'Dashboard.ts': { type: 'file', template: 'dashboard-component' },
        'MetricsPanel.ts': { type: 'file', template: 'metrics-panel' },
        'AnalyticsPanel.ts': { type: 'file', template: 'analytics-panel' },
        'AlertsPanel.ts': { type: 'file', template: 'alerts-panel' }
      }},
      'services/': { type: 'directory', children: {
        'MetricsService.ts': { type: 'file', template: 'metrics-service' },
        'AIService.ts': { type: 'file', template: 'ai-service' },
        'WebSocketService.ts': { type: 'file', template: 'websocket-service' }
      }},
      'types/': { type: 'directory', children: {
        'dashboard.ts': { type: 'file', template: 'dashboard-types' }
      }},
      'config/': { type: 'directory', children: {
        'environment.ts': { type: 'file', template: 'env-config' }
      }}
    }},
    'package.json': { type: 'file', template: 'dashboard-package' },
    'tsconfig.json': { type: 'file', template: 'tsconfig' },
    '.env.example': { type: 'file', template: 'env-example' },
    'README.md': { type: 'file', template: 'dashboard-readme' }
  },
  config: {
    ai: {
      providers: ['openai', 'anthropic'],
      defaultProvider: 'openai',
      models: ['gpt-4', 'claude-3-sonnet-20240229']
    },
    monitoring: {
      metrics: true,
      logging: true,
      alerts: true
    },
    theming: {
      darkMode: true,
      customThemes: true,
      responsive: true
    }
  },
  examples: [
    {
      name: 'Basic Dashboard',
      description: 'Simple metrics dashboard with real-time updates',
      file: 'examples/basic-dashboard.ts',
      runCommand: 'npm run dev:basic'
    },
    {
      name: 'Advanced Analytics',
      description: 'Complex analytics with AI insights',
      file: 'examples/advanced-analytics.ts',
      runCommand: 'npm run dev:analytics'
    }
  ]
};

// AI-Powered Data Analytics Template
export const DATA_ANALYTICS_SUITE: PresetTemplate = {
  id: 'data-analytics-suite',
  name: 'AI Data Analytics Suite',
  description: 'Comprehensive data analytics platform with AI-powered insights and visualization',
  type: 'data-analytics',
  category: 'analytics',
  complexity: 'enterprise',
  features: [
    'Advanced data visualization',
    'AI-powered data analysis',
    'Interactive query builder',
    'Real-time data streaming',
    'Custom report generation',
    'Data export and sharing',
    'Predictive analytics',
    'Anomaly detection',
    'Multi-source data integration',
    'Collaborative analysis tools'
  ],
  components: [
    'Box', 'Tabs', 'Table', 'Gauge', 'ProgressBar', 'Select',
    'SearchBox', 'Modal', 'Panel', 'Button', 'Text', 'Heading',
    'Badge', 'StatusIndicator', 'LogViewer', 'Tree'
  ],
  dependencies: {
    '@tui-kit-ai/core': '*',
    '@tui-kit-ai/ai': '*',
    'dotenv': '^16.4.5',
    'chalk': '^5.3.0',
    'csv-parser': '^3.0.0',
    'json2csv': '^6.1.0',
    'date-fns': '^3.6.0',
    'lodash': '^4.17.21'
  },
  structure: {
    'src/': { type: 'directory', children: {
      'index.ts': { type: 'file', template: 'analytics-main' },
      'components/': { type: 'directory', children: {
        'DataExplorer.ts': { type: 'file', template: 'data-explorer' },
        'QueryBuilder.ts': { type: 'file', template: 'query-builder' },
        'Visualizations.ts': { type: 'file', template: 'visualizations' },
        'AIInsights.ts': { type: 'file', template: 'ai-insights' }
      }},
      'services/': { type: 'directory', children: {
        'DataService.ts': { type: 'file', template: 'data-service' },
        'AnalyticsEngine.ts': { type: 'file', template: 'analytics-engine' }
      }}
    }}
  },
  config: {
    ai: {
      providers: ['openai', 'anthropic'],
      defaultProvider: 'openai',
      models: ['gpt-4', 'claude-3-sonnet-20240229']
    }
  }
};

// DevOps Monitoring Template
export const DEVOPS_MONITORING: PresetTemplate = {
  id: 'devops-monitoring',
  name: 'DevOps Monitoring Suite',
  description: 'Comprehensive DevOps monitoring with logs, metrics, and intelligent alerting',
  type: 'monitoring',
  category: 'infrastructure',
  complexity: 'enterprise',
  features: [
    'Real-time system monitoring',
    'Log aggregation and analysis',
    'Performance metrics tracking',
    'Intelligent alerting system',
    'Service health monitoring',
    'Container and Kubernetes integration',
    'Custom dashboard creation',
    'Incident management',
    'Capacity planning tools',
    'SLA monitoring and reporting'
  ],
  components: [
    'Box', 'Panel', 'Tabs', 'Table', 'Gauge', 'ProgressBar',
    'StatusIndicator', 'Badge', 'LogViewer', 'Button', 'Select',
    'Modal', 'Text', 'Heading', 'Breadcrumb', 'StatusBar'
  ],
  dependencies: {
    '@tui-kit-ai/core': '*',
    '@tui-kit-ai/ai': '*',
    'dotenv': '^16.4.5',
    'chalk': '^5.3.0',
    'ws': '^8.14.2',
    'node-cron': '^3.0.3',
    'systeminformation': '^5.21.20'
  },
  structure: {
    'src/': { type: 'directory', children: {
      'index.ts': { type: 'file', template: 'monitoring-main' },
      'monitors/': { type: 'directory', children: {
        'SystemMonitor.ts': { type: 'file', template: 'system-monitor' },
        'LogMonitor.ts': { type: 'file', template: 'log-monitor' },
        'ServiceMonitor.ts': { type: 'file', template: 'service-monitor' }
      }}
    }}
  },
  config: {
    monitoring: {
      metrics: true,
      logging: true,
      alerts: true
    }
  }
};

// AI Chat Interface Template
export const AI_CHAT_INTERFACE: PresetTemplate = {
  id: 'ai-chat-interface',
  name: 'Enterprise AI Chat Interface',
  description: 'Advanced AI chat interface with multi-model support and conversation management',
  type: 'chat-interface',
  category: 'ai',
  complexity: 'advanced',
  features: [
    'Multi-model AI support',
    'Conversation history management',
    'Context-aware responses',
    'File upload and analysis',
    'Code syntax highlighting',
    'Response streaming',
    'Chat export functionality',
    'Custom prompt templates',
    'User authentication',
    'Rate limiting and usage tracking'
  ],
  components: [
    'Box', 'Panel', 'Tabs', 'Button', 'TextInput', 'SearchBox',
    'Modal', 'StatusBar', 'Badge', 'Text', 'Heading', 'ProgressBar'
  ],
  dependencies: {
    '@tui-kit-ai/core': '*',
    '@tui-kit-ai/ai': '*',
    'dotenv': '^16.4.5',
    'chalk': '^5.3.0',
    'highlight.js': '^11.9.0'
  },
  structure: {
    'src/': { type: 'directory', children: {
      'index.ts': { type: 'file', template: 'chat-main' },
      'components/': { type: 'directory', children: {
        'ChatInterface.ts': { type: 'file', template: 'chat-interface' },
        'MessageHistory.ts': { type: 'file', template: 'message-history' }
      }}
    }}
  },
  config: {
    ai: {
      providers: ['openai', 'anthropic', 'ollama'],
      defaultProvider: 'openai',
      models: ['gpt-4', 'claude-3-sonnet-20240229', 'llama3']
    }
  }
};

// API Development Suite Template
export const API_DEV_SUITE: PresetTemplate = {
  id: 'api-dev-suite',
  name: 'API Development Suite',
  description: 'Complete API development and testing environment with documentation tools',
  type: 'api-client',
  category: 'developer',
  complexity: 'advanced',
  features: [
    'Interactive API testing',
    'Request/Response visualization',
    'Authentication management',
    'Environment variables',
    'Collection management',
    'Response validation',
    'Performance testing',
    'API documentation generator',
    'Mock server capabilities',
    'CI/CD integration'
  ],
  components: [
    'Box', 'Tabs', 'Table', 'Button', 'TextInput', 'Select',
    'Modal', 'Panel', 'Tree', 'Badge', 'Text', 'Heading',
    'ProgressBar', 'StatusIndicator', 'LogViewer'
  ],
  dependencies: {
    '@tui-kit-ai/core': '*',
    '@tui-kit-ai/ai': '*',
    'axios': '^1.6.2',
    'dotenv': '^16.4.5',
    'chalk': '^5.3.0',
    'joi': '^17.11.0'
  },
  structure: {
    'src/': { type: 'directory', children: {
      'index.ts': { type: 'file', template: 'api-suite-main' },
      'components/': { type: 'directory', children: {
        'RequestBuilder.ts': { type: 'file', template: 'request-builder' },
        'ResponseViewer.ts': { type: 'file', template: 'response-viewer' }
      }}
    }}
  },
  config: {}
};

export const ENTERPRISE_PRESETS: Record<string, PresetTemplate> = {
  'enterprise-dashboard': ENTERPRISE_DASHBOARD,
  'data-analytics-suite': DATA_ANALYTICS_SUITE,
  'devops-monitoring': DEVOPS_MONITORING,
  'ai-chat-interface': AI_CHAT_INTERFACE,
  'api-dev-suite': API_DEV_SUITE
};

export function getPresetsByCategory(category: string): PresetTemplate[] {
  return Object.values(ENTERPRISE_PRESETS).filter(preset => preset.category === category);
}

export function getPresetsByComplexity(complexity: string): PresetTemplate[] {
  return Object.values(ENTERPRISE_PRESETS).filter(preset => preset.complexity === complexity);
}

export function getPreset(id: string): PresetTemplate | undefined {
  return ENTERPRISE_PRESETS[id];
}