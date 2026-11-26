# Source verification receipt

The authoritative continuation marker is in `.agents/skills/gcs-docs-sync/SKILL.md`.

- Verified at `2026-11-26T14:52:51+00:00`.
- Application repository `https://github.com/GCS-SSC/gcs-ssc.git`, branch `main`.
- Verified application commit `f9c8c6e1d525beb742b0cbf4bb3f8544a62aff79`, committed `2026-11-26T09:17:29-05:00`.
- Previous verified source `aa0d4642d055166485687733e701e5020571ec49`.
- Reviewed 45 commits and 245 net changed paths. See the [source review](./sync-nov26.md).
- The isolated checkout `.reference-repos/gcs-ssc` was clean and detached. The previous baseline was an ancestor, all 16 initialized gitlinks matched, and the final fetch confirmed the target still matched `origin/main`.
- The documentation checkout started clean at `3e44b6bb04daf09b7a546f8b56303b63ea58272b`.

## Source gitlinks

| Workspace | Commit |
| --- | --- |
| `extensions/gcs-agreement-number` | `e38b1441bc58fae25121d2fe0d0b4e114e843e50` |
| `extensions/gcs-automated-payments` | `442ae57a94abafda7b52697c29fc5e126ed10b18` |
| `extensions/gcs-bpmn` | `5a9873246127de502dacf20cad120b60eb939f7c` |
| `extensions/gcs-feedback` | `95b1735dea81cca50e0f4805575c925b4b1cefc9` |
| `extensions/gcs-file-authoring` | `658932f8a468b383159c65fae099fd425b946b9f` |
| `extensions/gcs-gcforms-integration` | `9a94cfcb132fbd807a9fb38302dc7d75b16968bb` |
| `extensions/gcs-machine-translation` | `e69302dda77193c0cf44bcd5573d98ca455ff69e` |
| `extensions/gcs-narrative-quality` | `3763ddeb60701b44df0e59c8141b8804bac787b2` |
| `extensions/gcs-narrative-tags` | `393f304413603635f74e2c5695f1222f1f2aafe2` |
| `extensions/gcs-outcome-cost-allocation` | `28bb0ebe324baed204086249cc31e5b2e18a4052` |
| `extensions/gcs-ssc-gcnotify` | `e17b6db228dde4f716eaa63206f39de4046814e5` |
| `extensions/gcs-ssc-portal-connector` | `f13f27fb43bb0ec73e8325167cbd635d442c16f6` |
| `extensions/gcs-storage-local` | `7f46dc38d004462d2e8282932054550935a810ef` |
| `extensions/gcs-storage-s3` | `4a428601472a912f0760fd5bf9a2f4bd6495f845` |
| `packages/gcs-ssc-extensions` | `1e6f9f3a5e3ae3bddb774936931d60bdff4ff6de` |
| `tooling/gcs-ssc` | `f8f99d7d2c4fe84126af5780059c7e418b0b675e` |

## Executed verification

Source-dependent commands used `GCS_SSC_SOURCE=.reference-repos/gcs-ssc` with Bun 1.3.13.

| Command or check | Result |
| --- | --- |
| `bun run docs:inventory` | Passed. 490 page/component, 798 API, 1,967 data, 20 domain, 12 configuration, one extension, and zero historical audit-impact entries. |
| `bun run docs:references` | Passed. 798 routes in ten bilingual groups. |
| `bun run docs:audit-impact` | Passed. Zero historical dossier rows. |
| `bun run docs:check` | Passed. Coverage, parity, navigation, links, anchors, redirects, source reconciliation, and production build. |
| `git diff --check` | Passed. |
| `VITEPRESS_BASE=/gcs-ssc-docs/ bun run docs:build` | Passed. |
| Final application fetch | Passed. The verified target still matched `origin/main`. |

Both builds emitted a nonfatal warning for chunks larger than 500 kB. Application tests and live deployment checks were not run.

See [status](./status.md).
