# Art direction: the room before the other world

## Why this room exists

The prologue introduces a 16-year-old boy in a Japanese bedroom, then a bicycle
ride through his neighborhood, an ordinary school day, a bookstore visit,
reading before sleep, and waking in the new world. The bedroom is the first
place the player learns to recognize. Return to the same camera landmarks and
props at night; the change is what the room means to him, not its identity.

Use an ordinary family bedroom in a hillside commuter town, not an inventory
of Japanese symbols. Bedding, a worn bag, penciled work, the uniform and the
roofline imply a school day. The book's split-circle stamp, blue-green cloth
and red bookmark make it identifiable in another scene, even without a glow
or a large UI arrow. The first shot should read bed → window → desk → book;
the first player movement should show these are real objects in shared space.

## Ranked reference board: ten games

| Rank | Game | What to study for this asset |
|---|---|---|
| 1 | [Persona 3 Reload](https://store.steampowered.com/app/2161700/Persona_3_Reload/) | Maintain a recognizable bed, desk and doorway across different times of day. |
| 2 | [Persona 5 Royal](https://persona.atlus.com/p5r/) | Give the clutter rhythm: dense edge, sparse tabletop, distinctive focal object. |
| 3 | [Tokyo Xanadu eX+](https://www.aksysgames.com/tokyo-xanadu-ex/media/) | Make the local town feel traversable; the window should foreshadow the bike-route neighborhood. |
| 4 | [13 Sentinels: Aegis Rim](https://atlus.com/13sentinels/) | Use layered light and shadow to separate foreground, ordinary room and distant view. |
| 5 | [Persona 4 Golden](https://persona.atlus.com/p4g/) | Treat coming home as a ritual. Repeated placement makes small changes meaningful. |
| 6 | [Summer Pockets](https://store.steampowered.com/app/897220/Summer_Pockets/) | Keep late-summer color in the outside air and reflected light, not an orange grade on everything. |
| 7 | [Atelier Ryza](https://www.koeitecmoamerica.com/manual/ryza/en/6300.html) | Cluster props by real use within an inhabited set. |
| 8 | [Final Fantasy VII Remake](https://www.square-enix-games.com/en_EU/news/final-fantasy-vii-remake-screenshots) | Technical realism benchmark: wood, cloth, contact shadow, and window bounce should respond differently. Not a layout reference. |
| 9 | [NEO: The World Ends with You](https://www.square-enix-games.com/en_US/home/neo-world-ends-opening-movie-trailer) | Let anime graphic style live in posters and personal details, not thick outlines on furniture. |
| 10 | [Digimon Survive](https://en.bandainamcoent.eu/digimon/digimon-survive) | Suggest the strange through familiar framing, not a room full of conspicuous supernatural effects. |

For real-world checks, [MUJI's compact bedroom examples](https://www.muji.com/jp/compactlife/bedroom.html)
are a useful counterweight to game-sized rooms. The footprint is a design
choice, not a claim about every Japanese bedroom.

## The isekai/MMO connection

[Paul Price's manga study](https://iopn.library.illinois.edu/journals/jams/article/view/808)
separates portal-quest stories from other kinds of isekai. The visible crossing
is only part of the device: ordinary-world choices establish what the player
loses or takes across. [FFXIV Shadowbringers](https://na.finalfantasyxiv.com/shadowbringers/story/)
ties travel to the First to a particular crisis; its
[Duty Support](https://na.finalfantasyxiv.com/game_manual/dutysupport/) illustrates
how authored main-quest scenes can remain accessible without a preformed party.
Design inference for Watcher, not canon: give each player the same authored
point of departure and a concrete obligation on arrival. Cross-shard quests can
then use fixed story anchors without requiring user-made shards to share one style.

## Acceptance and iteration

1. Compare the same eye-level doorway composition with a labeled OpenAI target.
2. Compare daylight and night from the same camera: the far wall shouldn't flatten,
   and daylight bounce must look different from desk-lamp falloff.
3. Walking, not free camera alone: verify floor constraints, the turn around the
   chair, approach to the desk, and readable book interaction without clipping.
4. Review cloth contact and mass, window trim/sills, reflections, focal hierarchy,
   wear at touch points, and window depth separately. Do not grade a hero shot
   while ignoring the other angles.
5. Next highest-impact work after the layout: physically believable curtain
   diffusion and grounded contact, broken-up fabrics and oak, more organic
   shaded foliage over realistic tiled roofs, and weight in bedding wrinkles.
   Only then add more small clutter. Keep the book prop stable across updates.
6. Track actual playability and quality separately. Save editable assets in Git
   along with tests; exclude dependencies, screenshots and experiments.
