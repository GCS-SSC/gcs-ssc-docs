import { defineConfig } from 'vitepress'

const sharedSidebar = (locale: 'en' | 'fr') => {
  const p = `/${locale}/`
  const labels = locale === 'fr'
    ? {
        start: 'Démarrage',
        home: 'Accueil',
        login: 'Connexion',
        navigation: 'Navigation',
        setup: 'Configuration d’un système vide',
        admin: 'Administration',
        agencies: 'Agences',
        common: 'GWCOA',
        assignments: 'Gestion des affectations',
        roles: 'Rôles',
        users: 'Utilisateurs',
        programs: 'Programmes',
        programOverview: 'Vue d’ensemble',
        streams: 'Volets',
        schemas: 'Schémas d’évaluation',
        checklistSchemas: 'Schémas de listes de vérification',
        recommendationSchemas: 'Schémas et configurations de recommandation',
        templates: 'Modèles d’approbation',
        agreements: 'Ententes',
        agreementOverview: 'Vue d’ensemble',
        children: 'Flux enfants',
        budget: 'Budget',
        addresses: 'Adresses',
        agreementProponents: 'Promoteurs',
        activities: 'Activités',
        commitments: 'Engagements',
        payments: 'Paiements',
        forecasts: 'Prévisions',
        claims: 'Réclamations',
        submissions: 'Soumissions',
        documents: 'Documents',
        monitors: 'Surveillances',
        closeouts: 'Clôtures',
        proponents: 'Promoteurs',
        proponentOverview: 'Vue d’ensemble',
        proponentFinancialIds: 'Identifiants financiers',
        proponentRegistries: 'Registres',
        proponentOtherNames: 'Autres noms',
        proponentAddresses: 'Adresses',
        proponentContacts: 'Contacts',
        proponentReviews: 'Examens',
        proponentAgreements: 'Ententes',
        proponentFundingHistory: 'Historique du financement',
        proponentTeam: 'Utilisateurs affectés',
        agreementTeam: 'Utilisateurs affectés à l’entente',
        amendments: 'Modifications',
        concepts: 'Concepts',
        rbac: 'RBAC',
        extensions: 'Extensions',
        approvals: 'Approbations et achèvements',
        workflows: 'Flux de travail',
        runtimeReviews: 'Examens en cours d’exécution',
        bilingualism: 'Bilinguisme',
        deletion: 'Suppression logique',
        developer: 'Référence développeur',
        architecture: 'Architecture',
        routes: 'Routes',
        testing: 'Tests',
        startup: 'Démarrage local',
        extensionAuthoring: 'Créer des extensions',
        documentGeneration: 'Génération de documents',
        dataModel: 'Modèle de données',
        validationI18n: 'Validation et localisation',
        operator: 'Exploitation',
        configuration: 'Configuration',
        deployment: 'Déploiement et reprise',
        backgroundWork: 'Travail en arrière-plan',
        apiReference: 'Référence de l’API',
        auditImpact: 'Incidence de l’audit'
      }
    : {
        start: 'Getting Started',
        home: 'Home',
        login: 'Login',
        navigation: 'Navigation',
        setup: 'Empty System Setup',
        admin: 'Administration',
        agencies: 'Agencies',
        common: 'GWCOA',
        assignments: 'Assignment Management',
        roles: 'Roles',
        users: 'Users',
        programs: 'Programs',
        programOverview: 'Overview',
        streams: 'Streams',
        schemas: 'Assessment Schemas',
        checklistSchemas: 'Checklist Schemas',
        recommendationSchemas: 'Recommendation Schemas and Setups',
        templates: 'Approval Templates',
        agreements: 'Agreements',
        agreementOverview: 'Overview',
        children: 'Child Workflows',
        budget: 'Budget',
        addresses: 'Addresses',
        agreementProponents: 'Proponents',
        activities: 'Activities',
        commitments: 'Commitments',
        payments: 'Payments',
        forecasts: 'Forecasts',
        claims: 'Claims',
        submissions: 'Submissions',
        documents: 'Documents',
        monitors: 'Monitors',
        closeouts: 'Closeouts',
        proponents: 'Proponents',
        proponentOverview: 'Overview',
        proponentFinancialIds: 'Agency Financial IDs',
        proponentRegistries: 'Registries',
        proponentOtherNames: 'Other Names',
        proponentAddresses: 'Addresses',
        proponentContacts: 'Contacts',
        proponentReviews: 'Reviews',
        proponentAgreements: 'Agreements',
        proponentFundingHistory: 'Funding History',
        proponentTeam: 'Assigned Users',
        agreementTeam: 'Agreement Assigned Users',
        amendments: 'Amendments',
        concepts: 'Concepts',
        rbac: 'RBAC',
        extensions: 'Extensions',
        approvals: 'Approvals and Completions',
        workflows: 'Workflows',
        runtimeReviews: 'Runtime Reviews',
        bilingualism: 'Bilingualism',
        deletion: 'Soft Deletion',
        developer: 'Developer Reference',
        architecture: 'Architecture',
        routes: 'Routes',
        testing: 'Testing',
        startup: 'Startup',
        extensionAuthoring: 'Authoring Extensions',
        documentGeneration: 'Document Generation',
        dataModel: 'Data Model',
        validationI18n: 'Validation and Localization',
        operator: 'Operations',
        configuration: 'Configuration',
        deployment: 'Deployment and Recovery',
        backgroundWork: 'Background Work',
        apiReference: 'API Reference',
        auditImpact: 'Audit Impact'
      }

  return [
    {
      text: labels.start,
      items: [
        { text: labels.home, link: p },
        { text: labels.login, link: `${p}getting-started/login` },
        { text: labels.navigation, link: `${p}getting-started/navigation` },
        { text: labels.setup, link: `${p}getting-started/empty-system-setup` }
      ]
    },
    {
      text: labels.admin,
      items: [
        { text: labels.agencies, link: `${p}admin/agencies` },
        { text: locale === 'fr' ? 'Catalogues d’agence' : 'Agency catalogs', link: `${p}admin/agency-catalogs` },
        { text: labels.common, link: `${p}admin/common-admin` },
        { text: locale === 'fr' ? 'Publier de l’aide guidée' : 'Publish guided help', link: `${p}admin/guided-help` },
        { text: labels.assignments, link: `${p}admin/assignments` },
        { text: locale === 'fr' ? 'Groupes' : 'Groups', link: `${p}admin/groups` },
        { text: labels.roles, link: `${p}admin/roles` },
        { text: labels.users, link: `${p}admin/users` },
        { text: locale === 'fr' ? 'Journaux d’audit et d’accès' : 'Audit and access logs', link: `${p}admin/audit` },
        { text: locale === 'fr' ? 'Files de travail' : 'Background queues', link: `${p}admin/queues` }
      ]
    },
    {
      text: labels.programs,
      items: [
        { text: labels.programOverview, link: `${p}programs/` },
        { text: labels.streams, link: `${p}programs/streams` },
        { text: locale === 'fr' ? 'Champs personnalisés' : 'Custom fields', link: `${p}programs/custom-fields` },
        { text: labels.schemas, link: `${p}programs/assessment-schemas` },
        { text: locale === 'fr' ? 'Création de schémas' : 'Schema authoring', link: `${p}programs/schema-authoring` },
        { text: labels.checklistSchemas, link: `${p}programs/checklist-schemas` },
        { text: labels.recommendationSchemas, link: `${p}programs/recommendations` },
        { text: labels.templates, link: `${p}programs/approval-templates` }
      ]
    },
    {
      text: locale === 'fr' ? 'Réception des demandes' : 'Application Intake',
      items: [
        { text: locale === 'fr' ? 'Possibilités de financement' : 'Funding opportunities', link: `${p}intake/opportunities` },
        { text: locale === 'fr' ? 'Réceptions' : 'Intakes', link: `${p}intake/funding-case-intakes` },
        { text: locale === 'fr' ? 'Portail' : 'Portal', link: `${p}intake/portal` }
      ]
    },
    {
      text: labels.agreements,
      items: [
        { text: labels.agreementOverview, link: `${p}agreements/` },
        { text: labels.children, link: `${p}agreements/child-workflows` },
        { text: labels.budget, link: `${p}agreements/budget` },
        { text: labels.addresses, link: `${p}agreements/addresses` },
        { text: labels.agreementProponents, link: `${p}agreements/applicant-recipients` },
        { text: labels.activities, link: `${p}agreements/activities` },
        { text: labels.agreementTeam, link: `${p}agreements/team` },
        { text: labels.amendments, link: `${p}agreements/amendments` },
        { text: labels.commitments, link: `${p}agreements/commitments` },
        { text: labels.payments, link: `${p}agreements/payments` },
        { text: locale === 'fr' ? 'Sommaire financier' : 'Financial summary', link: `${p}agreements/financial-summary` },
        { text: locale === 'fr' ? 'Pièces de journal' : 'Journal vouchers', link: `${p}agreements/journal-vouchers` },
        { text: locale === 'fr' ? 'Corrections' : 'Corrections', link: `${p}agreements/corrections` },
        { text: locale === 'fr' ? 'Créances' : 'Receivables', link: `${p}agreements/receivables` },
        { text: labels.forecasts, link: `${p}agreements/forecasts` },
        { text: labels.submissions, link: `${p}agreements/submissions` },
        { text: labels.claims, link: `${p}agreements/claims` },
        { text: labels.documents, link: `${p}agreements/documents` },
        { text: labels.monitors, link: `${p}agreements/monitors` },
        { text: labels.closeouts, link: `${p}agreements/closeouts` }
      ]
    },
    {
      text: labels.proponents,
      items: [
        { text: labels.proponentOverview, link: `${p}proponents/` },
        { text: labels.proponentFinancialIds, link: `${p}proponents/agency-financial-ids` },
        { text: locale === 'fr' ? 'Notes de crédit' : 'Credit memos', link: `${p}proponents/credit-memos` },
        { text: labels.proponentRegistries, link: `${p}proponents/registries` },
        { text: labels.proponentOtherNames, link: `${p}proponents/other-names` },
        { text: labels.proponentAddresses, link: `${p}proponents/addresses` },
        { text: labels.proponentContacts, link: `${p}proponents/contacts` },
        { text: labels.proponentReviews, link: `${p}proponents/reviews` },
        { text: labels.proponentAgreements, link: `${p}proponents/agreements` },
        { text: labels.proponentFundingHistory, link: `${p}proponents/funding-history` },
        { text: labels.proponentTeam, link: `${p}proponents/team` }
      ]
    },
    {
      text: labels.concepts,
      items: [
        { text: labels.rbac, link: `${p}concepts/rbac` },
        { text: labels.extensions, link: `${p}concepts/extensions` },
        { text: locale === 'en' ? 'Attachments' : 'Pièces jointes', link: `${p}concepts/attachments` },
        { text: labels.approvals, link: `${p}concepts/approvals-completions` },
        { text: labels.workflows, link: `${p}concepts/workflows` },
        { text: labels.runtimeReviews, link: `${p}concepts/runtime-reviews` },
        { text: locale === 'fr' ? 'Collectes de données' : 'Data Collections', link: `${p}concepts/data-collections` },
        { text: labels.bilingualism, link: `${p}concepts/bilingualism` },
        { text: labels.deletion, link: `${p}concepts/soft-deletion` }
      ]
    },
    {
      text: labels.developer,
      items: [
        { text: labels.architecture, link: `${p}developer/architecture` },
        { text: locale === 'fr' ? 'Contrats de l’aide guidée' : 'Guided help contracts', link: `${p}developer/guided-help` },
        { text: labels.routes, link: `${p}developer/routes` },
        { text: labels.extensionAuthoring, link: `${p}developer/extensions-authoring` },
        { text: labels.documentGeneration, link: `${p}developer/document-generation` },
        { text: labels.dataModel, link: `${p}developer/data-model` },
        { text: labels.validationI18n, link: `${p}developer/validation-i18n` },
        { text: labels.auditImpact, link: `${p}developer/audit-impact` },
        { text: labels.testing, link: `${p}developer/testing` },
        { text: labels.startup, link: `${p}developer/startup` }
      ]
    },
    {
      text: labels.operator,
      items: [
        { text: labels.configuration, link: `${p}operator/configuration` },
        { text: labels.deployment, link: `${p}operator/deployment` },
        { text: labels.backgroundWork, link: `${p}operator/background-work` }
      ]
    },
    {
      text: labels.apiReference,
      items: [
        { text: locale === 'fr' ? 'Contrats API' : 'API contracts', link: `${p}developer/api-contracts` },
        { text: labels.agencies, link: `${p}developer/api/agencies` },
        { text: labels.agreements, link: `${p}developer/api/agreements` },
        { text: labels.proponents, link: `${p}developer/api/applicant-recipients` },
        { text: labels.templates, link: `${p}developer/api/approvals` },
        { text: labels.extensions, link: `${p}developer/api/extensions` },
        { text: labels.users, link: `${p}developer/api/identity` },
        { text: locale === 'fr' ? 'Plateforme' : 'Platform', link: `${p}developer/api/platform` },
        { text: labels.schemas, link: `${p}developer/api/reviews` },
        { text: labels.programs, link: `${p}developer/api/transfer-payments` },
        { text: labels.approvals, link: `${p}developer/api/workflows` }
      ]
    }
  ]
}

