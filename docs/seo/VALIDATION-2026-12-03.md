# Validation et livraison — 3 décembre 2026

## Contrôles effectués

- Compilation Next.js / TypeScript réussie ; 16 tests automatisés réussis (11 formulaire/email existants, 5 SEO).
- 22 pages FR/EN contrôlées dans un navigateur sans JavaScript : HTTP 200, langue du HTML correcte, un h1, description, canonical et trois alternates (fr, en, x-default).
- Trois routes inexistantes retournent 404. 422 liens internes et leurs ancres contrôlés sans erreur.
- 42 captures : home, trois produits, trio, index guides et premier guide, en FR/EN à 390, 768 et 1280 px. Aucun débordement horizontal ni image chargée cassée détecté. Relecture visuelle des guides, de la FAQ et du hero mobile/tablette.
- FAQ utilisable au clavier (Entrée ouvre/ferme). Formulaire Portal présélectionné ; changement FR→EN conserve cette sélection. Aucun email réel envoyé pendant cet audit.
- Démo fresque : choix de zone puis affichage des quatre propositions existantes opérationnels. Les composants shader, démo et vidéos restent inchangés.
- JSON-LD parseable, Organization/WebSite/Service/BreadcrumbList cohérents ; aucun tarif, avis, VideoObject incomplet ou client inventé.
- Politique robots et sitemap testée en production et preview. Pas de modification du contrat POST /api/contact ni des emails.

## Performance locale avant/après

Lighthouse Chrome headless, build production, route /fr. Ces mesures sont des mesures de laboratoire, pas CrUX. Le TBT ne mesure pas l’INP.

| Mesure | Mobile avant | Mobile après | Desktop avant | Desktop après |
|---|---:|---:|---:|---:|
| Score performance | 70 | 100 | 100 | 100 |
| LCP | 1,06 s | 1,06 s | 0,44 s | 0,29 s |
| CLS | 0 | 0 | 0 | 0 |
| TBT | 2453 ms | 85 ms | 8 ms | 0 ms |
| Octets transférés | 1810934 | 407580 | 1810934 | 397379 |

Images adaptatives : réduction d’environ 77 % du transfert mobile mesuré. Les résultats JavaScript/WebGL dépendent de la machine, du cache et du rendu headless ; une mesure unique ne démontre pas une amélioration identique sur chaque téléphone. Aucune mesure INP réelle disponible.

## Infrastructure et limites

- Domaine www rattaché à Vercel ; certificat devenu accessible. Redirection canonique assurée par le proxy en production, chemin et paramètres conservés.
- Ancien Sites : politique passée de public à custom, limitée au propriétaire (révision 3 confirmée par API). Le navigateur neuf reçoit cependant encore le contenu. L’isolement effectif reste à confirmer côté Sites ; ne pas présenter le doublon comme définitivement supprimé.
- Search Console : aucune source connectée dans Windsor. Bing Webmaster Tools : accès non vérifié. Sitemap préparé mais non soumis par un compte propriétaire. Indexation, impressions et clics non mesurés.
- Robots de recherche IA autorisés dans robots.txt ; accès depuis les adresses IP réelles de chaque fournisseur non testé. Les règles réseau gérées par Vercel ne peuvent être déduites d’un simple user-agent.
- Tests Chrome uniquement : pas de certification Safari ou téléphone physique.

## Retour arrière

Révision précédente : ddab2ab.
Déploiement production précédent : https://obvious-experiences-4uft9lr2p-obvious-art-projects.vercel.app (dpl_G31rnNBTkfCu2twU874NeXq4xVjU).
En cas de régression, restaurer ce déploiement via Vercel Rollback. Cela ne remet pas automatiquement l’ancienne version Sites en accès public et ne retire pas le domaine www.

Les captures et rapports Lighthouse locaux sont dans output/seo/ (non versionnés). Le tableau J+30/J+60/J+90, le panel des 20 questions et les liens à préparer se trouvent dans FOLLOW-UP.md.

## Publication vérifiée

Code : e3eac2a, poussé sur obvioussss/obviousexperiences (main).
Preview : https://obvious-experiences-6de3ceewd-obvious-art-projects.vercel.app — build Ready, accès anonyme redirigé vers la connexion Vercel. Le contrôle visuel du contenu a été fait sur le même code en build local production ; la protection Vercel n’a pas été contournée.
Production : https://obvious-experiences.com — déploiement dpl_Dh2NnKcCQtLQ6LakfGy1ABWL4qud, Ready.

Contrôle navigateur en ligne sans JavaScript : home FR/EN, produits, guides et trio accessibles, titres descriptifs, langue et canonical corrects, aucun noindex observé sur les pages contrôlées. /robots.txt et /sitemap.xml répondent 200.
Redirections observées : www → domaine nu (308, chemin et paramètres conservés), obvious-experiences.vercel.app → domaine nu (308), / → /fr (308).

La publication technique est effectuée. La soumission propriétaire Google/Bing, la mesure d’indexation et la confirmation de l’isolement de l’ancien Sites restent ouvertes ; elles ne sont pas déclarées réussies.
