# Funding agreements

For an incoming Claim or Forecast, [review the linked submission](./submissions.md) before beginning the financial workflow.

A funding agreement is the main file for administering funding to one or more proponents. It belongs to a transfer-payment stream, which supplies the available settings and choices. Use the agreement to record who receives the funding, what work is planned, the assistance period, and the financial and approval records that support delivery.

For example, an officer administering a community training contribution can create the agreement, link the recipient, describe the workshops in **Activities**, and record its budget. Payments, claims, and monitoring records are then managed from the agreement's tabs. Some tabs open separate records with their own assigned users. See [Agreement child workflows](./child-workflows.md).

## Access model

The Agreements list shows active agreements you are allowed to read. Viewer or higher access for `agreement` may apply globally, to an agency, or to a program. You do not need to be assigned to an agreement to read it. To change it, you need both the appropriate role and an assignment to that particular agreement.

Search by agreement number, English or French title, agency, program, stream, or agreement-type name. Choose **My Agreements** to show agreements assigned directly to you, or use an Agency view or agency filter to narrow the list. These filters do not grant access to additional agreements. Edit and delete controls are checked separately, so one can be available while the other is disabled.

| Required combination | Agreement actions |
| --- | --- |
| Viewer access | Read the agreement and related records that use its access rules. |
| Contributor access + assignment to this agreement | Edit the agreement and add or edit related records that use its access rules. |
| Manager access + assignment to this agreement | Contributor actions and deletion that preserves history. |

You need Contributor or higher access for `agreement` for the selected stream's agency or program to use **New agreement**. Saving a new agreement also makes you its primary assigned user. Later changes to assigned users require the separate `manage_assignments` permission.

## Configuration prerequisites

Check that the following choices are available before creating an agreement. If anything is missing, ask the program or agency administrator to configure it:

- an active agency, transfer-payment program, and stream;
- at least one agreement subtype mapped to that stream;
- at least one active stream holdback basis, which determines how the retained amount is calculated;
- an optional risk rating if a risk score will be selected; and
- at least one active proponent that the creator can read.

Later tabs require their corresponding stream fiscal years, cost categories, outcomes, monitor types, commitments, templates, review and workflow configurations, and other reference data. A configured value may disappear from a lookup when it is deleted, belongs to another stream, or falls outside the scope of your create or edit permission.

## Create an agreement

1. Select **New agreement** from the Agreements list.
2. Choose the program, then its stream. Check these choices carefully. The stream and currency cannot be changed after creation.
3. Complete the required fields below, including both language versions of the title and description.
4. Select at least one active proponent you can read, with its eligible recipient subtype and Agency Financial ID.
5. Complete any required custom fields, then save. Review any number-similarity warning before confirming.

The form starts **Further distribution** as false and **Holdback** at 10%; check that these values fit the agreement. It has three main sections plus configured custom-field sections and enabled extension fields. Changing the program clears dependent stream choices. Proponents are chosen separately from the active profiles you can read.

| Field | Rule |
| --- | --- |
| Program and stream | Choose the program first, then an available stream within create scope. The stream is immutable after creation. |
| Agreement subtype | Required active subtype belonging to that exact stream. Agreement type is derived from the subtype and is not independently editable. |
| Agreement number | Manual mode requires a trimmed number of at most 15 characters. When a numbering provider is enabled, creation generates the number and rejects a manually supplied one. |
| Currency | Defaults to CAD in the new Agreement form. Select another supported currency before saving if needed. Currency is required at creation; immutable thereafter. Related financial records and eligible budget and chart references must use the same currency. |
| Financial System Number | Optional by default. Enter a whole number of zero or more. The field preserves all digits of large numbers as text. An Agency extension can require the number, make it read-only, or supply a value. |
| Assistance dates | Both required; end cannot precede start. |
| Further distribution | Required yes/no value. |
| English and French title | Both required, each at most 255 characters. |
| English and French description | Both required. |
| Holdback | Required percentage from 0 through 100, stored to two decimal places. |
| Holdback basis | Required active basis configured for the stream. Choose from the available values; the administrator can configure different labels. |
| Risk score | Optional manual selection when the Stream does not require a Risk Rating workflow. A required workflow sets the rating. |
| Proponents | At least one unique active readable profile. Choose an eligible recipient subtype and an active Agency Financial ID owned by that Proponent and the Agreement Agency for each link; the type belongs to this relationship. See [Agreement Proponents](./applicant-recipients.md). |

Changing the stream clears subtype, holdback basis, and risk score because those choices belong to the stream. Select them again for the new stream. The application rechecks your access and all selected records when you save. It creates the agreement, its recipient links, and your primary assignment together; a failed creation does not leave a partly created file.

