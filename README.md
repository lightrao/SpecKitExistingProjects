# Scientific Arithmetic Calculator

A high-precision, modular calculator built for researchers using vanilla HTML, CSS, and JavaScript. This project follows strict Test-First Development (TDD) principles and provides a robust architecture for complex scientific expressions.

## Features

- **Mixed Operations**: Handles addition, subtraction, multiplication, and division.
- **Mathematical Precedence**: Respects PEMDAS/BODMAS rules (multiplication/division before addition/subtraction).
- **Parentheses Support**: Allows grouping of expressions to override default precedence.
- **CSV History Persistence**: Logs calculation history in CSV format.
- **Zero Dependencies**: Built with pure vanilla technologies (no frameworks).
- **TDD Verified**: 100% path coverage for the core parsing engine.

## Principles & Governance

This project is governed by the [Project Constitution](.specify/memory/constitution.md), which enforces:
1. **Simplicity & Readability**: Code must be accessible and maintainable.
2. **Test-First Development (TDD)**: All logic must be verified by tests before implementation.
3. **Modular Design**: Components should be decoupled and reusable.
4. **Component & Style Reuse**: Maximize reuse of existing UI components and CSS styles.
5. **Scientific Accuracy & Precision**: Rigorous handling of precision and edge cases.

## Installation

1. Clone the repository.
2. Install development dependencies:
   ```bash
   npm install
   ```

## Usage

### Running the Application
Simply open `index.html` in your web browser.

### Running Tests
The project uses Jest for unit testing. To run the test suite:
   ```bash
   npm test
   ```

## Project Structure

- `src/js/parser.js`: Core arithmetic evaluation logic.
- `src/js/storage.js`: CSV formatting and persistence logic.
- `src/js/app.js`: UI interaction and integration.
- `tests/`: Comprehensive test suite for all modules.
- `.specify/`: Governance, specifications, and implementation plans.

## License
ISC
