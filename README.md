# Lottozahlengeneration

Minimaler Blazor WebAssembly Lottozahlengenerator

Funktionen:
- Generiert 6 Zahlen (1-49) + Superzahl (0-9)
- Animierte Anzeige beim Ziehen
- Verhindert einfache Muster (z.B. lange Reihen, Geburtstags-Last)
- Speichert gezogene Kombinationen lokal (LocalStorage)

Voraussetzungen:
- .NET SDK (7.0 oder neuer)

Lokales Ausführen:

1. Abhängigkeiten wiederherstellen und starten:

```bash
dotnet restore
dotnet run --project Lottozahlengeneration.csproj
```

2. Öffne im Browser: `http://localhost:5000` (oder die von dotnet angezeigte URL)

Hinweis: Das Projekt ist als Ausgangspunkt gedacht. Du kannst Layout, Style und die Filterlogik weiter anpassen.

F5 in VS Code öffnen

- Wenn du VS Code mit installierter C#-Erweiterung benutzt, kannst du das Projekt mit F5 starten. Ich habe dafür eine Launch-Konfiguration hinzugefügt: öffne die Run/Debug-Seite und drücke F5, der Browser öffnet sich automatisch, sobald der Server bereit ist.

