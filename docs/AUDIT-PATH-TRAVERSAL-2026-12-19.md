# Audit path traversal (CWE-22/23/36), 19/12/2026

Périmètre : dépôt `jarvis` au commit `1c28b02` (branche de base `main`). Lecture seule du code,
aucune base, aucun service externe, aucune migration appliquée.

## Stack constatée

- `apps/web` : Next.js, client Supabase navigateur (clé anon), 9 pages, aucune API route.
- `backend/` : FastAPI, uniquement `config.py`, `deps.py`, `db/client.py` (aucune route, aucun upload).
- `services/device-bridge` : FastAPI, routes `/health`, `/devices`, `/heartbeat`, `/ota/check`, `/ws`.
- `services/device-runtime` : script Python, client HTTP vers le bridge.
- `supabase/` : `schema.sql`, `seed.sql`, `storage.md` (liste deux buckets).

## Cartographie

| Entrée | Source du chemin | Contrôle | Verdict |
| --- | --- | --- | --- |
| `device-bridge` `POST /heartbeat` (`device_id`, `state`, `version`) | corps JSON | stocké en dict mémoire, aucun accès fichier ni Storage | non concerné |
| `device-bridge` `GET /ota/check?current_version` | query | comparaison de chaîne, aucun fichier | non concerné |
| `device-bridge` `/ws` | messages WebSocket | lus et ignorés | non concerné |
| `device-runtime/runtime.py` `urlopen` | URL constante `http://localhost:8001/heartbeat` | URL fixe, ce n'est pas un chemin fichier | non concerné |
| `apps/web` `devices/[id]/page.tsx` (`params.id`) | segment de route | `.eq("id", id)` PostgREST, paramétré, pas de chemin | non concerné |
| `apps/web` `lib/queries/*.ts` | formulaires | insert/select de tables, pas de Storage | non concerné |
| Buckets `animation-assets`, `release-bundles` | `storage.md` seulement | aucun appel `.storage`, aucune policy `storage.objects` dans `schema.sql` | non évaluable, voir R1 |
| `backend/app` | config et client Supabase | aucune route | non concerné |
| Scripts `scripts/*.bat`, `Makefile` | commandes fixes | pas d'entrée utilisateur | non concerné |

Recherche exhaustive effectuée sur `open(`, `Path(`, `os.path`, `shutil`, `FileResponse`, `StaticFiles`,
`UploadFile`, `read_text`, `write_text`, `glob`, `listdir`, `unlink`, `rmtree`, `mkdir`, `.storage`,
`storage.from` : aucun sink fichier ni Storage dans le code versionné.

## Vulnérabilités confirmées

0. Aucun correctif de code, aucune migration.

## Garde-fous ajoutés

- `.semgrep/path-traversal.yml` : 4 règles taint (Python et TypeScript, fichier local et clé Storage).
  Sources : paramètres de handler FastAPI, `request.*`, `UploadFile.filename`, `sys.argv`,
  `params`, `useParams`, `searchParams`, argv Node. Sanitizers : `secure_filename`, `uuid.UUID`,
  `os.path.basename`, `resolveInside`, `buildObjectKey`, gardes UUID.
- `.semgrep/tests/path-traversal.py` et `.ts` : cas `ruleid:` et `ok:`.
- Job `semgrep` dans `.github/workflows/ci.yml` (conteneur `semgrep/semgrep`, `--metrics=off`) :
  `p/secrets --error`, fixtures Python, fixtures TypeScript, scan maison `--error`. Autres jobs inchangés.
- Aucun `nosemgrep` ajouté.
- Exclusions linters : sans objet. `.semgrep/` est à la racine, hors de `apps/web/tsconfig.json` (include relatif à `apps/web`)
  et de `ruff check app/` (dossier `backend`). Aucun eslint ni prettier dans le dépôt.

## Vérifications exécutées (semgrep 1.190.0)

- `semgrep --test` fixtures Python : 2/2 règles passées.
- `semgrep --test` fixtures TypeScript : 2/2 règles passées.
- `semgrep scan --config=.semgrep/path-traversal.yml --error apps backend services scripts` : 0 constat, 27 fichiers, code retour 0.
- `ci.yml` charge en YAML, jobs `backend`, `frontend`, `semgrep`.
- Non exécuté : `p/secrets` (semgrep.dev refusé par le proxy du sandbox, à valider au premier run CI), ruff, tsc, pytest (dépendances non installées).

## Risques résiduels, décision humaine

- R1 : buckets `animation-assets` et `release-bundles` déclarés dans `storage.md` sans policy `storage.objects` versionnée.
  Public ou privé, confinement du chemin et rôles d'écriture inconnus. À vérifier dans la base réelle avant tout upload navigateur.
  Si des uploads arrivent : préfixe `auth.uid()` ou `organization_id` imposé par policy, pas par le client.
- R2 : le job CI `frontend` fait `working-directory: frontend` alors que le dossier est `apps/web` : job probablement en échec, hors périmètre, non modifié.
- R3 : `device-bridge` n'authentifie pas `/heartbeat` ni `/ws`, `device_id` libre. Hors path traversal, signalé pour mémoire.
- R4 : règles à base de motifs : une source indirecte (valeur relue en base puis réutilisée comme chemin) n'est pas suivie.
- R5 : le scan ne couvre que les dossiers `apps backend services scripts`. Un nouveau dossier de code doit être ajouté au job.

Ce rapport ne conclut pas que l'application est sûre : il constate l'absence de sink fichier ou Storage dans le code versionné à la date de l'audit.
