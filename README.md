# 🎨 Desenează simplu

Aplicație web pentru copii (5–10 ani) care învață să deseneze simplu, în creion, pe o foaie adevărată.
Copilul alege un desen și îl urmează fie printr-un **videoclip YouTube** (redat direct în pagină, cu control al vitezei),
fie **pas cu pas**, prin ilustrații SVG originale.

Fără framework-uri, fără backend, fără baze de date. Fișiere: `index.html`, `style.css`, `script.js`, `lessons.js`.

## 1. Cum se deschide
Dublu-click pe `index.html`. Ilustrațiile și modul „pas cu pas” funcționează și fără internet.
Videoclipurile au nevoie de internet și funcționează cel mai sigur de pe o adresă `http(s)` (vezi limitările).

## 2. Server local simplu (recomandat pentru video)
```powershell
cd "C:\ionut\_Digital Services\Agents\Deseneaza simplu"
python -m http.server 8765
```
Apoi deschide `http://localhost:8765`.

## 3. Profil, diamante și cadouri
- Copilul își scrie **numele** în profil (pe prima pagină sau la „Profil”).
- La **„💎 Am terminat desenul!”** primește, prima dată pentru fiecare desen, **1 diamant** și **1 cadou**.
- Cadoul (🎁 din bara de sus) se deschide și conține un **abțibild** din colecția de 16. Copilul îl poate **pune în profil**.
- Dacă iese un abțibild pe care îl are deja, primește 1 💎 în plus.
- **Confidențialitate:** numele, diamantele și abțibildurile se salvează doar în `localStorage`, în browserul acelui dispozitiv.
  Nu se trimit nicăieri. Butonul „Șterge profilul” șterge tot.

## 4. Cum modifici
- **Un titlu:** în `lessons.js`, câmpurile `title` (cardul) și `drawTitle` (pagina lecției) din apelul `lesson(...)`.
- **Un videoclip:** în `lessons.js`, schimbă ID-ul YouTube (al 7-lea argument din `lesson(...)`, ex. `'P1rAusMtzwY'`).
- **O lecție nouă:** adaugă un apel `lesson(id, titlu, titluDesen, categorie, dificultate, minute, youtubeId, nrPași, umbră, descriere, pași)` în lista `LESSONS`.
  Pașii se pot scrie direct ca ultim argument sau în obiectul `EXTRA` (după ID-ul lecției). Fără pași, lecția apare „în pregătire”, doar cu video.
- **Un pas SVG:** pașii sunt în `lessons.js`. Fiecare pas are `text`, `add` (elemente noi) și, opțional, `under` (elemente în spatele desenului).
  Elementele se scriu cu ajutoarele `P` (traseu), `E` (elipsă), `C` (cerc), `SP`/`SE` (umbră). Desenul are `viewBox 0 0 400 400`.
  Pașii anteriori se afișează automat gri, pasul curent negru. Umbra se pune în ultimul pas.

## 5. Publicare pe GitHub Pages
1. Creează un repository și încarcă toate fișierele din acest folder (în rădăcină).
2. **Settings → Pages → Deploy from a branch → `main` / `(root)`**.
3. Adresa `https://NUME.github.io/REPO/` este gata de folosit. Pe Netlify: trage folderul în „Deploy manually”.

## 6. Starea lecțiilor
- **Complete (pași ilustrați):** toate cele 24 de lecții (Etapa 1: 01, 02, 03, 09, 17, 18; Etapa 2: celelalte 18).
- **În pregătire:** niciuna. O lecție fără pași SVG apare automat cu eticheta „Pașii ilustrați în pregătire”.

## 7. Limitări YouTube Embed
- Unele videoclipuri pot interzice redarea încorporată (autorul poate dezactiva). Atunci aplicația afișează
  „Acest videoclip nu poate fi redat aici.” și butonul „Deschide pe YouTube”. Cele 24 de ID-uri sunt candidate; verifică-le periodic.
- Deschis direct din fișier (`file://`), YouTube poate refuza redarea (eroare 153, lipsă origine). Folosește un server local sau publicarea.
- Pot apărea reclame sau elemente YouTube; ele nu pot fi eliminate.
- Viteza: butoanele se dezactivează pentru vitezele pe care playerul nu le raportează ca disponibile (`getAvailablePlaybackRates`);
  după fiecare schimbare interfața se aliniază la viteza reală a playerului.
- Playerul folosește `youtube-nocookie.com` și se încarcă doar când copilul apasă „Urmărește videoclipul”.
  Scriptul API (`youtube.com/iframe_api`) este tot de la YouTube; nu se elimină toate prelucrările de date ale YouTube.

## 8. Aplicație instalabilă (PWA)
- Fișiere: `manifest.webmanifest` (nume, culori, iconițe), `sw.js` (service worker, funcționare offline) și folderul `icons/`.
- **Pe telefon/tabletă:** deschide adresa aplicației în Chrome (Android) → meniu ⋮ → **Instalează aplicația** / **Adaugă pe ecranul principal**.
  Pe iPhone/iPad (Safari): butonul Partajare → **Adăugare la ecranul principal**.
- După prima vizită, desenele și pașii funcționează și fără internet. Videoclipurile au mereu nevoie de internet.
- Service worker-ul funcționează doar pe `https://` sau `http://localhost`, nu din fișier (`file://`).
- **Când modifici fișierele aplicației**, schimbă `VERSION` din `sw.js` (ex. `'v2'`), altfel utilizatorii pot vedea versiunea veche din cache.
- Iconița (foaie cu căsuță și soare desenate, plus un creion) e în `icons/`. Pentru a o înlocui, păstrează aceleași nume și dimensiuni (192, 512, maskable 512, 180 pentru Apple).
