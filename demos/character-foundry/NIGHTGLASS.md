# Lark / Sera: Nightglass and Stratos

Select **Sera · Lark study** in the wardrobe. The Nightglass face is not a morph of the former Lark cage. The source constructs a new cranial and mandibular profile, a continuous pigmented facial surface, modeled orbital apertures, moving eyelid rims, a focusable iris, and a separate asymmetric fringe and articulated ponytail. Only the head–body neck binding and the existing CC0 atlas's high-frequency tissue (see assets/NOTICE.md) are retained from the original face pipeline. The iris and lips are not pasted from a character portrait. Alternative grooms use a lower-resolution fitting proxy of the new skull.

Stratos is a pearl-knit, blue-green and oxblood athletic variation of the Storm Lancer outfit specifically fitted to Lark on Sera. Equipment remains removable; other characters keep their original Storm Lancer ensemble. Its bodice follows the fitted Sera cross-sections, and its trousers attach to the walking leg rig. The revised Sera proportions keep the same equipment and joint interfaces.

Art references: the three EVE studies supplied by the owner and the [official Stellar Blade character page](https://www.playstation.com/en-us/games/stellar-blade/). Reference images do not ship in the bundle.

Run `node --test demos/character-foundry/*.test.mjs` with the Foundry dependencies installed. Primary editable sources: `lark-nightglass.mjs`, `nightglass-flight.mjs`, `sera-athlete.mjs`. The focused unit test verifies finite mesh coordinates, eyelid closure, and groom motion.
