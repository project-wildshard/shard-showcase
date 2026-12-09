# Unstuck, three rounds (A44)

Jake: "we should never be stuck in the terrain. It should be an unstuck facility." Round one stamped saves
and wiped old ones, and that part held. But an adversarial agent showed the runtime side was blind: Rapier
0.21 sees no inside of a trimesh and a capsule never hits a heightfield, so "open ground" said yes inside
rocks, flares and shells. Round two went one room at a time, then seven in parallel when Jake said go
faster. Every room copied Driftwood's room-agnostic unstuck.ts, which made the last six go fast.

The break-it pass then found the opposite bug: the new watch teleported heroes who were not stuck. A pressed
but refused jump counted as a "dead jump", and the Throne arena's open ring walls read as "inside". A false
rescue is as bad as a trap. The lesson: every stuck rule needs a wall test beside its trap test, and the
inside test must only count closed meshes. Round three is a narrow hotfix so Jake could wrap up; the
deferred list is in A44.
Leftovers from the break-it pass now live as rows US1-US7 of the unstuck plan, so nothing waits in a chat message.
