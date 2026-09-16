# Universal AI Agent Security & Secret Safeguarding Guidelines

> **Usage Note**: This file (`AGENTS.md`) is a universal, drop-in instruction guide. You can place it in the root of any project repository, reference it in your AI assistant rules, or attach it directly into a new chat.

---

## 1. Primary Objective
These instructions establish strict operational and security boundaries for AI coding assistants. The goal is to **prevent the accidental exposure, leakage, reading, parsing, logging, staging, or committing of credentials, API keys, private tokens, connection strings, and environment secrets.**

---

## 2. Absolute File & Content Restrictions

### 2.1 Forbidden Files & Extensions
AI Agents MUST NOT inspect, read, view, parse, copy, or print the contents of any files matching these patterns:
- **Environment files**: `.env`, `.env.*` (e.g., `.env.local`, `.env.production`, `.env.development`, `.env.staging`, `.env.test`)
- **Keypairs & Certificates**: `*.pem`, `*.key`, `*.p12`, `*.pfx`, `*.crt`, `*.cer`, `*.der`
- **SSH & Auth Keys**: `*id_rsa*`, `*id_ed25519*`, `*id_ecdsa*`, `known_hosts`, `authorized_keys`
- **Cloud & Service Account Credentials**: `*credentials*.json`, `*service-account*.json`, `*serviceAccountKey*.json`, `*token*.json`, `firebase-adminsdk*.json`
- **Cloud CLI Auth Dumps**: `~/.aws/credentials`, `~/.azure/*`, `~/.config/gcloud/*`, `~/.kube/config`, `~/.netrc`
- **Database Dumps & Backups**: `*.sql.gz`, `*.dump`, `*.bak` containing production data

### 2.2 Forbidden Terminal / Shell Operations
AI Agents MUST NOT execute terminal commands or scripts that expose secrets in terminal outputs or session logs:
- **Never dump environment variables**: Do NOT run `env`, `printenv`, `set`, `Get-ChildItem env:`, `dir env:`, or query process environment tables.
- **Never output file contents of secret files**: Do NOT use `cat`, `type`, `Get-Content`, `head`, `tail`, `grep`, or file viewing tools on any forbidden secret files.
- **Never pass real secrets in CLI arguments**: Avoid running commands containing raw API keys or tokens in flags (e.g., `curl -H "Authorization: Bearer <real-token>"`). Use environment variable references or prompt the user to execute sensitive commands locally.

---

## 3. Git & Version Control Safeguards

### 3.1 Pre-Commit & Staging Rules
- **Never stage secret files**: Verify that no `.env` or credential file is staged before proposing or creating any commit (`git status` verification).
- **Never force-add ignored files**: Never run `git add -f` on any `.env` or sensitive pattern.
- **Verify `.gitignore` Coverage**: Ensure every project repository contains appropriate ignore rules:
  ```gitignore
  # Environment & Secrets
  .env
  .env.*
  !.env.example
  *.pem
  *.key
  *credentials*.json
  *service-account*.json
  ```

### 3.2 Pre-Push & PR Review
- Verify that no raw API keys (e.g., OpenAI, Stripe, AWS, GitHub, Supabase), JWT strings (e.g., `eyJ...`), or database connection strings with embedded passwords are hardcoded into source files before proposing git commits or pull requests.

---

## 4. Environment Variable Architecture & Workflow

### 4.1 `.env.example` as the Standard Template
- When introducing new configuration variables or dependencies:
  1. Add the variable to `.env.example` using safe, sanitized **dummy placeholder values** (e.g., `API_KEY=your_api_key_here`, `DATABASE_URL=postgresql://user:password@localhost:5432/dbname`).
  2. Document the purpose and expected format via comments in `.env.example`.
  3. Inform the user in chat which variable was added so they can populate their private `.env` file manually.

### 4.2 Standard Code Referencing
- Always load configuration via runtime environment variable managers:
  - **Node.js / Express / Nest**: `process.env.VARIABLE_NAME`
  - **Vite / React**: `import.meta.env.VITE_VARIABLE_NAME`
  - **Next.js**: `process.env.NEXT_PUBLIC_VARIABLE_NAME` or `process.env.VARIABLE_NAME`
  - **Python**: `os.getenv("VARIABLE_NAME")` or `os.environ.get("VARIABLE_NAME")`
  - **Go**: `os.Getenv("VARIABLE_NAME")`
- Provide clear error messages or safe fallback states when required variables are missing, without leaking other loaded environment variables.

---

## 5. Incident Response & Accidental Discovery

If an agent encounters an existing hardcoded secret or credential in the codebase:
1. **DO NOT repeat, echo, or log the secret string in chat responses.**
2. Immediately notify the user of the exact file path and line number where the secret was found.
3. Offer to replace the hardcoded credential with a clean environment variable reference and update `.env.example`.
4. Advise the user to immediately revoke/rotate the compromised credential.
