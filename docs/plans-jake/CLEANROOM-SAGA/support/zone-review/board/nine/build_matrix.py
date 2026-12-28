"""Build the nine-room page: top 3 per category, the score matrix, a paragraph per zone."""
import html
import json
import pathlib
import sys

sys.path.insert(0, str(pathlib.Path(__file__).parent))
from latest import D, rooms  # noqa: E402

OUT = pathlib.Path(sys.argv[1])

PARA = {
 'Cratefall': "Third of nine with its V4, second for MMO, and the best UI of any room. Crates fall from the sky, the robots are built from crates, and now one missing crate, number 412, carries a thirteen-job story to an ending that pays off. Two hand-built side dungeons, a town clock you pay to mend, trophies you can wear and a loading screen you can play give it the depth. Fights are easy to read, and each boss has an idea. Polish is the lowest of the nine: a gap in two doorways of the Training Vault drops you out of the world on the main story path, the camera fails where fights are tightest, the Titan makes you start again from full health, and neither reviewer saw the ending without boosted XP.",
 'Mossgate Hollow': "Fifth for animation, tied with Sky Reach and Nine Dragon, and tied with Signal Dunes for the third-best HUD. Light wakes the land: paper turns to paint round every fire, and Old Hush makes you defend the hearth under attack. It has a real zone's worth of content and a glide that is a joy. It loses points on fights and routes: packs swarm a new hero, the phone camera misses the foe, and a jump beside the hub drops a level-3 hero into the level-18 Long Stair.",
 'Brasscap Mesa': "Second of nine with its V3.1: it ties Driftwood for the best world, and comes second for animation and third for MMO. Thirteen voiced quests are about people being counted as stock, and the ending reads their names aloud and lets you answer to yours. The mission falls in on the Deacon, Ma Hobb burns her own wharf, Bess tears the train in two and the Silver Queen takes a full coach. Between those scenes it rubs: the quest mark points straight into walls, crowds hide under a red screen on a phone, the camera ends up inside the biggest monsters, and a death can cost a long walk back. A frame counter is on by default for every player, and three finished boss moments are switched off.",
 'Driftwood Isle': "First of nine with its V3: it leads graphics, MMO and animation, and ties for world. Low tide changes where you can walk, and falling through the sea floor into the dry land beneath is a signature no other room has. Thirteen voiced quests tell one funny, warm story with an earned ending, in a confident ink-and-cel style. What holds it back is not content: it crashes or refreshes on Jake's iPhone, the waypoint flips at the first lookout and points through walls, and the camera gets lost inside its biggest bosses.",
 'Pine Hollow': "Joint fifth with its V3.1, and the best polish of any room, if only just. You free the King instead of killing him, and the wolf by the pond fears fire again: the last scene answers the first. Forest, canopy, mines and the great tree each have their own light, three story bosses fall to a bell, a piston and the knots in the antlers, and a bot walked it from level 1 to the ending. What spoils it is friction: a chat card opens itself over the stick and the crosshair, the first hunt can run out of wolves, prompts pick the wrong person, and most fights are read off the same orange strip. The people are its weakest art, and desktop still lacks a full MMO HUD.",
 'Nalati': "Remastered to V2, and last of nine. The steppe on horseback is its soul: borrow a mare, herd a flock over a ford, tame and name a stallion out of a stampede, race him, and ride down a golden Khan sixteen chapters later, for a world score (7.17) close to the leaders. The fights let it down: trivially easy in band with a flask that heals everything and hard to read in the grass. Around them, the mounted bow stays third person, the opening fumbles the mount, prompts steal each other, and the camera pushes into block cliffs.",
 'Nine Dragon': "Rebuilt from scratch for V2: eighth of nine, and tied with Cratefall for second in graphics, behind Driftwood. One open city stacked from the river to the roofs, where every district has its own trade, food and light, and nearly everything uses the height: hooks, an umbrella, lifts, fights on rooftops. It has the fairest fights and the best side games of any room, bosses that each teach one rule, and a story that ends on a real choice. The everyday game around it is thin: one kind of sword for twenty levels, a bow that is promised and can never be drawn, no fight to come back to, a sky that stays at dusk, no chat and no mount. On desktop the train in mission 2 has no roof, the first path is easy to fall off, and a frame counter and a note saying the game is not finished show to every player.",
 'Signal Dunes': "Remastered to V2, and fourth of nine. Sand is its route, cover and weapon: whips pull you up cliffs and riders off camels, the caravan rescue gives the road a job, Lastwater is a hub worth living in, and riding the Singer and felling the mountain that stood on the skyline from the first frame are the two best moments in any room. The in-between is rough: the camel snags on walls until a happening fails silently, the route marker loops in the erg, the camera buries itself in golems and boss rock, three foes jump you on the first road, and neither reviewer reached the ending without the room's debug tools.",
 'Sky Reach': "Remade from scratch for V2, and seventh of nine. You learn to fly on a paper kite, then fly the whole town: the board, wind rivers, gust vents and dive-and-catch make crossing the sky the game, and banking Kitewick on its line is the signature moment. A painted gold-and-plum world and a hub near shipping quality carry graphics and world past 7. Polish holds it back: edges that drop you or wedge the board, a camera inside walls and the final boss, weightless melee against a boss with too much health, a first hunt that stalls on an unmarked objective, no day or weather, and no other adventurers in the sky.",
}

R = rooms()
for r in R:
    r['para'] = PARA[r['name']]
CATS = [{'id': c['id'], 'name': c['name'], 'crit': c['criteria']} for c in D['categories']]
CRIT = {k: v for k, v in D['criteria'].items()}

# top 3 per category, competition ranking (ties share a place)
top = []
for c in CATS:
    ordered = sorted(R, key=lambda r: -r['cat'][c['id']])
    rows, place = [], 0
    for i, r in enumerate(ordered):
        if i == 0 or r['cat'][c['id']] != ordered[i - 1]['cat'][c['id']]:
            place = i + 1
        if place > 3:
            break
        rows.append({'place': place, 'name': r['name'], 'score': r['cat'][c['id']]})
    top.append({'id': c['id'], 'name': c['name'], 'rows': rows})

data = {'rooms': [{k: r[k] for k in ('id', 'name', 'round', 'sha', 'cat', 'overall', 'prev', 'para',
                                      'scores', 'opus', 'codex', 'notes')} for r in R],
        'cats': CATS, 'crit': CRIT, 'top': top}

tpl = (pathlib.Path(__file__).parent / 'matrix.tpl.html').read_text()
page = tpl.replace('/*DATA*/null', json.dumps(data, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/'))
OUT.write_text(page)
print(OUT, len(page) // 1024, 'KB')
for t in top:
    print(t['id'], [(x['place'], x['name'], x['score']) for x in t['rows']])
