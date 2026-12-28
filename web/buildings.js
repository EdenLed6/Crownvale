// One unit equals one tile of masonry. All pivots sit on the ground.
var makeBuilding = (() => {
  const { PI, cos, sin, atan2, hypot } = Math;
  const wood = 0x75402a, oak = 0xb16a35, pine = 0xe7a752, beam = 0x4f2a26;
  const ash = 0x76717a, shadow = 0x383144, mortar = 0xb6977d, limestone = 0xf5d9a3;
  const chalk = 0xffebc7, cream = 0xffdf95, gold = 0xffb32d, light = 0xffde60;
  const claret = 0x9c2330, red = 0xdc2929, vermilion = 0xff4a2c;
  const blue = 0x277b9a, deep = 0x214863, jade = 0x2c9183;
  const paints = [null, [0x114453, 0x05978e, 0x2dd5ba], [0x7f162d, 0xb8092b, 0xfa3348], [0x41225f, 0x803ca5, 0xbc61de]];
  let roofPaint;
  const materials = new Map(), cylinders = new Map();
  const cube = new THREE.BoxGeometry(), rock = new THREE.DodecahedronGeometry();

  function group(parent, x = 0, y = 0, z = 0, turn = 0) {
    const g = new THREE.Group();
    g.position.set(x, y, z);
    g.rotation.y = turn;
    parent.add(g);
    return g;
  }

  function piece(parent, geometry, color, x, y, z, w = 1, h = 1, d = 1) {
    if (!materials.has(color)) materials.set(color, new THREE.MeshLambertMaterial({ color, flatShading: true }));
    const mesh = new THREE.Mesh(geometry, materials.get(color));
    mesh.position.set(x, y, z);
    mesh.scale.set(w, h, d);
    mesh.castShadow = mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  }

  function box(g, c, x, y, z, w, h, d, lean = 0) {
    const mesh = piece(g, cube, c, x, y, z, w, h, d);
    mesh.rotation.z = lean;
    return mesh;
  }

  // Low-poly tapered solids, aligned to present a flat facet to the front.
  function drum(g, c, x, y, z, radius, height, taper = 1, sides = 12) {
    const key = sides + '/' + taper;
    if (!cylinders.has(key)) {
      const geo = new THREE.CylinderGeometry(taper, 1, 1, sides, 1, false, PI / sides).toNonIndexed();
      geo.computeVertexNormals();
      cylinders.set(key, geo);
    }
    return piece(g, cylinders.get(key), c, x, y, z, radius, height, radius);
  }

  function beamXY(g, c, z, x1, y1, x2, y2, w, d = w) {
    box(g, c, (x1 + x2) / 2, (y1 + y2) / 2, z, w, hypot(x2 - x1, y2 - y1), d, atan2(x1 - x2, y2 - y1));
  }

  // Bevel-free prism with a counterclockwise front silhouette.
  function prism(g, c, z, depth, points) {
    const shape = new THREE.Shape(points.map(([x, y]) => new THREE.Vector2(x, y)));
    const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: false, steps: 1 });
    return piece(g, geo, c, 0, 0, z - depth / 2);
  }

  function arch(g, c, x, y, z, width, height, depth) {
    const r = width / 2;
    const points = [[x - r, y], [x + r, y]];
    for (let i = 0; i <= 6; i++) {
      const a = PI * i / 6;
      points.push([x + r * cos(a), y + height - r + r * sin(a)]);
    }
    prism(g, c, z, depth, points);
  }

  function pennant(parent, x, y, z, size = 1, color = red) {
    const pole = group(parent, x, y, z);
    pole.scale.setScalar(size);
    drum(pole, wood, 0, .35, 0, .034, .74, 1, 6);
    piece(pole, rock, gold, 0, .76, 0, .083, .106, .083);
    const flag = group(pole);
    flag.userData.motion = 'flag';
    prism(flag, color, 0, .031, [[0, .27], [.36, .32], [.9, .21], [.71, .43], [.98, .56], [.45, .66], [0, .63]]);
    box(flag, gold, .25, .48, .025, .15, .15, .022, PI / 4);
  }

  function banner(parent, x, y, z, size, color = red) {
    const g = group(parent, x, y, z);
    g.scale.setScalar(size);
    prism(g, color, 0, .042, [[-.28, -.74], [0, -1], [.28, -.74], [.28, 0], [-.28, 0]]);
    box(g, gold, 0, 0, 0, .74, .075, .089);
    box(g, light, 0, -.42, .029, .235, .235, .032, PI / 4);
    box(g, claret, 0, -.42, .053, .104, .104, .02, PI / 4);
  }

  function cone(g, x, base, z, r, h, gilded, palette = [claret, red, vermilion]) {
    const [eave, lower, upper] = roofPaint || palette;
    const spire = group(g, x, base, z);
    spire.scale.set(r, h, r);
    drum(spire, eave, 0, .015, 0, 1, .07, 1);
    drum(spire, lower, 0, .22, 0, 1.01, .35, .568);
    drum(spire, eave, 0, .41, 0, .63, .053, .96);
    drum(spire, upper, 0, .68, 0, .6, .5, .116);
    drum(spire, gold, 0, .948, 0, .116, .18, 0, 8);
    if (gilded) {
      drum(spire, gold, 0, .053, 0, 1.026, .051, .98);
      drum(spire, gold, 0, .43, 0, .634, .053, .95);
    }
    piece(g, rock, light, x, base + h, z, .082, .108, .082);
  }

  function slit(parent, x, y, z, width, height) {
    arch(parent, mortar, x, y, z, width, height, .04);
    arch(parent, shadow, x, y, z + .025, width * .7, height * .9, .033);
    box(parent, gold, x, y + height * .26, z + .05, width * .24, height * .42, .018);
    box(parent, chalk, x, y, z + .028, width * 1.22, .056, .12);
  }

  function roundTower(root, x, z, r, h, roof, lvl, flag = false) {
    const g = group(root, x, 0, z);
    drum(g, limestone, 0, h / 2, 0, r, h);
    drum(g, ash, 0, .105, 0, r * 1.15, .21);
    drum(g, mortar, 0, .29, 0, r * 1.12, .18, .90);
    drum(g, mortar, 0, h - .31, 0, r, .2, 1.16);
    drum(g, chalk, 0, h - .165, 0, r * 1.16, .135);
    drum(g, lvl > 1 ? gold : mortar, 0, h - .071, 0, r * 1.18, .072);
    for (let k = -1; k <= 2; k++) {
      const face = group(g, 0, 0, 0, k * PI / 3);
      slit(face, 0, h - .985, .967 * r, r * .41, .52);
      if (h > 2.5) slit(face, 0, h - 1.91, .967 * r, r * .37, .48);
      if (k !== 0) box(face, mortar, .06, .54 + (k + 1) * .1, .963 * r, .17, .082, .025);
    }
    if (roof) {
      cone(g, 0, h - .075, 0, r * 1.36, roof, lvl === 3);
      if (flag) pennant(g, 0, h + roof - .095, 0, r);
    } else {
      drum(g, ash, 0, h - .035, 0, r * 1.03, .046);
      for (let k = 0; k < 8; k++) {
        const face = group(g, 0, h + .075, 0, k * PI / 4);
        box(face, chalk, 0, 0, r, .26, .275, .18);
      }
    }
  }

  function crenels(g, x, y, z, width, n) {
    box(g, mortar, x, y - .16, z, width, .085, .43);
    box(g, chalk, x, y - .068, z, width + .05, .123, .47);
    for (let i = 0; i < n; i++) {
      box(g, limestone, x + (i - (n - 1) / 2) * width / n, y + .103, z, width / n * .59, .225, .39);
    }
  }

  function gate(g, lvl) {
    box(g, limestone, 0, .925, 1.27, 2.36, 1.85, .95);
    box(g, mortar, 0, .18, 1.75, 2.44, .36, .15);
    arch(g, mortar, 0, .055, 1.827, 1.48, 1.6, .17);
    arch(g, chalk, 0, .05, 1.889, 1.38, 1.54, .07);
    arch(g, shadow, 0, .045, 1.926, 1.13, 1.41, .043);
    arch(g, wood, 0, .055, 1.951, .96, 1.27, .026);
    for (let i = -2; i <= 2; i++) box(g, beam, i * .16, .61, 1.976, .023, 1.06, .038);
    for (const s of [-1, 1]) {
      box(g, chalk, s * 1.116, .96, 1.771, .18, 1.84, .147);
      banner(g, s * .896, 1.604, 1.842, .628);
      for (const y of [.365, .93]) box(g, shadow, s * .287, y, 2, .39, .083, .052);
      piece(g, rock, gold, s * .107, .65, 2.024, .069, .079, .05);
    }
    box(g, gold, 0, 1.49, 1.993, .221, .221, .12, PI / 4);
    box(g, ash, 0, .05, 1.962, 1.69, .1, .344);
    if (lvl === 3) {
      box(g, gold, 0, 1.82, 1.27, 2.44, .099, 1.1);
      gable(g, 0, 1.96, 1.28, 2.52, .62, 1.23, [claret, red]);
      banner(g, 0, 2.42, 1.94, .65);
    } else crenels(g, 0, 1.89, 1.615, 2.42, 6);
  }

  function keep(g, lvl) {
    const rise = (lvl - 1) * .19;
    box(g, ash, 0, .12, -.016, 4.53, .24, 3.58);
    box(g, limestone, 0, 1.079, -.325, 3.18, 2.158, 2.3);
    gable(g, 0, 2.16, -.325, 3.51, .664, 2.56, [claret, red]);
    box(g, claret, 0, 2.37, .798, .37, .37, .09, PI / 4);
    box(g, gold, 0, 2.37, .851, .21, .21, .051, PI / 4);
    roundTower(g, .01, -.719, .804, 3.655 + rise, 1.61, lvl, true);
    for (const s of [-1, 1]) {
      const side = group(g, s * 2, 0, 0, s * PI / 2);
      box(side, limestone, 0, .675, 0, 2.65, 1.35, .36);
      box(side, mortar, 0, .235, 0, 2.76, .47, .45);
      crenels(side, 0, 1.38, 0, 2.75, 6);
      banner(side, 0, 1.119, .21, .628);
      box(g, limestone, s * 1.433, .705, 1.33, .86, 1.41, .414);
      crenels(g, s * 1.453, 1.42, 1.33, .858, 2);
      roundTower(g, s * 1.807, -1.243, .634, 2.764 + rise, 1.215, lvl, s > 0 || lvl > 1);
      roundTower(g, s * 1.928, 1.333, .565, 1.79 + rise, lvl > 1 ? .96 : 0, lvl);
      if (lvl > 1) banner(g, s * 1.928, .935, 1.916, .508);
    }
    gate(g, lvl);
  }

  function gable(g, x, base, z, w, h, d, [edge, tiles]) {
    if (roofPaint) [edge, tiles] = roofPaint;
    const roof = group(g, x, base, z);
    prism(roof, cream, 0, d * .855, [[-w * .45, -.104], [w * .45, -.104], [0, h - .032]]);
    for (const s of [-1, 1]) {
      beamXY(roof, edge, 0, s * w / 2, 0, 0, h, .175, d);
      for (let i = 0; i < 3; i++) {
        const t = i / 3;
        beamXY(roof, tiles, 0, s * (w * (.52 - t / 2)), h * t + .08, s * w * (1 - t - 1 / 3) / 2, h * (t + 1 / 3) + .065, .112, d - .045);
      }
    }
    box(roof, edge, 0, h + .091, 0, .166, .151, d + .054);
  }

  function barrel(g, x, z, size = 1) {
    const b = group(g, x, 0, z);
    b.scale.setScalar(size);
    drum(b, oak, 0, .29, 0, .228, .58, 1, 8);
    for (const y of [.128, .48]) drum(b, shadow, 0, y, 0, .237, .065, 1, 8);
    drum(b, pine, 0, .586, 0, .192, .029, 1, 8);
  }

  function fence(g, x, z, w, angle = 0) {
    const rail = group(g, x, 0, z, angle);
    for (const y of [.117, .341]) box(rail, oak, 0, y, 0, w, .096, .071);
    for (const s of [-1, 0, 1]) {
      box(rail, wood, s * w / 2, .235, .023, .103, .47, .103);
      box(rail, pine, s * w / 2, .464, .023, .116, .062, .121);
    }
  }

  function farm(g, lvl) {
    const mill = group(g, 0, 0, -.307);
    drum(mill, chalk, 0, .994, 0, .832, 1.986, .664);
    drum(mill, mortar, 0, .195, 0, .85, .39, .958);
    drum(mill, wood, 0, 1.172, 0, .729, .139, .97);
    drum(mill, oak, 0, 2, 0, .69, .246);
    for (let k = 1; k < 6; k++) {
      const face = group(mill, 0, 0, 0, k * PI / 3);
      box(face, wood, 0, 1.544, .587, .096, .708, .113).rotation.x = -.131;
      box(face, deep, 0, .825, .67, .225, .337, .093);
      box(face, gold, 0, .83, .72, .086, .235, .023);
    }
    arch(mill, wood, 0, 0, .736, .553, .838, .172);
    arch(mill, blue, 0, 0, .836, .431, .765, .074);
    cone(mill, 0, 2.08, 0, .807, .909, lvl >= 2, [deep, blue, jade]);
    if (lvl === 3) pennant(mill, 0, 2.974, 0, .698);
    const heads = group(g);
    heads.userData.motion='grain';
    const sails = group(mill, 0, 1.891, .932);
    sails.userData.motion = 'windmill';
    for (let k = 0; k < 4; k++) {
      const arm = group(sails);
      arm.rotation.z = k * PI / 2 + .572;
      box(arm, wood, 0, .733, 0, .091, 1.444, .106);
      prism(arm, 0xfff3ce, 0, .043, [[.013, .413], [.183, .413], [.407, 1.404], [.014, 1.404]]);
      for (let j = 0; j < 4; j++) {
        const w = .223 + j * .067;
        box(arm, oak, w / 2, .491 + j * .304, .026, w, .046, .057);
      }
    }
    drum(sails, wood, 0, 0, -.111, .181, .541, 1, 8).rotation.x = PI / 2;
    piece(sails, rock, gold, 0, 0, .176, .161, .161, .121);
    for (const s of [-1, 1]) {
      box(g, oak, s * 1.097, .041, .107, .868, .082, 2.542);
      for (let i = 0; i < 3; i++) {
        const field = group(g, s * (1.378 - i * .279), 0, .124);
        for (let j = 0; j < 7; j++) {
          const h = .37 + ((i + 2 * j) % 3) * .06;
          box(field, [gold, 0xe39129, light][i], 0, h / 2, j * .339 - 1.042, .245, h, .321);
          const growing = lvl === 1 && i === 2 || lvl === 2 && i === 0;
          drum(heads, growing ? 0xc4da51 : [light, gold, cream][i], field.position.x, h + .05, j * .339 - .918, .144, growing ? .167 : .234, .121, 4);
        }
      }
      if (lvl >= 2) fence(g, s * 1.082, 1.436, .763);
    }
    barrel(g, -.497, .941, .788);
  }

  function chimney(g, x, z, h) {
    box(g, ash, x, h / 2, z, .456, h, .417);
    box(g, mortar, x, h - .201, z, .511, .136, .459);
    box(g, limestone, x, h - .04, z, .581, .174, .5);
    box(g, shadow, x, h + .059, z, .433, .05, .354).userData.vent=true;
  }

  function house(g, lvl, variant = 0) {
    const h = 1.476 + .219 * (lvl - 1);
    const lodge = group(g, -.122, 0, -.289);
    box(lodge, [cream,chalk,0xf6c6a3,0xe2cb8e][variant], 0, h / 2, 0, 2.018, h, 1.71);
    box(lodge, mortar, 0, .179, 0, 2.148, .358, 1.821);
    for (const y of [.361, h - .187]) box(lodge, wood, 0, y, 0, 2.117, .118, 1.836);
    for (const s of [-1, 1]) {
      for (const x of [-.969, 0, .969]) box(lodge, wood, x, h / 2, .844 * s, .149, h, .168);
      box(lodge, wood, 1.019 * s, .84, 0, .08, .69, .768);
      for (const z of [-.164, .164]) box(lodge, gold, 1.065 * s, .843, z, .053, .5, .24);
      beamXY(lodge, wood, .894, 0, h - .159, s * .525, h + .46, .086);
    }
    box(lodge, wood, 0, h + .378, .889, .135, 1.165, .094);
    gable(lodge, 0, h, 0, 2.421, [.926,1.064,.764,.887][variant], 2.105, [[0x813e2a,0xe46933],[deep,0x377ba2],[0x523353,0x943d78],[0x6e422c,0xb58b35]][variant]);
    chimney(lodge, -.725, -.445, h + .886);
    arch(lodge, beam, -.47, .102, .913, .693, 1.165, .096);
    arch(lodge, [jade,claret,0x2e527c,0x4b7535][variant], -.47, .114, .975, .547, 1.073, .054);
    piece(lodge, rock, gold, -.297, .61, 1.029, .069, .069, .049);
    box(lodge, ash, -.47, .083, 1.069, .92, .166, .573);
    box(lodge, beam, .48, .873, .885, .577, .65, .081);
    for (const x of [.368, .592]) box(lodge, light, x, .875, .947, .151, .465, .045);
    box(lodge, oak, .48, .545, .955, .717, .126, .22);
    if(variant===1){
      // Bakehouse with a round stone oven, warm opening and a rack of loaves.
      const oven=group(g,.673,0,1.006);
      drum(oven,mortar,0,.297,0,.492,.512,1,8);
      drum(oven,0xb35d3a,0,.681,0,.497,.377,.642,8);
      drum(oven,limestone,0,.898,0,.318,.114,.726,8);
      arch(oven,beam,0,.267,.48,.623,.397,.053);
      box(oven,vermilion,0,.351,.501,.466,.086,.067);
      for(const d of [-1,1])piece(oven,rock,light,d*.097,.425,.512,.077,.127,.043);
      barrel(g,-1.277,.952,.744);
      for(let k=0;k<3;k++)piece(g,rock,pine,-1.411+.131*k,.776,.96,.092,.133,.24);
    }else if(variant===2){
      // The dye house dries wool beneath a striped lean-to.
      for(const d of [-1,1])box(g,wood,.653+d*.579,.69,1.324,.089,1.38,.094);
      for(let i=0;i<6;i++){
        const tint=i%2?chalk:0xbe3861;
        box(g,tint,.103+.217*i,1.392,1.012,.217,.079,.861).rotation.x=.273;
        box(g,tint,.103+.217*i,1.238,1.404,.219,.154,.045);
        drum(g,[jade,blue,0x79449c,0xd0541c,jade,gold][i],.114+.204*i,.428,1.089,.101,.25+.061*(i%3),1,7);
      }
      box(g,wood,.659,.184,1.101,1.161,.323,.44);
      box(g,pine,-1.261,.376,.929,.344,.685,.613);
      box(g,blue,-1.27,.546,1.235,.291,.147,.045);
    }else if(variant===3){
      // Straw skeps and the dark openings of a village apiary.
      for(const x of [.263,.953]){
        drum(g,wood,x,.204,1.031,.332,.294,1,8);
        for(let k=0;k<4;k++)drum(g,k%2?pine:0xefbe4e,x,.423+.133*k,1.031,.298-.037*k,.134,.921,9);
        box(g,beam,x,.472,1.319,.169,.096,.056);
        piece(g,rock,light,x,.937,1.036,.135,.089,.133);
      }
      for(const k of [-1,0,1])piece(g,rock,0x5f8c3b,-1.242,.257,1.046+k*.272,.186,.261,.206);
    }else{
      box(g,wood,.722,.128,1.076,1.401,.256,.47);
      for(let i=0;i<6;i++){
        const x=.159+i*.224;
        piece(g,rock,0x549035,x,.313,1.089,.217,.198,.225);
        piece(g,rock,i%2?red:light,x,.49,1.106,.102,.106,.107);
      }
      barrel(g,-1.287,.937);
    }
    if (lvl > 1) {
      fence(g, 1.368, -.245, 1.913, PI / 2);
      box(lodge, blue, -.459, h - .246, 1.16, .942, .108, .675).rotation.x = .337;
      for (const x of [-.868, -.056]) box(lodge, oak, x, h / 2 - .173, 1.42, .089, h - .346, .089);
    }
    if (lvl === 3) pennant(lodge, 0, h + 1.055, -.7, .688, blue);
  }

  function market(g, lvl) {
    function stand(x, z, w, h, color, fruit) {
      if (roofPaint) color = roofPaint[1];
      const stall = group(g, x, 0, z);
      box(stall, wood, 0, .147, 0, w, .294, 1.409);
      for (const s of [-1, 1]) {
        box(stall, oak, s * (w / 2 - .132), h / 2, -.567, .139, h, .139);
        box(stall, oak, s * (w / 2 - .132), h / 2 - .15, .58, .119, h - .30, .119);
      }
      for (let j = 0; j < 5; j++) {
        const c = j % 2 ? chalk : color;
        const dx = w * (j - 2) / 5;
        box(stall, c, dx, h - .19, .197, w / 5, .122, 1.324).rotation.x = .39;
        box(stall, c, dx, h - .129, -.626, w / 5, .119, .611).rotation.x = -.643;
        box(stall, c, dx, h - .539, .787, w / 5, .248, .105);
        prism(stall, c, .789, .102, [[dx - w / 10, h - .648], [dx, h - .756], [dx + w / 10, h - .648]]);
      }
      box(stall, beam, 0, h + .081, -.401, w, .113, .116);
      box(stall, oak, 0, .411, .578, w, .653, .468);
      box(stall, pine, 0, .713, .59, w + .036, .134, .572);
      for (let j = 0; j < 5; j++) {
        const dx = w * (j - 2) / 5;
        piece(stall, rock, fruit[j % 2], dx, .843, .693, .143, .135, .143);
        piece(stall, rock, fruit[j % 2], dx, .942, .517, .135, .135, .135);
      }
      if (lvl > 1) banner(stall, 0, .694, .855, .512, color);
    }
    stand(-.666, .203, 1.698, 2.227, red, [0x83be38, gold]);
    stand(.871, -.431, 1.335, 1.989, blue, [vermilion, 0x8e5191]);
    pennant(g, -.594, 2.354, -.193, lvl === 3 ? 1.23 : .678, lvl === 3 ? gold : red);
    barrel(g, 1.187, .767);
    barrel(g, .715, 1.135, .844);
    if (lvl > 1) pennant(g, .585, 2.108, -.815, .634, blue);
    if (lvl === 3) {
      drum(g, gold, -.609, 2.355, .19, .368, .099, 1, 10).rotation.x = PI / 2;
      box(g, claret, -.609, 2.362, .255, .315, .315, .081, PI / 4);
    }
  }

  function forge(g, lvl) {
    const smithy = group(g, -.225, 0, -.366);
    box(smithy, ash, 0, .738, 0, 2.143, 1.476, 1.765);
    box(smithy, mortar, 0, .162, 0, 2.236, .324, 1.867);
    gable(smithy, 0, 1.536, 0, 2.446, .761, 2.104, [shadow, deep]);
    chimney(g, .686, -.566, 2.898 + lvl * .165);
    if (lvl === 3) chimney(g, .642, .062, 2.783);
    box(smithy, beam, 0, 1.463, .882, 2.283, .175, .185);
    for (const s of [-1, 1]) {
      box(smithy, wood, s * .956, .73, .923, .192, 1.46, .205);
      box(smithy, claret, s * .956, 1.171, .943, .243, .218, .241);
      box(smithy, gold, s * .956, 1.183, .953, .251, .061, .251);
    }
    arch(smithy, mortar, 0, .141, .987, 1.474, 1.196, .211);
    arch(smithy, shadow, 0, .178, 1.104, 1.181, .974, .079);
    box(smithy, ash, 0, .154, 1.123, 1.529, .308, .62);
    box(smithy, vermilion, 0, .352, 1.161, 1.144, .098, .281);
    for (let i = -2; i <= 2; i++) {
      const x = i * .198, h = .737 + .187 * cos(i * 3);
      prism(smithy, gold, 1.175, .063, [[x - .159, .389], [x + .159, .389], [x + .086, h]]);
      drum(smithy, light, x, .499, 1.241, .125, .247, 0, 5);
    }
    const sign = group(smithy, 0, 1.845, .941);
    for (const s of [-1, 1]) {
      const axe = group(sign, 0, 0, s * .026);
      axe.rotation.z = s * .826;
      box(axe, wood, 0, 0, 0, .109, .866, .081);
      box(axe, shadow, 0, .288, 0, .394, .182, .128);
    }
    const anvil = group(g, .94, 0, .938, -.469);
    drum(anvil, wood, 0, .166, 0, .324, .332, .772, 8);
    prism(anvil, shadow, 0, .332, [[-.262,.32],[.231,.32],[.102,.56],[.388,.783],[-.547,.783],[-.308,.616],[-.156,.596]]);
    box(anvil, ash, -.088, .799, 0, .916, .066, .366);
    // The striker pivots from the side of the iron bed.
    if(lvl>=2){
      box(g,wood,1.338,.498,1.147,.168,.996,.18);
      box(g,gold,1.338,.927,1.147,.205,.101,.22);
      box(g,vermilion,.859,.861,.923,.452,.066,.131);
      const striker=group(g,1.338,.992,1.133);
      striker.userData.motion='hammer';
      box(striker,oak,-.233,0,-.072,.628,.069,.078).rotation.y=-.338;
      box(striker,shadow,-.54,0,-.184,.214,.204,.226);
      box(striker,ash,-.54,-.081,-.184,.226,.061,.236);
    }
    barrel(g, -1.239, 1.173, .944);
    if (lvl > 1) {
      banner(g, 1.138, 1.288, .536, .796);
      box(g, wood, 1.138, .677, .456, .154, 1.354, .134);
      box(g, oak, .892, 1.379, .456, .732, .142, .14);
    }
  }

  function wheel(g, x, y, z, r) {
    const hub = group(g, x, y, z);
    hub.scale.setScalar(r);
    drum(hub, wood, 0, 0, 0, 1, .276, 1).rotation.x = PI / 2;
    drum(hub, beam, 0, 0, .147, .826, .072, 1).rotation.x = PI / 2;
    for (let j = 0; j < 4; j++) box(hub, pine, 0, 0, .199, .116, 1.702, .117, j * PI / 4);
    drum(hub, shadow, 0, 0, .242, .264, .139, 1, 8).rotation.x = PI / 2;
  }

  function log(g, x, y, z, length) {
    drum(g, wood, x, y, z, .181, length, 1, 8).rotation.x = PI / 2;
    const end = z + length / 2;
    drum(g, pine, x, y, end, .151, .021, 1, 8).rotation.x = PI / 2;
    drum(g, oak, x, y, end + .018, .064, .021, 1, 8).rotation.x = PI / 2;
  }

  function mill(g, lvl) {
    const shed = group(g, -.235, 0, -.46);
    const h = 1.562 + lvl * .123;
    box(shed, mortar, 0, .142, 0, 2.369, .284, 1.706);
    box(shed, wood, 0, .286, 0, 2.39, .128, 1.804);
    for (const s of [-1, 1]) {
      for (const x of [-1, 1]) box(shed, oak, x, h / 2, s * .711, .183, h, .194);
      beamXY(shed, wood, .731, s, h - .72, s * .354, h, .14);
      box(shed, wood, 0, h - .072, .755 * s, 2.332, .217, .242);
    }
    for (let i = 0; i < 4; i++) box(shed, oak, 0, .528 + .281 * i, -.768, 2.29, .232, .153);
    gable(shed, 0, h, 0, 2.454, .611, 1.991, [deep, jade]);
    const flywheel=group(shed,0,1.024,.618);
    flywheel.userData.motion='flywheel';
    wheel(flywheel,0,0,0,.576);
    log(shed, .696, .547, .506, 1.996);
    const stack = group(g, -.86, 0, .842, -.172);
    for (let row = 0; row < 2 + (lvl > 1); row++) {
      for (let i = 0; i < 3 - row; i++) log(stack, (i - 1 + row * .5) * .372, .194 + row * .334, 0, 1.113 + .098 * (i % 2));
    }
    for (let j = 0; j < 4; j++) box(g, j % 2 ? oak : pine, 1.248, .098 + .179 * j, -.188, .485, .173, 2.34 - j * .136);
    box(g, wood, .032, .232, .991, .344, .464, .323);
    box(g, pine, .032, .484, .991, 1.036, .095, .436);
    box(g, wood, .115, .821, .991, .067, .772, .091, -.684);
    box(g, shadow, -.05, .642, .991, .307, .263, .119, -.551);
    if (lvl > 1) banner(shed, 0, h + .43, .937, .576, blue);
    if (lvl === 3) pennant(shed, 0, h + .745, -.584, .796);
  }

  function quarry(g, lvl) {
    // A canvas shelter gives the quarry a paintable roof without hiding the crane.
    for (const z of [-.142, .857]) {
      box(g, wood, -1.394, .901, z, .093, 1.802, .092);
      box(g, wood, -.807, .961, z, .092, 1.922, .092);
    }
    const shelter = roofPaint || [deep, blue];
    box(g, shelter[0], -1.108, 1.763, .328, .854, .167, 1.413, .217);
    box(g, shelter[1], -1.108, 1.839, .328, .861, .111, 1.418, .217);
    const colors = [0x847885, 0xb1a2a0, 0x6a6574, 0xa48b80];
    for (let i = 0; i < 5; i++) {
      const h = [.711, .904, .599, .723, .477][i];
      const x = (i - 2) * .522;
      piece(g, rock, colors[i % 4], x, h, -.974, .478, h, .532).rotation.y = i;
      if (lvl > 1) piece(g, rock, i % 2 ? cream : gold, x, h * 1.324, -.647, .184, .211, .182);
    }
    const crane = group(g, -.372, 0, .073);
    box(crane, ash, 0, .244, 0, 1.039, .488, .926);
    box(crane, wood, 0, 1.563, 0, .23, 2.848, .316);
    box(crane, oak, .297, 2.417, 0, 2.76, .212, .327, .303);
    beamXY(crane, wood, .023, 0, .881, 1.039, 2.618, .183, .268);
    beamXY(crane, beam, 0, 0, 2.956, -1.014, 2.021, .049);
    wheel(crane, 0, 1.13, .231, .558);
    box(crane, shadow, -.917, 1.817, 0, .338, .404, .484);
    box(crane, pine, 1.441, 2.014, 0, .05, 1.59, .065);
    wheel(crane, 1.441, 2.76, .138, .176);
    const load=group(crane);
    load.userData.motion='hoist';
    box(load, mortar, 1.441, .987, 0, .786, .507, .661);
    for (const s of [-1, 1]) {
      box(load, wood, 1.441 + s * .254, .98, 0, .068, .55, .684);
      beamXY(load, wood, 0, 1.441, 1.517, 1.441 + s * .254, 1.207, .055);
    }
    for (let j = 0; j < lvl + 1; j++) {
      box(g, j % 2 ? mortar : ash, -1.147, .175 + .351 * j, .512, .669, .35, 1.531);
    }
    for (let j = 0; j < 4; j++) box(g, colors[j], -.569 + j * .571, .17, 1.163, .518, .34, .693);
    if (lvl > 1) banner(crane, 0, 2.589, .221, .763, blue);
    if (lvl === 3) pennant(crane, 0, 2.98, 0, .673);
  }

  function tower(g, lvl) {
    const h = 1.633 + lvl * .065;
    drum(g, mortar, 0, .198, 0, 1.069, .396, .888, 8);
    drum(g, limestone, 0, h / 2, 0, .966, h, .766, 8);
    drum(g, wood, 0, h, 0, 1.191, .203, 1, 8);
    drum(g, oak, 0, h + .176, 0, 1.126, .192, 1, 8);
    for (let i = 0; i < 8; i++) {
      const face = group(g, 0, 0, 0, i * PI / 4);
      box(face, wood, 0, h + .471, .951, .132, .897, .154);
      box(face, oak, 0, h - .315, .867, .147, .626, .156).rotation.x = .506;
      if (i !== 0) box(face, shadow, 0, .9, .78, .153, .463, .103).rotation.x = -.125;
      if (i % 2 && lvl > 1) banner(face, 0, h + .23, 1.142, .768);
    }
    arch(g, shadow, 0, 0, .891, .767, 1.191, .135);
    arch(g, wood, 0, 0, .98, .605, 1.058, .09);
    for (const y of [.182, .757]) box(g, shadow, 0, y, 1.031, .593, .083, .039);
    cone(g, 0, h + .802, 0, 1.218, .861, lvl === 3);
    for (const s of [-1, 1]) fence(g, s * 1.276, -.185, 1.768, PI / 2);
    barrel(g, -.914, .959);
    if (lvl === 3) {
      box(g, gold, 0, h + .131, 0, 1.79, .126, 1.79);
      banner(g, 0, h + .224, 1.13, .843);
    }
  }

  function lamp(g, x, z, h = 1.28) {
    drum(g, beam, x, h / 2, z, .053, h, 1, 5);
    box(g, gold, x, h, z, .284, .083, .282);
    box(g, 0xffef96, x, h + .178, z, .206, .29, .206);
    drum(g, shadow, x, h + .409, z, .235, .229, 0, 4);
  }

  function clockface(g, x, y, z, r) {
    const clock = group(g, x, y, z);
    clock.scale.setScalar(r);
    drum(clock, gold, 0, 0, 0, 1, .24).rotation.x = PI / 2;
    drum(clock, deep, 0, 0, .15, .788, .17).rotation.x = PI / 2;
    beamXY(clock, chalk, .256, 0, 0, -.37, .32, .139);
    beamXY(clock, chalk, .26, 0, 0, .208, .629, .133);
  }

  function barracks(g, lvl) {
    const h = 1.444 + lvl * .077;
    box(g, ash, 0, .148, -.346, 2.662, .296, 1.826);
    box(g, mortar, 0, h / 2, -.346, 2.479, h, 1.702);
    box(g, wood, 0, h - .163, -.346, 2.578, .151, 1.768);
    gable(g, 0, h, -.346, 2.884, .798, 2.134, [claret, red]);
    arch(g, chalk, 0, 0, .566, 1.382, 1.381, .22);
    arch(g, shadow, 0, 0, .69, 1.161, 1.247, .099);
    arch(g, wood, 0, 0, .751, .941, 1.084, .073);
    for (const d of [-1, 1]) {
      const y = .816 + lvl * .124;
      box(g, limestone, 1.059 * d, y / 2, .734, .732, y, .923);
      crenels(g, 1.055 * d, y, .99, .794, 2);
      slit(g, 1.059 * d, .349, 1.199, .249, .451);
      box(g, shadow, .233 * d, .451, .817, .088, .89, .066);
      const blade = group(g, 0, h + .024, .792 + d * .036);
      blade.rotation.z = d * .783;
      box(blade, 0xd5edfc, 0, .131, 0, .155, 1.334, .089);
      box(blade, gold, 0, -.434, 0, .413, .127, .127);
      box(blade, beam, 0, -.646, 0, .11, .313, .106);
      if (lvl >= 2) banner(g, 1.051 * d, y - .106, 1.283, .659);
      if (lvl >= 4) cone(g, 1.056 * d, y + .249, .78, .486, .635, true);
    }
    box(g, gold, 0, h, .906, .51, .51, .098, PI / 4);
    box(g, claret, 0, h, .973, .38, .38, .091, PI / 4);
    if (lvl >= 3) pennant(g, 0, h + .904, -.98, .776);
    if (lvl === 5) pennant(g, 1.058, 2.286, .749, .486);
  }

  function abbey(g, lvl) {
    const h = 1.451 + lvl * .065;
    box(g, limestone, 0, h / 2, -.202, 1.987, h, 2.344);
    box(g, mortar, 0, .169, -.202, 2.104, .338, 2.401);
    gable(g, 0, h, -.202, 2.352, .948, 2.673, [0x3d356b, 0x645099]);
    for (const d of [-1, 1]) {
      const side = group(g, 1.01 * d, 0, -.225, d * PI / 2);
      for (const x of [-.665, 0, .665]) {
        arch(side, deep, x, .454, 0, .406, .833, .084);
        arch(side, lvl > 1 ? 0x66d9f4 : light, x, .539, .057, .253, .705, .052);
        box(side, gold, x, .879, .094, .313, .064, .053);
        if (lvl >= 4) box(side, chalk, x + .32, .635, .109, .151, 1.269, .189);
      }
      if (lvl >= 3) banner(g, d * .74, 1.352, 1.036, .685, blue);
      if (lvl === 5) cone(g, d * .977, h, -.972, .498, 1.146, true);
    }
    const y = h + 1.13;
    box(g, chalk, 0, y / 2, .881, .993, y, .901);
    box(g, mortar, 0, y - .791, .881, 1.042, .116, .972);
    arch(g, shadow, 0, .081, 1.345, .739, 1.134, .073);
    arch(g, wood, 0, .083, 1.394, .591, 1.01, .052);
    box(g, gold, 0, .61, 1.434, .127, .127, .042, PI / 4);
    box(g, ash, 0, .058, 1.363, .951, .116, .339);
    arch(g, shadow, 0, y - .695, 1.346, .607, .59, .053);
    drum(g, gold, 0, y - .416, 1.357, .218, .321, .429);
    piece(g, rock, light, 0, y - .606, 1.423, .092, .097, .088);
    cone(g, 0, y, .881, .699, .832, lvl >= 2, [0x342955, 0x564794, 0x9576ce]);
    if (lvl > 1) clockface(g, 0, 1.518, 1.409, .307);
  }

  function stable(g, lvl) {
    const h = 1.584 + lvl * .066;
    box(g, wood, 0, h / 2, -1.109, 2.528, h, .23);
    for (const d of [-1, 1]) {
      box(g, oak, 1.182 * d, h / 2, -.393, .174, h, 1.687);
      box(g, beam, .589 * d, .319, .593, 1.177, .638, .149);
      for (const y of [.461, h - .131]) box(g, pine, .589 * d, y, .671, 1.182, .102, .145);
      if (d === 1 && lvl === 1) continue;
      const mount = group(g, d * .598, 0, .39, -.193 * d);
      const coat = d < 0 ? 0xb05d2e : chalk;
      piece(mount, rock, coat, 0, .665, -.54, .452, .642, .782);
      piece(mount, rock, coat, 0, 1, -.153, .239, .606, .284).rotation.x = .523;
      piece(mount, rock, coat, 0, 1.205, .212, .243, .252, .466).rotation.x = .449;
      piece(mount, rock, beam, 0, 1.06, .528, .229, .201, .181);
      box(mount, red, 0, 1.131, .381, .427, .407, .071).rotation.x = .453;
      for (const e of [-1, 1]) {
        drum(mount, coat, e * .146, 1.508, .067, .08, .212, 0, 5);
        piece(mount, rock, shadow, e * .181, 1.284, .288, .068, .065, .06);
      }
    }
    for (const x of [-1.172, 0, 1.172]) box(g, wood, x, h / 2, .582, .168, h, .215);
    gable(g, 0, h, -.306, 2.892, .713, 2.232, [0x8d522d, 0xe8a236]);
    for (let i = 0; i < 3; i++) {
      const x = .379 + i * .393;
      box(g, light, x, .257, 1.201, .377, .514, .577);
      box(g, oak, x, .269, 1.201, .059, .537, .589);
    }
    for (const d of [-1, 1]) beamXY(g, wood, .687, 0, h - .024, d * .601, h + .337, .087);
    if (lvl >= 3) banner(g, 0, h + .61, .789, .684, jade);
    if (lvl >= 4) pennant(g, 0, h + .802, -.932, .753, jade);
    if (lvl === 5) fence(g, -.795, 1.411, 1.39);
  }

  function granary(g, lvl) {
    for (const d of [-1, 1]) {
      const x = .723 * d, z = -.422 - .082 * d;
      const h = (d < 0 ? 1.533 : 1.106) + lvl * .139;
      drum(g, wood, x, h / 2, z, .641, h, 1, 10);
      for (let i = 0; i < 10; i++) {
        const rib = group(g, x, 0, z, i * PI / 5);
        box(rib, i % 2 ? pine : oak, 0, h / 2, .612, .345, h, .046);
      }
      for (const y of [.248, h - .243]) drum(g, lvl >= 4 ? gold : shadow, x, y, z, .68, .123, 1, 10);
      cone(g, x, h, z, .803, .881, lvl >= 3, [wood, 0xc16f2a, gold]);
      if (lvl > 1) slit(g, x, .566, z + .639, .29, .389);
    }
    for (const x of [-1.064, -.388, .287]) {
      box(g, gold, x, .312, .87, .648, .624, .842);
      for (const d of [-1, 1]) box(g, wood, x + d * .197, .319, .87, .061, .638, .867);
    }
    barrel(g, 1.066, .805, 1.334);
    if (lvl >= 4) {
      for (const x of [-1.273, .493]) box(g, oak, x, .462, .559, .131, .924, .141);
      gable(g, -.389, .842, .87, 2.138, .518, 1.202, [claret, red]);
    }
    if (lvl === 5) pennant(g, -.723, 3.09, -.34, .837);
  }

  function guild(g, lvl) {
    const h = 1.954 + .054 * lvl;
    box(g, limestone, 0, h / 2, -.307, 2.243, h, 1.916);
    for (const y of [.166, 1.183, h - .092]) box(g, wood, 0, y, -.307, 2.386, .166, 2.03);
    for (const d of [-1, 1]) {
      box(g, wood, d * 1.052, h / 2, .662, .168, h, .188);
      for (const x of [.269, .753]) slit(g, d * x, 1.361, .672, .356, .464);
      const side = group(g, 1.141 * d, 0, -.315, d * PI / 2);
      for (const x of [-.575, 0, .575]) slit(side, x, 1.386, 0, .393, .448);
      if (lvl >= 2) banner(g, d * .779, 1.094, .741, .732, jade);
      if (lvl >= 3) lamp(g, d * .951, 1.192, .899);
    }
    gable(g, 0, h, -.307, 2.748, .839, 2.293, [deep, jade]);
    arch(g, beam, 0, 0, .705, .843, 1.126, .148);
    arch(g, jade, 0, 0, .811, .681, .993, .105);
    box(g, ash, 0, .121, 1.093, 1.141, .242, .746);
    clockface(g, 0, h + .328, .77, .425);
    if (lvl >= 4) gable(g, 0, 1.178, 1.028, 1.356, .283, .981, [deep, jade]);
    if (lvl === 5) pennant(g, 0, h + .962, -.494, .842, jade);
  }

  function garden(g, lvl) {
    const h = 1.691 + .115 * lvl;
    drum(g, 0x659535, 0, .064, 0, 1.477, .128);
    drum(g, mortar, 0, .184, 0, 1.027, .138);
    drum(g, 0x32c3d2, 0, .269, 0, .817, .071);
    drum(g, chalk, 0, .621, 0, .206, .778, .61);
    drum(g, limestone, 0, 1.001, 0, .283, .197, 1.726);
    piece(g, rock, 0x76f2ff, 0, 1.25, 0, .174, .33, .174);
    for (let i = 0; i < 8; i++) {
      const bed = group(g, 0, 0, 0, i * PI / 4);
      if (i % 2) {
        drum(bed, chalk, 0, h / 2, 1.012, .118, h, 1, 6);
        drum(bed, gold, 0, h - .173, 1.012, .167, .118, 1, 6);
      }
      if (i === 0) continue;
      piece(bed, rock, 0x388243, 0, .334, 1.242, .538, .354, .327);
      for (const d of [-1, 1]) piece(bed, rock, i % 2 ? 0xf64873 : light, d * .182, .536, 1.246, .138, .146, .146);
      if (lvl > 1) piece(bed, rock, chalk, 0, .581, 1.263, .116, .135, .133);
    }
    cone(g, 0, h, 0, 1.278, .858, lvl >= 3, [0x206454, 0x30a776, 0x93c944]);
    if (lvl >= 4) for (const d of [-1, 1]) lamp(g, d * .805, 1.209, .787);
    if (lvl === 5) pennant(g, 0, h + .852, 0, .794, jade);
  }

  function masterwork(g, type, lvl) {
    const royal = lvl === 5;
    const trim = roofPaint ? roofPaint[1] : claret;
    if (type === 'keep') {
      for (const d of [-1, 1]) {
        const side = group(g, d * 1.039, 0, .303);
        drum(side, chalk, 0, 1.533, 0, .401, 3.066);
        drum(side, gold, 0, 2.993, 0, .461, .122);
        cone(side, 0, 3.066, 0, .582, 1.052, true);
        banner(side, 0, 2.978, .409, .668, trim);
        lamp(g, d * .914, 1.942, .622);
        if (royal) {
          pennant(g, d * 1.928, 3.031, 1.333, .696, trim);
          box(g, gold, d * 1.051, 1.812, 1.83, .235, .183, .202);
        }
      }
      if (royal) clockface(g, 0, 2.283, 1.98, .428);
      return;
    }
    switch (type) {
      case 'mill':
        for (const x of [-1.226, .712]) {
          box(g, wood, x, .881, .931, .161, 1.762, .162);
          box(g, gold, x, 1.38, .931, .177, .136, .174);
        }
        gable(g, -.259, 1.876, .755, 2.463, .52, .747, [deep, jade]);
        if (royal) {
          lamp(g, 1.234, 1.196);
          banner(g, -.253, 2.298, 1.137, .449, trim);
        }
        break;
      case 'farm':
        for (const d of [-1, 1]) {
          const x = 1.088 * d;
          drum(g, oak, x, .727, -.972, .35, 1.454);
          drum(g, gold, x, 1.302, -.972, .376, .104);
          cone(g, x, 1.454, -.972, .46, .648, royal, [deep, blue, jade]);
          if (royal) lamp(g, d * .682, 1.324, .852);
        }
        if (royal) clockface(g, 0, 1.899, .886, .26);
        break;
      case 'quarry':
        for (const x of [-1.374, .449]) {
          box(g, wood, x, .549, 1.311, .118, 1.098, .135);
          box(g, gold, x, .928, 1.311, .154, .166, .152);
        }
        box(g, trim, -.464, 1.113, 1.311, 2.048, .189, .251);
        banner(g, -.464, 1.104, 1.476, .594, blue);
        if (royal) {
          lamp(g, 1.177, 1.159, 1.226);
          for (let i = 0; i < 4; i++) {
            piece(g, rock, light, -1.24 + .221 * (i % 2), 1.498, .285 + .413 * Math.floor(i / 2), .218, .158, .209);
          }
        }
        break;
      case 'forge':
        for (const d of [-1, 1]) {
          const x = d < 0 ? .686 : .642, z = d < 0 ? -.566 : .062;
          const h = d < 0 ? 3.398 : 2.78;
          for (const y of [h - .414, h - .624]) box(g, gold, x, y, z, .526, .132, .47);
          for (let k = 0; k < 3; k++) drum(g, k === 1 ? light : vermilion, x + (k - 1) * .128, h + .21, z, .102, .516 - .217 * (k % 2), 0, 6);
        }
        if (royal) {
          gable(g, -.238, 1.661, .849, 2.351, .456, 1.033, [deep, blue]);
          lamp(g, -1.369, .557, 1.147);
        }
        break;
      case 'market':
        box(g, gold, .009, 1.099, .959, .133, 2.198, .149);
        for (const d of [-1, 1]) {
          box(g, gold, .713 * d, d < 0 ? 1.653 : 1.416, d < 0 ? 1.061 : .438, 1.331, .097, .11);
          if (royal) lamp(g, 1.348 * d, 1.29, 1.153);
        }
        if (royal) cone(g, .009, 2.198, .959, .521, .897, true);
        else banner(g, .009, 2.194, 1.066, .738, trim);
        break;
      case 'tower':
        for (const d of [-1, 1]) {
          box(g, wood, d * .731, .734, .941, .184, 1.468, .184);
          if (royal) lamp(g, 1.171 * d, .944, 1.163);
        }
        gable(g, 0, 1.321, .979, 1.978, .373, 1.025, [claret, red]);
        if (royal) pennant(g, 0, 3.543, 0, .797, trim);
        break;
      case 'house':
        const dormer = group(g, .671, 1.818, -.339, PI / 2);
        box(dormer, limestone, 0, .305, 0, .93, .61, .8);
        gable(dormer, 0, .614, 0, 1.091, .399, 1.014, [claret, red]);
        slit(dormer, 0, .081, .413, .359, .456);
        if (royal) {
          lamp(g, -1.213, 1.28);
          clockface(g, -.122, 2.208, .653, .329);
        }
        break;
    }
  }

  // Each trade keeps its own silhouette and equipment as the ward grows.
  const wardRoofs = {
    council:red, treasury:jade, embassy:0x6755b3, court:0x8d2640, archive:blue,
    manor:claret, tavern:0xd16420, infirmary:0x228479, academy:0x4454ad, baths:jade,
    mine:0x4b586b, armory:0x384e76, carpenter:0x8d4629, tannery:0x824329, alchemist:0x8b45a2,
    range:0x38733e, siege:claret, fortress:0x4b506c, harbor:blue, caravan:vermilion,
    cartographer:0x276483, lodge:0x376040
  };

  function ward(g,type,l){
    const hue=roofPaint?.[1]||wardRoofs[type],tint=[deep,hue,hue],h=1.12+l*.105;
    const base=l>2?chalk:limestone;
    const block=(x,z,w,d,height,roof=.59)=>{
      box(g,base,x,height/2,z,w,height,d);
      box(g,shadow,x,.137,z,w+.09,.274,d+.09);
      for(const s of [-1,1]){
        box(g,wood,x+s*(w-.12)/2,height/2,z,.13,height,d+.064);
        if(w>1.45)slit(g,x+s*w*.278,height*.42,z+d/2,.245,.45);
      }
      box(g,wood,x,height-.088,z,w+.128,.156,d+.092);
      arch(g,beam,x,.11,z+d/2+.012,.494,.87,.093);
      arch(g,oak,x,.113,z+d/2+.058,.388,.777,.062);
      if(roof)gable(g,x,height,z,w+.265,roof,d+.302,tint);
    };
    const rotunda=(x,z,r,height)=>{
      drum(g,base,x,height/2,z,r,height);
      drum(g,mortar,x,.143,z,r*1.09,.285);
      for(const a of [-1,0,1]){
        const side=group(g,x,0,z,a*PI/3);
        slit(side,0,height-.88,r*.958,.246,.529);
      }
      cone(g,x,height,z,r*1.23,.932,l>=4,tint);
    };
    const target=(x,y,z)=>{
      for(const [i,c] of [beam,chalk,red,chalk,red].entries())drum(g,c,x,y,z+.042*i,.451-.085*i,.081).rotation.x=PI/2;
    };
    switch(type){
      case 'council':
      case 'court':{
        const judge=type==='court';
        block(0,-.458,2.38,1.548,h+.38,judge?.63:.862);
        for(const d of [-1,1])for(const x of [.446,1]){
          drum(g,chalk,x*d,(h+.32)/2,.744,.121,h+.32,1,8);
          drum(g,gold,x*d,h+.24,.744,.171,.103);
        }
        box(g,mortar,0,h+.405,.798,2.515,.204,.514);
        for(let i=0;i<3;i++)box(g,i===0?limestone:mortar,0,.281-.083*i,.946+i*.209,2.31+.088*i,.13,.24);
        if(judge){
          box(g,beam,0,h+.815,.636,.106,.924,.134);
          box(g,gold,0,h+.934,.636,1.122,.082,.132);
          for(const d of [-1,1]){
            box(g,wood,.504*d,h+.728,.636,.031,.416,.026);
            drum(g,gold,.504*d,h+.528,.636,.213,.155,1.51);
          }
        }else{
          clockface(g,0,h+.674,.531,.337);
          pennant(g,-.634,h+1.061,-.31,1,hue);
        }
        break;
      }
      case 'treasury':
        rotunda(0,-.297,1.017,h+.469);
        drum(g,beam,0,.783,.762,.685,.277).rotation.x=PI/2;
        wheel(g,0,.771,.923,.598);
        for(let i=-3;i<=3;i++)drum(g,i%2?gold:light,.304*i,.153,1.184,.15,.223+.107*(i%3+1));
        break;
      case 'embassy':
        block(0,-.134,1.615,1.473,h+.835);
        for(const d of [-1,1]){
          rotunda(d*.958,-.253,.416,h+(d<0?.123:.562));
          banner(g,.591*d,h+.68,.647,.991,d<0?red:blue);
        }
        break;
      case 'archive':
        block(0,-.274,2.31,1.712,h+.91,.695);
        for(const d of [-1,1])for(let k=0;k<3;k++){
          box(g,beam,d*.771,.618+k*.41,.688,.73,.427,.177);
          for(let i=0;i<4;i++)box(g,[red,blue,pine,jade][(k+i)%4],d*(.536+i*.157),.61+k*.41,.786,.132,.207+.034*(i%3),.105);
        }
        clockface(g,0,h+1.128,.751,.244);
        break;
      case 'manor':
        block(.377,-.135,1.696,1.953,h+.505,.842);
        rotunda(-.724,.349,.626,h+1.01);
        chimney(g,.725,-.557,h+1.628);
        fence(g,.589,1.281,1.43);
        break;
      case 'tavern':
        block(-.21,-.27,1.923,1.49,h+.33,.79);
        chimney(g,-.796,-.527,h+1.384);
        for(let i=0;i<7;i++)box(g,i%2?cream:hue,-1.138+i*.31,1.14,.858,.31,.086,.734).rotation.x=.281;
        for(const d of [-1,1])barrel(g,d*.931,1.066,.827);
        barrel(g,1.015,.156,1.282);
        break;
      case 'infirmary':
        block(0,-.641,2.454,1.263,h);
        block(0,.197,1.177,1.359,h+.642,.49);
        box(g,0xc02c48,0,h+.222,.911,.184,.572,.068);
        box(g,0xc02c48,0,h+.222,.912,.536,.179,.069);
        for(const d of [-1,1])for(let k=0;k<3;k++){
          piece(g,rock,0x4d9127,d*.963,.285,.487+k*.283,.324,.341,.249);
          piece(g,rock,chalk,d*.988,.553,.491+k*.284,.106,.101,.098);
        }
        break;
      case 'academy':
      case 'cartographer':{
        const sky=type==='cartographer';
        rotunda(-.488,-.375,.708,h+(sky?.202:.843));
        block(.561,.155,1.274,1.629,h+.338,.69);
        const instrument=group(g,.579,h+1.419,.165);
        instrument.userData.motion=sky?'globe':'flag';
        if(sky){
          piece(instrument,rock,blue,0,0,0,.451,.451,.451);
          for(const y of [-.202,0,.202])drum(instrument,gold,0,y,0,y?.401:.448,.044);
          for(let i=0;i<3;i++)piece(instrument,rock,jade,.346*sin(2.1*i),.092,.346*cos(2.1*i),.173,.187,.142);
        }else{
          for(let i=-1;i<=1;i++){
            const lens=drum(instrument,i===0?deep:gold,i*.327,i*.19,0,.149+i*.044,.408);
            lens.rotation.z=-PI/3;
          }
        }
        break;
      }
      case 'baths':
        for(const d of [-1,1])rotunda(d*.727,-.61,.634,h);
        for(const [i,c] of [mortar,limestone,0x26babd,0x9ef1de].entries()){
          const pool=drum(g,c,0,.232+.062*i,.618,1.337-i*.116,.143);
          pool.scale.z*=i===3?.222:.552;
        }
        break;
      case 'mine':
        for(let i=0;i<8;i++)piece(g,rock,i%2?ash:shadow,.311*i-1.061,.317,-.472,.458,h+.49-.193*Math.abs(i-4),.891);
        arch(g,shadow,0,.1,.383,1.054,1.374,.192);
        box(g,roofPaint? hue:oak,0,1.418,.489,1.492,.217,.344);
        for(const d of [-1,1]){
          box(g,wood,d*.589,.721,.476,.166,1.301,.266);
          box(g,ash,d*.278,.114,.956,.105,.11,1.1);
        }
        for(let k=0;k<5;k++)box(g,beam,0,.086,.494+k*.213,.935,.099,.081);
        wheel(g,.977,1.263,.316,.422);
        break;
      case 'armory':
        block(0,-.213,2.277,1.504,h+.372);
        for(const d of [-1,1]){
          box(g,beam,.805*d,.716,.936,.132,1.444,.117);
          box(g,ash,.805*d,1.538,.936,.259,.259,.124,PI/4);
          drum(g,hue,.773*d,.719,1.105,.414,.094,1,6).rotation.x=PI/2;
          box(g,gold,.773*d,.719,1.165,.289,.289,.064,PI/4);
        }
        break;
      case 'carpenter':
      case 'tannery':{
        const timber=type==='carpenter';
        block(-.426,-.378,1.448,1.516,h,.674);
        for(const d of [-1,1])box(g,wood,.814, .872,d*.849,.134,1.754,.117);
        if(timber){
          for(let k=0;k<5;k++)log(g,.611+.39*(k%2),.244+.36*Math.floor(k/2),0,1.495);
          const saw=group(g,-.46,.741,.962);
          saw.userData.motion='saw';
          for(let k=0;k<7;k++)box(saw,ash,0,0,0,.078,.846,.092,k*PI/7);
          drum(saw,gold,0,0,0,.099,.134).rotation.x=PI/2;
          box(g,oak,-.491,.429,.908,1.151,.174,.474);
        }else{
          for(const d of [-1,1]){
            box(g,d<0?oak:pine,.719,1.039,d*.643,.732,1.145,.088);
            box(g,beam,.719,1.659,d*.741,.965,.112,.146);
          }
          barrel(g,-.413,.889,1.077);
        }
        break;
      }
      case 'alchemist':
        rotunda(.492,-.274,.759,h+.828);
        rotunda(-.786,-.411,.478,h-.223);
        for(let i=0;i<3;i++){
          const x=-.771+i*.497,y=.337+.104*(i%2),c=[jade,0xce2eb1,blue][i];
          piece(g,rock,c,x,y,1.019,.314,y,.302);
          drum(g,c,x,y*2,1.019,.122,.326);
          drum(g,gold,x,y*2+.161,1.019,.147,.068);
        }
        break;
      case 'range':
        for(const d of [-1,1]){
          box(g,wood,d*.991,.776,-.471,.162,1.557,.151);
          fence(g,d*1.207,.257,1.96,PI/2);
        }
        gable(g,0,1.514,-.476,2.573,.601,1.199,tint);
        for(let k=-1;k<=1;k++){
          box(g,beam,.799*k,.472,-.296,.108,.939,.122);
          target(.799*k,.832,-.171);
        }
        break;
      case 'siege':{
        box(g,roofPaint? hue:wood,0,.532,0,2.318,.268,1.397);
        for(const d of [-1,1]){
          wheel(g,d*.812,.411,.675,.418);
          beamXY(g,oak,0,d*.772,.459,0,1.751,.213,.69);
        }
        const lever=group(g,0,1.648,.072);
        lever.userData.motion='lever';
        box(lever,pine,0,0,0,2.897,.165,.263,.787);
        box(lever,ash,-.951,-.954,0,.553,.564,.591);
        piece(lever,rock,shadow,.957,.962,0,.277,.276,.279);
        drum(g,gold,0,1.667,.429,.226,.146).rotation.x=PI/2;
        break;
      }
      case 'fortress':
        block(0,.005,2.097,1.554,h+.519,0);
        crenels(g,0,h+.563,.757,2.048,5);
        for(const d of [-1,1])roundTower(g,d*1.011,.132,.544,h+.741,0,3,true);
        banner(g,0,h+.513,.799,.716,hue);
        break;
      case 'harbor':
        for(let i=-5;i<=5;i++)box(g,i%2?wood:oak,i*.238,.181,0,.227,.182,2.357);
        rotunda(-.626,-.396,.502,h+.821);
        drum(g,light,-.626,h+.66,-.396,.527,.301);
        box(g,wood,.544,1.32,.124,.096,2.521,.108);
        for(const d of [-1,1]){
          const sail=group(g,.548,0,.201);
          sail.scale.x=d<0?.683:1;
          prism(sail,d<0?hue:chalk,.06,.085,[[0,.802],[d*.817,.872],[0,d<0?2.461:2.186]]);
        }
        box(g,beam,.479,.438,.146,1.583,.371,.632);
        break;
      case 'caravan':
        for(const d of [-1,1]){
          const wagon=group(g,d*.627,0,d*.581,-.318);
          box(wagon,oak,0,.439,0,1.365,.367,.697);
          for(const x of [-.487,.487])wheel(wagon,x,.322,.377,.334);
          for(let i=0;i<5;i++)drum(wagon,i%2?hue:cream,-.557+i*.281,.961,0,.479,.289).rotation.z=PI/2;
        }
        break;
      case 'lodge':
        block(0,-.197,1.972,1.774,h,.953);
        for(const d of [-1,1]){
          beamXY(g,pine,.947,0,h+.015,.654*d,h+.579,.084);
          for(let i=1;i<=3;i++)box(g,cream,.182*i*d,h+.172*i+.132,.947,.078,.315,.083,-d*.233);
          for(let i=0;i<3;i++)log(g,d*1.144,.284+i*.36,-.327,1.664);
        }
        break;
    }
    if(l>=2)box(g,ash,0,.046,0,2.866,.107,2.828);
    if(l>=3)lamp(g,-1.291,1.196,1.037);
    if(l>=4)pennant(g,-1.157,1.584,-.993,.97,hue);
    if(l>=4)box(g,beam,-1.157,.81,-.993,.08,1.62,.08);
  }

  // Advanced ranks add working features associated with each trade.
  const rural=['house','farm','granary','stable','garden','tavern','lodge','baths'];
  const military=['barracks','range','siege','armory','fortress','tower'];
  const workshop=['mill','quarry','forge','carpenter','tannery','mine'];
  const traders=['guild','harbor','market','caravan','treasury'];
  const scholars=['academy','cartographer','archive','abbey','alchemist','infirmary'];

  function specialty(g,type,l,school){
    const sentry=school==='guard',height=type==='keep'?3.818:1.557;
    const face=group(g,type==='keep'?1.186:.773,height,type==='keep'?1.93:1.43);
    const trim=sentry?deep:0x17685b;
    box(face,wood,0,-height/2,0,.089,height,.093);
    box(face,gold,0,.197,0,.806,.082,.098);
    if(sentry){
      prism(face,gold,.07,.082,[[-.344,.193],[-.324,-.221],[0,-.53],[.324,-.221],[.344,.193]]);
      prism(face,trim,.132,.049,[[-.276,.121],[-.249,-.203],[0,-.433],[.249,-.203],[.276,.121]]);
      box(face,chalk,0,-.132,.172,.059,.39,.035);
      box(face,chalk,0,-.113,.174,.312,.064,.035);
    }else{
      prism(face,trim,.073,.073,[[-.336,.178],[-.295,-.452],[.318,-.452],[.336,.178]]);
      drum(face,gold,0,-.116,.147,.233,.063,1,10).rotation.x=PI/2;
      box(face,pine,0,-.116,.188,.198,.198,.034,PI/4);
    }
    for(let i=0;i<Math.floor(l/4);i++)box(face,light,(i-1)*.134,.294,.087,.082,.082,.086,PI/4);
  }

  function homestead(g,type,l){
    const crop=type==='farm'||type==='granary',tub=type==='baths'||type==='garden';
    for(const d of [-1,1]){
      const x=d*1.349;
      fence(g,x,-.143,2.447,PI/2);
      if(l>=7){
        const z=-1.077;
        drum(g,wood,x,.594,z,.094,1.188,1,6);
        piece(g,rock,0x39713e,x,.976,z,.298,.535,.465);
        if(l>=8){
          piece(g,rock,crop?0xcba235:0x72a835,x,1.417,z,.266,.601,.388);
          piece(g,rock,0xafd43d,x,1.732,z,.186,.481,.285);
        }
        if(l>=10)for(const s of [-1,1])piece(g,rock,tub?0xf57a93:red,x+.141*s,1.338+s*.188,z+.259,.082,.103,.089);
      }
      if(l>=9){
        box(g,wood,x,.507,-.004,.318,.372,1.059);
        for(let i=-1;i<=1;i++){
          if(crop){
            drum(g,pine,x,.849,i*.358,.164,.529,.58,6);
            drum(g,oak,x,.876,i*.358,.166,.066,1,6);
          }else{
            piece(g,rock,tub?0x30a171:0x749527,x,.805,i*.338,.236,.236,.278);
            piece(g,rock,tub?0xf9babc:gold,x,1.009,i*.338,.109,.126,.116);
          }
        }
      }
      if(l>=11){
        lamp(g,x,1.211,1.039);
        if(l===12)cone(g,x,1.493,1.211,.239,.376,true,[deep,jade,0x8ada88]);
      }
    }
    if(l===12){
      // A summer trellis frames the back garden.
      for(let i=-3;i<=3;i++){
        piece(g,rock,0x4b8c37,i*.374,1.6,-1.243,.257,.241,.32);
        piece(g,rock,chalk,i*.373,1.802,-1.127,.092,.114,.091);
      }
      box(g,wood,0,1.49,-1.253,2.732,.112,.093);
    }
  }

  function redoubt(g,l,hue){
    for(const d of [-1,1]){
      const side=group(g,d*1.302,0,0,PI/2);
      box(side,ash,0,.373,0,2.776,.648,.258);
      for(let k=-3;k<=3;k++)box(side,mortar,k*.413,.629,0,.362,.35,.311);
      if(l>=7){
        const h=l>=8?2.018:1.315;
        box(side,ash,1.17,h/2,0,.501,h,.516);
        box(side,mortar,1.17,h-.138,0,.574,.197,.583);
        if(l>=8){
          box(side,beam,.914,1.583,0,.08,.46,.129);
          for(const u of [-1,1])for(const v of [-1,1])box(side,limestone,1.17+.203*u,h,.211*v,.171,.302,.171);
        }
        if(l>=10)banner(g,d*1.297,1.782,-.867,.673,hue);
        if(l>=11)pennant(g,d*1.297,2.133,-1.168,.686,hue);
      }
      if(l>=9){
        box(g,shadow,d*1.312,.716,1.199,.438,1.443,.426);
        box(g,mortar,d*1.312,1.394,1.199,.551,.168,.512);
        if(l>=10)drum(g,gold,d*1.312,1.544,1.199,.214,.188,1.319,6);
        if(l>=12){
          drum(g,vermilion,d*1.312,1.813,1.199,.244,.462,0,7);
          drum(g,light,d*1.312,1.917,1.237,.124,.556,0,6);
        }
      }
    }
  }

  function foundry(g,l,hue){
    for(const d of [-1,1]){
      box(g,wood,d*1.342,.317,0,.239,.476,2.8);
      for(const z of [-1.262,0,1.269])box(g,ash,d*1.342,.395,z,.285,.448,.139);
    }
    if(l>=7){
      const h=l>=8?2.856:1.922;
      const flue=group(g,-1.188,0,-.949);
      drum(flue,0x934734,0,h/2,0,.382,h,.659,8);
      drum(flue,beam,0,h,0,.327,.175,1,8).userData.vent=true;
      for(const y of [.543,.77,.963])drum(flue,l>=10?gold:ash,0,h*y,0,.371-.073*y,.097,1,8);
      if(l>=12)drum(flue,vermilion,0,h+.094,0,.208,.066,1,8);
    }
    if(l>=9){
      box(g,wood,1.177,.988,-.901,.199,1.976,.206);
      box(g,oak,1.177,1.583,-.119,.178,.186,1.867);
      box(g,beam,1.173,1.078,.601,.042,.933,.042);
      const hub=group(g,1.174,1.666,-.936,PI/2);
      wheel(hub,0,0,0,.419);
      if(l>=10){
        box(g,shadow,1.186,.575,.726,.51,.329,.56);
        for(const z of [.616,.846])for(const d of [-1,1])piece(g,rock,gold,1.183+d*.095,.759,z,.124,.129,.125);
      }
      if(l>=11)gable(g,1.169,2.053,-.751,.812,.342,.846,[deep,hue]);
      if(l>=12)pennant(g,1.169,2.461,-.738,.676,hue);
    }
  }

  function exchange(g,l,hue){
    for(const d of [-1,1]){
      const x=1.217*d;
      box(g,wood,x,.36,0,.548,.478,2.568);
      for(let i=-2;i<=2;i++)box(g,i%2?oak:pine,x,.605,i*.491,.599,.092,.474);
      if(l>=7)for(const z of [-1.214,.913])box(g,beam,x,.933,z,.119,1.849,.126);
      if(l>=8){
        for(let i=-2;i<=2;i++){
          const cloth=i%2?hue:cream;
          box(g,cloth,x,1.842,-.165+i*.447,.761,.087,.444,-d*.227);
          box(g,cloth,x+d*.353,1.692,-.165+i*.447,.078,.18,.442);
        }
      }
      if(l>=9)for(let k=-1;k<=1;k++)piece(g,rock,[0x92b639,gold,vermilion][k+1],x,.802,.387*k,.219,.247,.247);
      if(l>=10)barrel(g,x,1.219,.86);
      if(l>=11)banner(g,x,1.909,1.018,.642,hue);
      if(l===12){
        drum(g,gold,x,2.003,-1.046,.19,.281,0,6);
        piece(g,rock,light,x,2.241,-1.046,.155,.195,.155);
      }
    }
  }

  function observatory(g,l,hue){
    for(const d of [-1,1]){
      const x=d*1.291;
      box(g,mortar,x,.223,.009,.336,.329,2.94);
      if(l>=7){
        const h=l>=8?2.381:1.415;
        drum(g,limestone,x,h*.5,-1.117,.258,h,.824,6);
        drum(g,hue,x,h-.022,-1.117,.319,.129,1,6);
        if(l>=8)piece(g,rock,0x77ffeb,x,h+.313,-1.117,.192,.298,.183);
        if(l>=11){
          const a=group(g,x,h+.294,-1.117);
          for(const i of [-1,1])for(const k of [-1,1])beamXY(a,gold,0,0,k*.517,i*.337,0,.052);
        }
      }
      if(l>=9){
        drum(g,limestone,x,.636,1.229,.267,1.178,.732,6);
        drum(g,gold,x,1.179,1.228,.263,.163,1,6);
      }
      if(l>=10){
        piece(g,rock,0x71dffb,x,1.425,1.221,.178,.258,.181);
        banner(g,x,1.219,1.424,.584,hue);
      }
      if(l>=12){
        for(const k of [-1,1])beamXY(g,gold,1.218,x,1.199,x+k*.219,1.755,.071);
        piece(g,rock,light,x,1.851,1.222,.139,.179,.132);
      }
    }
  }

  function advancedWork(g,type,l){
    const hue=roofPaint?.[1]||wardRoofs[type]||claret;
    if(rural.includes(type))homestead(g,type,l);
    else if(military.includes(type))redoubt(g,l,hue);
    else if(workshop.includes(type))foundry(g,l,hue);
    else if(traders.includes(type))exchange(g,l,hue);
    else if(scholars.includes(type))observatory(g,l,hue);
    else citadel(g,type,l);
  }

  function citadel(g,type,l){
    const keep=type==='keep',span=keep?2.18:1.391;
    const hue=roofPaint?.[1]||wardRoofs[type]||claret;
    for(const d of [-1,1]){
      const x=span*d;
      box(g,mortar,x,.197,0,.248,.289,2*span+.173);
      box(g,limestone,x,.365,0,.267,.094,2*span+.201);
      if(l>=7){
        const z=-span,h=(keep?3.271:1.524)+(l>=8?.658:0);
        drum(g,limestone,x,h/2,z,.203,h,1,8);
        drum(g,gold,x,h-.119,z,.246,.144,1,8);
        if(l>=8)cone(g,x,h,z,.323,.672,l>=10,[deep,hue,hue]);
        if(l>=11)pennant(g,x,h+.651,z,.692,hue);
      }
      if(l>=9){
        const z=span-.084;
        box(g,limestone,x,.521,z,.354,1.043,.365);
        box(g,shadow,x,1.042,z,.416,.132,.415);
        drum(g,gold,x,1.19,z,.222,.174,1.128,6);
        if(l>=10)piece(g,rock,light,x,1.478,z,.158,.34,.158);
        if(l>=12){
          const spire=group(g,x,1.271,z);
          for(let i=0;i<4;i++)beamXY(spire,gold,0,0,i<2?0:.908,i%2?-.278:.278,.451,.055);
          drum(spire,gold,0,.947,0,.094,.257,0,6);
          banner(g,x,1.032,z+.226,.633,hue);
        }
      }
    }
  }

  const factories = { keep, house, farm, market, forge, mill, quarry, tower };
  const civic = { barracks, abbey, stable, granary, guild, garden };
  // Brass studs count advances within a tier. The guild standard grows with the site.
  // Extend the street-facing corner without changing the occupied plot.
  function streetFront250(root,type,level){
    if(level<2)return;
    const fort=['keep','tower','fortress','barracks','range','armory','siege'].includes(type);
    const maker=['forge','mill','quarry','mine','tannery','carpenter','alchemist','farm','granary'].includes(type);
    const stalls=['market','harbor','caravan','tavern','stable','garden'].includes(type);
    const span=type==='keep'?2.18:1.21;
    const g=group(root,-span,0,span);
    g.name='Town extension';
    const stone=level>=6||fort;
    const height=[0,0,.24,.45,.64,.85,1.07,1.19,1.32,1.5,1.74,1.92,2.17][level];
    const width=level>=8?.79:.67;
    box(g,stone?ash:wood,0,.084,0,width+.08,.165,.76);
    if(stalls||level<4){
      box(g,wood,0,.13+Math.min(height,.49)/2,0,width,Math.min(height,.49),.61);
      box(g,pine,0,.15+Math.min(height,.49),0,width+.05,.073,.67);
      if(level>2)for(const s of [-1,1])box(g,stalls?red:oak,s*.145,.22+Math.min(.49,height),0,.243,.141,.39);
      if(level<4)return;
      for(const x of [-.29,.29])box(g,beam,x,height/2+.17,0,.071,height,.081);
      for(let i=-1;i<=1;i++){
        const roof=box(g,i===0?chalk:jade,i*.27,.23+height,0,.27,.11,.72);
        roof.rotation.x=.26;
        box(g,i===0?chalk:jade,i*.27,height+.09,.34,.27,.15,.07);
      }
      return;
    }
    box(g,stone?limestone:cream,0,height*.5+.11,0,width,height,.63);
    for(const y of [.23,height+.1])box(g,stone?ash:wood,0,y,0,width+.055,.12,.69);
    if(!fort)for(const x of [-1,1])box(g,beam,x*(width*.5-.036),height*.5+.1,.317,.08,height,.06);
    for(let y=.51;y<height;y+=.72){
      box(g,shadow,0,y,.326,.24,.31,.046);
      box(g,level>=9?light:pine,0,y,.354,.136,.22,.025);
      box(g,wood,0,y-.172,.343,.33,.054,.102);
    }
    if(fort){
      box(g,mortar,0,height+.19,0,width+.115,.17,.75);
      for(const x of [-.28,.28])for(const z of [-.26,.26])box(g,limestone,x,height+.35,z,.2,.225,.2);
      if(level>=10)drum(g,roofPaint?.[0]||claret,0,height+.552,0,.358,.592,.065,8);
    }else if(maker){
      box(g,shadow,0,height+.2,0,width+.07,.14,.72);
      for(const x of level>=9?[-.185,.185]:[0]){
        drum(g,red,x,height+.37,0,.139,.4,.92,6);
        drum(g,ash,x,height+.576,0,.16,.088,1,6);
      }
    }else gable(g,0,height+.21,0,width+.12,.42,.77,[deep,blue]);
  }

  function standard240(root,type,l){
    if(l<2)return;
    const x=type==='keep'?2.05:1.26,z=type==='keep'?2.19:1.32;
    const tier=Math.floor((l-1)/3),cloth=roofPaint?.[1]||[deep,jade,claret,0x552574][tier];
    const h=1.06+.23*tier;
    const pole=group(root,x,0,z);
    pole.name='Guild standard '+l;
    box(pole,tier<2?oak:limestone,0,h/2,0,.091,h,.091);
    box(pole,tier<2?beam:gold,-.18,h,0,.58,.074,.08);
    box(pole,cloth,-.19,h-.31,0,.383,.55,.052);
    box(pole,tier===0?cream:gold,-.19,h-.556,0,.4,.064,.07);
    for(let i=0;i<1+(l-1)%3;i++)box(pole,light,-.19,h-.139-i*.134,.037,.21,.074,.044);
    if(tier>=1)box(pole,shadow,0,.207,0,.21,.414,.21);
    if(tier>=2)box(pole,gold,0,h+.112,0,.16,.157,.157,PI/4);
    if(tier===3)box(pole,light,0,h+.279,0,.084,.23,.084);
  }
  return function makeBuilding(type, level = 1, paint = 0, turn = 0, variant = 0, school = '', bells = 0) {
    const root = new THREE.Group();
    root.name = type;
    root.rotation.y = turn * PI / 2;
    roofPaint = paints[paint];
    if (wardRoofs[type]) ward(root,type,Math.min(5,level));
    else if (civic[type]) civic[type](root, Math.min(5,level));
    else if(type==='house')house(root,Math.min(3,level),variant);
    else factories[type](root, Math.min(3, level));
    if (factories[type] && level >= 4) masterwork(root, type, Math.min(5,level));
    if (level >= 5 && type !== 'keep') {
      box(root, shadow, 0, .048, 0, 3.071, .096, 3.071);
      box(root, gold, 0, .102, 0, 3.115, .067, 3.115);
      box(root, mortar, 0, .142, 0, 3.035, .076, 3.035);
    }
    if (level >= 6) advancedWork(root,type,level);
    streetFront250(root,type,level);
    standard240(root,type,level);
    if(level>=4&&school)specialty(root,type,level,school);
    if(type==='keep'&&bells){
      for(const side of [-1,1]){
        const rail=group(root,side*1.025,2.64,1.66);
        for(const x of [-.47,.47])box(rail,oak,x,-.17,0,.064,.89,.086);
        box(rail,oak,0,.27,0,1.07,.08,.136);
        box(rail,gold,0,-.135,0,1.006,.05,.128);
      }
      for(let i=0;i<bells;i++){
        const bell=group(root,(i%2?1:-1)*(.72+.305*(Math.floor(i/2)%3)),2.77-.405*Math.floor(i/6),1.67);
        drum(bell,gold,0,0,0,.109,.206,.58,8);
        drum(bell,gold,0,-.096,0,.139,.06,.74,8);
        drum(bell,shadow,0,-.143,0,.038,.064,1,6);
      }
    }
    return root;
  };
})();