export default defineConfig({
  base: process.env.VITEPRESS_BASE ?? '/',
  title: 'GCS-SSC Documentation',
  description: 'Bilingual documentation for the Grants and Contributions System',
  cleanUrls: true,
  lastUpdated: true,
  themeConfig: {
    nav: [
      { text: 'English', link: '/en/' },
      { text: 'Français', link: '/fr/' }
    ],
    sidebar: sharedSidebar('en'),
    search: {
      provider: 'local'
    }
  },
  locales: {
    en: {
      label: 'English',
      lang: 'en-CA',
      title: 'GCS-SSC Documentation',
      description: 'Documentation for GCS-SSC',
      themeConfig: {
        nav: [
          { text: 'Home', link: '/en/' },
          { text: 'Extensions', link: '/en/concepts/extensions' },
          { text: 'Français', link: '/fr/' }
        ],
        sidebar: sharedSidebar('en')
      }
    },
    fr: {
      label: 'Français',
      lang: 'fr-CA',
      title: 'Documentation GCS-SSC',
      description: 'Documentation de GCS-SSC',
      themeConfig: {
        nav: [
          { text: 'Accueil', link: '/fr/' },
          { text: 'Extensions', link: '/fr/concepts/extensions' },
          { text: 'English', link: '/en/' }
        ],
        sidebar: sharedSidebar('fr')
      }
    }
  }
})
