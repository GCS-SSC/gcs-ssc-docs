# Audit and access logs

Use **Administration → Audit** to investigate saved changes, security events, and application database queries. Audit is read-only. Use it to find who changed a record and which request made the change. It does not record everything a person saw or did.

## Access

You need a role that grants `audit:read` globally or for an Agency. A global grant can read evidence across Agencies; an Agency grant returns only events attributed to that Agency. Search results, counts, and details include only events you can read. The application checks your current Audit permissions each time it loads a list. A System grant, business-record permission, or exact assignment does not grant Audit access. You cannot create, edit, or delete Audit events.

To see captured values sent with a request or database query, you also need `audit:view_audit_inputs`. An Audit reader without it sees the event and an input-visibility status, but not the captured values. Agency input-view permission reveals only evidence attributed to that Agency. To see globally attributed inputs, you need global permission. The application removes sensitive values before capture. Some events have no available inputs. Give these permissions only to staff whose duties require that evidence.

An event's Agency determines who can read it. A linked Agency or the tracking Agency displayed on a record may differ from the event's Agency. The main rules are:

- Shared Proponent profiles and Funding History use the Agencies covered by the actor's active Agency roles. Their child records follow the same rule unless they have an explicit Agency owner. Proponent notes and Agency Financial IDs use their explicit Agency. The lead Agency alone does not determine who can read these events.
- Opportunities and Intakes use the Agency of the Opportunity's anchor Stream and Program. Selecting another Stream does not add an Audit owner.
- Approvals, Data Collections, and other records used in several workspaces follow the owner of the actual source record.
- System-owned Guided Help events are attributed globally. Agency-owned Guided Help and Agency catalogue entries belong to their Agency, including their publication records.

For shared records, events are attributed globally if the person making the change has no active Agency roles. Changes made without a person must specify their attribution. The application does not choose an Agency from a displayed label.

For example, assignment to an Agreement may let an officer work on that Agreement, but it does not let them investigate its Audit events. If you need to explain a budget change and Audit is unavailable, ask an authorized Audit reader to investigate with the record reference and approximate save time.

## Find an event

1. Open **Administration > Audit** for changes and security events, or **Administration > Access** for queries. The pages use separate routes, `/admin/audit` and `/admin/access`.
2. Narrow the date and time interval. Add a table, actor, operation, record ID, or request ID if you know it.
3. Use search for text within table names, request IDs, operations, and actor identifiers. Search is literal; `%` and `_` do not act as wildcards.
4. Open the row's details action to inspect the captured evidence.
5. Copy its request ID into the request filter to find changes and queries from the same request.

Results appear newest first, with 20 rows per page by default. Choose an actor by sign-in name or identifier, a table from the available list, and an operation or outcome. Actor choices can include deleted accounts retained in history. If a lookup fails, use its retry action. Exact filters match the selected value. The date interval includes both endpoints. Enter dates in your local time, with the start before or equal to the end. Text filters accept at most 200 characters and reject null characters. If a pasted filter fails, clear it and type the identifier again. Switching views or filters clears the selected detail and returns to the first page.

Access opens with the last seven days. Set an explicit interval to search older retained events. Its time window stays fixed while you browse the next page or return to a visited page. Access shows the current page count, without a total or a jump to the last page. Change a filter or reopen the view to start a fresh search. Audit events keep numbered pages and a total count.

For agreement links, select `Funding_Case_Agreement_Relationship` in Audit. For changes to the Agency catalogue of relationship types, select `Agency_Agreement_Relationship_Type`. Select `Agency_Field_Tooltip` for changes to Field help entries.

The actor identifies the sign-in account, not the Common User ID used for assignments. Sign-in queries can be anonymous. Background work can be attributed to the system, and direct database changes can be attributed to the database. A missing user ID therefore does not by itself mean that an action was unauthorized.

## Understand the evidence

| Evidence | What it contains | Important boundary |
| --- | --- | --- |
| Change event | Initial values for new records, old and new values for changed columns, and retained values for deletions and restorations. | Saved together with the record change. Saving unchanged values produces no change event. If capture fails, the record change is undone. |
| Security event | A security action on a user or role, the affected record, and related details. | Recorded separately from change events. It does not replace them. |
| Access event | SQL with sensitive details removed, duration, query and transaction outcome, row count, request links, and captured IDs of returned records. | Evidence of a query, rather than a complete copy of its results. It does not prove that a user read every result. |

