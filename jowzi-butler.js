// Jowzi — majordome « nuage » animé (three.js r160+)
// Usage :
//   import { createJowziButler } from './jowzi-butler.js';
//   const butler = createJowziButler();   // { object, update(t) }
//   scene.add(butler.object);  ...  butler.update(clock.getElapsedTime());
// Unités : environ 3 de haut, pieds vers y = -1.6, regarde vers +z.
import * as THREE from 'three';

const C = {
  cloud:'#FFCDB4', cloudSheen:'#FFEDE2', blush:'#F79A86', peachDark:'#EC8365',
  yellowDark:'#F5C56C', brown:'#611716', cream:'#FFF1E5', ink:'#2a0a08',
  tomato:'#E8503A', leaf:'#5FA35A',
};
const LOGO_SVG = `<svg width="206" height="80" viewBox="0 0 206 80" fill="none" xmlns="http://www.w3.org/2000/svg">
<g id="Jowzi">
<g id="Type=Dark">
<g id="Jowzi_Logomark_dark">
<path id="Vector" d="M149.484 61.2011C148.42 61.2011 147.847 60.629 147.847 59.5664V49.1046C147.847 48.2873 148.175 47.6334 148.829 47.143L171.483 27.2818H150.302C149.238 27.2818 148.665 26.7097 148.665 25.6472V19.5172C148.665 18.4547 149.238 17.8825 150.302 17.8825L180.728 17.8825C181.791 17.8825 182.364 18.4547 182.364 19.5172V29.8973C182.364 30.7146 182.119 31.2868 181.382 31.8589L159.301 51.8018H181.546C182.609 51.8018 183.182 52.3739 183.182 53.4364V59.5664C183.182 60.629 182.609 61.2011 181.546 61.2011H149.484Z" fill="#611716"/>
<path id="Vector_2" d="M97.3934 61.2011C96.4935 61.2011 95.839 60.7924 95.5118 59.8934L82.0129 19.7624C81.6039 18.6181 82.1765 17.8825 83.3219 17.8825H91.1758C92.0757 17.8825 92.7302 18.3729 92.9756 19.272L100.83 43.8737L108.438 19.272C108.683 18.3729 109.338 17.8825 110.238 17.8825H117.601C118.501 17.8825 119.155 18.3729 119.401 19.272L127.173 44.0371L135.108 19.272C135.354 18.3729 136.008 17.8825 136.908 17.8825H144.353C145.499 17.8825 146.071 18.6181 145.662 19.7624L132.081 59.8934C131.754 60.7924 131.182 61.2011 130.282 61.2011H123.9C123 61.2011 122.346 60.7924 122.1 59.8934L113.838 34.2291L105.575 59.8934C105.247 60.7924 104.675 61.2011 103.775 61.2011H97.3934Z" fill="#EC8365"/>
<path id="Vector_3" d="M61.2634 61.609C49.6462 61.609 38.1926 53.4357 38.1926 39.5411C38.1926 25.6465 49.6462 17.4731 61.2634 17.4731C72.7988 17.4731 84.3342 25.6465 84.3342 39.5411C84.3342 53.4357 72.7988 61.609 61.2634 61.609ZM48.9917 39.5411C48.9917 47.3875 54.8003 51.8828 61.2634 51.8828C67.6447 51.8828 73.5351 47.3875 73.5351 39.5411C73.5351 31.6947 67.6447 27.1994 61.2634 27.1994C54.8003 27.1994 48.9917 31.6947 48.9917 39.5411Z" fill="#EC8365"/>
<path id="Vector_4" d="M15.3809 79.9997C6.13619 79.9997 0.000335693 73.1341 0.000335693 62.8358C0.000335693 51.1479 7.93604 37.9889 20.535 32.1858C20.4532 31.9406 19.7987 30.5512 19.3078 28.753C16.5262 30.6329 12.6811 31.9406 10.8812 31.9406C10.0631 31.9406 8.26329 31.9406 7.69061 29.7338L6.54525 25.3202C6.218 24.0125 7.03611 22.5413 8.50872 22.2144C12.4357 21.4788 17.5898 19.5989 21.1077 17.3104C21.844 16.82 22.5803 16.6565 23.3984 16.6565C24.7892 16.6565 26.2618 17.3921 26.9981 18.4547C27.6526 19.4355 28.3071 22.7048 28.9616 25.8106C29.1252 26.8732 29.3706 28.0174 29.6161 28.9165L32.7249 28.1809C33.7884 27.9357 34.9338 28.8348 35.0974 30.0608L35.9973 35.7003C36.161 36.8446 35.261 37.6619 34.3611 37.9071L31.4159 38.7245C31.9886 40.9313 33.3794 47.3882 33.3794 53.4364C33.3794 65.8599 28.0616 79.9997 15.3809 79.9997ZM10.1449 63.1627C10.1449 67.1676 12.272 69.8648 15.4627 69.8648C20.8622 69.8648 23.3166 61.528 23.3166 54.4172C23.3166 50.4123 22.7439 45.0179 22.3348 42.3207C15.8717 46.8161 10.1449 55.6432 10.1449 63.1627ZM12.6811 7.17548C12.6811 3.49749 15.6263 0.555094 19.3896 0.555094C23.0711 0.555094 26.0164 3.49749 26.0164 7.17548C26.0164 10.8535 23.0711 13.8776 19.3896 13.8776C15.6263 13.8776 12.6811 10.8535 12.6811 7.17548Z" fill="#EC8365"/>
<path id="Vector 1065 (Stroke)" d="M191.725 17.2007C190.702 16.7849 189.534 17.2731 189.179 18.3185C186.103 27.4005 184.113 44.5471 190.868 60.4224C191.3 61.4386 192.496 61.8662 193.494 61.3957L199.201 58.7078C200.201 58.2371 200.624 57.0454 200.201 56.0245C194.946 43.3326 196.461 29.4144 198.749 22.2091C199.084 21.1559 198.592 19.9929 197.568 19.5765L191.725 17.2007Z" fill="#611716"/>
<path id="Vector_5" d="M191.055 9.87719C191.479 10.1997 191.695 10.7184 191.629 11.2415C191.598 11.4638 191.598 11.6905 191.629 11.9084C191.704 12.4751 191.96 12.9851 192.371 13.3904C192.618 13.6345 192.909 13.8263 193.231 13.9571C193.545 14.0835 193.876 14.1445 194.211 14.1445C194.322 14.1445 194.432 14.1358 194.542 14.1227C194.604 14.114 194.67 14.1096 194.732 14.1096C195.196 14.1096 195.633 14.3189 195.92 14.685C196.061 14.8637 196.22 15.0206 196.396 15.1558C196.855 15.5001 197.403 15.6832 197.981 15.6832C198.559 15.6832 199.107 15.5001 199.566 15.1558C199.742 15.0206 199.906 14.8637 200.042 14.685C200.329 14.3189 200.771 14.1096 201.23 14.1096C201.292 14.1096 201.358 14.1096 201.42 14.1227C201.53 14.1358 201.64 14.1445 201.751 14.1445C202.091 14.1445 202.422 14.0791 202.731 13.9571C203.053 13.8263 203.344 13.6389 203.596 13.3904C204.006 12.9851 204.262 12.4751 204.337 11.9084C204.368 11.6905 204.368 11.4638 204.337 11.2415C204.271 10.7184 204.487 10.1997 204.907 9.87719C205.088 9.73771 205.247 9.58079 205.384 9.40643C205.732 8.95311 205.918 8.41261 205.918 7.8416C205.918 7.27059 205.732 6.73009 205.384 6.27677C205.247 6.10241 205.088 5.94113 204.907 5.80601C204.483 5.48345 204.267 4.96475 204.337 4.44168C204.368 4.21938 204.368 3.99272 204.337 3.77478C204.262 3.20813 204.006 2.69814 203.596 2.29276C203.349 2.04867 203.057 1.85688 202.731 1.72611C202.417 1.5997 202.086 1.53868 201.751 1.53868C201.64 1.53868 201.53 1.5474 201.42 1.56047C201.353 1.56919 201.292 1.57355 201.23 1.57355C200.766 1.57355 200.329 1.36432 200.042 0.99818C199.901 0.819467 199.742 0.662548 199.566 0.527423C199.107 0.183072 198.559 0 197.981 0C197.403 0 196.855 0.183072 196.396 0.527423C196.22 0.662548 196.056 0.819467 195.92 0.99818C195.633 1.36432 195.191 1.57355 194.732 1.57355C194.67 1.57355 194.604 1.57355 194.542 1.56047C194.432 1.5474 194.322 1.53868 194.211 1.53868C193.871 1.53868 193.54 1.60406 193.231 1.72611C192.909 1.85688 192.618 2.04431 192.371 2.29276C191.96 2.69814 191.704 3.20813 191.629 3.77478C191.598 3.99272 191.598 4.21938 191.629 4.44168C191.695 4.96475 191.479 5.48345 191.055 5.80601C190.874 5.94549 190.715 6.10241 190.579 6.27677C190.23 6.73009 190.044 7.27059 190.044 7.8416C190.044 8.41261 190.23 8.95311 190.579 9.40643C190.715 9.58079 190.874 9.74206 191.055 9.87719Z" fill="#611716"/>
</g>
</g>
</g>
</svg>`;

