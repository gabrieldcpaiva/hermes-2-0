# First-Run, Video Handoff, and QC Checklists

## First-Day Safe Setup
- [ ] Confirm no local LLM is installed or running (`pgrep -fl llama` empty) on your 8 GB MacBook Air.
- [ ] Verify official domain (`hermes-agent.nousresearch.com` or `github.com/NousResearch/hermes-agent`).
- [ ] Create isolated sandbox profile (`hermes profile create sandbox-learn --no-credentials`).
- [ ] Set `approvals.mode: manual` and `approvals.cron_mode: deny`.
- [ ] Verify zero payment cards saved on any optional free API account.
- [ ] Run `hermes doctor && hermes config check` (or complete the Portable First-Success Prompt).

## Video Handoff & QC Checklist (8 GB MacBook Air)
- [ ] Raw clips copied safely to `01_RAW/` (backup copy untouched).
- [ ] Closed Safari/Chrome tabs, Electron apps, and background Hermes gateways before opening Shotcut/Kdenlive/Resolve Free.
- [ ] Using 720p/1080p proxies if raw footage is 4K H.265.
- [ ] Aspect ratio & fps match Edit Brief; audio peaks between -6 dB and -1 dB.
- [ ] `.srt` captions spell-checked manually; export named `<project>_<aspect>_v01_<YYYYMMDD>.mp4`.
- [ ] 100% human watch-through with headphones completed before delivery.
