# Agent Instructions & Lessons Learned

This file defines the operational rules for AI Agents and serves as a persistent knowledge base for project-specific experiences.

## 🛡️ Security Rules
1. **Confidentiality**: AI is STRICTLY FORBIDDEN from reading, accessing, or listing the `.env` file.
2. **Credential Safety**: Never include hardcoded credentials, API keys, or environment-specific values in any code suggestions.

## 🧠 Lessons Learned (Knowledge Base)
*Record significant bug patterns and their fixes here to prevent regressions and improve future performance.*

### [YYYY-MM-DD] - Example: Entry Template
- **Issue**: Short description of the bug or problem encountered.
- **Root Cause**: Explanation of why it happened.
- **Prevention/Solution**: How it was fixed and what to check in the future.

## Self-Improving Loop Instructions
When tasked with fixing a bug or implementing a feature:
1. **Plan**: Use Architect mode to analyze the task and define the change.
2. **Execute**: Switch to Code mode to apply changes.
3. **Verify**: Immediately run the relevant test command (e.g., `npm test`, `pytest`, or the command defined in this file).
4. **Self-Correct Loop**: 
   - If the test fails, do NOT ask for permission to fix it. 
   - **Reflect**: Before editing again, read the error message AND the code you just wrote. Identify the contradiction.
   - **Fix**: Apply the correction based on the reflection.
   - **Re-run**: Repeat this cycle until tests pass or you have attempted 5 times.
5. **Update Lessons Learned**: If the fix was non-obvious, the Agent MUST automatically append a new entry to the `## 🧠 Lessons Learned` section above to prevent this mistake from recurring.
6. **Report**: Only notify the user once the loop is successful or if a fundamental architectural blocker is hit.
