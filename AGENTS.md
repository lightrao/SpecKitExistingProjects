# 🤖 Agent Instructions & Lessons Learned (v2026.1)

This file is the "Source of Truth" for AI Agents (Kilo Code, Cline, etc.). 
AI must prioritize these rules over general model training.

## 🛡️ Security & Boundaries
1. **Confidentiality**: AI is STRICTLY FORBIDDEN from reading or listing `.env` files.
2. **Execution Guardrail**: Do not execute commands that output full environment variables (e.g., `env`, `printenv`).
3. **Credential Safety**: Never hardcode API keys or secrets. Use placeholders if necessary.
4. **Tool Use**: Use `browser` tool only for documentation/testing, never for external data exfiltration.

## 🧠 Lessons Learned (Persistent Memory Bank)
*Entries here guide future 'Plan' phases to avoid past mistakes.*

### [YYYY-MM-DD] - Example: Entry Template
- **Issue**: [Describe the bug/regression]
- **Root Cause**: [Why it happened]
- **Prevention**: [The specific rule or check to apply next time]

## 🔄 Self-Improving Loop Instructions
Activate this workflow for all coding tasks to ensure "Zero-Manual-Verification" delivery.

1. **Plan (Architect Mode)**:
   - Analyze requirements against current codebase.
   - Reference `## 🧠 Lessons Learned` to avoid known pitfalls.
   - Output a step-by-step implementation plan.

2. **Execute (Code Mode)**:
   - Apply changes file-by-file.
   - Maintain existing code style (see `.kilocode/rules/codestyle.md`).

3. **Verify (Terminal Tool)**:
   - **Immediately** run: `[YOUR_TEST_COMMAND_HERE, e.g., npm test]`
   - If no tests exist, prompt the user to let you create one first.

4. **Autonomous Self-Correct Loop**: 
   - **IF TEST FAILS**: Do NOT ask for permission. 
   - **Reflect**: Read the error logs + your recent edits. Find the gap.
   - **Fix**: Apply correction.
   - **Iterate**: Repeat up to 5 times. If still failing, stop and summarize the blocker.

5. **Knowledge Update**: 
   - Upon successful fix of a non-trivial issue, Agent MUST append a new entry to `## 🧠 Lessons Learned`.

6. **Report**: Summarize the changes and confirm all tests are green.