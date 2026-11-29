# Executioner cleanrooms 04 and 05: different cloth constructions

* 04, visual hull: the old flat front apron is replaced by two asymmetric bias-cut panels. The longer rust-red panel and the short dark return separate at the lower edge and leave a real gap ahead of the knees. The apron joint still controls both front pieces; the shortened offset skirt remains on the pelvis.
* 05, runtime surfaces: the shoulder fold now turns from below the throat around the shoulder and into the back, with broad diagonal folds and a rolled hem. The lower baldric emerges below the fabric rather than crossing it. This is not the 04 mesh or pattern and does not touch the runtime apron.

Rebuild both from source with `BLENDER_THREADS=4 bash demos/executioner-cleanrooms/build-all.sh visual-hull runtime`. Use the existing `verify-attempts.mjs`, then `pattern/compare-clip-keys.mjs` for animation equivalence. The independent 18-joint bodies and each set of 432 animation channels are preserved; these are material/silhouette studies, not new movements or an AAA approval.