Currency is also fixed after creation (`AGREEMENT_CURRENCY_IMMUTABLE`). A financial child using another currency fails with `AGREEMENT_CURRENCY_MISMATCH`; correct the child's currency choice. If a recipient's financial ID is rejected, ask for an active ID belonging to that proponent and the agreement's Agency, then reload the form. An ID with no agency does not qualify.

For example, if Finance assigns a number later and your Agency allows a blank value, create the agreement with the field empty. Once Finance provides the number, enter it on **General** if your assignment, the agreement’s status, and the field policy allow edits. To remove a manually entered number, clear the field and save when the policy allows a blank value. If the form reports an invalid extension policy, ask your Agency administrator to check the extension, then retry loading the form.

## Agreement-number matching

Two active agreements in the same stream cannot share an agreement number. When you create an agreement or change its identifying number, the application also checks for similar numbers in accessible external Funding History records under the same agency and program names. A close match opens a confirmation dialog before the save can proceed.

Review the possible match before saving. Cancel to correct the draft, or confirm the displayed warnings and resubmit. Restricted matches do not reveal their protected labels. Changing the proposed stream or number cancels the previous confirmation. If another match appears before the transaction completes, the dialog opens again with the current warnings. Confirmation does not bypass an exact uniqueness conflict.

For example, a proposed number resembling an external Funding History entry may represent either a duplicate or a genuinely different Agreement. Check the accessible business context, then explicitly confirm only when the new record is intended. Cancel leaves the Agreement unsaved.

When an extension generates agreement numbers, the application uses the single enabled provider for the agreement's agency and stream. It generates the number when it creates the agreement. Conflicting providers or an invalid number stop creation. Ask the agency administrator to correct the provider configuration before retrying. Do not enter a temporary or manual number. Provider-specific formatting and counter configuration belong to that extension's documentation.

## Detail workspace

Open an agreement to see its tabs. **General** displays the profile for readers and provides an inline form when you can edit. The other tabs have their own create, edit, and delete checks. The workspace contains:

