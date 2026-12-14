# Civic Watercourt crossing rails

The `civic-working-watercourse` preset replaces the original bridge rails
on both existing crossings. The deck planks, abutments, collision and
watercourse movement solver remain unchanged. The new curved top rail,
timber braces and open bronze rings follow the originally signed deck
height and edge, not a duplicate floor or a new bridge.

The first crossing stays 3.24 m wide and the second 2.06 m. Edit the
profiles in `civic-watercourt-bridgework.mjs`. Original and carved rails
are kept as independently switchable render groups in the working
Watercourt preview.

`node working-watercourt-test.mjs --civic-joinery` checks both crossings,
blocked water access, traversability and the sluice. The matching actual
browser views are captured by `capture-civic-watercourt-bridgework.mjs`.
