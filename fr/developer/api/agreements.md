# API des ententes

Ces requêtes servent aux ententes de financement et à leurs dossiers liés : budgets, réclamations, paiements, modifications, utilisateurs affectés et documents. Pour le travail effectué à l’écran par un agent, commencez par les [ententes](../../agreements/index.md).

Cet index associe les requêtes serveur aux fichiers qui les traitent. Les guides liés expliquent les étapes à l'écran. Le serveur vérifie l'accès aux dossiers protégés même si un écran propose une action.

- La méthode indique le type de requête. `GET` lit des renseignements. `POST` crée généralement un dossier ou exécute une action. `PATCH` et `PUT` enregistrent des modifications. `DELETE` retire un dossier. `ANY` signifie que le nom du fichier ne déclare aucune méthode unique.
- La route est l'adresse de la requête. Remplacez les noms entre crochets, comme `[id]`, par l'identifiant réel du dossier.
- Les noms d'autorisation et de validation sont des correspondances trouvées dans le code du gestionnaire. Ils aident à repérer les vérifications d'accès et celles des champs soumis ou des options de requête.
- La source est le fichier de l'application qui traite la requête.

Un tiret dans les colonnes de noms signifie que le générateur ne trouve aucun nom correspondant. Il ne prouve pas l'absence de vérification. Un nom indiqué peut provenir d'un champ ou d'un commentaire. Suivez le gestionnaire et ses fonctions partagées pour confirmer les règles d'accès, la validation et les réponses. Le registre de couverture consigne les preuves correspondantes.

## Exemple de lecture seule

Une requête autorisée `GET /api/agreements/42` lit le profil de l’entente 42, y compris son état et les renseignements sur le programme. Cette lecture n’approuve pas l’entente et ne crée pas de paiement. Les identifiants sont des exemples. Utilisez des dossiers existants que vous avez le droit de consulter.

## Gestionnaires (208)

