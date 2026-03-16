# Tutoriel d’installation complet

## 1. Pré-requis logiciels
Installer sur le poste de développement :

- **Git**
- **Node.js 20+**
- **npm**
- **Python 3.11+**
- **un compte Supabase**
- **un compte GitHub**
- **VS Code** recommandé
- **Claude Code** recommandé pour accélérer le développement

## 2. Préparer le projet
Dézipper le projet dans un dossier, par exemple :

```bash
C:\projets\hologram-os
```

ou

```bash
/home/user/projets/hologram-os
```

## 3. Créer le projet Supabase
Dans Supabase :

1. Créer un nouveau projet
2. Ouvrir l’éditeur SQL
3. Exécuter le contenu de :

```text
supabase/schema.sql
```

4. Exécuter ensuite :

```text
supabase/seed.sql
```

5. Créer les buckets Storage :
- `animation-assets`
- `release-bundles`

## 4. Configurer le frontend
Aller dans :

```bash
cd apps/web
```

Copier le fichier d’exemple :

### Windows
```bash
copy .env.example .env.local
```

### macOS / Linux
```bash
cp .env.example .env.local
```

Renseigner ensuite dans `.env.local` :

```env
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
NEXT_PUBLIC_DEVICE_BRIDGE_URL=http://localhost:8001
```

## 5. Lancer le frontend
Depuis `apps/web` :

```bash
npm install
npm run dev
```

Ouvrir ensuite :

```text
http://localhost:3000
```

## 6. Lancer le bridge temps réel
Aller dans :

```bash
cd services/device-bridge
```

Créer l’environnement Python :

### Windows
```bash
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

### macOS / Linux
```bash
python3 -m venv .venv
source .venv/bin/activate
pip install -r requirements.txt
uvicorn app.main:app --reload --port 8001
```

Vérifier ensuite :

```text
http://localhost:8001/health
```

## 7. Lancer le runtime device simulé
Aller dans :

```bash
cd services/device-runtime
```

Lancer :

```bash
python runtime.py
```

Le runtime va envoyer un heartbeat toutes les 5 secondes au bridge.

## 8. Tester le monitoring
Ouvrir dans le navigateur :

```text
http://localhost:3000/monitoring
```

Si tout est bien lancé :
- le runtime envoie des heartbeats
- le bridge les reçoit
- la page monitoring les affiche en temps réel

## 9. Initialiser Git et pousser sur GitHub
À la racine du projet :

```bash
git init
git add .
git commit -m "Initial Hologram OS"
git branch -M main
git remote add origin <URL_DU_REPO>
git push -u origin main
```

## 10. Déployer le web sur Netlify
Dans Netlify :

1. Créer un nouveau site depuis GitHub
2. Sélectionner le repo
3. Paramétrer :
   - base directory : `apps/web`
   - build command : `npm run build`
   - publish directory : `.next`
4. Ajouter les variables d’environnement
5. Lancer le déploiement

## 11. Vérification finale
Le minimum attendu :

- `/` fonctionne
- `/devices` charge les devices Supabase
- `/devices/new` crée un device
- `/logs` peut afficher les logs
- `/monitoring` reçoit les heartbeats

## 12. Prochaines étapes
Après installation, la priorité est :

1. brancher l’auth Supabase
2. activer RLS
3. brancher l’upload des assets
4. finaliser packs / releases / deployments
5. préparer le vrai player device
