# Shamir Share Format Specification

## Purpose

Defines a standard representation for Shamir Secret Sharing components.

---

## Structure

```json
{
  "share_id": 1,
  "threshold": 3,
  "total_shares": 5
}
```

---

## Required Fields

- share_id
- threshold
- total_shares

---

## Validation Rules

- threshold <= total_shares
- share identifiers must be unique
- reconstruction must satisfy threshold

---

## Future Extensions

- checksum support
- metadata support
