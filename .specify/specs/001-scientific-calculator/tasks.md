# Tasks: Scientific Calculator Upgrade

**Input**: Design documents from `/specs/001-scientific-calculator/`
**Prerequisites**: plan.md (required), spec.md (required for user stories)

**Tests**: Tests are MANDATORY per the Project Constitution (TDD principle).

**Organization**: Tasks are grouped by user story to enable independent implementation and testing of each story.

## Phase 1: Setup & Research

- [ ] T001 Verify existing test environment (Jest) is functional
- [ ] T002 [P] Update `package.json` with any needed math utilities (if any, though minimal requested)

---

## Phase 2: User Story 1 - Basic Scientific Functions (Priority: P1)

**Goal**: Extend the parser to support trig, log, and power functions.

### Tests for User Story 1 (MANDATORY - TDD) ⚠️

- [ ] T003 [P] [US1] Add unit tests for `sin`, `cos`, `tan` in `tests/parser.test.js`
- [ ] T004 [P] [US1] Add unit tests for `log`, `ln` in `tests/parser.test.js`
- [ ] T005 [P] [US1] Add unit tests for `pow` (x^y) and `sqrt` in `tests/parser.test.js`

### Implementation for User Story 1

- [ ] T006 [US1] Update `src/js/parser.js` to handle scientific function tokens
- [ ] T007 [US1] Implement trigonometric function evaluation logic
- [ ] T008 [US1] Implement logarithmic and power evaluation logic

**Checkpoint**: Parser verified with 100% test coverage for scientific functions.

---

## Phase 3: User Story 2 - Button-based Scientific UI (Priority: P1)

**Goal**: Add scientific buttons to the UI.

### Implementation for User Story 2

- [x] T009 [US2] Update `index.html` with new scientific button layout
- [x] T010 [US2] Update `src/css/style.css` to accommodate expanded keypad (responsive grid)
- [x] T011 [US2] Update `src/js/app.js` to bind new buttons to the parser

**Checkpoint**: UI is functional and triggers the correct scientific operations.

---

## Phase 4: User Story 3 - Calculation History (Priority: P2)

**Goal**: Ensure scientific results are persisted.

### Tests for User Story 3 (MANDATORY - TDD) ⚠️

- [x] T012 [P] [US3] Add integration tests for scientific history persistence in `tests/storage.test.js`

### Implementation for User Story 3

- [x] T013 [US3] Verify `src/js/storage.js` correctly handles scientific results (e.g., long decimals)
- [x] T014 [US3] Ensure history CSV records expressions with new functions correctly

**Checkpoint**: Scientific calculations are successfully logged to CSV.

---

## Phase 5: Polish & Validation

- [ ] T015 [P] Update documentation with new scientific features
- [ ] T016 Code cleanup and refactoring for simplicity
- [ ] T017 Final verification against Constitution gates
