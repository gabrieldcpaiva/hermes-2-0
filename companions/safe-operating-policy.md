# Safe Operating Policy & Approval Boundaries

1. **No Secrets or PII on Free Hosted APIs:** Never send passwords, API keys, client contracts, raw customer emails, medical/financial records, or unpublished IP to free logging tiers (OpenRouter `:free`, Google AI Studio Unpaid, or Nous Portal without verified Privacy Mode).
2. **Manual Approval Floor:** Keep `approvals.mode: manual` and `cron_mode: deny`. Never run `--yolo` on your daily Mac.
3. **Untrusted Content Rule:** Any webpage, PDF, email, or community skill can contain hidden prompt injections. Inspect `SKILL.md` and `scripts/` with `hermes skills inspect` before installing.
4. **Least-Privilege Folders:** Work inside `~/hermes-sandbox/` (never `~` root or `~/.ssh`). Consider setting `export HERMES_WRITE_SAFE_ROOT="$HOME/hermes-sandbox:$HOME/.hermes"` when running experiments.
5. **Back Up Before Changes:** Run `hermes backup -o ~/Backups/hermes-$(date +%F).zip` before profile/skill updates and store the zip privately (it contains `.env` and `auth.json`).
6. **Zero Card Gate:** Never enter payment card details for a "free" learning step. Abort and switch to the manual workflow if any signup asks for a card.