| Méthode | Route | Noms d'autorisation | Noms de validation | Source |
| --- | --- | --- | --- | --- |
| DELETE | `/api/agreements/[id]` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | — | `server/api/agreements/[id].delete.ts` |
| GET | `/api/agreements/[id]` | authorizeWithFreshAuthContext, egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, freshAuthContext, requireFreshAuthContext, resolveAgreementScopeContext | — | `server/api/agreements/[id].get.ts` |
| PATCH | `/api/agreements/[id]` | resolveAgreementScopeContext | — | `server/api/agreements/[id].patch.ts` |
| GET | `/api/agreements/[id]/account-receivables` | — | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/account-receivables/index.get.ts` |
| POST | `/api/agreements/[id]/account-receivables` | — | AccountReceivableCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/account-receivables/index.post.ts` |
| GET | `/api/agreements/[id]/account-receivables/lookups/fiscal-years` | — | — | `server/api/agreements/[id]/account-receivables/lookups/fiscal-years.get.ts` |
| GET | `/api/agreements/[id]/account-receivables/lookups/monitor-followups` | — | — | `server/api/agreements/[id]/account-receivables/lookups/monitor-followups.get.ts` |
| GET | `/api/agreements/[id]/account-receivables/lookups/proponents` | — | — | `server/api/agreements/[id]/account-receivables/lookups/proponents.get.ts` |
| GET | `/api/agreements/[id]/account-receivables/lookups/sources` | — | — | `server/api/agreements/[id]/account-receivables/lookups/sources.get.ts` |
| GET | `/api/agreements/[id]/account-receivables/lookups/types` | — | — | `server/api/agreements/[id]/account-receivables/lookups/types.get.ts` |
| GET | `/api/agreements/[id]/account-receivables/source-entry` | — | PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/[id]/account-receivables/source-entry.get.ts` |
| DELETE | `/api/agreements/[id]/activities/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/activities/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/activities/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/activities/[childId].patch.ts` |
| GET | `/api/agreements/[id]/activities` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/activities/index.get.ts` |
| POST | `/api/agreements/[id]/activities` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementActivityCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/activities/index.post.ts` |
| GET | `/api/agreements/[id]/activities/lookups/custom-fields` | freshAuthContext | PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/activities/lookups/custom-fields.get.ts` |
| GET | `/api/agreements/[id]/activities/lookups/outcomes` | freshAuthContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/activities/lookups/outcomes.get.ts` |
| GET | `/api/agreements/[id]/activities/lookups/responsible-parties` | freshAuthContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/activities/lookups/responsible-parties.get.ts` |
| DELETE | `/api/agreements/[id]/addresses/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/addresses/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/addresses/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/addresses/[childId].patch.ts` |
| GET | `/api/agreements/[id]/addresses` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/addresses/index.get.ts` |
| POST | `/api/agreements/[id]/addresses` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementAddressCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/addresses/index.post.ts` |
| GET | `/api/agreements/[id]/addresses/lookups/address-types` | freshAuthContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/addresses/lookups/address-types.get.ts` |
| DELETE | `/api/agreements/[id]/amendments/[amendmentId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId].delete.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]` | freshAuthContext, requireAuthContext | — | `server/api/agreements/[id]/amendments/[amendmentId].get.ts` |
| PATCH | `/api/agreements/[id]/amendments/[amendmentId]` | egcs_fc_proposedauthorizedassistanceenddate, egcs_fc_proposedauthorizedassistancestartdate, executeFreshAuthorizedAgreementWrite | FundingCaseAgreementAmendmentPatchSchema, FundingCaseAgreementTitleProposalSchema, parseI18n, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId].patch.ts` |
| DELETE | `/api/agreements/[id]/amendments/[amendmentId]/activities/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/activities/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/amendments/[amendmentId]/activities/[childId]` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementActivityPatchSchema, FundingCaseAgreementActivityTextSchema, parseI18n, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/activities/[childId].patch.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/activities` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/[amendmentId]/activities/index.get.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/activities` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementActivityCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/activities/index.post.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/activity-snapshot` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/activity-snapshot.post.ts` |
| DELETE | `/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/[childId]` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementBudgetFiscalYearPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/[childId].patch.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementBudgetFiscalYearCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/index.post.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/lookups/fiscal-years` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/[amendmentId]/budget-fiscal-years/lookups/fiscal-years.get.ts` |
| DELETE | `/api/agreements/[id]/amendments/[amendmentId]/budget-line-items/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/budget-line-items/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/amendments/[amendmentId]/budget-line-items/[childId]` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementBudgetLineItemPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/budget-line-items/[childId].patch.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/budget-line-items` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementBudgetLineItemCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/budget-line-items/index.post.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/budget-overview` | freshAuthContext | — | `server/api/agreements/[id]/amendments/[amendmentId]/budget-overview.get.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/budget-snapshot` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/budget-snapshot.post.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/cancel` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/cancel.post.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/document-templates` | — | — | `server/api/agreements/[id]/amendments/[amendmentId]/document-templates.get.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/documents/[documentId]/download` | — | — | `server/api/agreements/[id]/amendments/[amendmentId]/documents/[documentId]/download.get.ts` |
| DELETE | `/api/agreements/[id]/amendments/[amendmentId]/documents/[documentId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/amendments/[amendmentId]/documents/[documentId]/index.delete.ts` |
| POST | `/api/agreements/[id]/amendments/[amendmentId]/documents/generate` | executeFreshAuthorizedAgreementWrite, requireAuthContext | AgreementDocumentGenerateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/[amendmentId]/documents/generate.post.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/documents` | — | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/[amendmentId]/documents/index.get.ts` |
| GET | `/api/agreements/[id]/amendments/[amendmentId]/lookups/risk-ratings` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/[amendmentId]/lookups/risk-ratings.get.ts` |
| GET | `/api/agreements/[id]/amendments` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/index.get.ts` |
| POST | `/api/agreements/[id]/amendments` | egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, egcs_fc_proposedauthorizedassistanceenddate, egcs_fc_proposedauthorizedassistancestartdate, executeFreshAuthorizedAgreementWrite | FundingCaseAgreementAmendmentCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/amendments/index.post.ts` |
| GET | `/api/agreements/[id]/amendments/lookups/subtypes` | — | PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/lookups/subtypes.get.ts` |
| GET | `/api/agreements/[id]/amendments/lookups/types` | — | AdminCommonListQuerySchema, AmendmentTypeLookupQuerySchema, PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/[id]/amendments/lookups/types.get.ts` |
| DELETE | `/api/agreements/[id]/applicant-recipients/[childId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/applicant-recipients/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/applicant-recipients/[childId]` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementApplicantRecipientCreateSchema, FundingCaseAgreementApplicantRecipientPatchSchema, parseI18n, readValidatedBodyI18n | `server/api/agreements/[id]/applicant-recipients/[childId].patch.ts` |
| GET | `/api/agreements/[id]/applicant-recipients` | freshAuthContext | PaginationSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/applicant-recipients/index.get.ts` |
| POST | `/api/agreements/[id]/applicant-recipients` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementApplicantRecipientCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/applicant-recipients/index.post.ts` |
| GET | `/api/agreements/[id]/applicant-recipients/lookups/applicant-recipients` | requireAuthContext | PaginationSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/applicant-recipients/lookups/applicant-recipients.get.ts` |
| DELETE | `/api/agreements/[id]/budget-fiscal-years/[childId]` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | — | `server/api/agreements/[id]/budget-fiscal-years/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/budget-fiscal-years/[childId]` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | — | `server/api/agreements/[id]/budget-fiscal-years/[childId].patch.ts` |
| POST | `/api/agreements/[id]/budget-fiscal-years` | egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | FundingCaseAgreementBudgetFiscalYearCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/budget-fiscal-years/index.post.ts` |
| GET | `/api/agreements/[id]/budget-fiscal-years/lookups/fiscal-years` | egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, resolveAgreementScopeContext | PaginationSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/budget-fiscal-years/lookups/fiscal-years.get.ts` |
| DELETE | `/api/agreements/[id]/budget-line-items/[childId]` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | — | `server/api/agreements/[id]/budget-line-items/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/budget-line-items/[childId]` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | FundingCaseAgreementBudgetLineItemPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/budget-line-items/[childId].patch.ts` |
| POST | `/api/agreements/[id]/budget-line-items` | resolveAgreementScopeContext | — | `server/api/agreements/[id]/budget-line-items/index.post.ts` |
| GET | `/api/agreements/[id]/budget-line-items/lookups/organization-cost-categories` | freshAuthContext, resolveAgreementScopeContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/budget-line-items/lookups/organization-cost-categories.get.ts` |
| GET | `/api/agreements/[id]/budget-overview` | freshAuthContext | — | `server/api/agreements/[id]/budget-overview.get.ts` |
| DELETE | `/api/agreements/[id]/claim-line-items/[lineId]` | — | SubmissionEditMetadataSchema, readValidatedBodyI18n | `server/api/agreements/[id]/claim-line-items/[lineId].delete.ts` |
| PATCH | `/api/agreements/[id]/claim-line-items/[lineId]` | — | — | `server/api/agreements/[id]/claim-line-items/[lineId].patch.ts` |
| POST | `/api/agreements/[id]/claim-line-items` | — | FundingCaseAgreementClaimLineItemCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/claim-line-items/index.post.ts` |
| DELETE | `/api/agreements/[id]/claim-reconcile-line-items/[lineId]` | resolveAgreementScopeContext | — | `server/api/agreements/[id]/claim-reconcile-line-items/[lineId].delete.ts` |
| PATCH | `/api/agreements/[id]/claim-reconcile-line-items/[lineId]` | resolveAgreementScopeContext | — | `server/api/agreements/[id]/claim-reconcile-line-items/[lineId].patch.ts` |
| POST | `/api/agreements/[id]/claim-reconcile-line-items` | — | FundingCaseAgreementClaimReconcileLineItemCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/claim-reconcile-line-items/index.post.ts` |
| DELETE | `/api/agreements/[id]/claim-reconciles/[reconcileId]` | — | — | `server/api/agreements/[id]/claim-reconciles/[reconcileId].delete.ts` |
| PATCH | `/api/agreements/[id]/claim-reconciles/[reconcileId]` | — | — | `server/api/agreements/[id]/claim-reconciles/[reconcileId].patch.ts` |
| POST | `/api/agreements/[id]/claim-reconciles/[reconcileId]/cancel` | unauthorized | — | `server/api/agreements/[id]/claim-reconciles/[reconcileId]/cancel.post.ts` |
| POST | `/api/agreements/[id]/claim-reconciles` | — | FundingCaseAgreementClaimReconcileCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/claim-reconciles/index.post.ts` |
| GET | `/api/agreements/[id]/claims-overview` | — | ClaimOverviewQuerySchema, PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/[id]/claims-overview.get.ts` |
| DELETE | `/api/agreements/[id]/claims/[claimId]` | — | — | `server/api/agreements/[id]/claims/[claimId].delete.ts` |
| PATCH | `/api/agreements/[id]/claims/[claimId]` | — | — | `server/api/agreements/[id]/claims/[claimId].patch.ts` |
| POST | `/api/agreements/[id]/claims/[claimId]/cancel` | — | — | `server/api/agreements/[id]/claims/[claimId]/cancel.post.ts` |
| POST | `/api/agreements/[id]/claims/[claimId]/withdraw` | — | — | `server/api/agreements/[id]/claims/[claimId]/withdraw.post.ts` |
| POST | `/api/agreements/[id]/claims` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementClaimCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/claims/index.post.ts` |
| GET | `/api/agreements/[id]/claims/lookups/proponents` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/claims/lookups/proponents.get.ts` |
| DELETE | `/api/agreements/[id]/clauses/[selectionId]` | executeFreshAuthorizedAgreementWrite | DeleteQuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/clauses/[selectionId].delete.ts` |
| PATCH | `/api/agreements/[id]/clauses/[selectionId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/clauses/[selectionId].patch.ts` |
| GET | `/api/agreements/[id]/clauses` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/clauses/index.get.ts` |
| POST | `/api/agreements/[id]/clauses` | executeFreshAuthorizedAgreementWrite | AgreementClauseSelectionSchema, readValidatedBodyI18n | `server/api/agreements/[id]/clauses/index.post.ts` |
| GET | `/api/agreements/[id]/clauses/lookups/available` | freshAuthContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/clauses/lookups/available.get.ts` |
| GET | `/api/agreements/[id]/closeout-readiness` | — | — | `server/api/agreements/[id]/closeout-readiness.get.ts` |
| DELETE | `/api/agreements/[id]/closeouts/[closeoutId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/closeouts/[closeoutId].delete.ts` |
| GET | `/api/agreements/[id]/closeouts/[closeoutId]` | freshAuthContext | — | `server/api/agreements/[id]/closeouts/[closeoutId].get.ts` |
| POST | `/api/agreements/[id]/closeouts/[closeoutId]/cancel` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/closeouts/[closeoutId]/cancel.post.ts` |
| GET | `/api/agreements/[id]/closeouts/[closeoutId]/document-templates` | — | — | `server/api/agreements/[id]/closeouts/[closeoutId]/document-templates.get.ts` |
| GET | `/api/agreements/[id]/closeouts/[closeoutId]/documents/[documentId]/download` | — | — | `server/api/agreements/[id]/closeouts/[closeoutId]/documents/[documentId]/download.get.ts` |
| POST | `/api/agreements/[id]/closeouts/[closeoutId]/documents/generate` | executeFreshAuthorizedAgreementWrite, freshAuthContext, requireAuthContext | AgreementDocumentGenerateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/closeouts/[closeoutId]/documents/generate.post.ts` |
| GET | `/api/agreements/[id]/closeouts/[closeoutId]/documents` | — | — | `server/api/agreements/[id]/closeouts/[closeoutId]/documents/index.get.ts` |
| POST | `/api/agreements/[id]/closeouts/[closeoutId]/documents/preview` | freshAuthContext, requireAuthContext | AgreementDocumentGenerateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/closeouts/[closeoutId]/documents/preview.post.ts` |
| GET | `/api/agreements/[id]/closeouts` | — | — | `server/api/agreements/[id]/closeouts/index.get.ts` |
| POST | `/api/agreements/[id]/closeouts` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/closeouts/index.post.ts` |
| GET | `/api/agreements/[id]/commitment-line-balances` | freshAuthContext | CommitmentLineBalancesQuerySchema, FundingCaseAgreementPaymentBaseSchema, FundingCaseAgreementPaymentCreateSchema, getValidatedQueryI18n | `server/api/agreements/[id]/commitment-line-balances.get.ts` |
| DELETE | `/api/agreements/[id]/commitment-lines/[lineId]` | — | — | `server/api/agreements/[id]/commitment-lines/[lineId].delete.ts` |
| PATCH | `/api/agreements/[id]/commitment-lines/[lineId]` | — | — | `server/api/agreements/[id]/commitment-lines/[lineId].patch.ts` |
| POST | `/api/agreements/[id]/commitment-lines` | — | FundingCaseAgreementCommitmentLineCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/commitment-lines/index.post.ts` |
| GET | `/api/agreements/[id]/commitment-lines/lookups/chart-of-accounts` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/commitment-lines/lookups/chart-of-accounts.get.ts` |
| GET | `/api/agreements/[id]/commitments-overview` | freshAuthContext | — | `server/api/agreements/[id]/commitments-overview.get.ts` |
| DELETE | `/api/agreements/[id]/commitments/[childId]` | — | — | `server/api/agreements/[id]/commitments/[childId].delete.ts` |
| GET | `/api/agreements/[id]/commitments/[childId]` | — | — | `server/api/agreements/[id]/commitments/[childId].get.ts` |
| PATCH | `/api/agreements/[id]/commitments/[childId]` | — | FundingCaseAgreementCommitmentPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/commitments/[childId].patch.ts` |
| POST | `/api/agreements/[id]/commitments` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementCommitmentCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/commitments/index.post.ts` |
| GET | `/api/agreements/[id]/commitments/lookups/types` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/commitments/lookups/types.get.ts` |
| GET | `/api/agreements/[id]/corrections/export` | — | CorrectionCollectionQuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/corrections/export.get.ts` |
| GET | `/api/agreements/[id]/corrections` | requireAuthContext | CorrectionCollectionQuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/corrections/index.get.ts` |
| POST | `/api/agreements/[id]/corrections` | — | CorrectionCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/corrections/index.post.ts` |
| GET | `/api/agreements/[id]/corrections/lookups/commitments` | — | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/corrections/lookups/commitments.get.ts` |
| GET | `/api/agreements/[id]/corrections/lookups/payments` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/corrections/lookups/payments.get.ts` |
| GET | `/api/agreements/[id]/document-templates` | — | — | `server/api/agreements/[id]/document-templates/index.get.ts` |
| GET | `/api/agreements/[id]/documents/[documentId]/download` | — | — | `server/api/agreements/[id]/documents/[documentId]/download.get.ts` |
| DELETE | `/api/agreements/[id]/documents/[documentId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/documents/[documentId]/index.delete.ts` |
| POST | `/api/agreements/[id]/documents/generate` | executeFreshAuthorizedAgreementWrite, requireAuthContext | AgreementDocumentGenerateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/documents/generate.post.ts` |
| GET | `/api/agreements/[id]/documents` | — | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/documents/index.get.ts` |
| GET | `/api/agreements/[id]/financial-summary` | freshAuthContext | — | `server/api/agreements/[id]/financial-summary.get.ts` |
| DELETE | `/api/agreements/[id]/forecast-line-items/[lineId]` | resolveAgreementScopeContext | SubmissionEditMetadataSchema, readValidatedBodyI18n | `server/api/agreements/[id]/forecast-line-items/[lineId].delete.ts` |
| PATCH | `/api/agreements/[id]/forecast-line-items/[lineId]` | AgreementScopeContext, resolveAgreementScopeContext | FundingCaseAgreementForecastLineItemPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/forecast-line-items/[lineId].patch.ts` |
| POST | `/api/agreements/[id]/forecast-line-items` | — | FundingCaseAgreementForecastLineItemCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/forecast-line-items/index.post.ts` |
| GET | `/api/agreements/[id]/forecasts-overview` | — | ForecastOverviewQuerySchema, PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/[id]/forecasts-overview.get.ts` |
| DELETE | `/api/agreements/[id]/forecasts/[forecastId]` | — | — | `server/api/agreements/[id]/forecasts/[forecastId].delete.ts` |
| PATCH | `/api/agreements/[id]/forecasts/[forecastId]` | — | FundingCaseAgreementForecastPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/forecasts/[forecastId].patch.ts` |
| PATCH | `/api/agreements/[id]/forecasts/[forecastId]/breakdown` | resolveAgreementScopeContext | FundingCaseAgreementForecastBreakdownPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/forecasts/[forecastId]/breakdown.patch.ts` |
| POST | `/api/agreements/[id]/forecasts` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementForecastCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/forecasts/index.post.ts` |
| GET | `/api/agreements/[id]/funding-subtypes` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/funding-subtypes.get.ts` |
| DELETE | `/api/agreements/[id]/monitor-findings/[childId]` | requireAuthContext, resolveAgreementScopeContext | — | `server/api/agreements/[id]/monitor-findings/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/monitor-findings/[childId]` | resolveAgreementScopeContext | FundingCaseAgreementMonitorFindingPatchSchema | `server/api/agreements/[id]/monitor-findings/[childId].patch.ts` |
| POST | `/api/agreements/[id]/monitor-findings` | — | FundingCaseAgreementMonitorFindingCreateSchema | `server/api/agreements/[id]/monitor-findings/index.post.ts` |
| DELETE | `/api/agreements/[id]/monitor-followup-updates/[childId]` | requireAuthContext, resolveAgreementScopeContext | — | `server/api/agreements/[id]/monitor-followup-updates/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/monitor-followup-updates/[childId]` | resolveAgreementScopeContext | FundingCaseAgreementMonitorFollowupUpdatePatchSchema | `server/api/agreements/[id]/monitor-followup-updates/[childId].patch.ts` |
| POST | `/api/agreements/[id]/monitor-followup-updates` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | FundingCaseAgreementMonitorFollowupUpdateCreateSchema | `server/api/agreements/[id]/monitor-followup-updates/index.post.ts` |
| DELETE | `/api/agreements/[id]/monitor-followups/[childId]` | resolveAgreementScopeContext | — | `server/api/agreements/[id]/monitor-followups/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/monitor-followups/[childId]` | resolveAgreementScopeContext | FundingCaseAgreementMonitorFollowupBaseSchema | `server/api/agreements/[id]/monitor-followups/[childId].patch.ts` |
| POST | `/api/agreements/[id]/monitor-followups` | — | FundingCaseAgreementMonitorFollowupCreateSchema | `server/api/agreements/[id]/monitor-followups/index.post.ts` |
| DELETE | `/api/agreements/[id]/monitor-items/[childId]` | requireAuthContext, resolveAgreementScopeContext | — | `server/api/agreements/[id]/monitor-items/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/monitor-items/[childId]` | resolveAgreementScopeContext | FundingCaseAgreementMonitorItemsCreateSchema, FundingCaseAgreementMonitorItemsPatchSchema, parseI18n | `server/api/agreements/[id]/monitor-items/[childId].patch.ts` |
| POST | `/api/agreements/[id]/monitor-items` | — | FundingCaseAgreementMonitorItemsCreateSchema | `server/api/agreements/[id]/monitor-items/index.post.ts` |
| DELETE | `/api/agreements/[id]/monitor-planning/[childId]` | requireAuthContext, resolveAgreementScopeContext | — | `server/api/agreements/[id]/monitor-planning/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/monitor-planning/[childId]` | resolveAgreementScopeContext | FundingCaseAgreementMonitorPlanningPatchSchema | `server/api/agreements/[id]/monitor-planning/[childId].patch.ts` |
| POST | `/api/agreements/[id]/monitor-planning` | — | FundingCaseAgreementMonitorPlanningCreateSchema | `server/api/agreements/[id]/monitor-planning/index.post.ts` |
| DELETE | `/api/agreements/[id]/monitor-promising-practices/[childId]` | requireAuthContext, resolveAgreementScopeContext | — | `server/api/agreements/[id]/monitor-promising-practices/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/monitor-promising-practices/[childId]` | requireAuthContext, resolveAgreementScopeContext | FundingCaseAgreementMonitorPromisingPracticePatchSchema | `server/api/agreements/[id]/monitor-promising-practices/[childId].patch.ts` |
| POST | `/api/agreements/[id]/monitor-promising-practices` | — | FundingCaseAgreementMonitorPromisingPracticeCreateSchema | `server/api/agreements/[id]/monitor-promising-practices/index.post.ts` |
| GET | `/api/agreements/[id]/monitors-overview` | — | — | `server/api/agreements/[id]/monitors-overview.get.ts` |
| DELETE | `/api/agreements/[id]/monitors/[monitorId]` | — | — | `server/api/agreements/[id]/monitors/[monitorId].delete.ts` |
| GET | `/api/agreements/[id]/monitors/[monitorId]` | — | — | `server/api/agreements/[id]/monitors/[monitorId].get.ts` |
| PATCH | `/api/agreements/[id]/monitors/[monitorId]` | — | — | `server/api/agreements/[id]/monitors/[monitorId].patch.ts` |
| POST | `/api/agreements/[id]/monitors` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementMonitorCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/monitors/index.post.ts` |
| GET | `/api/agreements/[id]/monitors/lookups/fiscal-years` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/monitors/lookups/fiscal-years.get.ts` |
| GET | `/api/agreements/[id]/monitors/lookups/monitor-types` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/monitors/lookups/monitor-types.get.ts` |
| DELETE | `/api/agreements/[id]/notes/[noteId]` | — | — | `server/api/agreements/[id]/notes/[noteId].delete.ts` |
| PATCH | `/api/agreements/[id]/notes/[noteId]` | — | — | `server/api/agreements/[id]/notes/[noteId].patch.ts` |
| GET | `/api/agreements/[id]/notes` | — | — | `server/api/agreements/[id]/notes/index.get.ts` |
| POST | `/api/agreements/[id]/notes` | — | — | `server/api/agreements/[id]/notes/index.post.ts` |
| GET | `/api/agreements/[id]/payment-financial-inputs` | freshAuthContext | FundingCaseAgreementPaymentBaseSchema, FundingCaseAgreementPaymentCreateSchema, PaymentFinancialInputsQuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/payment-financial-inputs.get.ts` |
| DELETE | `/api/agreements/[id]/payment-lines/[lineId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/payment-lines/[lineId].delete.ts` |
| PATCH | `/api/agreements/[id]/payment-lines/[lineId]` | — | — | `server/api/agreements/[id]/payment-lines/[lineId].patch.ts` |
| POST | `/api/agreements/[id]/payment-lines` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementPaymentLineCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/payment-lines/index.post.ts` |
| GET | `/api/agreements/[id]/payment-lines/lookups/commitment-lines` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/payment-lines/lookups/commitment-lines.get.ts` |
| GET | `/api/agreements/[id]/payments-overview` | requireAuthContext | — | `server/api/agreements/[id]/payments-overview.get.ts` |
| DELETE | `/api/agreements/[id]/payments/[paymentId]` | executeFreshAuthorizedAgreementWrite | — | `server/api/agreements/[id]/payments/[paymentId].delete.ts` |
| GET | `/api/agreements/[id]/payments/[paymentId]` | requireAuthContext | — | `server/api/agreements/[id]/payments/[paymentId].get.ts` |
| PATCH | `/api/agreements/[id]/payments/[paymentId]` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementPaymentCreateSchema, FundingCaseAgreementPaymentPatchSchema, readValidatedBodyI18n | `server/api/agreements/[id]/payments/[paymentId].patch.ts` |
| POST | `/api/agreements/[id]/payments/[paymentId]/preview` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementPaymentCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/payments/[paymentId]/preview.post.ts` |
| POST | `/api/agreements/[id]/payments` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementPaymentCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/payments/index.post.ts` |
| GET | `/api/agreements/[id]/payments/lookups/commitments` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/payments/lookups/commitments.get.ts` |
| GET | `/api/agreements/[id]/payments/lookups/fiscal-years` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/payments/lookups/fiscal-years.get.ts` |
| GET | `/api/agreements/[id]/payments/lookups/proponents` | — | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/payments/lookups/proponents.get.ts` |
| POST | `/api/agreements/[id]/payments/preview` | executeFreshAuthorizedAgreementWrite | FundingCaseAgreementPaymentCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/payments/preview.post.ts` |
| DELETE | `/api/agreements/[id]/related-agreements/[childId]` | executeFreshAuthorizedAgreementWrite | PositivePostgresBigintIdSchema, parseI18n | `server/api/agreements/[id]/related-agreements/[childId].delete.ts` |
| PATCH | `/api/agreements/[id]/related-agreements/[childId]` | executeFreshAuthorizedAgreementWrite | AgreementRelationshipPatchSchema, PositivePostgresBigintIdSchema, parseI18n, readValidatedBodyI18n | `server/api/agreements/[id]/related-agreements/[childId].patch.ts` |
| GET | `/api/agreements/[id]/related-agreements` | freshAuthContext | PaginationSchema, getValidatedQueryI18n | `server/api/agreements/[id]/related-agreements/index.get.ts` |
| POST | `/api/agreements/[id]/related-agreements` | executeFreshAuthorizedAgreementWrite, resolveAgreementScopeContext | AgreementRelationshipCreateSchema, readValidatedBodyI18n | `server/api/agreements/[id]/related-agreements/index.post.ts` |
| GET | `/api/agreements/[id]/related-agreements/lookups/agreements` | freshAuthContext, requireAuthContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/related-agreements/lookups/agreements.get.ts` |
| GET | `/api/agreements/[id]/related-agreements/lookups/relationship-types` | freshAuthContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/related-agreements/lookups/relationship-types.get.ts` |
| GET | `/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/entries/[entryId]/attachments/[attachmentId]` | — | — | `server/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/entries/[entryId]/attachments/[attachmentId].get.ts` |
| PATCH | `/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/entries/[entryId]` | — | AgreementRequestEntryEditSchema, readValidatedBodyI18n | `server/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/entries/[entryId]/index.patch.ts` |
| POST | `/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/entries` | — | AgreementRequestEntryCreateSchema | `server/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/entries/index.post.ts` |
| PATCH | `/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]` | — | AgreementRequestThreadEditSchema, readValidatedBodyI18n | `server/api/agreements/[id]/requests/[entityType]/[entityId]/[threadId]/index.patch.ts` |
| GET | `/api/agreements/[id]/requests/[entityType]/[entityId]` | — | — | `server/api/agreements/[id]/requests/[entityType]/[entityId]/index.get.ts` |
| POST | `/api/agreements/[id]/requests/[entityType]/[entityId]` | — | AgreementRequestCreateSchema | `server/api/agreements/[id]/requests/[entityType]/[entityId]/index.post.ts` |
| GET | `/api/agreements/[id]/submissions/[submissionId]` | — | — | `server/api/agreements/[id]/submissions/[submissionId]/index.get.ts` |
| POST | `/api/agreements/[id]/submissions/[submissionId]` | requireAuthContext | AgreementSubmissionCommandSchema, readValidatedBodyI18n | `server/api/agreements/[id]/submissions/[submissionId]/index.post.ts` |
| GET | `/api/agreements/[id]/submissions` | — | AgreementSubmissionListQuerySchema, getValidatedQueryI18n | `server/api/agreements/[id]/submissions/index.get.ts` |
| POST | `/api/agreements/[id]/submissions` | requireAuthContext | AgreementSubmissionReceiptSchema, readValidatedBodyI18n | `server/api/agreements/[id]/submissions/index.post.ts` |
| GET | `/api/agreements` | egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, requireAuthContext | AgencyFilterSchema, AgreementsPaginationSchema, AssignedListViewSchema, PaginationSchema, getValidatedQueryI18n | `server/api/agreements/index.get.ts` |
| POST | `/api/agreements` | authorizeWithFreshAuthContext, egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, requireFreshAuthContext, resolveAgreementStreamScopeContext | FundingCaseAgreementCreateSchema, FundingCaseAgreementGeneratedCreateSchema, parseI18n, readValidatedBodyI18n | `server/api/agreements/index.post.ts` |
| GET | `/api/agreements/lookups/agreement-subtypes` | — | — | `server/api/agreements/lookups/agreement-subtypes.get.ts` |
| GET | `/api/agreements/lookups/applicant-recipients` | — | ApplicantRecipientLookupQuerySchema, PaginationSchema, PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/lookups/applicant-recipients.get.ts` |
| GET | `/api/agreements/lookups/custom-fields` | — | — | `server/api/agreements/lookups/custom-fields.get.ts` |
| GET | `/api/agreements/lookups/financial-ids` | requireAuthContext, resolveAgreementStreamScopeContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/lookups/financial-ids.get.ts` |
| GET | `/api/agreements/lookups/holdback-bases` | — | — | `server/api/agreements/lookups/holdback-bases.get.ts` |
| GET | `/api/agreements/lookups/proponent-types` | requireAuthContext, resolveAgreementStreamScopeContext | PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/lookups/proponent-types.get.ts` |
| GET | `/api/agreements/lookups/risk-ratings` | — | — | `server/api/agreements/lookups/risk-ratings.get.ts` |
| GET | `/api/agreements/lookups/streams` | resolveAgreementScopeContext | PaginationSchema, PositivePostgresBigintIdSchema, QuerySchema, getValidatedQueryI18n | `server/api/agreements/lookups/streams.get.ts` |
| GET | `/api/agreements/number-mode` | resolveAgreementStreamScopeContext | PositivePostgresBigintIdSchema, getValidatedQueryI18n | `server/api/agreements/number-mode.get.ts` |
| POST | `/api/agreements/similarity` | requireAuthContext, resolveAgreementScopeContext, resolveAgreementStreamScopeContext | BodySchema, FundingCaseAgreementProfileBaseSchema, PositivePostgresBigintIdSchema, readValidatedBodyI18n | `server/api/agreements/similarity.post.ts` |
| GET | `/api/applicant-recipients/[id]/agreements` | authorizeWithFreshAuthContext, egcs_fc_authorizedassistanceenddate, egcs_fc_authorizedassistancestartdate, requireFreshAuthContext, resolveApplicantRecipientAuthorization | AssignedListViewSchema, PaginationSchema, getValidatedQueryI18n | `server/api/applicant-recipients/[id]/agreements/index.get.ts` |
| GET | `/api/claim-reconciliations/[reconcileId]` | resolveAgreementScopeContext | — | `server/api/claim-reconciliations/[reconcileId].get.ts` |
| PATCH | `/api/claim-reconciliations/[reconcileId]` | resolveAgreementScopeContext | — | `server/api/claim-reconciliations/[reconcileId].patch.ts` |
| PATCH | `/api/claim-reconciliations/[reconcileId]/lines/[lineId]` | resolveAgreementScopeContext | — | `server/api/claim-reconciliations/[reconcileId]/lines/[lineId].patch.ts` |
| PATCH | `/api/claim-reconciliations/[reconcileId]/lines/bulk` | resolveAgreementScopeContext | FundingCaseAgreementClaimReconcileLineItemBulkSaveSchema, readValidatedBodyI18n | `server/api/claim-reconciliations/[reconcileId]/lines/bulk.patch.ts` |
| POST | `/api/claim-reconciliations/[reconcileId]/lines` | resolveAgreementScopeContext | FundingCaseAgreementClaimReconcileLineItemCreateSchema, readValidatedBodyI18n | `server/api/claim-reconciliations/[reconcileId]/lines/index.post.ts` |
| POST | `/api/claim-reconciliations/[reconcileId]/lines/reconcile-all` | resolveAgreementScopeContext | FundingCaseAgreementClaimReconcileAllSchema, readValidatedBodyI18n | `server/api/claim-reconciliations/[reconcileId]/lines/reconcile-all.post.ts` |
