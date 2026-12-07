# Krunixbase Debugger

Deterministic debugging and observability framework for the Krunixbase Ecosystem.

Krunixbase Debugger provides centralized diagnostics, error monitoring, telemetry collection, WebSocket tracing, AudioContext analysis, and integration hooks for modern JavaScript applications.

---

## Vision

The goal of Krunixbase Debugger is to provide a deterministic debugging layer shared across all Krunixbase projects.

Instead of implementing different debugging systems in every repository, projects can use a common observability framework.

Supported ecosystem targets:

- SeedTools
- Krunixbase Core
- Audio Agent
- Shamir Tools
- Whisper Streaming
- FastAPI Pipelines
- Svelte Applications
- Web3 Providers
- Deterministic Security Suite

---

## Core Features

### Error Monitoring

- Global Error Catcher
- Promise Rejection Handler
- Stack Trace Collection
- Exception Tracking

### Runtime Diagnostics

- Browser Diagnostics
- Storage Diagnostics
- Network Diagnostics
- Performance Diagnostics

### Communication Monitoring

- WebSocket Monitoring
- API Request Inspection
- Event Tracking

### Audio Diagnostics

- AudioContext Monitoring
- Media Device Diagnostics
- Streaming Diagnostics

### UI Integration

- Svelte Components
- Event Dashboard
- Error Timeline
- Diagnostic Panels

---

## Repository Structure

```text
krunixbase-debugger
|
+---.github/
|   |   PULL_REQUEST_TEMPLATE.md
|   |
|   +---ISSUE_TEMPLATE/
|   |       bug-report.md
|   |       feature-request.md
|   |
|   └── workflows/
|           ci.yml
|           security.yml
|
+---docs/
|   +---architecture/
|   |       adapters.md
|   |       debugger-core.md
|   |       event-system.md
|   |       overview.md
|   |       seedtools.md
|   |
|   +---collectors/
|   |       audio.md
|   |       browser.md
|   |       network.md
|   |       performance.md
|   |       README.md
|   |       storage.md
|   |       websocket.md
|   |
|   +---integration/
|   |       fastapi.md
|   |       seedtools.md
|   |       svelte.md
|   |
|   +---roadmap/
|   |       README.md
|   |       v0.1.x.md
|   |       v0.2.x.md
|   |       v0.3.x.md
|   |       v1.0.0.md
|   |
|   └── screenshots/
|
|
+---examples/
|
|
+---src/
|   +---adapters/
|   |       fastapi.js
|   |       generic.js
|   |       seedtools.js
|   |       svelte.js
|   |
|   +---collectors/
|   |       browser.js
|   |       index.js
|   |       network.js
|   |       performance.js
|   |       storage.js
|   |
|   +---core/
|   |       debugger.js
|   |       diagnostics.js
|   |       error-handler.js
|   |       event-bus.js
|   |       logger.js
|   |
|   +---hooks/
|   |       audio-monitor.js
|   |       global-error.js
|   |       promise-handler.js
|   |       websocket-monitor.js
|   |
|   └── ui/
|           Debugger.svelte
|           ErrorPanel.svelte
|           EventMonitor.svelte
|
└── tests
    └── unit/
            debugger.test.js
```

---

## Architecture Layers

### Core Layer

Responsible for deterministic error collection and logging.

Components:

- debugger.js
- logger.js
- diagnostics.js
- error-handler.js
- event-bus.js

### Monitoring Layer

Responsible for runtime observation.

Components:

- WebSocket Monitor
- AudioContext Monitor
- Promise Monitor
- Network Tracker
- Performance Tracker

### Integration Layer

Adapters for ecosystem projects.

Components:

- SeedTools Adapter
- FastAPI Adapter
- Svelte Adapter
- Generic Adapter

### UI Layer

Visual debugging interface.

Components:

- Debugger.svelte
- ErrorPanel.svelte
- EventMonitor.svelte
- NetworkPanel.svelte
- AudioPanel.svelte

---

## Installation

```bash
npm install krunixbase-debugger
```

---

## Example

```javascript
import { Debugger } from 'krunixbase-debugger';

const debuggerInstance = new Debugger();

debuggerInstance.log(
    'info',
    'Application started'
);
```

---

## Development Status

Current Stage:

- Architecture Design
- Module Bootstrap
- Core Layer Development

Planned:

- Telemetry Engine
- Error Timeline
- Diagnostic Dashboard
- Cross-project Integration

---

## Long-Term Objective

```text
Krunixbase Ecosystem
│
├── SeedTools
├── Krunixbase Core
├── Audio Agent
├── Whisper Streaming
├── Shamir Tools
│
└── Krunixbase Debugger
    │
    ├── Error Collection
    ├── Monitoring
    ├── Diagnostics
    ├── Telemetry
    ├── Logging
    └── Recovery Reports
```

A deterministic observability layer for the entire Krunixbase Organization.

---

## Collectors

Krunixbase Debugger currently includes:

- Browser Collector
- Network Collector
- Storage Collector
- Performance Collector

Collectors provide deterministic runtime diagnostics and environment visibility.

---

## License

MIT License
