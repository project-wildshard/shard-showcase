# Fast media plan (A35)

Cratefall's re-shoot was crawling and Jake asked for it fast, for all
nine rooms. Measured first: the kit's shooter is ~4 s a take on
Nalati, so a whole library is ~35 min of machine time done serially.
The 1.5-2 h a lane takes is mostly the agent opening every take, the
shooter stalling every ~40 shots, and clips and trailers done by hand
one after another. Each take also reloads the game, and the server
sends every asset with no-store.

So the plan is a worker pool, caching, await instead of poll, an
opt-in stage-once-three-views, clips and trailers in the pool, and a
QA script with contact sheets so the agent reads ~10 sheets, not ~500
takes. Jake took all four recommendations, including moving Cratefall
onto the shared kit.
