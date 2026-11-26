# Agreement forecasts

For an incoming Claim or Forecast, [review the linked submission](./submissions.md) before beginning the financial workflow.

Use forecasts to show when you expect Agreement spending to occur. Open an agreement and select **Forecasts**. Each numbered version is a separate forecast with its own monthly amounts, assigned users, Completion and approval history.

## Before you begin

| Requirement | What to check |
| --- | --- |
| Current agreement budget | The year must belong to the current budget. The year picker uses years with current budget lines. |
| Access | Viewer access lets you read forecasts. Creating requires Contributor access and assignment to the Agreement. The creator becomes the forecast's primary user. Editing and Completion require Contributor access and assignment to that forecast. Deletion requires Manager access and that assignment. |
| User record | Completion requires an active user record for the signed-in account. |
| Optional approval workflow | A published approval-submission workflow for forecasts starts at Completion when configured. The replacement becomes active only after success. |

The server checks your current access and the Agreement's locks again when you save. Budget lines must belong to this Agreement, the selected year and the current budget.

## Create and browse forecasts

Choose **Add forecast**, select the fiscal year and an active proponent linked to the Agreement, then save. The new forecast is an inactive draft. The system assigns the next version number for that Agreement and year, starting at 0. Deleted versions still reserve their numbers.

Expand a fiscal-year group to see each version, its status, active badge, line count and total in the Agreement currency. The group's total and status come from the active version, or the latest version when none is active. The group total represents one version, so it does not add together alternative estimates. Search matches the year, version, status, line count or total. Filtering and pagination happen after the overview loads.

Select **Add version** on a year group to create and open a separate draft. Check the prefilled submitting proponent before saving. Normally it copies the active forecast's monthly amounts, total costs and other-funding allocations. If no active forecast exists, it starts empty. If the active forecast exceeds the current annual program budget, it also starts empty so you can enter an affordable replacement. Earlier versions keep their own history and assignments.

For example, active version 0 has 2,000 in April and 3,000 in May. Add version 1, then change those copied amounts to 1,000 and 4,000. Both total 5,000. Version 0 remains active while version 1 is a draft or awaiting approval.

## Edit the monthly breakdown

When the Stream uses Program Funding only, a new budget snapshot or copied forecast draft includes Program Funding only. The approved budget or previous forecast retains its original funding.

Open the version you intend to change. Its fiscal year and version number cannot be edited. The grid groups current budget lines by cost category and subsection, with quarterly totals from April through March. Select a quarter heading to show its monthly amounts. Expand a cost line to see program funding and its other sources separately. Search matches the category, subsection, bilingual line name or description.

1. Select the cost line's edit action to open its twelve monthly program amounts, grouped by quarter.
2. Enter amounts of zero or more in the agreement currency, using that currency’s precision.
3. Select **Update** to save the changes from this dialog together. **Cancel** discards edits before submission. A new zero cell creates no line unless you also enter other funding. Setting an existing cell to zero keeps its line.
4. Check the saved amounts after the page refreshes. If an edit fails, review the error and the latest saved values before submitting it again.

You can move an amount between months of the same line in one dialog save. For example, with an annual budget of 5,000, change April from 5,000 to zero and May from zero to 5,000, then select **Update** once. The server checks the resulting annual total.

A conflicting save is rejected. Check the refreshed values and update the affected months again. If the response or refresh is uncertain, reload and check what was saved before retrying.

Each budget line can have only one saved amount per month in a forecast version. Changing Program Funding preserves other-source allocations. In automatic mode, the total is recalculated from both. In manual mode, review the saved Total Cost when funding changes.

Ordinary line changes preserve the Agency's business status. Deleting an editable forecast removes it and its active lines from normal lists while retaining history. There is no restore control.

## Lifecycle and completion

Save the monthly edits and any required funding details, then open **Completion**. Enter an optional comment and use the completion action in that section. You need assignment to this version, Contributor access, at least one active line, no prior Completion and an editable record. A read-only or terminal Agency status, an active workflow or a protected Agreement can block changes.

Completion records the user and optional comment. It starts the configured approval-submission workflow, or records completion without a workflow. Success makes this version active and replaces the active forecast for the same Agreement and year. Without an approval workflow this happens immediately; otherwise it waits for success. Failure or cancellation leaves the earlier active forecast in place. A draft with a higher version number does not replace it.

If approval is still active after Completion, a user with Contributor access and assignment to this Forecast can use the workflow cancellation action when available. Cancellation leaves the Completion record and the earlier active Forecast in place.

You cannot repeat or undo completion here. Use a new version when a completed forecast needs replacement. Standard workflows are selected separately and do not replace Completion. See [Approvals and completions](../concepts/approvals-completions.md) and [Workflows](../concepts/workflows.md).

The Stream’s [Budget Management](../programs/streams.md) settings control line entry. In manual mode, enter the Total Cost. In automatic mode, saving calculates the total from Program Funding plus Other Funding. In Program Funding only mode, the form hides Total Cost and Other Funding. Pending budget lines are unavailable for new allocations. Saved historical funding remains visible where the record supports historical review.

## Funding breakdown and annual budget checks

Expand the cost line and select an other-source row's edit action to enter its twelve monthly amounts. Source rows come from the current budget line and saved forecast allocations. To offer a new source here, add it to the agreement budget first. A saved forecast allocation can retain its retired subtype. Select **Update** in the editor to save its changes. In automatic mode, the page calculates each month’s total cost as Program Funding plus Other Funding. The program-funding child row displays the same amount as the main cost line; use the main line's edit action to change it.

If the Stream requires forecast funding details, each active line in this version needs at least one saved other-source allocation and a balanced breakdown before Completion. For equipment costing 1,000, enter 700 from the program and 300 from another source. With only 250 from that source, the page calculates a total cost of 950. Enter the full 300 before saving if the planned cost is 1,000.

When you save or complete a forecast, the application checks its annual program amount against current program funding for the same year and currency. Versions are checked separately. Total cost and other sources must obey their line rules, but do not have separate annual budget ceilings.

## Replace a forecast after a funding reduction

A budget reduction can be saved even when an active forecast is too high. The Forecasts tab warns you about the affected year and version. Payments for that year are held until the active forecast fits the new program budget.

For example, reducing annual program funding from 12,000 to 10,000 leaves an active 12,000 forecast above budget. Choose **Add version** for that year, enter a replacement of 10,000 or less, save it and complete its approval. This draft starts empty rather than copying the over-budget amounts. Payments remain held until the replacement becomes active. Restoring sufficient authorized budget funding also resolves the mismatch.

You cannot clear this hold by deleting the over-budget active forecast. Finish the replacement, then retry the payment action. A year without an active forecast has no forecast-mismatch hold; the other payment checks still apply.

## Recovery

- If no year is offered, add current lines to the Agreement [Budget](budget.md).
- If a save fails after a budget change, refresh the budget and check the annual program amount before retrying.
- After a budget amendment, saved amounts remain linked to the matching budget lines. Lines absent from the current budget remain visible as read-only history, including in totals. You cannot edit their monthly amounts or funding details. Ask the agreement manager to review the budget before preparing a replacement.
- A fiscal year with forecast history cannot be reassigned or removed, even after the forecast is deleted. Keep that year in an amendment's proposed budget.
- If the page cannot load, use Retry before entering the same work again. Check the saved version and workflow history after an uncertain response.

## Developer contract

For API identifiers, exact-money formats, and extension imports, see [Extension authoring](../developer/extensions-authoring.md) and the [API reference](../developer/api/agreements.md).
