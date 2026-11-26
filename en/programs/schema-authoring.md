# Reuse a schema or generate a draft

In the Agency workspace, you can reuse checklist, assessment, and recommendation schemas and approval templates. Open the relevant section and use **Browse schemas** to find a saved draft or published definition where the control is available. You need permission to create that type of definition in the destination Agency to import or generate a draft.

## Import and export schema files

1. Open the source definition and select **Export schema**. Keep the exported GCS JSON file.
2. In the destination Agency, select **Import schema**, choose the matching type, and select the file.
3. Resolve issues listed in the **Schema import report**. Review references the destination cannot resolve before choosing **Remove and retry**. Enter new English and French names if the names already exist.
4. Select **Open draft**. Inspect the bilingual labels, questions, rules, and references. Save any corrections, then publish through the normal editor.

For example, when copying an assessment to another Agency, check whether its entity and approval references are available there. If you confirm removal of a missing reference, review the resulting draft and rebuild any required rule before publication. If the import result is uncertain, retry from the open report to recover the saved result.

## Generate from a source file

An Agency manager enables **Author from files** and configures its OpenAI credentials. When the Agency has enabled the extension, use **Generate from file** and select a non-empty source file up to 10 MB. Selecting **Generate draft** sends the file to OpenAI for processing.

Review the generated proposal through the import report. Check both languages and the rules before publishing. If credentials are missing, ask an Agency manager to update them. If the provider rejects the file, check the source and Agency configuration before retrying. For a transient provider error, retry generation.