const smooth = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const env = (p, a, b, r = .45) => smooth(a, a + r, p) * (1 - smooth(b - r, b, p));

export function createJowziButler() {
  const root = new THREE.Group(); root.name = 'JowziButler';
  const mesh = (g, m, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; return o; };
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .7, ...o });
  // soft "cloud" skin: matte with a velvety sheen on the edges
  const skin = new THREE.MeshPhysicalMaterial({ color: C.cloud, roughness: .9, sheen: .7, sheenColor: new THREE.Color(C.cloudSheen), sheenRoughness: .5 });

  const ZS = .88;                                     // front/back flattening
  const pivot = new THREE.Group(); pivot.position.y = -1.6; root.add(pivot);   // feet, bow pivot
  const body = new THREE.Group(); body.position.y = .3; pivot.add(body);
  const shape = new THREE.Group(); shape.scale.z = ZS; body.add(shape);

  // ---------- silhouette: big cloud head on a small round body ----------
  const prof = new THREE.SplineCurve([
    [0, 0], [.42, .04], [.7, .24], [.8, .52], [.74, .84], [.6, 1.04], [.62, 1.14],
    [.86, 1.36], [1.0, 1.66], [.96, 1.96], [.78, 2.22], [.44, 2.4], [0, 2.46]].map(([x, y]) => new THREE.Vector2(x, y)));
  const P = prof.getSpacedPoints(90); P[0].x = 0; P[P.length - 1].x = 0;
  const radiusAt = (y) => { let best = P[0]; for (const p of P) if (Math.abs(p.y - y) < Math.abs(best.y - y)) best = p; return best.x; };
  const geo = new THREE.LatheGeometry(P, 96, Math.PI, Math.PI * 2);
  // cloud puffs on the crown
  const HC = new THREE.Vector3(0, 1.72, 0);
  const puffs = [[0, 1, .05, .2], [-.5, .82, .15, .19], [.5, .82, .1, .19], [-.3, .8, -.55, .17], [.32, .75, -.55, .17],
    [-.85, .42, -.15, .14], [.85, .42, -.15, .14], [0, .55, -.85, .12]].map(([x, y, z, a]) => ({ d: new THREE.Vector3(x, y, z).normalize(), a }));
  const pos = geo.attributes.position, v = new THREE.Vector3(), dir = new THREE.Vector3();
  for (let i = 0; i < pos.count; i++) {
    v.fromBufferAttribute(pos, i); if (v.y < 1.45) continue;
    dir.copy(v).sub(HC).normalize();
    let d = 0; for (const p of puffs) d += p.a * Math.exp(-dir.distanceToSquared(p.d) / .055);
    v.add(dir.multiplyScalar(d * smooth(1.45, 1.75, v.y))); pos.setXYZ(i, v.x, v.y, v.z);
  }
  geo.computeVertexNormals();
  const bodyMesh = mesh(geo, skin); shape.add(bodyMesh);

  // point on the front surface at height y, horizontal offset x (before z-flattening)
  const front = (y, x, out = .0) => { const r = radiusAt(y) + out; return new THREE.Vector3(x, y, Math.sqrt(Math.max(0, r * r - x * x)) * ZS); };
  const faceNormal = (o, y, x) => { const r = radiusAt(y); o.lookAt(o.position.clone().add(new THREE.Vector3(x / r, 0, Math.sqrt(Math.max(0, 1 - (x / r) ** 2)) / ZS).normalize())); };

  // ---------- face (minimal, kawaii) ----------
  const eyes = [];
  const eyeMat = std(C.ink, { roughness: .12 });
  for (const sgn of [-1, 1]) {
    const e = new THREE.Group(); e.position.copy(front(1.74, sgn * .3, -.01)); faceNormal(e, 1.74, sgn * .3); body.add(e);
    const ball = mesh(new THREE.SphereGeometry(.085, 24, 16), eyeMat); ball.scale.set(1, 1.3, .55); e.add(ball);
    const hl = mesh(new THREE.SphereGeometry(.024, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff' }), false); hl.position.set(.025, .045, .04); e.add(hl);
    eyes.push(e);
  }
  const mouth = new THREE.Group(); mouth.position.copy(front(1.56, 0, -.005)); faceNormal(mouth, 1.56, 0); body.add(mouth);
  const smile = mesh(new THREE.TorusGeometry(.085, .019, 8, 24, Math.PI * .8), eyeMat); smile.rotation.z = Math.PI + Math.PI * .1; mouth.add(smile);
  const blushMat = new THREE.MeshBasicMaterial({ color: C.blush, transparent: true, opacity: .55, depthWrite: false });
  for (const sgn of [-1, 1]) {
    const b = new THREE.Mesh(new THREE.CircleGeometry(.11, 32), blushMat); b.position.copy(front(1.6, sgn * .5, .006)); faceNormal(b, 1.6, sgn * .5); b.scale.y = .7; body.add(b);
  }

  // ---------- butler outfit ----------
  const coatMat = std(C.brown, { roughness: .8 });
  const section = (y0, y1, grow) => P.filter(p => p.y >= y0 && p.y <= y1).map(p => new THREE.Vector2(p.x + grow, p.y));
  const outfit = new THREE.Group(); outfit.scale.z = ZS; body.add(outfit);
  const GAP = .9;
  const coatPts = section(.2, 1.08, .025);
  const coat = mesh(new THREE.LatheGeometry(coatPts, 72, GAP / 2, Math.PI * 2 - GAP), coatMat); coat.material = coatMat.clone(); coat.material.side = THREE.DoubleSide; outfit.add(coat);
  const shirt = mesh(new THREE.LatheGeometry(section(.5, 1.1, .02), 16, -GAP / 2 - .03, GAP + .06), std(C.cream, { roughness: .6 })); outfit.add(shirt);
  for (const sgn of [-1, 1]) {   // lapels
    const lap = mesh(new THREE.LatheGeometry(section(.55, 1.08, .035), 4, sgn > 0 ? GAP / 2 - .02 : -GAP / 2 - .1, .12), std('#7a2620', { roughness: .8 }));
    outfit.add(lap);
  }
  for (const sgn of [-1, 1]) {   // tails
    const tail = mesh(new THREE.SphereGeometry(1, 24, 16), coatMat);
    tail.scale.set(.16, .3, .04); tail.position.set(sgn * .2, .22, -.76 * ZS); tail.rotation.set(-.45, 0, sgn * .12); body.add(tail);
  }
  for (const y of [.42, .62]) for (const sgn of [-1, 1]) {
    const b = mesh(new THREE.SphereGeometry(.04, 12, 8), std(C.yellowDark, { metalness: .6, roughness: .3 }));
    const ang = sgn * (GAP / 2 + .16), r = radiusAt(y) + .035; b.position.set(r * Math.sin(ang), y, r * Math.cos(ang) * ZS); body.add(b);
  }
  // bow tie
  const bow = new THREE.Group(); bow.position.copy(front(1.1, 0, .06)); body.add(bow);
  const bowMat = std(C.peachDark, { roughness: .5 });
  for (const sgn of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(.12, .24, 4), bowMat); w.rotation.z = sgn * Math.PI / 2; w.position.x = sgn * .12; w.scale.set(1, 1, .45); bow.add(w); }
  bow.add(mesh(new THREE.SphereGeometry(.06, 12, 10), bowMat));
  // name badge with the Jowzi logo (left chest)
  const badge = new THREE.Group(); const bx = .4, by = .8;
  badge.position.copy(front(by, bx, .05)); faceNormal(badge, by, bx); badge.rotateZ(-.06); body.add(badge);
  badge.add(mesh(new THREE.BoxGeometry(.42, .175, .03), std('#F3E0CC', { roughness: .4 })));
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 212;
  const ctx = cv.getContext('2d'); ctx.fillStyle = C.cream; ctx.fillRect(0, 0, 512, 212);
  const logoTex = new THREE.CanvasTexture(cv); logoTex.colorSpace = THREE.SRGBColorSpace; logoTex.anisotropy = 4;
  const img = new Image(); img.onload = () => { ctx.drawImage(img, 56, 22, 400, 155); logoTex.needsUpdate = true; };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(LOGO_SVG);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.405, .168), new THREE.MeshStandardMaterial({ map: logoTex, roughness: .45 })); face.position.z = .016; badge.add(face);

  // ---------- arms & legs ----------
  const glove = std('#FFFFFF', { roughness: .55 });
  const makeArm = (sgn) => {
    const sh = new THREE.Group(); sh.position.set(sgn * .66, .98, 0); body.add(sh);
    const arm = new THREE.Group(); sh.add(arm);
    const sleeve = mesh(new THREE.CapsuleGeometry(.14, .34, 6, 14), coatMat); sleeve.position.y = -.24; arm.add(sleeve);
    const cuff = mesh(new THREE.TorusGeometry(.13, .035, 8, 20), std(C.cream)); cuff.rotation.x = Math.PI / 2; cuff.position.y = -.46; arm.add(cuff);
    const hand = new THREE.Group(); hand.position.y = -.56; arm.add(hand);
    const palm = mesh(new THREE.SphereGeometry(.15, 20, 14), glove); palm.scale.set(1, 1.05, .82); hand.add(palm);
    const thumb = mesh(new THREE.CapsuleGeometry(.045, .07, 4, 8), glove); thumb.position.set(-sgn * .11, .04, .05); thumb.rotation.z = sgn * .9; hand.add(thumb);
    return { arm, hand };
  };
  const L = makeArm(-1), Rt = makeArm(1);
  L.arm.rotation.z = -.3; Rt.arm.rotation.set(-1.2, 0, .45);
  const legs = [];
  for (const sgn of [-1, 1]) {
    const leg = new THREE.Group(); leg.position.set(sgn * .26, .12, 0); pivot.add(leg);
    const l = mesh(new THREE.CapsuleGeometry(.15, .14, 6, 12), skin); l.position.y = .02; leg.add(l);
    const shoe = mesh(new THREE.SphereGeometry(.18, 24, 14), std(C.ink, { roughness: .25 })); shoe.scale.set(1, .55, 1.4); shoe.position.set(0, -.08, .07); leg.add(shoe);
    legs.push(leg);
  }

  // tray, cloche and a tomato
  const tray = new THREE.Group(); tray.position.set(.04, -.16, 0); tray.rotation.set(1.2, 0, -.35); Rt.hand.add(tray);
  const silver = std('#E9E6F0', { metalness: .45, roughness: .22 });
  const plate = mesh(new THREE.CylinderGeometry(.46, .42, .035, 40), silver); plate.position.y = .11; tray.add(plate);
  const tomato = new THREE.Group(); tomato.position.y = .28; tray.add(tomato);
  const tb = mesh(new THREE.SphereGeometry(.16, 24, 16), std(C.tomato, { roughness: .3 })); tb.scale.y = .85; tomato.add(tb);
  for (let i = 0; i < 5; i++) { const lf = mesh(new THREE.ConeGeometry(.035, .13, 6), std(C.leaf)); const a = i / 5 * Math.PI * 2;
    lf.position.set(Math.cos(a) * .055, .13, Math.sin(a) * .055); lf.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); tomato.add(lf); }
  const cloche = new THREE.Group(); cloche.position.y = .13; tray.add(cloche);
  const domeMat = silver.clone(); domeMat.side = THREE.DoubleSide;
  cloche.add(mesh(new THREE.SphereGeometry(.37, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), domeMat));
  const knob = mesh(new THREE.SphereGeometry(.055, 16, 10), silver); knob.position.y = .4; cloche.add(knob);

  // ---------- animation (9 s loop) ----------
  const CYCLE = 9;
  function update(t) {
    const p = t % CYCLE;
    // happy hop at the end of the loop, with squash & stretch
    const hopT = (p - 7.6) / .7, hop = hopT > 0 && hopT < 1 ? Math.sin(hopT * Math.PI) : 0;
    const land = env(p, 8.25, 8.75, .2);
    const breathe = Math.sin(t * 2.2) * .015;
    const sq = breathe - land * .1 + hop * .06;
    shape.scale.set(1 - sq * .6, 1 + sq, ZS * (1 - sq * .6));
    outfit.scale.set(1 - sq * .6, 1 + sq, ZS * (1 - sq * .6));
    body.position.y = .3 + hop * .35;
    legs.forEach((l, i) => { l.position.y = .12 + hop * .3; l.rotation.x = hop * (i ? .3 : -.3); });

    // tilt the head side to side, bow during the reveal
    const bowW = env(p, 4.6, 6.8, .6);
    pivot.rotation.x = bowW * .3;
    body.rotation.z = Math.sin(t * .9) * .04 + env(p, 1.2, 3.8, .5) * .08;

    const reveal = env(p, 5.0, 7.5, .5);
    cloche.position.y = .13 + reveal * .42; cloche.rotation.z = reveal * .55; cloche.position.x = reveal * .17;
    tomato.rotation.y = t * 2; tomato.position.y = .28 + reveal * Math.abs(Math.sin(t * 6)) * .07;

    const wave = env(p, 1.2, 3.8, .5);
    L.arm.rotation.z = -.3 - wave * 2.3 - hop * .5; L.arm.rotation.x = -wave * .2;
    L.hand.rotation.z = wave * Math.sin(t * 11) * .55;
    Rt.arm.rotation.z = .45 + Math.sin(t * 1.3) * .04;

    // blink (and happy closed eyes while hopping)
    const bt = t % 3.7, blink = Math.max(bt < .16 ? 1 - Math.abs(bt - .08) / .08 : 0, hop > .2 ? 1 : 0);
    eyes.forEach(e => { e.scale.y = 1 - blink * .85; });
    smile.scale.setScalar(1 + reveal * .25 + hop * .3);
  }
  update(0);
  return { object: root, update };
}
