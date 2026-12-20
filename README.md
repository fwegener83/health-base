# Health Base

Persönliche Wissensbasis zu Ernährung und Gesundheit. Statische Seite (Astro Starlight), ohne Backend, automatisch auf GitHub Pages veröffentlicht:
https://fwegener83.github.io/health-base/

## Lokal starten

```sh
npm install
npm run dev      # http://localhost:4321/health-base/
npm run build    # Produktions-Build nach dist/
```

## Neuen Artikel anlegen

1. Datei unter `src/content/docs/<thema>/<artikel>.mdx` anlegen. Sie erscheint automatisch in der Seitenleiste ihres Themas.
2. Für ein neues Thema zusätzlich eine Gruppe in `astro.config.mjs` unter `sidebar` eintragen.
3. Aufbau: Kurz gesagt → Erklärung → Was ist belegt? → Quellen (siehe `src/content/docs/ueber.mdx`).
4. Jede Gesundheitsaussage mit `<Evidenz stufe="stark|mittel|schwach|unklar" />` kennzeichnen.

Interne Links brauchen das Präfix `/health-base/`.

## Interaktive Darstellungen

Liegen als Astro-Komponenten in `src/components/`, ihre Daten in `src/data/`. Beispiel: `AminoExplorer.astro`. Einbinden per `import` in der `.mdx`-Datei.

## Veröffentlichung

Jeder Push auf `main` baut und veröffentlicht die Seite (`.github/workflows/deploy.yml`). Pull Requests werden nur gebaut. Einmalig nötig: im Repository unter Settings → Pages als Source „GitHub Actions“ wählen.

## Hinweis

Die Inhalte sind keine medizinische Beratung.
