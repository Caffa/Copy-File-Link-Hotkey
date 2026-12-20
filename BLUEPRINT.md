<!--
Blueprint conventions:
- status is one of: active | paused | done | shelved
- Log entries are newest-first, one per work session.
- Agents edit this file; the gallery page is generated from it — never edit the HTML.
-->
---
title: Copy File Link Hotkey
one_liner: An Obsidian community plugin that copies the active note's [[WikiLink]] to the clipboard with a hotkey.
status: active
updated: 2026-12-20
discord_channel: https://discord.com/channels/1486966847810043924/1525014341433294910
---

## Where it stands

- Release 1.0.3 is live, built and published entirely by GitHub Actions from the tagged commit; all three assets carry build-provenance attestations and reproduce byte-for-byte.
- Supply-chain hardening is in: SHA-pinned Actions with `persist-credentials: false` in release.yml, master-branch guard + atomic tag push in the release script, obsidian pinned to 1.16.0 (drops vulnerable Moment 2.29.4), Dependabot alerts on.
- `prepareForGitRelease.sh` now only bumps the version, commits, tags and pushes; `version-bump.mjs` reliably records every version in versions.json.
- Build provenance and clipboard behavior are documented in the README security section, with a `gh attestation verify` one-liner.
- Known follow-ups, deliberately open: ~11 dev-only npm audit advisories in the eslint/jiti toolchain (nothing shipped), lint.yml still on old action versions / node 20, tag protection and immutable releases optional.

## Log

### 2026-12-20 — CI-built, attested release 1.0.3

Fixed the community-plugin security scan findings: releases are now built, attested and published by a new release.yml workflow on tag pushes (actions/attest@v4 over main.js/manifest.json/styles.css), and prepareForGitRelease.sh was cut down to bump/commit/tag/push with a master-branch guard and atomic tag push. Cut and verified release 1.0.3 from CI — the independent rebuild matched the CI assets byte-for-byte and attestation verify passed; also upgraded obsidian to 1.16.0 with a Moment 2.31.0 override to drop vulnerable 2.29.4, and documented the whole pipeline in the README.

Next: modernize lint.yml (old action versions, node 20); decide on tag protection / immutable releases.

https://discord.com/channels/1486966847810043924/1584181445021270032
