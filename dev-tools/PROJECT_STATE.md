# 🎮 PROJECT STATE · KATCODED.DE

## Release-Stand v0.2.0

Die Website besteht aus fünf öffentlichen Seiten. Die Startseite führt über sechs Karten ins Portfolio. Die Projektgalerie zeigt neun Profile mit Filtern und Entwicklungslegende. About hat eine Kapitelauswahl, Dev Tools zeigt sechs Werkzeuge und vier Einblicke in den Arbeitsalltag. Die Roadmap verwendet öffentliche Projektdaten und unterscheidet den Status einer Karte von ihrer Archivierung.

Choose your vibe speichert die Designwelt im Browser. CUTE_COZY ist der Standard. DARK_MAGICAL nutzt die freigegebenen Originalfarben, Schriften und Illustrationen. Die Bildzuordnung liegt in `src/lib/images.ts`. Die gemeinsame Fokusregel in `src/app/globals.css` verwendet die Fokusfarbe der jeweiligen Designwelt.

Die Roadmap führt „Choose your vibe“ und „Portfolio Update v0.2“ unter Fertig. Der Git-Tag `v0.2.0` bezeichnet den Release-Commit. Die Veröffentlichung lässt sich über den Vercel-Status dieses Commits und die fünf öffentlichen Routen prüfen.

## Wiedereinstieg

- Öffentliche Projektdaten stehen in `src/data/projects.ts` und `src/data/roadmap.ts`.
- Private Projektverwaltung bleibt eine künftige Aufgabe für KATUARY. Die Website arbeitet mit statischen öffentlichen Datensätzen.
- Im Dark-Modus kann Chromium zusätzlich das ausgeblendete Cozy-Crew-Bild abrufen. Das ist ein späterer Optimierungspunkt.
- Lokale Start- und Prüfkommandos stehen im [README](../README.md). Änderungen an veröffentlichten Inhalten stehen im [Changelog](../CHANGELOG.md).
- [Anforderungen](PROJECT_REQUIREMENTS.md) und [Build Guide](PROJECT_BUILD_GUIDE.md) dokumentieren die ursprüngliche v0.1-Lernroute und ihre historischen Entscheidungen.
