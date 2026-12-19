# Dualities and Correspondences

[Explore the interactive map](https://michellejdong.github.io/dualities/) · [Literature in orbit](https://michellejdong.github.io/dualities/#papers/orbit) · [Experiments](https://michellejdong.github.io/dualities/#labs)

Follow a connection from a physical theory to its mathematical formulation and the papers that explain it. Try [M-theory](https://michellejdong.github.io/dualities/#map/m/local), [mirror symmetry](https://michellejdong.github.io/dualities/#map/a/local/163) or [Chern–Simons theory](https://michellejdong.github.io/dualities/#map/cs3/local).

To read offline, extract the folder and open **index.html**. The website, diagrams, mathematical typesetting and experiments work offline. External publications require a connection.

## Explore theories

- Click a theory once to focus on it and its neighbors. Double-click it to open the full entry. The same gestures work with taps. With keyboard focus on a theory, press Enter to focus or Shift + Enter to read.
- **Focus on…** offers recent choices, curated collections and a searchable index. Search by theory, dimension or relationship. For example, try “T-duality”, “geometric Langlands” or “4D Chern–Simons”.
- Click the short name, line or arrowhead to inspect the mechanism, assumptions and readings. The line color identifies the kind of relationship. Node colors identify subject areas. **Map key** explains both.
- Choose the overview, an individual field or the complete network from the map menu. Drag to pan and scroll or pinch to zoom. Press **0** to fit the network and **/** to search across the site. In crowded regions the map shows more labels as you zoom.

## Explore the literature

Under **Papers → Literature in orbit**, pin a reading or an inner diamond. Hover to preview another item and move away to return to the pin. Follow threads, isolate the selection or choose a subject. Use the year slider to restrict the displayed publications. Play advances the cutoff year. Reset restores the starting view.

The three views show different kinds of editorial links. **Results** links a reading to the argument that uses it. **Connections** shows which references are indexed for a specific relationship. **Theories** shows broader subject associations, including books and background readings. The year slider filters publications and does not date the discovery of a theory or the proof of a result.

## How placement works

This is a curated bibliography with uneven coverage. Research papers explicitly indexed for a connection influence the distance between theories. A paper can discuss a particular mechanism, example, limiting regime or related calculation. A work is used once per connection even when it discusses multiple mechanisms. You can include reviews and lecture notes in Filters. The strength of a claim is indicated separately.

In Focus the distance to each neighbor is proportional to 1 / (1 + 0.235 log₂ n), where n is the number of distinct indexed papers for that relationship. The wider network balances these target distances with other constraints, including overlaps and indirect connections. Self-actions appear as loops.

## Sources and editing

**connections.csv** lists each relationship, its short label, full explanation, scope and source URLs. **Dualities-and-Correspondences.ris** contains the bibliography. Check the cited edition or preprint for publication details.

The website uses plain HTML, CSS and JavaScript. Keep the vendor folder and the KaTeX license and fonts alongside index.html.

- **data.js** contains entries, relationships, sources, results and glossary terms. Keep one edge per unordered pair. Give it a short tag and a longer label. Its refs should list the sources for the relationship. Use checks for further mechanisms and pointers for link-specific reading notes.
- **map.js** computes positions, draws the graph and handles its controls. **atlas.js** handles navigation, terms and preferences. **study.js** supplies the orbit and reading views. **labs.js** contains the experiments. **atlas.css** supplies layout and themes.

Keep the edges in their existing order to preserve shared URLs. The CSV and RIS files are snapshots of this edition.
