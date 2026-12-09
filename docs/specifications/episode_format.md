# Episode Format Specification

## Purpose

This document defines the canonical structure of an execution episode.

Episodes are the primary deterministic unit used by Krunixbase Debugger.

---

## Goals

- Deterministic execution tracking
- Reproducibility
- Auditability
- Consistent reporting

---

## Episode Structure

```json
{
  "episode_id": "EP-0001",
  "timestamp": "2026-01-01T00:00:00Z",
  "action": "verify",
  "status": "success"
}
```

---

## Required Fields

### episode_id

Unique identifier.

### timestamp

Creation timestamp.

### action

Action being performed.

### status

Execution result.

---

## Future Extensions

- signatures
- evidence references
- verification metadata
