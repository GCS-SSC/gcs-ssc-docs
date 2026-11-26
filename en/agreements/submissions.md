# Review Agreement submissions

Open the Agreement’s **Submissions** tab to find incoming Claims and Forecasts. Expand a type, then the financial record, to see its submission history. You can also open the linked Claim or Forecast from **Submissions needing action** on Home when you are the linked record’s primary assignee and the submission is submitted or being edited.

## Prepare the Agreement and Stream

A first receipt creates a draft financial record and assigns it to the Agreement’s active primary assignee. Set that assignment before sending the first submission. Claims require the Agreement’s initial approval. Forecasts need valid budget lines and a fiscal year. Review actions require Agreement update permission and an update assignment covering the linked Claim or Forecast.

In the Stream’s **Submission policy**, choose **Returns allowed** or **Returns disabled** separately for Claims and Forecasts. Both default to **Returns allowed**. Saving this policy requires Program Manager access. The setting controls whether staff can return a submission. Staff still review and accept the linked draft with returns disabled.

## Review, return, or accept a draft

1. Open the linked Claim or Forecast and select **Start editing**. Review the received answers and save corrections in the normal financial editor. Add an edit comment when prompted.
2. Open **History** to compare saved snapshots. Use **Additional source data** to inspect received information alongside the financial record.
3. To request a correction, select **Return for changes**, enter a short description, and confirm. The draft waits for a revised submission. **Withdraw return** is available while it is still returned. It reopens editing and restores the received submission snapshot for that source revision.
4. Select **Accept** when the draft is ready. Fill any required custom fields first. With acceptance recorded, follow the financial record’s normal completion or approval steps.

For example, a Forecast arrives with a June amount of $1,200 for a budget line. If the proponent confirms $1,050, return the Forecast with the reason and review the revision when it arrives. The revision updates the linked draft. Where staff have allocated funding, the revision must retain the original budget line and month. For a funded Claim line, keep its original source line ID and funding scope. If the source supplied no ID, keep the budget line, labels, and description and resolve ambiguous matches with the Agreement team.

If an action reports stale data, reload and compare the latest saved values before retrying. If receipt fails, resolve the missing assignment, approval, budget, or closeout restriction before asking the sender to retry. Keep the same source reference and revision for an unchanged retry.

## Record requests and replies

On the Claim or Forecast, open **Requests** to record correspondence. Start a thread with a subject, question, and correspondence date. Threads start as internal by default. Add staff notes or log a proponent reply against its question, with the contact name and optional email. The reply date must be at or after the question date and no later than the current time. Attach up to five files of 10 MB each. Mark a thread external when appropriate. The setting covers the thread and its attachments. Staff notes remain internal.

Resolve the thread when the issue is settled. Reopen it before adding another question. The latest unanswered entry can be edited when eligible. If an edit conflicts with another update, reload the thread before retrying. Writing requires update permission and a matching assignment. Cancelled records preserve their correspondence in read-only form.

See the [submission and correspondence API](../developer/submission-api.md) for integration details.
