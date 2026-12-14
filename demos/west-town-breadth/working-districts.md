# Wildshard regional art previews

Open `demos/west-town-breadth/` through the repository's local preview server.
Choose one of these queries. These are authoring previews, not releases.

| Query | View |
| --- | --- |
| `?preset=west-junction` | Camera inspection of the reservoir, filtration courts and lift. |
| `?preset=park-nursery-walk` | Staged Park Road walk through the growing area and planted conservatory. |
| `?preset=north-stable-workgrounds` | Playable original path beside the paddock and renovated Stable Road frontage. |
| `?preset=north-oval-workgrounds` | Original signed riding oval and restored infield meadows. |
| `?preset=range-exercise-grounds` | Staged 98 m walk from Range Gate past the planted commons, original paving, and exercise fields. |
| `?preset=shardbreak-watershed` | Staged East Road approach through the forest floor, wooded cliffs and waterworks to the closed pass. |

To capture evidence against your own local server, run
`node demos/west-town-breadth/capture-wildshard-working-districts.mjs URL OUTPUT`.
The script checks all six scene entries, their original route samples, and
the stable preview controls. It does not deploy or modify a saved game.
