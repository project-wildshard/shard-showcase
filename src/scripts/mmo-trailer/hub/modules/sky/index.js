// The sky: clear air and the sun's disc. Drawn first, behind everything.
//   -1000 clear sky      -900 anything that stands between sky and clouds
//   -800 clouds          0 the world
export default {
  build(scene, { THREE }) {
    const dome = new THREE.Mesh(new THREE.SphereGeometry(4000, 48, 24), new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec3 vDir; void main(){ vDir=position; vec4 p=projectionMatrix*vec4(mat3(viewMatrix)*position,1.); gl_Position=p.xyww; }',
      fragmentShader: `varying vec3 vDir;
        #include <common>
        #include <hub_pars>
        void main(){ vec3 d=normalize(vDir); vec3 c=hubSkyBase(d); float s=dot(d,uSunDir);
          c+=uSunCol*(smoothstep(.99993,.99996,s)*6.); gl_FragColor=vec4(c,1.); }`,
    }));
    dome.frustumCulled = false; dome.renderOrder = -1000; dome.userData.sky = true;
    scene.add(dome);
  },
};
