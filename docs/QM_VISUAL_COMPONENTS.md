# Wiederverwendbare Visualisierungen für den QM-Aufbau

Die bestehenden APIs bleiben gültig. Neue Darstellungen verwenden ausschließlich die zentrale Palette und benötigen keine neue Dependency.

## DataChart – Ergänzungen

- Horizontale Balken: `type="bar" layout="vertical"`, `xKey` benennt die Kategorie, `xDomain` die numerische Skala. `categoryWidth` reserviert Platz für Kategorien. `valueLabels` zeigt Werte statisch.
- Radar: `type="radar"`, Kategorien in Quellreihenfolge über `xKey`, Skala über `yDomain`, exakte Ticks über `yTicks`. Daten bleiben verpflichtend; keine geschätzten Profile.
- Kombinationsdiagramm: `type="composed"`, jede Serie mit `type: 'bar' | 'line' | 'area'`. Beispielsweise Pareto-Balken plus kumulierte Linie. `series[].valueLabels` und `series[].dot` sind optional.
- `curve="monotone"` ist für geeignete Linien/Flächen verfügbar; Standard bleibt linear.
- `minWidth` erzeugt bei breiten, beschriftungsreichen Diagrammen einen lokalen Scrollbereich. Die Seite selbst bleibt innerhalb des Viewports.
- `yAxisWidth` reserviert bei numerischen Y-Achsen, auch in Scatter-Profilen, optional Platz für lange kategoriale Tickbeschriftungen. Ohne Angabe bleibt das bisherige Verhalten erhalten.

## SchematicFigure – geometrische Quellschemata

Generischer Renderer für nichtmetrische Zeichnungen, überlagerte Regionen, technische Ansichten und qualitative Kurven, wenn `Diagram` oder andere bestehende Komponenten die informative Geometrie nicht erhalten können. Nicht als Ersatz für datenbasierte Diagramme verwenden.

Props: `title`, `source`, `description`, `width`, `height`, `minWidth`, `elements`.

`elements` enthält deklarative Elemente mit `kind: 'rect' | 'ellipse' | 'circle' | 'path' | 'line' | 'polyline' | 'polygon' | 'text'`. SVG-Geometrie wird ausschließlich zentral gerendert; MDX enthält keine eigenen SVG-Elemente. Elementpositionen sind Layoutkoordinaten, keine fachlichen Messwerte. Texte bleiben echte, auswählbare SVG-Texte; tatsächliche Zeilenumbrüche und ältere literale `\n`-Sequenzen werden gleichermaßen umgebrochen.

Gemeinsame Optionen: `tone`, `fill` (semantischer Ton oder `true`), `opacity`, `dashed`, `strokeWidth`, `arrowStart`, `arrowEnd`. Text: `text`, `x`, `y`, `fontSize`, `weight`, `anchor`, `rotate`. Verfügbare Töne: `ink`, `muted`, `accent`, `positive`, `negative`, `warning`, `purple`, `teal`, `orange`, `surface`.

Komplexe Zeichnungen behalten eine Mindestbreite, damit Beschriftungen lesbar bleiben; ein lokaler, per Tastatur erreichbarer Scrollbereich erhält alle Details. `description` beschreibt die Struktur zusätzlich im sichtbaren Text und für assistive Technik. Schematische Rekonstruktionen werden in `source`/`description` entsprechend bezeichnet. Numerische Rekonstruktionen sind gesondert zu kalibrieren und zu dokumentieren.