| Tab | Purpose |
| --- | --- |
| General | Classification, identifiers, bilingual profile, assistance dates, holdback, risk, and profile fields added by extensions. |
| Addresses | [Agreement addresses](./addresses.md) |
| Proponents | [Agreement Proponents](./applicant-recipients.md) |
| Budget | [Agreement budget](./budget.md) |
| Commitments | [Commitments](./commitments.md) |
| Payments | [Payments](./payments.md) |
| Forecasts | [Forecasts](./forecasts.md) |
| Claims | [Claims and Reconciliation](./claims.md) |
| Monitors | [Monitoring](./monitors.md) |
| Closeouts | [Agreement Closeout](./closeouts.md): readiness, financial reconciliation, workflow evidence, documents, and closure. |
| Documents | [Documents](./documents.md) |
| Activities | [Activities](./activities.md) |
| Related agreements | Connections to other agreements in the same agency. See [Related agreements](#related-agreements). |
| Notes | Bilingual working notes for this Agreement. |
| Recommendation | Submit the agreement for approval, follow recommendations and approvals, and view the saved submission. |
| Amendments | Prepare amendments, submit them for approval, cancel them, or apply approved changes. |
| Assigned users | People assigned to this agreement. Changes require `manage_assignments`. |

Enabled extensions may add tabs and profile fields. Opening a payment, claim, or another child detail record replaces the agreement tab area with that record's workspace while keeping the agreement context. Check which record you have open before adding attachments or changing assigned users.

## Related agreements

Open **Related agreements** to record a connection to another agreement in the same agency. The table shows its number, program, stream, title, relationship type, and optional description. Search these labels or the description to find a saved link.

1. Ask an agency administrator to create the required [relationship type](../admin/agency-catalogs.md#agreement-relationship-types).
2. Open the agreement and select **Related agreements > Add**.
3. Search for another agreement by number or title. The picker offers active agreements in the same agency that you can read and that are not already linked.
4. Choose a relationship type, optionally enter a description of at most 255 characters, and save.

Creating a link requires the Agreement create permission and assignment to the agreement you have open, plus read access to the selected agreement. Editing requires Agreement update permission and assignment; removing requires Agreement delete permission and assignment. The server rechecks current access and write prerequisites when saving.

For example, link agreement A to agreement B with an agency-defined “Related project” type and the description “Both fund the same training initiative.” One link appears on both agreements. You cannot link an agreement to itself or create a second active link for the same pair, even in reverse order or with a different type.

Edit the relationship to change its type or description. The linked agreement cannot be replaced in the editor. Remove the old link and add the intended one. Confirming removal removes the link from both lists and preserves its historical record; it does not delete either agreement.

The list displays the related agreement's summary under the access rules of the agreement you opened. A relationship does not grant permission to open or change the other agreement. If a target is missing from the picker, check its agency, active status, your read access, and whether the link already exists. If saving reports that the agreements are already related, reload the list and edit the existing relationship. For an invalid relationship, reselect an eligible agreement and active type in the same agency. Preserve your description before reloading after an access or status change.

## Agreement notes

Open **Notes** on the Agreement to search, read, add, edit, or remove working notes. Each note needs a subject in at least one language and a body in at least one language; a subject is limited to 255 Unicode characters. Supply both languages when both audiences need the text.

The list shows author and last editor, newest first. Readers with Agreement read access can see the notes. Creating and editing require the corresponding Agreement action permission and exact assignment; deletion requires Manager access and assignment to the agreement. The application rechecks your assignment and the agreement status before opening a note form and before saving or deleting. A deleted note disappears from the active list but retains its historical record.

For example, use a note to record that you asked the recipient to clarify workshop dates, with the date of your request and the follow-up needed. Attach a signed letter or approval evidence in the appropriate document or attachment area instead.

If a note save fails, keep the draft text, reload the Agreement to check its current status and your assignment, then retry. Updating one language preserves the other unless you clear it. You cannot leave both subjects or both bodies empty. Notes do not replace documents or approval evidence.

## Update safeguards

When you save changes in **General**, the application checks the fields you changed and verifies your access again against the current agreement and extension settings. If the agreement changes agency or program while you save, the save may stop because your access has changed. Keep your draft, reload the agreement, and check your access before retrying.

The stream cannot be changed after creation. Choose the correct program and stream before saving a new Agreement. You can retain a saved subtype, holdback basis, or risk rating during other edits, even if it is no longer offered for new selections. A replacement must be eligible for the current stream. The holdback picker resolves a saved choice by its Stream identifier. A numeric search lists an exact identifier match first.

You cannot shorten or move the assistance period if an active budget fiscal year would no longer overlap it. For example, before moving an end date earlier, check whether the agreement still has a budget for a later fiscal year. Changing the Agreement number repeats the Funding History similarity check. A successful save also runs any configured extension update handling as part of the same save.

## Custom fields and risk rating

On **General**, custom fields without a section appear among the standard **Profile** fields. Named custom sections appear after the built-in sections. Complete active required fields, preserve or explicitly clear retained inactive values, and save through the ordinary Agreement form. See [Agreement custom fields](../programs/custom-fields.md) for field types, a worked configuration, partial-update examples, and conditional routing.

The Stream’s [Risk Management](../programs/streams.md) settings determine whether initial approval requires a successful **Risk Rating** workflow. Start the selected workflow and finish its required steps. When manual ratings are allowed, you can save one in the profile or run an eligible published workflow.

To reassess risk, open the record’s workflow controls and choose **Risk Rating**. If several eligible workflows are available, select one. The record must be open, its current status must allow the workflow to start, and no Risk Rating run can still be active. An eligible record can be reassessed after an earlier success. The stored rating changes only after a successful result or an allowed manual save. If submission says the source is stale, reassess or save the score as a manual rating where allowed.

## Delete and recovery

To delete an agreement, you need Manager access and assignment to that agreement. Use the delete action on the list and review the confirmation. The application rechecks access before deleting. An active approval-submission workflow or a protection from an enabled extension or related record can block deletion. If a check fails, no partial deletion is saved.

Deleted agreements disappear from active lists and the related views that list them. The application has no agreement restore control. Correct dependent state or extension configuration before retrying a refused delete; after an accidental successful deletion, ask an operator to recover the agreement in the database. Do not recreate its related history manually.

![Agreement detail and child workflow](/screenshots/en/agreement-child-workflow.png)

_Example from the seeded development environment; a fresh installation does not contain these records._

## Select clause groups

Open **Clauses** on the Agreement. An assigned Contributor can add or update selections. Removing a selection requires delete permission and assignment. All three actions require an editable Agreement and are blocked by an active approval submission. Choose an active, published group linked to the Stream. The Agreement saves that version’s bilingual wording.

For example, if the Agency publishes revised reporting terms, the saved Agreement still shows the wording previously chosen. Review the new text and use the update action to adopt it when offered. If the update is unavailable, check with the Stream administrator whether the group is still linked, active and published. Removing an Agreement selection leaves the Agency group available for other Agreements. The initial approval packet preserves the selected versions and wording for review.

### Clauses added by reviews

A finalized matching Checklist result or Assessment strategy can add an Agency clause automatically. Use **View sources** on the clause to see the review evidence. Before submitting the Agreement for approval, finish any reviews named in the submission warning. For a protected clause, an assigned Agreement Manager must explicitly confirm removal.
