// Stand-in land: green ground, two roads, a few boxes for houses.
export default {
  build(scene, { THREE, heightAt, rng }) {
    const g = new THREE.PlaneGeometry(500, 500, 250, 250).rotateX(-Math.PI / 2), p = g.attributes.position;
    const col = new Float32Array(p.count * 3), green = new THREE.Color(0x5f8a35), road = new THREE.Color(0xa98e67);
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i);
      p.setY(i, heightAt(x, z));
      (Math.min(Math.abs(x), Math.abs(z)) < 3 ? road : green).toArray(col, i * 3);
    }
    g.setAttribute('color', new THREE.BufferAttribute(col, 3)); g.computeVertexNormals();
    const land = new THREE.Mesh(g, new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.95 }));
    land.castShadow = true; scene.add(land);
    const r = rng('boxes'), box = new THREE.MeshStandardMaterial({ color: 0xd9ccb0, roughness: 0.9 });
    for (let i = 0; i < 12; i++) {
      const a = i / 12 * 6.283 + 0.26, d = r.range(20, 38), m = new THREE.Mesh(new THREE.BoxGeometry(7, 5, 6), box);
      m.position.set(Math.cos(a) * d, heightAt(Math.cos(a) * d, Math.sin(a) * d) + 2.4, Math.sin(a) * d); m.rotation.y = -a; m.castShadow = true;
      scene.add(m);
    }
  },
};
