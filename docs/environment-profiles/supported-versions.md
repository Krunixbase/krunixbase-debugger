# Tool Version Matrix

## Purpose

The Tool Version Matrix defines supported, recommended, and planned tool versions for the Krunixbase Ecosystem.

The objective is to ensure:

- deterministic behavior
- reproducible builds
- validation consistency
- long-term compatibility

---

# Runtime Versions

| Tool   | Minimum | Recommended   | Status |
| ------ | ------- | ------------- | ------ |
| Rust   | 1.85    | Latest Stable | ✅      |
| Python | 3.12    | Latest Stable | ✅      |
| Git    | 2.45    | Latest Stable | ✅      |

---

# Rust Library Versions

## Serialization

| Library    | Version | Status |
| ---------- | ------- | ------ |
| serde      | 1.x     | ✅      |
| serde_json | 1.x     | ✅      |

---

## Validation

| Library    | Version | Status |
| ---------- | ------- | ------ |
| jsonschema | 0.18+   | ✅      |

---

## Error Handling

| Library   | Version | Status |
| --------- | ------- | ------ |
| thiserror | 1.x     | ✅      |

---

## Time Management

| Library | Version | Status |
| ------- | ------- | ------ |
| chrono  | 0.4+    | ✅      |

---

## Hashing

| Library | Version | Status  |
| ------- | ------- | ------- |
| sha2    | 0.10+   | Planned |
| blake3  | 1.x     | Planned |

---

## Digital Signatures

| Library       | Version | Status  |
| ------------- | ------- | ------- |
| ed25519-dalek | 2.x     | Planned |

---

# JSON Standards Matrix

| Standard    | Version       | Support   |
| ----------- | ------------- | --------- |
| UTF-8       | Current       | ✅         |
| JSON Schema | Draft 2020-12 | ✅         |
| JSON Schema | Draft 2019-09 | ⚠ Limited |
| JSON Schema | Draft 07      | ❌         |

---

# Cargo Toolchain Matrix

| Tool         | Required | Recommended |
| ------------ | -------- | ----------- |
| cargo build  | ✅        | ✅           |
| cargo fmt    | ✅        | ✅           |
| cargo test   | ✅        | ✅           |
| cargo clippy | ✅        | ✅           |
| cargo doc    | Optional | ✅           |

---

# Operating System Matrix

| Platform       | Support Level  |
| -------------- | -------------- |
| Windows 11     | ✅ Primary      |
| Ubuntu LTS     | ✅ Primary      |
| Debian Stable  | ✅ Secondary    |
| Windows Server | ✅ Secondary    |
| macOS          | ⚠ Experimental |

---

# Krunixbase Module Compatibility

| Module               | Rust | Python | JSON Schema |
| -------------------- | ---- | ------ | ----------- |
| Validation Framework | ✅    | N/A    | ✅           |
| Audit Framework      | ✅    | N/A    | ✅           |
| Evidence Framework   | ✅    | N/A    | ✅           |
| Migration Framework  | ✅    | N/A    | ✅           |
| SeedTools            | N/A   | ✅     | Planned     |
| SeedTools Enterprise | ✅   | ✅      | Planned     |

---
