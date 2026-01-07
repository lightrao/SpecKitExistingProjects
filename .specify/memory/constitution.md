<!--
Version change: [CONSTITUTION_VERSION] → 1.0.0
List of modified principles:
- Simplicity & Readability: Added concrete definition.
- Test-First Development (TDD): Added concrete definition and TDD cycle requirements.
- Modular Design: Added (New principle).
- Component & Style Reuse: Added (New principle).
Added sections:
- Technical Constraints: Established Vanilla JS/CSS/HTML as mandatory.
- Development Workflow: Defined PR and review expectations.
Removed sections: None.
Templates requiring updates:
- .specify/templates/plan-template.md (✅ updated)
- .specify/templates/tasks-template.md (✅ updated)
- README.md (✅ updated)
Follow-up TODOs: None.
-->

# Mixed Arithmetic Calculator Constitution

## Core Principles

### I. Simplicity & Readability
Code must be clear, concise, and easy to understand for any developer. Avoid over-engineering and 
prioritize maintainability. Complex solutions must be justified and documented.
**Rationale**: Ensures the project remains accessible and reduces the cost of future changes.

### II. Test-First Development (TDD)
All logic must be verified by tests before implementation. The Red-Green-Refactor cycle is strictly 
enforced. No production code is written without a failing test first.
**Rationale**: Guarantees high code quality, provides living documentation, and prevents regressions.

### III. Modular Design
Architecture must be composed of independent, decoupled modules with clear responsibilities. 
Interfaces between modules must be well-defined and minimal.
**Rationale**: Promotes scalability, simplifies testing, and allows for isolated upgrades.

### IV. Component & Style Reuse
Maximize the reuse of existing UI components and CSS styles. Before creating something new, 
check for existing patterns that can be adapted.
**Rationale**: Ensures visual consistency while reducing development effort and bundle size.

## Technical Constraints
The project must be built using Vanilla HTML, CSS, and JavaScript. External frameworks (React, 
Vue, etc.) are prohibited to maintain a zero-dependency runtime. Persistence must use CSV format.

## Development Workflow
All features require a Specification, Implementation Plan, and Task List. Tests are mandatory 
for all functional changes and must pass in the CI environment (Jest).

## Governance
This constitution supersedes all other practices. Amendments require a version bump and 
rationale documentation. All PRs must verify compliance with these principles.

**Version**: 1.0.0 | **Ratified**: 2026-01-07 | **Last Amended**: 2026-01-07
