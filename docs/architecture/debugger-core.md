# Debugger Core

## Purpose

The Core layer provides the fundamental services used by all debugger modules.

---

## Components

### debugger.js

Central debugging interface.

Responsibilities:

- log management
- diagnostic records
- centralized output

---

### logger.js

Provides logging methods.

Currently implemented levels:

- info
- warn
- error

Planned extension:

- debug

---

### Logger and Debugger Responsibilities

The Logger module provides lightweight console output helpers.

The Debugger module validates log entries, stores diagnostic
records, and exposes them through its public interface.

Both modules currently operate independently.

Direct integration between Logger and Debugger is not required
by the current Core implementation.

---

### diagnostics.js

Collects runtime information.

Examples:

- browser details
- language settings
- connectivity status

---

### error-handler.js

Processes application errors.

Responsibilities:

- error normalization
- stack trace handling
- reporting

---

### event-bus.js

Provides event-driven communication.

Responsibilities:

- event registration
- event publication
- listener management

---

## Design Principles

- Lightweight
- Deterministic
- Dependency-free
- Extensible
