# Audit Report Format Specification

## Purpose

Defines the structure of deterministic audit reports.

---

## Report Structure

```json
{
  "audit_id": "AUD-001",
  "episode_id": "EP-001",
  "result": "pass"
}
```

---

## Required Sections

### Metadata

- report id
- generation date
- version

### Verification Results

- status
- findings
- consistency checks

### Evidence

- references
- supporting artifacts

---

## Design Principles

- reproducibility
- traceability
- deterministic output
