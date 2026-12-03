// Lazy-loads three.js + @pixiv/three-vrm only when called.
// Throws if assets/avatar.vrm is missing → main.js catches → Avatar2D fallback.
export async function Avatar3D(container) {
  const THREE = await import('https://cdn.jsdelivr.net/npm/three@0.158.0/build/three.module.js');
  const { GLTFLoader } = await import('https://cdn.jsdelivr.net/npm/three@0.158.0/examples/jsm/loaders/GLTFLoader.js');
  const { VRMLoaderPlugin, VRMUtils } = await import('https://cdn.jsdelivr.net/npm/@pixiv/three-vrm@2.1.1/lib/three-vrm.module.min.js');

  const w = container.clientWidth || 240;
  const h = container.clientHeight || 320;

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
  renderer.setPixelRatio(Math.min(devicePixelRatio, 1.5));
  renderer.setSize(w, h);
  renderer.setClearColor(0x000000, 0);
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(30, w / h, 0.01, 20);
  camera.position.set(0, 1.3, 2.5);

  const ambLight = new THREE.AmbientLight(0xffffff, 0.6);
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8);
  dirLight.position.set(0, 1, 1);
  const rimLight = new THREE.DirectionalLight(0xED5D98, 0.3);
  rimLight.position.set(-1, 0, -1);
  scene.add(ambLight, dirLight, rimLight);

  const loader = new GLTFLoader();
  loader.register(p => new VRMLoaderPlugin(p));

  const gltf = await new Promise((res, rej) => {
    loader.load('assets/avatar.vrm', res, null, rej);
  }); // throws on 404 → main.js falls back to Avatar2D

  const vrm = gltf.userData.vrm;
  VRMUtils.removeUnnecessaryJoints(vrm.scene);
  scene.add(vrm.scene);

  const clock = new THREE.Clock();
  let rafId = null;
  let _state = 'idle';

  const exprMap = {
    aa: 'aa', ih: 'ih', oh: 'oh', ou: 'ou', ee: 'ee',
    closed: null, smile: 'happy'
  };

  function render() {
    rafId = requestAnimationFrame(render);
    const dt = clock.getDelta();
    vrm.update(dt);
    renderer.render(scene, camera);
  }
  render();

  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { cancelAnimationFrame(rafId); }
    else { clock.getDelta(); render(); }
  });

  return {
    setState(state) {
      _state = state;
      const em = vrm.expressionManager;
      if (!em) return;
      em.setValue('happy', state === 'happy' ? 1 : 0);
      em.setValue('neutral', state === 'idle' || state === 'listening' ? 1 : 0);
    },
    setViseme(name, weight) {
      const expr = exprMap[name];
      if (expr) vrm.expressionManager?.setValue(expr, weight);
    }
  };
}
