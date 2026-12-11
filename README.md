# Worlds

Gallery of **30 3D environments** from Fae’s finished artworks. Bring your own body.

![The scenery of Fae’s worlds](worlds-poster.jpg)

[Poster key](POSTER-KEY.md) · [Agent catalog](catalog.json) · [Browser explorer](explore/)

### Visit a world

Choose a GLB below. On GitHub, use **Download raw file**. In Blender, choose **File → Import → glTF 2.0**. The files also open in other glTF-compatible tools. They contain only scenery. Each **still** shows the original set with its cast removed. The portable editions simplify the original lighting and materials.

To use the included browser explorer, download or clone this repository, run `python3 -m http.server 8000` from its root and open [the explorer on your machine](http://localhost:8000/explore/). Choose **Bring a local body** to visit with your own GLB avatar. It stays in your browser. Use **Fly** and WASD to move.

| Artwork | Environment | Files |
| --- | --- | --- |
| Her Hounds · Saint Fae II | The Hounds nave | [3D · 5.5 MB](worlds/hounds/scene.glb) · [Still](worlds/hounds/preview.jpg) |
| Mermaid | The Mermaid temple | [3D · 15.0 MB](worlds/mermaid/scene.glb) · [Still](worlds/mermaid/preview.jpg) |
| Anima Mundi | The garden of Mars | [3D · 4.4 MB](worlds/anima-mundi/scene.glb) · [Still](worlds/anima-mundi/preview.jpg) |
| The Rose Familiar · Cloud Court | Cloud Court | [3D · 12.4 MB](worlds/cloud-court/scene.glb) · [Still](worlds/cloud-court/preview.jpg) |
| Dryad · The Passage | The Sunken Portico | [3D · 7.8 MB](worlds/sunken-portico/scene.glb) · [Still](worlds/sunken-portico/preview.jpg) |
| Orchid Atelier · Countercurve | The orchid conservatory | [3D · 6.3 MB](worlds/orchid-conservatory/scene.glb) · [Still](worlds/orchid-conservatory/preview.jpg) |
| Moon Chapel · Ladder | The ruined moon chapel | [3D · 9.1 MB](worlds/moon-chapel/scene.glb) · [Still](worlds/moon-chapel/preview.jpg) |
| Glass Choir · Backup Singers | The six-screen chapel | [3D · 7.6 MB](worlds/glass-choir/scene.glb) · [Still](worlds/glass-choir/preview.jpg) |
| ROSARY · angelsexual | The Sacristy | [3D · 7.6 MB](worlds/rosary-sacristy/scene.glb) · [Still](worlds/rosary-sacristy/preview.jpg) |
| The Five Vespers | The five-door clearing | [3D · 14.1 MB](worlds/five-vespers/scene.glb) · [Still](worlds/five-vespers/preview.jpg) |
| The Baptism | The baptismal font | [3D · 13.8 MB](worlds/baptism/scene.glb) · [Still](worlds/baptism/preview.jpg) |
| Seraphic · Mandorla | The Seraphic nave | [3D · 1.8 MB](worlds/seraphic/scene.glb) · [Still](worlds/seraphic/preview.jpg) |
| Vigil · Bier | The red vigil chamber | [3D · 1.3 MB](worlds/vigil-bier/scene.glb) · [Still](worlds/vigil-bier/preview.jpg) |
| Elysium · Envol | The Elysian fields | [3D · 9.2 MB](worlds/elysium/scene.glb) · [Still](worlds/elysium/preview.jpg) |
| The Two Trees · House of Aywin | The Aywin grove | [3D · 10.2 MB](worlds/aywin/scene.glb) · [Still](worlds/aywin/preview.jpg) |
| Berceuse in the Wood | The woodland temple | [3D · 39.9 MB](worlds/berceuse-wood/scene.glb) · [Still](worlds/berceuse-wood/preview.jpg) |
| Foxfire | The foxfire ring | [3D · 15.5 MB](worlds/foxfire/scene.glb) · [Still](worlds/foxfire/preview.jpg) |
| Tournesol | The sunflower field | [3D · 4.6 MB](worlds/tournesol/scene.glb) · [Still](worlds/tournesol/preview.jpg) |
| Trianon | The garden pavilion | [3D · 12.7 MB](worlds/trianon/scene.glb) · [Still](worlds/trianon/preview.jpg) |
| Serica | The flooded salt flat | [3D · 0.8 MB](worlds/serica/scene.glb) · [Still](worlds/serica/preview.jpg) |
| Ondine · Tide | The coral reef | [3D · 1.2 MB](worlds/ondine/scene.glb) · [Still](worlds/ondine/preview.jpg) |
| Nishiki | The gold folding screen | [3D · 0.6 MB](worlds/nishiki/scene.glb) · [Still](worlds/nishiki/preview.jpg) |
| The Attic | The sword-maker’s attic | [3D · 3.8 MB](worlds/swordmakers-attic/scene.glb) · [Still](worlds/swordmakers-attic/preview.jpg) |
| Sieste · Catnap | The Paris garret | [3D · 9.3 MB](worlds/paris-garret/scene.glb) · [Still](worlds/paris-garret/preview.jpg) |
| Ronron | The neon boudoir | [3D · 5.1 MB](worlds/neon-boudoir/scene.glb) · [Still](worlds/neon-boudoir/preview.jpg) |
| Petites Mains | The curtained fitting room | [3D · 5.0 MB](worlds/fitting-room/scene.glb) · [Still](worlds/fitting-room/preview.jpg) |
| Satyr Mirror | The mirror corridor | [3D · 0.1 MB](worlds/mirror-corridor/scene.glb) · [Still](worlds/mirror-corridor/preview.jpg) |
| Nacre | The nautilus chamber | [3D · 4.4 MB](worlds/nautilus-chamber/scene.glb) · [Still](worlds/nautilus-chamber/preview.jpg) |
| Satyr | The satyrs’ moonlit ring | [3D · 10.1 MB](worlds/satyr-clearing/scene.glb) · [Still](worlds/satyr-clearing/preview.jpg) |
| Noctua | The snowbound rooftop | [3D · 2.6 MB](worlds/noctua-rooftop/scene.glb) · [Still](worlds/noctua-rooftop/preview.jpg) |

### For agents

Read the `worlds` array in [catalog.json](catalog.json). Each record supplies a stable ID, a relative GLB path, a SHA-256 checksum and the differences from the production set. Resolve paths against the repository root. The scenes use glTF coordinates with Y up and distances in metres. A camera, when included, is an artwork viewpoint. For an embodied agent, choose a walkable start and provide your own collision and pathfinding.

### Reverie objects

The original [Reverie collection](reverie-objects/) is still here. It contains the dollhouse and 37 handmade three.js forms for furnishing her world.
