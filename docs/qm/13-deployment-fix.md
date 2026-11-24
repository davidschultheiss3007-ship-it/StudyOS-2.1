# Veröffentlichungskorrektur · 24.11.2026

## Ursache und Umfang

- GitHub enthielt `bfa9918` korrekt auf `main`. Der zugehörige Cloudflare-Pages-Check war fehlgeschlagen; `studyos-2-1.pages.dev` lieferte weiter ein älteres JavaScript-Bundle ohne QM-Modul aus.
- Das QM-Gesamtskript wurde als einzelne Datei mit 51.484.590 Bytes in `dist/assets` eingebunden. Die [Cloudflare-Pages-Dateigrenze](https://developers.cloudflare.com/pages/platform/limits/) beträgt 25 MiB pro Asset. Dies ist ein nachgewiesenes Veröffentlichungshindernis; der interne Cloudflare-Buildlog war für diesen Pass nicht zugänglich.
- Das Vercel-Deployment war bereits erfolgreich, direkte Modulpfade lieferten jedoch HTTP 404. `vercel.json` ergänzt den [offiziellen SPA-Fallback](https://vercel.com/docs/frameworks/frontend/vite#using-vite-to-make-spas).

## Korrektur

Das unveränderte Original bleibt im Quellenordner. Die Web-Downloads umfassen drei verlustfreie Auszüge mit allen Originalseiten: 1–120 (20.988.329 Bytes), 121–234 (17.912.263 Bytes), 235–327 (13.459.341 Bytes). Seitenlabels behalten die Originalzählung. Die sieben Zusatzseiten bleiben separat erreichbar. Die einzige Lernansicht und ihre sieben Kapitel werden nicht verändert.

`tools/split-qm-source.py` erzeugt die Auszüge manuell mit PyMuPDF. Es wurde keine neue npm-Dependency eingeführt. Der reguläre Produktionsbuild prüft nun über `tools/check-pages-assets.mjs`, dass keine Datei die Pages-Dateigrenze überschreitet.

## Lokale Nachweise

- Alle 327 gespeicherten Seiten: identischer extrahierter Text und identische gerenderte Pixel im Vergleich zum Original.
- `npm run lint`: keine Fehler, vier bestehende Warnungen.
- `npm run build`: erfolgreich, Dateigrößenprüfung bestanden; bekannte Chunk-/Plugin-Timing-Hinweise.
- `node tools/check-qm-overview.mjs`: weiterhin PASS, ein Topic, sieben Hauptkapitel, acht unverändert erhaltene Inhaltsblöcke.
- Produktionsvorschau: QM-Modul erreichbar, alle vier Downloadlinks HTTP 200 / `application/pdf`, korrekte Größen unter 25 MiB und keine JavaScript-Pageerrors.
