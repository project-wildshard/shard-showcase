# Nine Dragon: gangs keep their district's level

Jake asked for enemies that match the district, not the player (A83).
One small file did the scaling: it cut every gang down to the hero, except
in a few places. Every gang already had a level written that fitted its
district, so the fix was mostly to stop overruling it. Room `114bb1c6`.

What had to come with it:

- The first streets were written at level 3 and leaned on the scaling.
  They now have gangs of 1, 2 and 3.
- Missions 2 and 3 lead a low hero past gangs of level 10 to 18. Five of
  those now let a weak passer-by through until he strikes.
- Sixteen side-story fights copied the hero's level. They now use the
  story's own.

The review had blamed the square for the level 8 patrol. It was the New
Tower's, next door, cut down to the hero. Both copies now say so.

Checked in the built game at levels 1, 7 and 15: the Letter Walk stays at
16 to 18 and the Kitchen Line at 1 to 3. The room's simulated player, two
levels below a gang, still wins about 63 to 96 percent of fights from
level 7 on. A patrol with a sergeant is the hard case.
