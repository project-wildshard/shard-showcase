/** Parted, made-to-measure voile curtains for the bedroom window.
 * Coords in meters, +Y up and +Z into the room. No external textures.
 */
export function buildCurtains(T) {
  const group = new T.Group();
  group.name = 'Window dressing | pleated ivory voile and slim aluminum rail';
  const pi = Math.PI;
  const white = new T.Color('#fbf3dc');
  const shadow = new T.Color('#dfd0b5');
  const metal = new T.MeshStandardMaterial({
    name: 'Warm white satin-coated aluminum',
    color: 0xd3d0c5, metalness: .42, roughness: .43,
  });
  const fittings = new T.MeshStandardMaterial({
    name: 'White nylon curtain carriers', color: 0xf0e8d9, roughness: .62,
  });
  const thread = new T.MeshStandardMaterial({
    name: 'Rolled edge and sewn ivory binding',
    color: 0xede4d0, roughness: .88, side: T.DoubleSide,
  });
  const shape = (name, geometry, material, x, y, z) => {
    const o = new T.Mesh(geometry, material);
    o.name = name;
    o.position.set(x, y, z);
    o.receiveShadow = true;
    group.add(o);
    return o;
  };

  const rail = shape('Low profile aluminum draw rail',
    new T.BoxGeometry(3.19, .027, .037), metal, .14, 2.432, -2.082);
  rail.castShadow = true;
  shape('Dark underside glide slot', new T.BoxGeometry(3.15, .003, .006),
    new T.MeshStandardMaterial({ color: 0x7b776b, roughness: .68 }), .14, 2.417, -2.082);
  for (const x of [-1.465, 1.745]) {
    shape('Draw rail end cap', new T.BoxGeometry(.018, .032, .043),
      fittings, x, 2.432, -2.082);
  }
  for (const x of [-1.35, -.25, .75, 1.64]) {
    shape('Short inside-mount rail bracket', new T.BoxGeometry(.031, .018, .10),
      metal, x, 2.452, -2.123);
    shape('Rail bracket backplate', new T.BoxGeometry(.036, .065, .009),
      fittings, x, 2.437, -2.176);
  }

  // One tiny repeating weave image is generated locally. It is a roughness/
  // bump texture, not a painted substitute for the modeled drape.
  const weave = (() => {
    const size = 32;
    const px = new Uint8Array(size * size * 4);
    for (let y = 0; y < size; y++) for (let x = 0; x < size; x++) {
      const warp = Math.cos(x * pi / 2), weft = Math.cos(y * pi / 2);
      const crossover = Math.cos((x + y) * pi / 2);
      const n = Math.round(143 + 23 * warp + 18 * weft + 8 * crossover);
      const k = 4 * (y * size + x);
      px.set([n, n, n, 255], k);
    }
    const map = new T.DataTexture(px, size, size);
    map.wrapS = map.wrapT = T.RepeatWrapping;
    map.repeat.set(15, 47);
    map.magFilter = T.LinearFilter;
    map.minFilter = T.LinearMipmapLinearFilter;
    map.generateMipmaps = true;
    map.needsUpdate = true;
    return map;
  })();
  const cloth = new T.MeshPhysicalMaterial({
    name: 'Single-layer unlined cotton voile',
    color: 0xffffff, vertexColors: true, transparent: true, opacity: .79,
    side: T.DoubleSide, forceSinglePass: true, depthWrite: false, roughness: .83,
    bumpMap: weave, bumpScale: .00057,
    sheen: .38, sheenRoughness: .74, sheenColor: new T.Color(0xffefd2),
    specularIntensity: .22, metalness: 0,
  });


  // Fabric forward scattering from the real sunlight direction. The fold
  // normals stay three-dimensional and react to camera/lighting; no baked glow.
  const dawn = { value: 1 };
  const towardSun = { value: new T.Vector3(2.96, 3.57, -6.35).normalize() };
  cloth.onBeforeCompile = (shader) => {
    shader.uniforms.voileDay = dawn;
    shader.uniforms.voileSun = towardSun;
    shader.fragmentShader = 'uniform float voileDay; uniform vec3 voileSun;\n'
      + shader.fragmentShader.replace('#include <opaque_fragment>', `
        vec3 voileLight = normalize((viewMatrix * vec4(voileSun, 0.)).xyz);
        float facingLight = pow(max(0., -dot(normal, voileLight)), 2.15);
        float grazing = pow(1.0 - abs(dot(normal, normalize(vViewPosition))), 2.1);
        float strand = 0.76 + 0.24 * smoothstep(0.24,0.87,abs(normal.x));
        outgoingLight += voileDay * strand * (facingLight * .235 + grazing * .068) * vec3(1.0,.72,.40);
        #include <opaque_fragment>`);
  };
  cloth.customProgramCacheKey=()=> 'watcher-voile-scattering-v1';
  group.userData.setVoileSun=(direction,amount)=>{
    towardSun.value.copy(direction).normalize();dawn.value=amount;
  };

  const panels = [
    { name:'Wide left panel', side:-1, outer:-1.38, inner:-.78, width:.67, cycles:6.30, drop:1.80, phase:.21 },
    { name:'Narrow right panel', side:1, outer:1.65, inner:1.18, width:.54, cycles:5.18, drop:1.74, phase:1.28 },
  ];
  for (const {name, side, outer, inner, width, cycles, drop, phase} of panels) {
    const point = (u, v, bias=0) => {
      const gather = 1 - Math.exp(-6 * v);
      const sag = Math.sin(pi * v);
      const a = 2 * pi * cycles * u + phase + .22 * Math.sin(6 * v + 3 * u)
        + .18 * Math.sin(14 * u - 2.3 * v) + .175 * v;
      const wave = Math.cos(a) + .24 * Math.cos(2 * a + .37) + .09 * Math.cos(3 * a - .22);
      const bottomLift = Math.cos(a) * .010 + .013 * Math.sin(pi * 1.78 * u + phase);
      const inward = -.052 * gather + .070 * v ** 2 + .042 * sag * u ** 1.7;
      const x = outer + (inner - outer) * u - side * (inward
        + (width - Math.abs(inner - outer)) * v * u
        + .008 * Math.sin(a) * gather);
      const y = 2.394 - drop * v + (v ** 5) * bottomLift;
      const z = -2.071 + wave * (.017 + .013 * gather + .006 * sag)
        + .024 * sag * (.34 + .66 * u) + .008 * v * Math.sin(15 * u + phase)
        + bias;
      return new T.Vector3(x, y, z);
    };

    const U = 120, V = 74, p = [], uv = [], c = [], ids = [];
    for (let j = 0; j <= V; j++) for (let i = 0; i <= U; i++) {
      const u = i / U, v = j / V;
      const q = point(u, v);
      p.push(q.x, q.y, q.z);
      uv.push(u, 1-v);
      const fold = (q.z + 2.100) / .085;
      const tint = Math.max(0, Math.min(1, .64 + .29 * fold
        + .035 * Math.sin(31 * u + phase) * Math.sin(pi * v)));
      c.push(...shadow.clone().lerp(white, tint).toArray());
      if (i < U && j < V) {
        const a = j * (U + 1) + i, b = a + U + 1;
        if (side < 0) ids.push(a, b, a+1, a+1, b, b+1);
        else ids.push(a, a+1, b, a+1, b+1, b);
      }
    }
    const geometry = new T.BufferGeometry();
    for (const [key, data, size] of [['position', p, 3], ['uv', uv, 2], ['color', c, 3]]) {
      geometry.setAttribute(key, new T.Float32BufferAttribute(data, size));
    }
    geometry.setIndex(ids);
    geometry.computeVertexNormals();
    const fabric = shape(name + ' | fluted main fabric', geometry, cloth, 0, 0, 0);
    fabric.receiveShadow = false;
    fabric.renderOrder = 5;

    // Sewn folded edges are ribbons that follow the same true pleats.
    const binding = (name, segments, at) => {
      const xyz = [], faces = [];
      for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        for (const q of [at(t, 0), at(t, 1)]) xyz.push(q.x, q.y, q.z);
        if (i < segments) {
          const a = i * 2;
          faces.push(a, a+1, a+2, a+2, a+1, a+3);
        }
      }
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
      g.setIndex(faces); g.computeVertexNormals();
      return shape(name, g, thread, 0, 0, 0);
    };
    binding(name + ' | double-fold weighted hem', 140,
      (t, s) => point(t, .982 + .018 * s, .0007));
    binding(name + ' | sewn header band', 140,
      (t, s) => point(t, .004 + .018 * s, .0007));
    for (const edge of [0, 1]) binding(name + ' | woven selvedge', 80,
      (t, s) => point(edge + (edge ? -1 : 1) * s * .013, t, .0008));

    const microRoll = new T.CatmullRomCurve3(
      Array.from({length: 121}, (_, i) => point(i / 120, .997, .001)));
    shape(name + ' | rolled bottom lockstitch',
      new T.TubeGeometry(microRoll, 196, .00105, 4, false), thread, 0, 0, 0);

    const number = side < 0 ? 12 : 10;
    const pegGeo = new T.CylinderGeometry(.0023, .0023, .023, 7);
    const sliderGeo = new T.BoxGeometry(.013, .008, .014);
    for (let i = 0; i < number; i++) {
      const q = point((i + .35) / (number - .3), 0);
      shape(name + ' | nylon runner', sliderGeo, fittings, q.x, 2.416, -2.080);
      const pin = shape(name + ' | pleat hanging pin', pegGeo, fittings,
        q.x, 2.404, (q.z - 2.080) * .5);
      pin.rotation.x = Math.atan2(-2.080 - q.z, .023) * .58;
    }
  }
  group.userData = {
    assetId: 'watcher.prologue.bedroom.voile-window-dressing',
    bounds: { x: [-1.48, 1.76], y: [.57, 2.47], z: [-2.19, -1.99] },
    reusable: true,
  };
  return group;
}
