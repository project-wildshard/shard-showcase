// Signal Dunes: the last part of the Sleeper's fight, "Climb to crown". The mountain
// has gone down on its knees; the Caller runs up the dune under its arm, the game
// offers a hold on its elbow, the whip catches, and they go up onto the rock.
const climb = (id, o = {}) => ({ id, hour: 'boss', shake: true, async setup(M, A) {
  A.story('main_10_long_signal:crown'); A.clear(); A.level(15); A.god(true);
  const g = A.g, U = g.uzur; U.startFight(); await M.until(() => U.state === 'fight', 2400);
  U.setPhase(3);
  await M.until(() => U.move !== 'kneel', 1800); await M.until(() => U.move === 'kneel' && U.moveT > 0.3 && g.ui.hud.captionT < 0.8, 1800); // and no warning is up that the lash's own line would wait behind
  const b = U.shoulder.find('elbow_r'), t = (o.turn ?? 6) * Math.PI / 6, d = (o.from ?? 24) + (o.run ?? 0), x = b.grip.x + Math.cos(t) * d, z = b.grip.z + Math.sin(t) * d;
  A.place(x, z, A.face(x, z, b.grip.x, b.grip.z), g.terrain.heightAt(x, z) + 0.1);
  g.cam.snap(g.motor.yaw + (o.yaw ?? 0.25), o.pitch ?? 0.4);
  A.stick({ x: o.side ?? 0, y: 1 }); if (o.dash) A.hold('dash', true);
  await M.frames(o.pre ?? 14); A.hideClutter(); document.querySelector('.w-log').style.display = 'none'; // the log still lists what the jump to this chapter gave
}, async act(M, A) {
  const g = A.g, ev = g.events; let up = false;
  ev.on('player:grapple', (p) => { if (p.phase === 'latch') M.log('latch'); });
  await M.frames(o.cast ?? 8); M.note('hold: ' + g.combat.lashHint); M.log('cast'); await A.tap('alt', M, 2);
  if (o.dash) A.hold('dash', false);
  await M.until(() => g.motor.state === 'grapple', 60); await M.until(() => g.motor.grounded, 120); M.log('land');
} });
const PLAY = [climb('climb', { yaw: 0, from: 20 })];
