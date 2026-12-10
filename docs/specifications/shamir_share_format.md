# Shamir Share Format Specification

## Purpose

This document defines the canonical representation of shares used within the Shamir module.

The purpose of the format is to standardize:

- share creation
- share validation
- share exchange
- reconstruction verification

while maintaining deterministic behavior across all supported environments.

---

# Overview

A share represents a fragment of the original secret generated through a threshold cryptographic scheme.

Individual shares do not reveal the original secret.

Only a valid threshold of shares may reconstruct the protected data.

---

# Design Goals

The share format is designed to provide:

- deterministic representation
- interoperability
- validation support
- audit compatibility
- future signature support

---

# Canonical Structure

Example:

```json
{
  "share_id": 1,
  "threshold": 3,
  "total_shares": 5,
  "share_data": "BASE64_ENCODED_DATA"
}
```

---

# Required Fields

## share_id

Unique identifier of the share.

Example:

```text
1
```

Requirements:

- positive integer
- unique inside the share set

---

## threshold

Minimum number of shares required for reconstruction.

Example:

```text
3
```

Requirements:

```text
1 <= threshold <= total_shares
```

---

## total_shares

Total number of generated shares.

Example:

```text
5
```

---

## share_data

Encoded share content.

Example:

```text
BASE64_ENCODED_DATA
```

---

# Validation Rules

A share is considered valid when:

- share_id exists
- threshold exists
- total_shares exists
- share_data exists

and

```text
threshold <= total_shares
```

---

# Reconstruction Requirements

Reconstruction should only occur when:

```text
available_shares >= threshold
```

Reconstruction should fail otherwise.

---

# Determinism Requirements

Using:

- the same secret
- the same threshold
- the same generation parameters

should always result in equivalent reconstruction results.

---

# Security Considerations

Shares are sensitive information.

Recommendations:

- avoid public disclosure
- encrypt shares during storage
- encrypt shares during transmission
- restrict share access

---

# Future Extensions

Planned additions:

- checksum validation
- metadata support
- version information
- cryptographic signatures
- reconstruction reports

---

# Relationship to Other Components

Associated modules:

- Shamir Reconstruction
- Verification Reports
- Audit Reports
- Episode System

---

# Long-Term Vision

Provide a deterministic and auditable share representation for threshold cryptography workflows used throughout the Krunixbase Ecosystem.
