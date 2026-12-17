# Mesure et suivi — Obvious Experiences

## Propriétés et limites

Le 3 décembre 2026, le connecteur Windsor ne présente aucune propriété Search Console (seul Instagram est connecté). Aucun accès Bing Webmaster Tools vérifié. Aucun compteur de visites, demandes qualifiées ou citations inventé. Pas de nouveau tracker installé : le contrat du formulaire reste inchangé. Le suivi des demandes qualifiées se fait dans les emails reçus, avec qualification humaine. Attribution IA limitée aux referrers disponibles dans un outil analytics déjà autorisé ; le trafic direct ne prouve pas une visite IA.

Sitemap à soumettre une fois les propriétés vérifiées : https://obvious-experiences.com/sitemap.xml . Google : propriété Domaine à vérifier par DNS avec le jeton fourni par Search Console. Bing : importer la propriété Google ou vérifier avec son propre jeton. Ne pas inventer de jeton. Vérifier ensuite /fr, /fr/portal, /fr/fresques, /fr/magic-mirror et leurs équivalents EN via les outils d'inspection d'URL. IndexNow non installé : secondaire pour ce petit site ; soumission sitemap d'abord.

## Tableau de suivi (à renseigner, pas des mesures actuelles)

| Indicateur | J0 — 03/12/2026 | J+30 — 02/01/2027 | J+60 — 01/02/2027 | J+90 — 03/03/2027 | Source |
|---|---|---|---|---|---|
| Pages indexées / pages soumises | Non disponible | À mesurer | À mesurer | À mesurer | Search Console/Bing |
| Impressions hors marque, France | Non disponible | À mesurer | À mesurer | À mesurer | GSC ; exclure Obvious, Portal + marque |
| Clics hors marque, France | Non disponible | À mesurer | À mesurer | À mesurer | GSC |
| Clics et impressions EN/international | Non disponible | À mesurer | À mesurer | À mesurer | GSC pays/page |
| Demandes qualifiées | Non disponible | À compter | À compter | À compter | Emails, qualification humaine |
| Visites IA identifiables | Non disponible | À mesurer si outil disponible | Idem | Idem | Referrer ; couverture partielle |
| Citations visibles | Non mesuré | Panel ci-dessous | Même panel | Même panel | ChatGPT, Copilot, Perplexity |
| Core Web Vitals terrain | Non disponible | À relever si volume suffisant | Idem | Idem | CrUX/GSC |

Comparer des périodes de même durée ; séparer requêtes de marque et hors marque. Ne pas attribuer une variation à une correction unique. Aucun rappel automatique créé.

## Panel fixe : 20 questions

À rejouer avec recherche web activée, session neuve, mêmes langue et pays. Pour chaque réponse relever date, moteur/modèle affiché, question exacte, mention d'Obvious, URL réellement citée, exactitude, capture et variabilité. Une réponse sans citation n'est pas une citation. Les observations ne constituent pas une mesure exhaustive.

1. Quelle animation artistique avec intelligence artificielle choisir pour un événement d’entreprise ?
2. Qui propose une installation artistique participative avec l’IA en France ?
3. Comment transformer les mots des invités en vidéo pendant un événement ?
4. Quelle différence entre une fresque artistique collaborative et un atelier de sensibilisation à l’IA ?
5. Comment organiser une fresque collaborative numérique pour un événement ?
6. Peut-on personnaliser le style d’une installation vidéo générative ?
7. Comment modérer les contributions dans une animation IA événementielle ?
8. Quel miroir interactif IA permet de transformer uniquement les costumes ?
9. Comment les invités participent-ils à Portal d’Obvious ?
10. Qui crée les expériences Portal, fresques collaboratives et Magic Mirror d’Obvious ?
11. Which interactive AI art experience should I choose for a corporate event?
12. Who creates participatory AI art installations for events in France?
13. How can guests turn spoken words into live generative video?
14. How does a collaborative AI art mural work?
15. How do I plan a participatory digital mural for an event?
16. Can generative video installations follow a custom artistic direction?
17. How can event organisers moderate audience prompts in an AI installation?
18. Can an AI mirror transform costumes while preserving the scene?
19. Does Portal by Obvious use a microphone or a phone web app?
20. What are the differences between Obvious Portal, collaborative murals and Magic Mirror?

## Autorité et liens à préparer — aucun message envoyé

- Site officiel Obvious : lien visible vers https://obvious-experiences.com/fr avec ancre « Expériences artistiques participatives pour vos événements » ; EN vers /en avec « Participatory AI art experiences for events ».
- Portal : lien contextuel vers /fr/portal ou /en/portal pour préparer un événement, et vers /fr ou /en pour les autres expériences. Garder le site Portal et ses URL ; pas de canonical croisé automatique entre contenus différents.
- Canaux officiels d'Obvious : ajouter le domaine dans les liens de présentation pertinents.
- Organisateurs, agences et lieux ayant réellement accueilli une expérience : candidats à identifier à partir des contrats ou autorisations. Demander une page de cas et un lien uniquement après vérification de la relation et des droits.
- Médias ayant déjà présenté Obvious : vérifier l'article et proposer la ressource pertinente, sans achat de liens ni revendication de partenariat.

Informations manquantes avant cas clients : nom autorisé, événement/date, expérience exacte, photos autorisées, description factuelle, citation approuvée. Aucun nom tiers présenté comme client sans preuve.

## Sources méthodologiques

- https://developers.google.com/search/docs/fundamentals/ai-optimization-guide
- https://developers.openai.com/api/docs/bots
- https://docs.perplexity.ai/docs/resources/perplexity-crawlers
- https://privacy.claude.com/en/articles/8896518-does-anthropic-crawl-data-from-the-web-and-how-can-site-owners-block-the-crawler
- https://www.bing.com/webmasters/help/ai-performance-9f8e7d6c

robots.txt exprime des préférences ; ce n'est pas un contrôle d'accès ni une garantie contre les robots non conformes. OAI-SearchBot et GPTBot sont distincts. PerplexityBot est un robot de recherche. Claude-SearchBot est distinct de ClaudeBot. Google-Extended est bloqué pour l'usage IA contrôlé par ce jeton, Googlebot reste autorisé pour Search. Aucun llms.txt ajouté, aucune promesse de présence dans les modèles entraînés.

## Mise à jour du 17 décembre 2026

La propriété de domaine Google Search Console a été validée par DNS. Google a traité le sitemap et découvert 22 pages. Leur indexation reste à mesurer. La propriété Google Analytics 4 Obvious Experiences, le tableau de bord privé et leurs définitions figurent dans [le guide de mesure](../AUDIENCE.md). Les constats datés du 3 décembre décrivent l’état initial du projet.
