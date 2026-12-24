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
updated: 2026-12-24
discord_channel: https://discord.com/channels/1486966847810043924/1525014341433294910
---

## Where it stands

- Release 1.0.3 is live, built and published entirely by GitHub Actions from the tagged commit; all three assets carry build-provenance attestations and reproduce byte-for-byte.
- Supply-chain hardening is in: SHA-pinned Actions with `persist-credentials: false` in release.yml, master-branch guard + atomic tag push in the release script, obsidian pinned to 1.16.0 (drops vulnerable Moment 2.29.4), Dependabot alerts on.
- Obsidian 1.16 "native interface" compat pass (2026-12-24): verification-only, zero code changes needed — no removed/renamed API uses, no document/window access, no plugin CSS, plain-text notices only; lint, tsc and esbuild clean against obsidian 1.16.0 types; minAppVersion stays 1.7.7; local deploy (sendToNovelVault.sh) refreshed.
- Known follow-ups, deliberately open: ~11 dev-only npm audit advisories in the eslint/jiti toolchain (nothing shipped), lint.yml still on old action versions / node 20, tag protection and immutable releases optional; on-device testing with the 1.16 native interface ON and OFF still pending.

## Log

### 2026-12-24 — Obsidian 1.16 mobile-compat pass

Ran the 1.16 native-interface compat checklist as a verification pass: grep over src/main.ts and styles.css found zero uses of removed or renamed APIs (Array/String#contains, activeWindow, Node#instanceOf, CloseableComponent, showTooltip, setWarning, setTooltip), no document/window usage at all (so the settings-tab-own-document rule is N/A), no plugin CSS, no menus, and plain-text notices only — nothing needed changing, so minAppVersion stays 1.7.7 and versions.json keeps 1.0.3 → 1.7.7 with no new commit to src. Toolchain proof: npm ci from the lockfile, then eslint, tsc -noEmit and esbuild production all clean against the installed obsidian 1.16.0 types; ran sendToNovelVault.sh to rebuild and refresh the plugin in the Novel-Writing and ZettelPublish vaults.

Next: on-device sanity check with the 1.16 native interface ON and OFF (command + clipboard notice, settings tab toggle, plugin enable) — no test device was available for this pass.

https://discord.com/channels/1486966847810043924/1585546811219779604

### 2026-12-20 — CI-built, attested release 1.0.3

Fixed the community-plugin security scan findings: releases are now built, attested and published by a new release.yml workflow on tag pushes (actions/attest@v4 over main.js/manifest.json/styles.css), and prepareForGitRelease.sh was cut down to bump/commit/tag/push with a master-branch guard and atomic tag push. Cut and verified release 1.0.3 from CI — the independent rebuild matched the CI assets byte-for-byte and attestation verify passed; also upgraded obsidian to 1.16.0 with a Moment 2.31.0 override to drop vulnerable 2.29.4, and documented the whole pipeline in the README.

Next: modernize lint.yml (old action versions, node 20); decide on tag protection / immutable releases.

https://discord.com/channels/1486966847810043924/1584181445021270032
