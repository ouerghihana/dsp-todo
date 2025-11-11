#  To-Do App – Django REST + React (Fullstack Testprojekt)

Ein vollständiges Fullstack-Projekt mit **Django REST Framework** als Backend und **React + TypeScript** als Frontend.  
Ziel: Eine To-Do-Anwendung mit CRUD-Funktionalitäten, Suche, Filter und Sortierung – inklusive moderner Benutzeroberfläche.

---

##  Installation & Start

###  Backend (Django)

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver



###  Frontend
cd client
npm install
npm start

------------------------------------------------------------

##  API Endpoints

Methode | Endpoint | Beschreibung
--------|-----------|--------------
GET | /api/tasks/ | Alle Aufgaben abrufen
POST | /api/tasks/ | Neue Aufgabe erstellen
PATCH | /api/tasks/<id>/ | Aufgabe aktualisieren
DELETE | /api/tasks/<id>/ | Aufgabe löschen

------------------------------------------------------------

##  Schnelltest mit PowerShell (Windows)
###  Alle Aufgaben auflisten
curl.exe -sS http://127.0.0.1:8000/api/tasks/

###  Neue Aufgabe erstellen
$payload = @{
  title = "Javascript und TypeScript"
  description = "js und TypeScript lernen"
  status = "offen"
  due_date = "2025-12-01"
} | ConvertTo-Json

Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/tasks/" -Method POST -ContentType "application/json" -Body $payload



###  Aufgabe aktualisieren
$update = @{ status = "erledigt" } | ConvertTo-Json
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/tasks/<id>/" -Method PATCH -ContentType "application/json" -Body $update


###  Aufgabe löschen
Invoke-RestMethod -Uri "http://127.0.0.1:8000/api/tasks/<id>/" -Method DELETE


------------------------------------------------------------

##  Features
- Vollständiges CRUD-System (Create, Read, Update, Delete)
- Suchfunktion (Titel & Beschreibung)
- Sortierung nach Titel, Status oder Fälligkeitsdatum
- Filter-Tabs (Alle / Offen / In Bearbeitung / Erledigt)
- Toast-Benachrichtigungen für Erfolg & Fehler
- Modernes UI mit TailwindCSS
- Responsive Design (Mobile & Desktop)

------------------------------------------------------------

## Tech Stack
Frontend: React, TypeScript, TailwindCSS  
Backend: Django, Django REST Framework  
Tools: Axios, Thunder Client, VS Code

------------------------------------------------------------


## Projektstruktur
DSP-TODO/
└── .venv/                 # Virtuelle Python-Umgebung
├── backend/               # Django REST API
│   ├── backend/           # Projekt-Settings, URLs, WSGI
│   ├── todos/             # App: Modelle, Views, Serializer
│   ├── db.sqlite3         # Lokale Datenbank
│   ├── manage.py          # Django Management Script
│   └── requirements.txt   # Python-Abhängigkeiten
│
├── client/                # React + TypeScript Frontend
│   ├── src/
│   │   ├── components/    # UI-Komponenten (TaskForm, TaskList, usw.)
│   │   ├── hooks/         # Custom Hooks (useTasks, useVisibleTasks)
│   │   ├── lib/           # API, Typen, Utils
│   │   ├── ui/            # Toast-System & Styles
│   │   ├── App.tsx
│   │   └── index.tsx
│   └── package.json
│
│
├── README.md                    # Projektdokumentation





------------------------------------------------------------

## 👩‍💻 Autorin
Hana Ouerghi  
📍 Düsseldorf, Deutschland  
    Fullstack Developer
