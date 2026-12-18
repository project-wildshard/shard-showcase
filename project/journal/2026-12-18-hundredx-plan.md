# 2026-12-18 HundredX plan

Jake sent Scott's perf thread and asked for a plan to make Wildshard 100x faster with its techniques (A54). The thread's tables don't support its headline: both rounds are measured against the same 16.7 s baseline, so the total is 14.2x. The "100x" looks like 7.5 × 14.2 multiplied together, and the worker column counts only the worker's time. The method is still good: a fixed stress suite, a number to hit, no dependencies on the hot path, a WASM SIMD kernel, a worker.

Surveying our own code changed the target. The engine on a phone is already GPU-bound (about 7 ms of CPU in a 34 ms frame), Nine Dragon's slump is GPU, and every room already runs Rapier as WASM. The CPU fat is in our own JS: O(n²) mob separation, a literal allocated per mob every frame, whole particle buffers re-uploaded each frame, and Mossgate building its whole world on the main thread. So the plan aims 100x at stress-suite main-thread ms, and reports total CPU across all threads beside it, so moving work to a worker can't pass as a speed-up by itself. Mossgate is the pilot because it's quiet and its sim is plain data. The engine rows wait on Jake, behind the saga gate.

Jake answered the four decisions later that day (D45): the plan aims at the clean rooms only, the kernel is Rust instead of C, transferable buffers come first, and Mossgate pilots. HX6 now describes a no_std Rust crate with no wasm-bindgen.

Closing out: the ask now names both commits and says the build waits on Jake.
