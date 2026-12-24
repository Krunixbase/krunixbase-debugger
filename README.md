# Krunixbase Debugger

**Deterministic debugging, diagnostics, and verification research for the Krunixbase Ecosystem.**

Krunixbase Debugger is an evolving project combining JavaScript runtime diagnostics with research and specifications for reproducible validation, auditing, and evidence management. **The repository is under active development.** Documentation of a framework or domain does not mean that its implementation is complete.

## 🎯 Vision

Build reusable, privacy-conscious debugging and verification foundations that can be integrated into independently maintained Krunixbase projects. The long-term direction combines runtime observability with structured verification artifacts and traceable audit workflows.

## 🧩 Project Areas

### ⚙️ Runtime Debugging

The repository contains initial modules for:

- JavaScript logging, event handling, and diagnostics
- Browser error and unhandled promise rejection hooks
- WebSocket and AudioContext monitoring hooks
- Browser, network, storage, and performance collectors
- Generic, SeedTools, Svelte, and FastAPI adapter scaffolding
- Svelte UI component scaffolding

These components are at different stages of development and require integration and reliability testing.

### 🔬 Verification and Evidence Research

The documentation explores:

- Episode and audit records
- JSON Schema validation and validation reports
- Canonicalization and timestamp policies
- Evidence records, references, and hash linking
- Cryptographic integrity, signatures, and attestations
- Shamir Secret Sharing and recovery verification

The Rust schema-related files are experimental. A complete Rust build configuration is not established by the current repository layout.

## 🏗️ Architecture

The project separates five concerns:

1. **Collection:** observe runtime events and diagnostic context.
2. **Validation:** assess record structure and report findings.
3. **Canonicalization and integrity:** specify reproducible representations and integrity checks.
4. **Evidence and auditing:** design traceable relationships among verification artifacts.
5. **Domain integration:** adapt shared verification concepts to specific use cases.

Only some of these concerns have initial code. Others are currently documentation and design work.

See also:

- [Architecture Overview](docs/architecture/overview.md)
- [Debugger Core](docs/architecture/debugger-core.md)
- [Evidence Chain Research](docs/research/evidence_chain.md)

## 📁 Repository Structure

| Location                     | Purpose                                                           |
| ---------------------------- | ----------------------------------------------------------------- |
| `src/core/`                  | JavaScript debugging utilities and experimental Rust schema files |
| `src/hooks/`                 | Runtime error, promise, WebSocket, and audio hooks                |
| `src/collectors/`            | Browser and runtime diagnostic collectors                         |
| `src/adapters/`              | Integration scaffolding                                           |
| `src/ui/`                    | Svelte UI component scaffolding                                   |
| `docs/architecture/`         | Architecture descriptions                                         |
| `docs/collectors/`           | Collector documentation                                           |
| `docs/specifications/`       | Record and verification format specifications                     |
| `docs/research/`             | Determinism, cryptography, evidence, and audit research           |
| `docs/domains/`              | Domain-specific research and documentation                        |
| `docs/integration/`          | Integration guides and plans                                      |
| `docs/environment-profiles/` | Tooling and compatibility guidance                                |
| `docs/roadmap/`              | Development milestones and proposals                              |
| `docs/checklists/`           | Publication review procedures                                     |
| `tests/`                     | JavaScript tests and experimental Rust test files                 |
| `.github/`                   | Contribution templates and CI workflows                           |

## 📚 Domain Documentation

Research and planned verification use cases are organized into:

- [Cryptocurrency](docs/domains/cryptocurrency/README.md)
- [Smart Contracts](docs/domains/smart-contracts/README.md)
- [Wallets](docs/domains/wallets/README.md)
- [Custody](docs/domains/custody/README.md)
- [DeFi](docs/domains/defi/README.md)
- [NFT](docs/domains/nft/README.md)

These directories describe intended verification workflows, not completed domain analyzers.

## 🚀 Getting Started

Clone the repository:

```bash
git clone https://github.com/Krunixbase/krunixbase-debugger.git
cd krunixbase-debugger
```

The repository currently contains an ES module `package.json` and local JavaScript sources. It does **not** declare `test` or `build` npm scripts in the published package manifest. Do not assume the package has been published to the npm registry.

### 💻 Local API Example (illustrative)

```javascript
import { Debugger } from './src/core/debugger.js';

const debuggerInstance = new Debugger();
debuggerInstance.log('info', 'Application started');
console.log(debuggerInstance.getLogs());
```

**Known issue:** The currently published `src/core/debugger.js` contains an invalid `console` invocation in `log()`. Fix and test this before relying on the example or treating the module as production-ready.

Rust source and test files require a verified Cargo manifest and module wiring before Rust build or test commands can be treated as supported.

## 📊 Development Status

| Area                                                               | Status                                     |
| ------------------------------------------------------------------ | ------------------------------------------ |
| JavaScript debugger and collectors                                 | Initial implementation; testing needed     |
| Hooks, adapters, and Svelte UI                                     | Early-stage scaffolding                    |
| Architecture and research documentation                            | Active development                         |
| JSON Schema / Rust validation                                      | Experimental; build integration unverified |
| Canonicalization, evidence chains, attestations, signatures        | Planned or specification-stage             |
| Cryptocurrency, smart contract, wallet, custody, DeFi, NFT domains | Documentation and research stage           |

- [Roadmap](docs/roadmap/README.md) - See the for proposed milestones.

## 🛡️ Security and Privacy

Runtime diagnostics and evidence records must not expose seed phrases, private keys, credentials, authentication tokens, or other secrets. Verification and integrity claims should be supported by tests and independent review before operational use.

 For reporting guidance, see - [SECURITY](SECURITY.md)


## 🤝 Publication and Contributions

Before publishing changes, consult the docs/checklists/publication-checklist.md. Some Rust and dependency-audit checks in the existing checklist are conditional on tooling that is not present in the current repository structure.

- [CONTRIBUTING](CONTRIBUTING.md)
- [CODE OF CONDUCT](CODE_OF_CONDUCT.md)
- [CHANGELOG](CHANGELOG.md)

## 📄 License

See LICENSE for the MIT license.
