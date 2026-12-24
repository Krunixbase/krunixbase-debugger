# Publication Checklist 
 
## Krunixbase Publication Standard

**Policy Version:** 1.0
**Status:** Active
**Scope:** Krunixbase Debugger Repository

### Purpose

This publication standard defines the minimum requirements for reviewing,
validating, committing, and publishing changes within Krunixbase Debugger.

Its objective is to maintain a consistent, secure, reproducible, and
auditable development history.

### Core Principles

#### 1. Traceability

Every published change must have a clear purpose and a traceable Git history.

- Use descriptive commit messages.
- Keep commits focused on a defined scope.
- Review changes before staging and committing.

#### 2. Verification

Changes must pass the checks applicable to their scope.

- Documentation changes require documentation review.
- Code changes require relevant build and test checks.
- Security-sensitive changes require additional review.
- Unavailable checks must be documented, never reported as passed.

#### 3. Consistency

Code, documentation, specifications, and architecture must remain aligned.

- Maintain consistent terminology.
- Verify internal documentation references.
- Update affected documentation when behavior changes.
- Distinguish implemented features from planned capabilities.

#### 4. Security

Publication must not expose sensitive information or introduce
unreviewed security risks.

- Never commit credentials, private keys, or seed phrases.
- Review changes for accidental disclosure.
- Document security exceptions and their justification.
- Follow the repository security policy.

#### 5. Reproducibility

Development and verification procedures should be reproducible.

- Document relevant tools and configurations.
- Preserve meaningful test results.
- Record dependency changes.
- Use version-controlled configuration where applicable.

### Publication Workflow

All changes should follow:

1. Review
2. Validation
3. Staging
4. Commit
5. Push
6. Post-Publication Verification

### Publication Categories

The repository distinguishes three publication categories:

- **Documentation Publication:** Markdown, architecture, research, and specifications.
- **Code Publication:** Source code, tests, dependencies, and configuration.
- **Release Publication:** Versioned software releases and associated artifacts.

Each category must satisfy its applicable publication checks.

### Publication Rule

A change is ready for publication only when all applicable checks
have passed and no unresolved blocking issues remain.

Checks that cannot be executed must be explicitly marked as
not applicable or not verified, with a documented reason.

---

## Documentation Review 
 
### Specifications 
 
- [ ] All new documents are located in the correct directory. 
- [ ] File names follow project naming conventions. 
- [ ] Each specification contains a Purpose section. 
- [ ] Each specification contains a Long-Term Vision section. 
- [ ] JSON examples match schema definitions. 
- [ ] Terminology is consistent across documents. 
 
### Research 
 
- [ ] Introduction section present. 
- [ ] Design Goals section present. 
- [ ] Future Directions section present. 
- [ ] Relationship to Other Components section present. 
 
--- 
 
## Architecture Consistency 
 
Verify alignment with: 
 
- [ ] Validation Framework 
- [ ] Audit Framework 
- [ ] Evidence Framework 
- [ ] Migration Framework 
 
Verify consistency of: 
 
- [ ] Record Versioning 
- [ ] Canonicalization Rules 
- [ ] Timestamp Policy 
- [ ] Hash Linking Rules 
- [ ] Migration Strategy 
 
--- 
 
## Schema Review 
 
Directory: 
 
```text 
schemas/ 
``` 
 
Checks: 
 
- [ ] Schema validates successfully. 
- [ ] Required fields are correct. 
- [ ] Field names are consistent. 
- [ ] Schema examples remain valid. 
- [ ] additionalProperties policy is correct. 
 
--- 
 
## Validation Framework 
 
- [ ] ValidationReport is up to date. 
- [ ] ValidationIssue is up to date. 
- [ ] ValidationSeverity is up to date. 
- [ ] Validator contracts match implementation. 
- [ ] Validation tests pass. 
 
--- 
 
## Dependency Governance 
 
### Cargo 
 
- [ ] Cargo.toml reviewed. 
- [ ] Cargo.lock reviewed. 
- [ ] No unnecessary dependencies introduced. 
 
### cargo-deny 
 
```bash 
cargo deny check 
``` 
 
- [ ] No unresolved advisories. 
- [ ] No undocumented exceptions. 
- [ ] deny.toml reviewed. 
 
### Dependency Exceptions 
 
File: 
 
```text 
docs/security/dependency-exceptions.md 
``` 
 
Checks: 
 
- [ ] Every exception has an ID. 
- [ ] Every exception has a reason. 
- [ ] Every exception has an owner. 
- [ ] Every exception has a review date. 
- [ ] Every exception has an expiration date. 
- [ ] No exception exceeds 90 days. 
- [ ] No exception is expired. 
- [ ] Every exception exists in deny.toml. 
 
--- 
 
## Build Verification 
 
```bash 
cargo build 
``` 
 
- [ ] Build completes successfully. 
 
--- 
 
## Quality Gate 
 
```bash 
cargo fmt --check 
``` 
 
- [ ] Formatting passes. 
 
```bash 
cargo clippy 
``` 
 
- [ ] No critical warnings. 
 
--- 
 
## Test Verification 
 
```bash 
cargo test 
``` 
 
- [ ] All tests pass. 
 
### Validation Tests 
 
- [ ] ValidationIssue tests pass. 
- [ ] ValidationReport tests pass. 
- [ ] Schema validation tests pass. 
- [ ] Migration validation tests pass. 
 
### Dependency Governance Tests 
 
- [ ] Exception documentation tests pass. 
- [ ] Exception expiration tests pass. 
- [ ] deny.toml consistency tests pass. 
 
--- 
 
## Dependency Audit 
 
Review: 
 
```bash 
cargo tree 
cargo tree --duplicates 
``` 
 
Checks: 
 
- [ ] No unexpected dependencies. 
- [ ] No suspicious transitive dependencies. 
- [ ] Duplicate dependencies reviewed. 
- [ ] Dependency graph remains manageable. 
 
--- 
 
## Git Review 
 
```bash 
git status 
``` 
 
- [ ] No unintended changes present. 
 
```bash 
git diff 
``` 
 
- [ ] Changes reviewed before commit. 
 
--- 
 
## Commit Review 
 
- [ ] Commit scope is focused. 
- [ ] Commit message follows convention. 
 
Examples: 
 
```text 
docs: add dependency audit policy 
feat: add validation report engine 
test: add exception expiration coverage 
build: add cargo-deny configuration 
``` 
 
--- 
 
## Release Readiness 
 
- [ ] Tooling matrix updated. 
- [ ] Compatibility matrix updated. 
- [ ] Documentation committed. 
- [ ] Tests pass. 
- [ ] Dependency audit completed. 
- [ ] No expired exceptions. 
- [ ] Architecture remains consistent. 
 
--- 
 
## Final Publication Gate

Run all checks applicable to the change scope.

### Documentation Changes

Required:

```bash
git diff --check
git status
```

Documentation changes must also pass the relevant documentation
and architecture consistency reviews.

### JavaScript Changes

Run applicable JavaScript build, lint, and test checks when configured.

Unavailable checks must be documented as not verified.

### Rust Changes

When a valid Cargo project is configured, run:

```bash
cargo fmt --check
cargo clippy
cargo test
```

If cargo-deny is configured, also run:

```bash
cargo deny check
```

### Final Git Review

```bash
git status
git diff
git log --oneline -10
```

Only applicable checks must pass before publication.

Checks that cannot be executed must be documented with a reason.

---
