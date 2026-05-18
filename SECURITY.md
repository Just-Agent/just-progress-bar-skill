# Security Policy

## Supported versions

The project is pre-1.0. During early development, security fixes target the latest tagged release and the main branch.

## Reporting vulnerabilities

Do not disclose vulnerabilities publicly before maintainers can assess them. Provide:

- affected package or app;
- reproduction steps;
- expected and actual behavior;
- potential impact;
- suggested fix if known.

## Security scope

In scope:

- CLI file write behavior;
- generated code that could encourage unsafe DOM usage;
- MCP helper inputs and outputs;
- recipe validation and output paths;
- dependency and build configuration issues.

Out of scope:

- copied third-party assets not accepted into this repository;
- host Agent runtime vulnerabilities outside this repository;
- issues caused by modifying generated code after export.

## Safe defaults

- Recipe and CLI generation should create explicit output files or directories.
- Accessibility audit output should be advisory and transparent.
- The repository should not bundle secrets, credentials, or hidden telemetry.
