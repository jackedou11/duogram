// Jowzi — majordome fluffy animé (three.js r160+)
// Usage :
//   import { createJowziButler } from './jowzi-butler.js';
//   const butler = createJowziButler();   // { object, update(t) }
//   scene.add(butler.object);  ...  butler.update(clock.getElapsedTime());
// Unités : environ 3 de haut, centré en x/z, pieds vers y = -1.6, regarde vers +z.
import * as THREE from 'three';

const C = {
  peachDark:'#EC8365', peachMed:'#FAAA94', peachLight:'#FED5BF',
  yellowDark:'#F5C56C', brown:'#611716', cream:'#FFF1E5', white:'#FFFFFF',
  haze:'#CFCBE7', tomato:'#E8503A', leaf:'#5FA35A', silver:'#D9D6E3',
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

export function createJowziButler(opts = {}) {
  const furShells = opts.furShells ?? 14;
  const root = new THREE.Group(); root.name = 'JowziButler';
  const std = (c, o = {}) => new THREE.MeshStandardMaterial({ color: c, roughness: .7, metalness: 0, ...o });
  const mesh = (g, m, shadow = true) => { const o = new THREE.Mesh(g, m); o.castShadow = shadow; return o; };

  // ---------- body (fluffy egg) ----------
  const R = 1.1, FUR = .16, SY = 1.08, SZ = .95;
  const pivot = new THREE.Group(); pivot.position.y = -1.6; root.add(pivot);       // feet: bow pivot
  const body = new THREE.Group(); body.position.y = R * SY + .12; pivot.add(body);
  const shape = new THREE.Group(); shape.scale.set(1, SY, SZ); body.add(shape); // squash/stretch target

  const sphereGeo = new THREE.SphereGeometry(R, 64, 40);
  shape.add(mesh(sphereGeo, std(C.peachDark, { roughness: 1 })));

  // fur shells: random strand map, thinner towards the tips
  const N = 128, data = new Uint8Array(N * N * 4);
  for (let i = 0; i < N * N; i++) { const v = Math.random() ** .8 * 255; data.set([v, v, v, 255], i * 4); }
  const strands = new THREE.DataTexture(data, N, N);
  strands.wrapS = strands.wrapT = THREE.RepeatWrapping; strands.repeat.set(7, 4);
  strands.magFilter = strands.minFilter = THREE.NearestFilter; strands.needsUpdate = true;
  const furIn = new THREE.Color(C.peachDark).multiplyScalar(.78), furOut = new THREE.Color(C.peachMed);
  const shells = [];
  for (let k = 1; k <= furShells; k++) {
    const f = k / furShells;
    const m = new THREE.MeshStandardMaterial({ color: furIn.clone().lerp(furOut, f ** .9), roughness: 1,
      alphaMap: strands, alphaTest: .08 + .86 * f });
    const s = mesh(sphereGeo, m, false); s.scale.setScalar(1 + f * FUR / R); s.position.y = -f * .02;
    shape.add(s); shells.push(s);
  }

  // fluffy tuft on top of the head
  const tuftMat = std(C.peachMed, { roughness: 1 });
  const tuft = new THREE.Group(); tuft.position.y = (R + FUR * .1) * SY; body.add(tuft);
  [[0, .42, 0, 0], [-.13, .34, .05, .5], [.13, .36, -.03, -.45], [.03, .3, -.13, .12], [-.05, .28, .14, -.15]].forEach(([x, h, z, rz]) => {
    const c = mesh(new THREE.ConeGeometry(.11, h, 10), tuftMat); c.position.set(x, h / 2 - .04, z); c.rotation.set(-.15, 0, rz); tuft.add(c);
  });

  // helper: point on the body surface (theta from top, phi with π/2 = front)
  const surf = (theta, phi, r = R + FUR * .5) => new THREE.Vector3(
    -r * Math.cos(phi) * Math.sin(theta), r * Math.cos(theta) * SY, r * Math.sin(phi) * Math.sin(theta) * SZ);
  const facing = (o, theta, phi) => { // orient +z of o along the outward normal
    const n = new THREE.Vector3(-Math.cos(phi) * Math.sin(theta) / 1, Math.cos(theta) / SY, Math.sin(phi) * Math.sin(theta) / SZ).normalize();
    o.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), n);
  };

  // ---------- tailcoat ----------
  const RJ = R + FUR + .045, GAP = .78;
  const coatMat = std(C.brown, { roughness: .85 });
  const coat = new THREE.Group(); coat.scale.set(1, SY, SZ); body.add(coat);
  coat.add(mesh(new THREE.SphereGeometry(RJ, 64, 32, Math.PI / 2 + GAP / 2, Math.PI * 2 - GAP, Math.PI * .5, Math.PI * .36), coatMat));
  const shirt = mesh(new THREE.SphereGeometry(RJ - .006, 24, 16, Math.PI / 2 - GAP / 2 - .02, GAP + .04, Math.PI * .5, Math.PI * .2), std(C.cream, { roughness: .6 }));
  coat.add(shirt);
  // lapel trim
  for (const sgn of [-1, 1]) {
    const lap = mesh(new THREE.SphereGeometry(RJ + .01, 8, 16, Math.PI / 2 + sgn * (GAP / 2 + .02) - .06, .12, Math.PI * .5, Math.PI * .3), std('#7a2620', { roughness: .8 }));
    coat.add(lap);
  }
  // tails
  for (const sgn of [-1, 1]) {
    const tail = mesh(new THREE.SphereGeometry(1, 24, 16), coatMat);
    tail.scale.set(.26, .5, .06); tail.position.set(sgn * .3, -R * SY * .72, -RJ * SZ * .8);
    tail.rotation.set(-.55, 0, sgn * .15); body.add(tail);
  }
  // buttons
  for (const th of [.66, .74]) for (const sgn of [-1, 1]) {
    const b = mesh(new THREE.SphereGeometry(.045, 12, 8), std(C.yellowDark, { metalness: .6, roughness: .3 }));
    b.position.copy(surf(Math.PI * th, Math.PI / 2 + sgn * (GAP / 2 + .14), RJ + .01)); body.add(b);
  }

  // bow tie
  const bow = new THREE.Group(); bow.position.copy(surf(Math.PI * .5, Math.PI / 2, RJ + .04)); facing(bow, Math.PI * .5, Math.PI / 2); body.add(bow);
  const bowMat = std(C.peachDark, { roughness: .55 });
  for (const sgn of [-1, 1]) { const w = mesh(new THREE.ConeGeometry(.13, .26, 4), bowMat); w.rotation.z = sgn * Math.PI / 2; w.position.x = sgn * .13; w.scale.set(1, 1, .45); bow.add(w); }
  bow.add(mesh(new THREE.SphereGeometry(.065, 12, 10), bowMat));

  // name badge with the Jowzi logo
  const badge = new THREE.Group(); const bTh = Math.PI * .6, bPh = Math.PI / 2 - .78;
  badge.position.copy(surf(bTh, bPh, RJ + .025)); facing(badge, bTh, bPh); badge.rotateZ(-.06); body.add(badge);
  const box = mesh(new THREE.BoxGeometry(.54, .225, .035), std('#F3E0CC', { roughness: .4 })); badge.add(box);
  const cv = document.createElement('canvas'); cv.width = 512; cv.height = 212;
  const ctx = cv.getContext('2d'); ctx.fillStyle = C.cream; ctx.beginPath(); ctx.roundRect(0, 0, 512, 212, 40); ctx.fill();
  const logoTex = new THREE.CanvasTexture(cv); logoTex.colorSpace = THREE.SRGBColorSpace; logoTex.anisotropy = 4;
  const img = new Image();
  img.onload = () => { ctx.drawImage(img, 56, 22, 400, 155); logoTex.needsUpdate = true; };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(LOGO_SVG);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(.52, .215), new THREE.MeshStandardMaterial({ map: logoTex, roughness: .45 }));
  face.position.z = .0185; badge.add(face);

  // ---------- face ----------
  const eyes = [];
  const brownMat = std(C.brown, { roughness: .5 });
  for (const sgn of [-1, 1]) {
    const e = new THREE.Group(); const th = Math.PI * .3, ph = Math.PI / 2 + sgn * .3;
    e.position.copy(surf(th, ph, R + FUR * .35)); facing(e, th, ph); body.add(e);
    const white = mesh(new THREE.SphereGeometry(.235, 32, 20), std(C.white, { roughness: .2 })); white.scale.z = .7; e.add(white);
    const iris = new THREE.Group(); e.add(iris);
    const pup = mesh(new THREE.SphereGeometry(.14, 24, 16), std('#3a0d0b', { roughness: .15 })); pup.scale.z = .5; pup.position.z = .1; iris.add(pup);
    const hl = mesh(new THREE.SphereGeometry(.04, 10, 8), new THREE.MeshBasicMaterial({ color: '#fff' }), false); hl.position.set(.05, .05, .17); iris.add(hl);
    const hl2 = hl.clone(); hl2.scale.setScalar(.5); hl2.position.set(-.04, -.05, .17); iris.add(hl2);
    const brow = mesh(new THREE.CapsuleGeometry(.032, .17, 4, 8), brownMat);
    brow.rotation.z = Math.PI / 2 - sgn * .25; brow.position.set(sgn * .02, .3, .02); e.add(brow);
    eyes.push({ e, iris, brow, sgn });
  }
  // monocle on the right eye (viewer's right)
  const mono = new THREE.Group(); eyes[1].e.add(mono); mono.position.z = .17;
  const gold = std(C.yellowDark, { metalness: .85, roughness: .25 });
  mono.add(mesh(new THREE.TorusGeometry(.25, .022, 10, 40), gold));
  const glass = new THREE.Mesh(new THREE.CircleGeometry(.24, 32), new THREE.MeshStandardMaterial({ color: '#fff', transparent: true, opacity: .14, roughness: 0 }));
  mono.add(glass);
  const chain = mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
    new THREE.Vector3(.2, -.15, 0), new THREE.Vector3(.33, -.4, -.08), new THREE.Vector3(.38, -.7, -.2), new THREE.Vector3(.3, -.95, -.25)]), 24, .01, 6), gold);
  mono.add(chain);

  // nose
  const nose = mesh(new THREE.SphereGeometry(.1, 20, 14), std('#d4664c', { roughness: .4 }));
  nose.position.copy(surf(Math.PI * .385, Math.PI / 2, R + FUR * .55)); nose.scale.set(1.2, .9, .9); body.add(nose);

  // curled moustache
  const stache = new THREE.Group(); const sTh = Math.PI * .425;
  stache.position.copy(surf(sTh, Math.PI / 2, R + FUR * .55)); facing(stache, sTh, Math.PI / 2); body.add(stache);
  const sPts = [[.0, .02, .03], [.16, -.05, .02], [.32, -.06, -.04], [.47, .04, -.12], [.48, .19, -.17], [.38, .23, -.17], [.34, .13, -.15]];
  for (const sgn of [-1, 1]) {
    const crv = new THREE.CatmullRomCurve3(sPts.map(([x, y, z]) => new THREE.Vector3(sgn * x, y, z)));
    const tube = new THREE.TubeGeometry(crv, 48, 1, 10);
    // taper: thick near the nose, thin at the curl
    const pos = tube.attributes.position, tmp = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      const u = Math.floor(i / 11) / 48; crv.getPointAt(Math.min(1, u), c);
      tmp.fromBufferAttribute(pos, i).sub(c).multiplyScalar(.11 * (1 - u * .75) * (u < .06 ? .55 + u * 7.5 : 1)).add(c); pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
    }
    tube.computeVertexNormals();
    stache.add(mesh(tube, brownMat));
  }
  // smile
  const smile = mesh(new THREE.TorusGeometry(.11, .022, 8, 24, Math.PI * .9), brownMat);
  smile.position.copy(surf(Math.PI * .47, Math.PI / 2, R + FUR * .45)); smile.rotation.set(.35, 0, Math.PI + Math.PI * .05); body.add(smile);
  // cheeks
  for (const sgn of [-1, 1]) {
    const ch = mesh(new THREE.SphereGeometry(.12, 16, 10), std('#F08C7C', { roughness: 1, transparent: true, opacity: .75 }), false);
    const th = Math.PI * .41, ph = Math.PI / 2 + sgn * .55; ch.position.copy(surf(th, ph, R + FUR * .62)); facing(ch, th, ph); ch.scale.z = .3; body.add(ch);
  }

  // ---------- arms ----------
  const glove = std(C.white, { roughness: .55 });
  const makeArm = (sgn) => {
    const sh = new THREE.Group(); sh.position.copy(surf(Math.PI * .56, sgn > 0 ? Math.PI : 0, RJ - .05)); body.add(sh);
    const arm = new THREE.Group(); sh.add(arm);
    const sleeve = mesh(new THREE.CapsuleGeometry(.16, .42, 6, 14), coatMat); sleeve.position.y = -.3; arm.add(sleeve);
    const cuff = mesh(new THREE.TorusGeometry(.15, .045, 8, 20), std(C.cream)); cuff.rotation.x = Math.PI / 2; cuff.position.y = -.56; arm.add(cuff);
    const hand = new THREE.Group(); hand.position.y = -.68; arm.add(hand);
    const palm = mesh(new THREE.SphereGeometry(.17, 20, 14), glove); palm.scale.set(1, 1.05, .8); hand.add(palm);
    const thumb = mesh(new THREE.CapsuleGeometry(.05, .08, 4, 8), glove); thumb.position.set(-sgn * .13, .04, .06); thumb.rotation.z = sgn * .9; hand.add(thumb);
    return { sh, arm, hand };
  };
  const L = makeArm(-1), Rt = makeArm(1);
  L.arm.rotation.z = -.35;                                  // resting left arm
  Rt.arm.rotation.set(-1.25, 0, .55);                       // tray arm, forearm forward

  // tray + cloche + surprise tomato
  const tray = new THREE.Group(); tray.position.set(.05, -.18, 0); tray.rotation.set(1.25, 0, -.4); Rt.hand.add(tray);
  const silver = std('#E9E6F0', { metalness: .45, roughness: .22 });
  const plate = mesh(new THREE.CylinderGeometry(.5, .45, .04, 40), silver); plate.position.y = .12; tray.add(plate);
  const rimT = mesh(new THREE.TorusGeometry(.49, .018, 8, 40), silver); rimT.rotation.x = Math.PI / 2; rimT.position.y = .14; tray.add(rimT);
  const tomato = new THREE.Group(); tomato.position.y = .3; tray.add(tomato);
  const tb = mesh(new THREE.SphereGeometry(.17, 24, 16), std(C.tomato, { roughness: .3 })); tb.scale.y = .85; tomato.add(tb);
  for (let i = 0; i < 5; i++) { const lf = mesh(new THREE.ConeGeometry(.04, .14, 6), std(C.leaf)); const a = i / 5 * Math.PI * 2;
    lf.position.set(Math.cos(a) * .06, .14, Math.sin(a) * .06); lf.rotation.set(Math.sin(a) * 1.2, 0, -Math.cos(a) * 1.2); tomato.add(lf); }
  const cloche = new THREE.Group(); cloche.position.y = .14; tray.add(cloche);
  const dome = mesh(new THREE.SphereGeometry(.4, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), silver); dome.material = silver.clone(); dome.material.side = THREE.DoubleSide; cloche.add(dome);
  const knob = mesh(new THREE.SphereGeometry(.06, 16, 10), silver); knob.position.y = .43; cloche.add(knob);

  // shoes
  for (const sgn of [-1, 1]) {
    const shoe = mesh(new THREE.SphereGeometry(.24, 24, 14), std('#3a0d0b', { roughness: .25, metalness: .1 }));
    shoe.scale.set(1, .55, 1.5); shoe.position.set(sgn * .42, .1, .18); pivot.add(shoe);
  }

  // ---------- animation ----------
  const CYCLE = 9;
  function update(t) {
    const p = t % CYCLE;
    const breathe = Math.sin(t * 2.2);
    shape.scale.set(1 + breathe * .018, SY * (1 - breathe * .025), SZ * (1 + breathe * .018));
    body.position.y = R * SY + .12 + Math.abs(Math.sin(t * 2.2)) * .03;

    // polite bow + cloche reveal
    const bowW = env(p, 4.6, 6.8, .6);
    pivot.rotation.x = bowW * .32;
    const reveal = env(p, 5.0, 7.6, .5);
    cloche.position.y = .14 + reveal * .45; cloche.rotation.z = reveal * .55; cloche.position.x = reveal * .18;
    tomato.rotation.y = t * 2; tomato.position.y = .3 + reveal * Math.abs(Math.sin(t * 6)) * .08;

    // wave hello
    const wave = env(p, 1.2, 3.8, .5);
    L.arm.rotation.z = -.35 - wave * 2.35;
    L.arm.rotation.x = -wave * .2;
    L.hand.rotation.z = wave * Math.sin(t * 11) * .55;

    // tray arm sways a bit
    Rt.arm.rotation.z = .55 + Math.sin(t * 1.3) * .04;

    // eyes: blink, look around, eyebrow raise (monocle side) during the reveal
    const bt = t % 3.7, blink = bt < .16 ? 1 - Math.abs(bt - .08) / .08 : 0;
    const look = new THREE.Vector2(Math.sin(t * .7) * .04, Math.sin(t * .45) * .025);
    if (wave > .1) look.set(-.05, .02);
    if (reveal > .1) look.set(.04, -.06);                     // looks at the tray
    for (const { e, iris, brow, sgn } of eyes) {
      e.scale.y = 1 - blink * .9;
      iris.position.set(look.x, look.y, 0);
      const raise = (sgn > 0 ? reveal : wave * .6) * .08;
      brow.position.y = .3 + raise; brow.rotation.z = Math.PI / 2 - sgn * (.25 + raise * 2);
    }
    mono.rotation.z = Math.sin(t * 1.7) * .05;

    // moustache wiggle after the reveal, + tiny idle twitch
    const wig = env(p, 7.4, 8.8, .2);
    stache.rotation.z = Math.sin(t * 28) * .12 * wig + Math.sin(t * 3) * .015;
    stache.scale.y = 1 + Math.sin(t * 28) * .1 * wig;

    tuft.rotation.z = Math.sin(t * 2.4) * .12; tuft.rotation.x = -bowW * .2;
    // fur breathing in the wind
    shells.forEach((s, i) => { s.position.x = Math.sin(t * 1.6 + i * .15) * .006 * i / shells.length; });
  }
  update(0);
  return { object: root, update };
}
