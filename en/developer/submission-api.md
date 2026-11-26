# Submission and correspondence API


Post a receipt to `/api/agreements/{id}/submissions` with Agency Manager authority. Supply `target` (`claim` or `forecast`), `sourceSystem`, `sourceId`, `sourceRevision`, `formatVersion: 1`, and `payload`. Both payloads require an applicant-recipient ID and fiscal-year ID. Claims add received date, final-for-year flag, period, and up to 500 lines. Forecasts require 1–2,400 lines, unique by budget line and month. Fiscal month indexes run from 0 (April) to 11 (March). Repeating the same source revision with identical format and payload returns the existing receipt. A changed payload for the same revision returns `SUBMISSION_SOURCE_CONFLICT`.

List or read the submission and its event evidence with Agreement read access. Filter the list by supplying both `target` and `targetId`. Review commands use the current `revision`. Return and acceptance also require the current `expectedDecisionDigest`. Save answers through the destination editor and reload on `SUBMISSION_STALE` or `SUBMISSION_FINANCIAL_STALE`. `GET /api/submission-work` pages the signed-in primary assignee’s submitted and editing work within their read scope.

Request routes use the linked Claim or Forecast entity type and ID. Creation and append accept multipart with JSON `data` and repeated `file` parts. Use the same `clientRequestId` and content when retrying a write with an uncertain result. Entry edits require the latest `editDigest`. Attachment downloads recheck ownership and read access.
