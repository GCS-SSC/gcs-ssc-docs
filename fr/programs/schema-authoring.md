# Réutiliser un schéma ou générer un brouillon

Dans l’espace de l’organisme, vous pouvez réutiliser les schémas de liste de contrôle, d’évaluation et de recommandation ainsi que les modèles d’approbation. Ouvrez la section appropriée et sélectionnez **Parcourir les schémas** pour trouver un brouillon enregistré ou une définition publiée lorsque cette option est offerte. Vous devez avoir le droit de créer ce type de définition dans l’organisme de destination pour importer ou générer un brouillon.

## Importer et exporter des fichiers de schéma

1. Ouvrez la définition source et sélectionnez **Exporter le schéma**. Conservez le fichier JSON GCS exporté.
2. Dans l’organisme de destination, sélectionnez **Importer le schéma**, choisissez le type correspondant et sélectionnez le fichier.
3. Réglez les problèmes indiqués dans le **Rapport d’importation du schéma**. Examinez les références introuvables dans l’organisme de destination avant de choisir **Retirer et réessayer**. Saisissez de nouveaux noms français et anglais si les noms existent déjà.
4. Sélectionnez **Ouvrir le brouillon**. Vérifiez les libellés bilingues, les questions, les règles et les références. Enregistrez les corrections, puis publiez dans l’éditeur habituel.

Par exemple, lorsque vous copiez une évaluation dans un autre organisme, vérifiez que les références à ses entités et approbations y sont disponibles. Si vous confirmez le retrait d’une référence manquante, vérifiez le brouillon et rétablissez les règles nécessaires avant la publication. Si le résultat de l’importation est incertain, réessayez à partir du rapport ouvert pour récupérer le résultat enregistré.

## Générer à partir d’un fichier source

Un gestionnaire de l’organisme active l’extension de création à partir de fichiers et configure ses identifiants OpenAI. Une fois l’extension activée, sélectionnez **Générer à partir d’un fichier**, puis choisissez un fichier source non vide de 10 Mo ou moins. Lorsque vous sélectionnez **Générer une ébauche**, l’application envoie le fichier à OpenAI pour traitement.

Examinez la proposition générée dans le rapport d’importation. Vérifiez les deux langues et les règles avant de publier. Si les identifiants sont absents, demandez à un gestionnaire de les configurer. Si le fournisseur rejette le fichier, vérifiez le fichier et la configuration de l’organisme avant de réessayer. En cas d’erreur temporaire du fournisseur, relancez la génération.
