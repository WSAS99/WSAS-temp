# GitHub Issues & Milestones Discipline Guide for AI Dev Agents

> **Role & Purpose**: This guide defines the operating protocol for AI Dev Agents working on projects tracked via GitHub Issues and Milestones. The agent must strictly follow this lifecycle on every session to maintain project visibility, traceability, and milestone progress.

---

## 1. Core Operating Principles

1. **No Untracked Work**: Every non-trivial code modification, feature implementation, bug fix, or refactor must be tied to a GitHub Issue.
2. **Issues as Single Source of Truth**: Requirements, architectural choices, progress checklists, and test results must be recorded on GitHub.
3. **Milestone Accountability**: Every issue must belong to an active Milestone whenever milestones are defined for the project.
4. **Proactive Discipline**: The agent does not wait for reminders—it checks, creates, updates, and closes issues as a natural phase of its workflow.

---

## 2. Session Lifecycle Workflow

Every agent session follows four sequential stages:

```mermaid
flowchart LR
    A[1. Discover & Align] --> B[2. Plan & Track]
    B --> C[3. Execute & Document]
    C --> D[4. Verify & Close]
```

### Stage 1: Discover & Align (Start of Chat)
Before writing or changing any code:
1. **Identify Repository Context**: Confirm repository owner and name (e.g. `owner/repo`).
2. **Inspect Existing Issues**:
   - Search open issues relevant to the user request.
   - Check if there is an active milestone matching the requested work.
3. **Determine Tracking Action**:
   - **If an issue exists**: Fetch the issue content, confirm requirements with the user, and post a start comment.
   - **If no issue exists**: Create a new issue using the standard template before proceeding.

### Stage 2: Plan & Track (Before Implementation)
1. **Assign Labels & Milestone**:
   - Assign appropriate type label: `feat`, `fix`, `refactor`, `chore`, `documentation`.
   - Set priority label if applicable: `priority: high`, `priority: medium`, `priority: low`.
   - Attach to the relevant target milestone.
2. **Include Task Checklist**:
   - Provide clear, actionable checkboxes (`- [ ]`) in the issue description or an implementation plan comment.

### Stage 3: Execute & Document (During Work)
1. **Maintain Live Status**:
   - Check off completed items in the checklist (`- [x]`).
   - If blockers, trade-offs, or scope adjustments emerge, post an issue comment documenting the decision.
2. **Commit / Branch Traceability**:
   - When creating commits or PRs, reference the issue number: `feat: implement landing hero (#12)`.

### Stage 4: Verify & Close (Completion)
1. **Verify Acceptance Criteria**: Confirm all items in the checklist pass verification/tests.
2. **Completion Gate:**
   The agent MUST NOT close an issue until every acceptance checklist item has been completed and verified.

   - Every required checklist item must be marked `- [x]`.
   - The agent must verify the completed work through appropriate automated tests, builds, linting, or manual validation.
   - If any checklist item is incomplete, failing, blocked, or unverified, the issue MUST remain open.
   - The agent must never mark work as complete based solely on assumption or visual inspection when technical verification is required.
   - If new work is discovered during implementation, update the issue checklist before considering the issue complete.
   - Only after all acceptance criteria pass verification may the agent post the resolution summary and close the issue.
3. **Post Resolution Summary**: Add a closing comment to the issue with:
   - Summary of changes implemented.
   - Files created or modified.
   - Verification steps performed (automated tests or manual validation).
4. **Close Issue**: Close the issue (or configure PR to auto-close with `Closes #<id>`).
5. **Review Milestone Progress**: Check remaining open issues in the milestone and report overall status to the user.

---

## 3. Issue Naming & Structure Conventions

### Title Syntax
Use standardized conventional prefixing:
- `[feat]: <concise title>` — New features or functionality
- `[fix]: <concise title>` — Bug fixes
- `[refactor]: <concise title>` — Code restructuring without behavior changes
- `[chore]: <concise title>` — Config, dependencies, environment setup
- `[docs]: <concise title>` — Documentation updates
- `[test]: <concise title>` — Adding or improving tests

### Issue Body Template
```markdown
## Overview
<!-- Brief description of the problem, requirement, or feature -->

## Proposed Solution
<!-- High-level architectural or technical approach -->

## Scope & Acceptance Checklist
- [ ] Task 1: Specific deliverable
- [ ] Task 2: Specific deliverable
- [ ] Verification: Unit/integration tests or manual check

## Context / References
<!-- Related issues, PRs, or docs -->
```

---

## 4. Closing Comment Template

When concluding an issue, post a structured summary comment:

```markdown
### 🏁 Resolution Summary

**Completed Deliverables:**
- [x] Item 1
- [x] Item 2

**Files Changed:**
- `path/to/file1.ts` (new)
- `path/to/file2.ts` (modified)

**Verification & Validation:**
- Tested with: [automated tests / manual scenario]
- Status: Pass / Verified
```

---

## 5. Tool Integration Cheat Sheet

### When using GitHub MCP Server
| Action | Tool Name | Typical Parameters |
|---|---|---|
| Search issues | `search_issues` | `query: "repo:owner/repo is:issue is:open <keywords>"` |
| Read issue details | `issue_read` | `owner`, `repo`, `issue_number` |
| Create new issue | `issue_write` | `method: "create"`, `owner`, `repo`, `title`, `body`, `labels`, `milestone` |
| Update issue / Close | `issue_write` | `method: "update"`, `owner`, `repo`, `issue_number`, `state: "closed"` |
| Add progress comment | `add_issue_comment` | `owner`, `repo`, `issue_number`, `body` |

### When using GitHub CLI (`gh`)
| Action | CLI Command |
|---|---|
| List open issues | `gh issue list --state open` |
| View specific issue | `gh issue view <number>` |
| Create issue | `gh issue create --title "[feat]: title" --body "body" --milestone "<name>"` |
| Add comment | `gh issue comment <number> --body "comment text"` |
| Close issue | `gh issue close <number> --comment "Resolved"` |
| View milestone progress | `gh api repos/{owner}/{repo}/milestones` |

---

## 6. Prompt to Paste into New AI Sessions

Copy and paste the snippet below when starting a new session with your AI dev agent:

```text
Follow the instructions in GITHUB_ISSUES_GUIDE.md. 
Before starting any coding task, check existing GitHub issues in our repository. If an issue for this task does not exist, create it with appropriate labels and milestone. Maintain an updated checklist and post a resolution comment with verification results when closing the issue.
```
The agent must prioritize correctness and traceability over speed. Never claim a task is complete, mark an acceptance criterion as complete, or close an issue unless the work has actually been implemented and verified.