Access capture excludes scheduler bookkeeping such as queue claims and lease renewals. Business queries performed by background handlers can still appear as system activity.

Change evidence preserves exact amounts and large identifiers. Changes to a JSON field show the whole value. Capture rules exclude credentials, secrets, and other restricted values.

SQL values and comments are removed. Captured request or query inputs appear only with separate input-view permission, after sensitive values are removed. They are not a copy of the complete request body. A simple query on one table may record the IDs of returned records. These IDs come from database primary keys, including keys returned under another name or made of several values. More complex queries that combine tables, summarize results, use raw SQL or omit identifiers may not record those identities. Read the limitations shown in the details. Missing record identifiers do not mean that the query returned no results. A record-ID filter in Access matches captured primary-key values and cannot recover identities that were not captured.

## Worked investigation

Suppose support needs to understand a budget-line change reported at 14:10.

1. In Audit events, choose a narrow interval around that time and enter the relevant table or record identifier.
2. Open the matching change and compare the stored old and new values, actor, and operation.
3. Filter by its request ID to find other changes from the same save. A percentage-budget save can update dependent lines in the same transaction.
4. Open Access with that request ID to inspect saved query evidence. Check whether the transaction completed or its changes were undone.
5. If Access is initially empty, wait for queued events to be saved, then reload. Check retention and capture settings before concluding that evidence should exist.

This procedure does not reconstruct a full request body or unavailable query results. Use the retained evidence and the business record together, within your authorized duties.

## Retention and delayed access records

The page displays configured retention periods; it does not edit them. Defaults are 365 days for audit and security evidence and 30 days for access evidence. Operators change these settings at deployment and restart the application. Expiry runs hourly through background queues. Each run processes at most ten batches of 1,000 expired rows; large backlogs may need several runs. Access retention runs separately from change and security retention.

Hourly expiry requires queue level 3. If an operator disables `GCS_QUEUE_LEVEL_3_ENABLED`, expired evidence may remain until that queue runs again.

Access events wait in a queue in each application process. They become ready to save after the database transaction or connection is released and the HTTP response finishes or disconnects. At the ten-second queue level, the application attempts up to ten batches of 100 ready events by default. Failed batches and invalid-record isolation also consume that limit. Operators can change the batch limit. The browser shows only saved events, so a recent request may not appear immediately.

Regular saves require queue level 0. If recent access events stay missing, ask an operator to check both capture and the queue level before retrying.

The queue holds at most 2,000 events and an estimated 32 MiB of event data. After a failure, the application waits before retrying. When the queue is full, the application discards new events and reports the loss to operators. A crash or deployment can lose pending events. During shutdown, the application tries to save them within a time limit. Operators can disable access capture with `GCS_ACCESS_LOG_ENABLED=false`. Change and security capture continue. Existing access rows remain readable until retention removes them.

Access history uses a separate database. Its outage can delay capture or make Access unavailable while business work and change auditing continue. It does not fall back to the business database. If Access reports unavailable, ask an operator to restore its database, then retry. Existing access rows in an older business database are not moved automatically.

## Failure and recovery

| Symptom | Action |
| --- | --- |
| Audit navigation is absent or access is denied | Verify an explicit global or matching Agency `audit:read` grant; System access is insufficient. |
| An event or captured input is missing | Check whether the event belongs to another Agency and whether `audit:view_audit_inputs` applies; a restricted or unavailable input is not proof that no query ran. |
| List, detail, or retention settings fail to load | Use the visible retry action. A failed fetch is not an empty evidence set. |
| A successful recent request has no access rows yet | Wait for queued events to save, then reload. Ask an operator to check whether capture is enabled, events are waiting, or failures or losses were reported. |
| Old evidence is absent | Compare its age with the configured retention. Expired or uncaptured evidence cannot be recreated by changing the filter. |
| APIs return service unavailable during startup | Audit readiness is part of startup. Operators must restore startup health rather than continue business operations without initialized capture. |

Ordinary database operations cannot update, delete, or clear Audit evidence. Only the restricted expiry process removes expired evidence. A database owner can still change the rules that protect it. Application access capture does not include direct database reads or file contents in object storage. See [operator configuration](../operator/configuration.md) for deployment settings and the [data model](../developer/data-model.md) for storage details.

## Find submission and correspondence evidence

Use the table filter to find Agreement submission, event, request thread, request entry, and request attachment records. The filter also includes Agency and Agreement Clause tables, attachment tables, and extension system enablement. Correspondence content writes and source files sent for schema generation have restricted request-input capture.
