# 04: Storm Courier, V3-fixed
An original unrigged adult anime style study. No third-party inputs. The gouged facial/head form, neck, coat, sleeves and base hair use analytic distance-field unions extracted with marching tetrahedra, plus edited contour-projected facial features, material-specific cubic hair locks and lofted garments. Doi & Koide: https://globals.ieice.org/en_transactions/information/10.1587/e74-d_1_214/_p

Build and render: OMP_NUM_THREADS=2 OPENBLAS_NUM_THREADS=2 blender -b -t 2 --factory-startup --python-exit-code 3 --python storm-v3-fixed.py
Blender 4.3 + embedded NumPy. Four matched orthographic renders (front, 42 degrees, profile, 24-degree face). Cycles CPU. Export was tested by parsing the GLB: 100 mesh groups, 145,420 triangles, 0 skin rigs, no external image dependencies. Not optimized, rigged, or ready to ship. Toy-like facial styling and visible cap line are the main visual limitations.
