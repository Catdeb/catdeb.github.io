# Personal Portfolio Landing Page (JSON-Driven)

Landing page portfolio statica in **HTML5**, **CSS3** e **JavaScript** alimentata dinamicamente da `portfolio-data.json`, pronta per il deploy su **GitHub Pages** (`github.io`).

## Struttura del progetto

Inserisci questi file e cartelle nella **radice** del tuo repository:

```
├── index.html
├── style.css
├── app.js
├── portfolio-data.json
└── assets/
    ├── hero-profile.png
    ├── about-profile.png
    └── vision-bg.png

```

## Deploy su GitHub Pages (`github.io`)

### 1. Crea il repository su GitHub

1. Accedi al tuo account GitHub e crea un nuovo repository impostato come **Public**.

2. Per pubblicarlo sulla root del dominio personale, chiamalo `<tuo-username>.github.io` (oppure usa un nome qualsiasi come `portfolio` per pubblicarlo su `https://<tuo-username>.github.io/portfolio/`).

### 2. Carica i file nella root del repository

Estrai l'archivio e copia nella root del repository i file contenuti all'interno della cartella del progetto (`index.html`, `style.css`, `app.js`, `portfolio-data.json` e `assets/`).

**Tramite terminale (Git):**

```
git init
git add .
git commit -m "Deploy portfolio landing page"
git branch -M main
git remote add origin https://github.com/<tuo-username>/<nome-repo>.git
git push -u origin main

```

**In alternativa tramite interfaccia web GitHub:**
Apri il repository e usa **Add file -> Upload files** per caricare tutti i file nella root.

### 3. Attiva GitHub Pages

1. Nel repository vai su **Settings -> Pages**.

2. In **Build and deployment -> Source**, seleziona **Deploy from a branch**.

3. Seleziona il branch **main** e la cartella **/(root)**, poi clicca **Save**.

4. Attendi circa **30–120 secondi** finché il sito risulta online su `https://<tuo-username>.github.io/` (o sul percorso della repository).

## Aggiornamento tramite `portfolio-data.json`

Poiché GitHub Pages serve i contenuti su **HTTPS**, `app.js` recupera `./portfolio-data.json` ad ogni caricamento/refresh evitando la cache del browser.

* **Tempo di aggiornamento:** dopo aver salvato o fatto push di `portfolio-data.json`, attendi circa 30–120 secondi per la propagazione su GitHub Pages e ricarica la pagina.

* **Percorsi immagini:** mantieni percorsi relativi (`assets/hero-profile.png`, `assets/about-profile.png`, `assets/vision-bg.png`) senza `/` iniziale, così funzionano sia sulla root sia su sottocartelle (`/<nome-repo>/`).

* **Progetti e timeline:** nella sezione `projects.items`, il primo elemento dell'array viene mostrato come progetto più recente con indicatore arancione; i successivi seguono in ordine sequenziale con indicatore bianco.

## Test in locale prima del push

Per testare l'aggiornamento del JSON su Chrome in locale senza blocchi del protocollo `file://`, avvia un server HTTP locale nella cartella del progetto:

```
python -m http.server 8000

```

Poi apri `http://localhost:8000` nel browser.