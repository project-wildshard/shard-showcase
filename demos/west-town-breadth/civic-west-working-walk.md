# Walk the working West Gate
The branch preview `?preset=civic-west-working-walk` shows the working porches under the original player controller. Start at West Gate, walk or look using the existing controls, and follow Main Street to the Pump House sluice. The porch mechanisms are scenery. The route uses the same collision samples in bounded substeps on slow display frames; the wide fixed sunlight does not rebuild its city shadows every frame. The control-facing preview does not change or deploy the separate shooter.

Run `node civic-west-working-walk-test.mjs` to check preset resolution. The companion capture exercises the original touch and keyboard controls on the actual art preview at phone dimensions; the solver separately covers the full route.
