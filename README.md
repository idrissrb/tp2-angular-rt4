# TP2 Angular – RT4 2026/2027

Projet Angular 22 (composants standalone, signaux, nouveau control flow) regroupant tous les exercices du TP2 (routing, formulaires Signal Forms, API, authentification).
Ce projet part du code du TP1.

## Lancer le projet

Node 22+ est requis.

```bash
npm install
npm start
```

Puis ouvrir http://localhost:4200 et naviguer via la barre de menu.

## Exercices

| Ex. | Sujet | Emplacement |
|-----|-------|-------------|
| 1 | Composant Header et routing de l'application | `src/app/header`, `src/app/app.routes.ts`, `src/app/not-found` |
| 2 | Page détail d'un cv avec suppression | `src/app/cv/details-cv` |
| 3 | Récupération des cvs via l'API (FakeCvs en secours) et toast d'erreur | `src/app/cv/services`, `src/app/config` |
| 4 | Formulaire d'authentification avec les Signal Forms | `src/app/auth/login` |
| 5 | Messages d'erreur sous les champs du formulaire | `src/app/auth/login` |
| 6 | Validateur personnalisé des emails blacklistés | `src/app/auth/validators` |
| 7 | Login via l'API, token dans le localStorage, suppression via l'API | `src/app/auth/auth.service.ts` |
| 8 | Guards `authGuard` et `guestGuard` | `src/app/auth/guards` |
| 9 | Intercepteur qui ajoute le token aux requêtes | `src/app/auth/auth.interceptor.ts` |

## Équipe

| Membre (GitHub) | Travail |
|-----------------|---------|
| [@RayenGuedrii](https://github.com/RayenGuedrii) | Exercice 1 |
| [@faressjebali](https://github.com/faressjebali) | Exercices 2 et 3 |
| [@khalilchikhaoui00](https://github.com/khalilchikhaoui00) | Exercice 4 |
| [@idrissrb](https://github.com/idrissrb) | Initialisation du projet, exercices 5 et 6 |
| [@Ala-Bouzidi](https://github.com/Ala-Bouzidi) | Exercice 7 |
| [@exotic-zenith](https://github.com/exotic-zenith) | Exercice 8 |
| [@dhiyalakhdhar](https://github.com/dhiyalakhdhar) | Exercice 9 |
