# Hologram OS — GitHub Plug & Play

Dépôt monorepo prêt à pousser sur GitHub pour démarrer **Hologram OS / Jarvis Display**.

## Contenu

- `apps/web` → console admin Next.js
- `services/device-bridge` → API FastAPI pour heartbeat devices / WebSocket temps réel
- `services/device-runtime` → runtime device simulé
- `supabase` → schéma SQL + seed
- `docs` → architecture + roadmap
- `.github/workflows` → CI simple

## Stack

- Frontend : Next.js 14 + TypeScript + Tailwind
- Backend léger : FastAPI
- Data/Auth/Storage : Supabase
- Realtime : WebSocket côté bridge
- Déploiement web : Netlify

## Démarrage rapide

### Supabase
1. Créer un projet Supabase
2. Exécuter `supabase/schema.sql`
3. Exécuter `supabase/seed.sql`
4. Créer les buckets :
   - `animation-assets`
   - `release-bundles`

### Web
```bash
cd apps/web
cp .env.example .env.local
npm install
npm run dev
```

### Bridge
```bash
cd services/device-bridge
python -m venv .venv
# Windows
.venv\Scripts\activate
# macOS/Linux
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

### Runtime device
```bash
cd services/device-runtime
python runtime.py
```
