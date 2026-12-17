# Audience du site

## Lecture

Le tableau de bord privé est accessible à /admin. Le code est conservé hors dépôt, dans la variable de production OBVIOUS_STATS_KEY. La session signée expire au bout de 12 heures. Remplacer la variable et redéployer pour invalider toutes les sessions. Le code est réservé à la personne chargée du suivi. Le rapport automatisé utilise le même secret en en-tête Authorization, jamais dans une URL.

Le flux Google Analytics 4 de la propriété Obvious Experiences est G-ZDRK510PVL. Le rapport Google se consulte sur https://analytics.google.com/analytics/web/#/a112502875p570772551/reports/intelligenthome dans le compte OBVIOUS. Pour Search Console, utiliser le profil Chrome Obvious. Le compte Google d’Obvious a validé directement la propriété de domaine obvious-experiences.com le 17 décembre 2026. Conserver le TXT de validation d’Obvious dans le DNS du domaine.

Les tableaux Google et Obvious ont des méthodes de comptage distinctes. Ne jamais additionner leurs chiffres. La page Google et IA accepte l’export des requêtes Search Console en ZIP ou CSV dans le navigateur, pour les dates de l’export. Le rapport ne conserve aucune clé Google.

## Ce qui est mesuré

La statistique des visites ne commence qu’après acceptation. Le refus et le retrait sont disponibles en français et en anglais. Le cookie obv_stats mémorise le choix pendant 180 jours. Les repères obv_channel et obv_day contiennent un numéro de canal et une date, sans identifiant permanent. Les compteurs de visiteurs par jour s’additionnent sur les périodes. Une nouvelle visite démarre après 30 minutes sans chargement, en cas de nouvelle arrivée externe ou au changement de jour à Paris. Les sources IA sont des clics attribuables, sans hypothèse sur les visites directes. Les vidéos en lecture automatique sont incluses quand elles jouent à l’écran. Chaque vidéo compte une fois par affichage et par seuil. Des démarrages de demande peuvent n’aboutir que le lendemain. Toute différence entre démarrages et envois reste une estimation.

Le flux GA4 reçoit page_view, video_start, video_half, video_90, form_start, enquiry_review, enquiry_error et generate_lead. Ce dernier suit une confirmation de l’API. Le compteur privé de demandes repose sur la confirmation des deux messages par le prestataire, avec dédoublonnage par empreinte de reçu. Les réponses et l’adresse du demandeur sont exclues des compteurs. Le site et l’envoi de demandes restent indépendants de la disponibilité de GA4 et du tableau de bord.

Dans GA4, la demande confirmée est un événement clé sans valeur monétaire prédéfinie. Les trois dimensions personnalisées de portée événement sont Langue de la page (site_language), Origine de la visite (traffic_group) et Expérience consultée (experience).

La performance affiche le 75ᵉ percentile des premiers relevés valides de chaque indicateur par chargement de page. Les retours dans un même onglet peuvent produire plusieurs relevés avec la bibliothèque Google. Ils sont filtrés depuis la correction du 17 décembre 2026 dans l’après-midi. Les premiers relevés de cette journée ont été conservés et peuvent surreprésenter un même chargement. Écarter cette journée pour les comparaisons de performance.

## Fonctionnement

L’API de collecte accepte un petit ensemble de valeurs et uniquement le domaine de production. Les statistiques sont traitées dans une file Vercel à Paris. Un regroupement intervient lors de la lecture authentifiée et quotidiennement par le planificateur Vercel avec CRON_SECRET. Le stockage privé Vercel Blob utilise BLOB_STORE_ID et OIDC. Le code ne stocke aucune clé Vercel. Les événements expirent sous trois jours. Les totaux quotidiens sont glissants sur 730 jours. Le tableau signale le retard de traitement ou les événements restant à agréger. Si la file refuse un envoi, une écriture conditionnelle directe est tentée. Les quotas Hobby restent applicables. Surveiller les opérations de stockage et l’état du planificateur dans Vercel.

Pour tester en local, définir AUDIENCE_LOCAL=1 pendant la compilation et le démarrage, sans VERCEL, et deux clés de test indépendantes d’au moins 32 caractères. Les compteurs restent en mémoire, sans flux Google sur localhost. Les déploiements de prévisualisation ne collectent aucune donnée. Lancer npm test puis npm run build.
