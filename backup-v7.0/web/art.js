// Solid facets and rim lights keep the enamel readable at small sizes.
window.art = (() => {
  const ink = '#311d24';
  const line = (d, color = ink, width = 3) =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none"/>`;
  const face = (color, d) => `<path fill="${color}" stroke="none" d="${d}"/>`;
  const shape = (color, d, w = 3.5) => `<path d="${d}" stroke-width="${w}" fill="${color}"/>`;
  const ellipse = (x, y, rx, ry, color, w = 0) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${color}" stroke-width="${w}"/>`;
  const dot = (x, y, r, color, w) => ellipse(x, y, r, r, color, w);
  const group = (transform, inner) => `<g transform="${transform}">${inner}</g>`;
  const glint = (x, y, s = 1) => group(`translate(${x} ${y}) scale(${s})`,
    face('#fffce2', 'M0-9Q1-1 7 0Q1 1 0 9Q-1 1-7 0Q-1-1 0-9'));
  const rivet = (x, y) => dot(x, y, 3, '#eb9c23', 1.8) + dot(x - .8, y - .9, 1.3, '#fff7a6');
  const plume =
    shape('#ce2234', 'M42 25C41 4 21-1 11 11Q5 17 5 32L13 25L11 35Q22 30 23 22Q25 14 33 24Z') +
    face('#ff533b', 'M8 24C9 2 33 1 37 16Q22 7 15 19Z') +
    line('M13 13Q20 5 29 10', '#ffaf5e', 2.4) +
    shape('#f9bd43', 'M31 23L31 16L40 13L46 20L40 25Z', 2.5) +
    face('#fff29a', 'M34 16L39 15L42 19L37 21Z');
  const helmet = plume +
    shape('#66738e', 'M24 60L17 56L21 41Q20 21 40 19Q57 17 62 37L65 53L46 67Z') +
    face('#b1ccdb', 'M23 42Q22 22 42 21Q54 21 59 34L38 42L28 55L20 54Z') +
    face('#f0fffb', 'M31 36Q32 23 44 22Q51 22 56 32L43 34L38 46L35 35Z') +
    line('M23 44L20 54L28 56', '#465374', 3) +
    shape('#ffc048', 'M33 37Q33 25 42 19Q47 17 52 21Q43 25 43 36Z', 2.3) +
    line('M37 34Q37 27 45 21', '#fff293', 2.5) +
    shape('#222034', 'M29 39L61 34L65 46L46 55Z', 2.8) +
    face('#fcc446', 'M46 43L53 41L50 45L47 46Z') +
    shape('#8fa3bb', 'M25 39L53 32L63 31L67 38L53 38L41 43L28 44Z', 2.6) +
    line('M30 39L54 33L62 33', '#fffde8', 2.5) +
    shape('#8393ac', 'M29 43L40 47L54 42L64 41L67 57L53 69L32 59Z', 3) +
    face('#d2e8ee', 'M53 44L63 43L65 56L54 66Z') +
    face('#56627f', 'M32 48L40 50L52 66L34 58Z') +
    line('M34 46L40 49L54 44L62 43', '#f3ffff', 2) +
    line('M41 53L42 57M47 51L48 60M53 49L54 60M59 48L60 55', '#302636', 2.6) +
    dot(30, 41, 6, '#f6b639', 2.5) + dot(30, 41, 3, '#b76118') +
    dot(29, 39, 2, '#fff2a0') + glint(53, 31, .77);
  const log = (x, y) => group(`translate(${x} ${y})`,
    shape('#945036', 'M0-11L36-11C47-10 47 10 37 11H0Z') +
    face('#d87a38', 'M0-9H35Q41-9 42-3L14 0H0Z') +
    line('M9-6H23M29-6H37', '#ffbd61', 2.6) +
    line('M9 7L22 5H33L39 3M22 0H30', '#632f23', 2.2) +
    ellipse(0, 0, 11, 11, '#ffcc76', 3.2) +
    line('M3 6Q-5 8-6 1Q-6-6 0-6Q6-6 6-1Q6 3 1 3L-1 0', '#af5526', 2.3) +
    line('M-8-3Q-5-9 0-9', '#fff6b4', 1.9));
  const coin = (x, y) => group(`translate(${x} ${y})`,
    shape('#d67a16', 'M-20 0L-20 9C-18 20 19 19 20 9V0Z', 3) +
    line('M-13 6V12M-6 7V14M1 8V14M12 7V12', '#ffc633', 3) +
    ellipse(0, 0, 20, 7.5, '#ffdf48', 2.6) +
    ellipse(0, 0, 13, 4, '#e6911d') + line('M-16-2Q-7-8 6-5', '#fff4a3', 2));
  const blade =
    shape('#bccfdf', 'M34 46L32 16L40 3L48 16L46 46L40 52Z') +
    face('#fcfffe', 'M40 7V44L36 41L34 16Z') +
    face('#7985a3', 'M41 12L46 18L44 43L41 44Z') +
    line('M40 20V42', '#819ab6', 1.7) +
    shape('#994633', 'M35 49H45V70H35Z', 3) +
    line('M37 55L43 52M37 61L43 58M37 67L43 64', '#ec9751', 2.1) +
    shape('#f2ac2a', 'M21 47L24 41L34 43L40 40L46 43L56 41L59 47L55 51L46 49L40 54L34 49L25 51Z', 3) +
    line('M24 46L26 44L35 46M47 45L54 44', '#fff9b4', 2.5) +
    dot(40, 47, 4, '#e74234', 2.4) + dot(39, 46, 1.4, '#ffc989') +
    dot(40, 71, 5.5, '#f8ac28', 3) + dot(39, 69, 2.3, '#fff4b8');
  const icons = {
    hero: dot(40, 40, 39, '#104352') + dot(37, 35, 33, '#197277') +
      face('#4cb4a7', 'M8 38L17 43L15 32L25 42L52 25L65 19L60 30L73 27L63 41L21 52Z') +
      shape('#9c2435', 'M10 63Q14 54 24 50L42 55L55 62L61 71Q33 87 10 63Z', 2.2) +
      face('#f64a34', 'M14 62Q17 56 26 55L42 61L43 68L27 63L34 71Z') +
      shape('#6c7d96', 'M12 65Q18 54 33 64L45 77Q24 79 12 65Z', 2) +
      face('#d3e8ea', 'M16 65Q20 59 30 64L36 70L24 67Z') +
      line('M33 65L42 76', '#efb548', 3.4) + helmet + glint(66, 23, .7),
    helm: group('translate(0 -1) scale(1.1)', helmet),
    wood: group('translate(-2.5 -2) rotate(-28 40 40)', log(11, 45) + log(30, 55) + log(22, 33)),
    stone:
      shape('#68748f', 'M17 44L24 20L45 10L64 20L70 42L52 57Z') +
      face('#b6c6d7', 'M20 42L26 21L45 13L44 33L34 47Z') +
      face('#e7f0f5', 'M26 21L45 12L61 21L44 32Z') +
      face('#8998b1', 'M44 32L61 21L68 42L50 48Z') +
      line('M25 23L44 33L59 24', '#faffff', 2.3) +
      shape('#65708b', 'M5 48L16 33L32 29L44 43L43 62L23 68L6 60Z') +
      face('#9bacbf', 'M7 48L17 35L29 45L24 65L8 59Z') +
      face('#d8e6eb', 'M9 46L17 34L31 31L41 42L25 48Z') +
      line('M10 46L25 48L39 43', '#f6fff7', 2.5) +
      shape('#616984', 'M32 65L41 48L59 40L72 48L76 62L61 70L43 70Z') +
      face('#a3b5cb', 'M35 64L42 49L57 55L54 68H44Z') +
      face('#dce7ef', 'M42 49L59 42L70 49L57 56Z') +
      line('M43 50L56 56L68 51', '#f9fffa', 2.2),
    food: group('rotate(-32 40 41)',
      shape('#ae5124', 'M6 51Q4 39 17 27Q29 16 51 18Q76 20 76 44Q76 60 46 62Q12 64 6 51Z') +
      face('#e58428', 'M8 49Q12 22 42 20Q70 17 74 42Q51 61 8 49Z') +
      face('#ffbf4d', 'M11 42Q21 17 51 21Q65 22 70 35Q43 26 11 42Z') +
      line('M10 49Q37 58 70 46', '#ffca62', 2.8) +
      face('#ab4d1f', 'M19 28Q33 24 32 43L25 36ZM34 21Q49 19 48 40L42 33ZM51 20Q65 23 62 39L56 31Z') +
      line('M20 28L28 39M36 22L44 36M53 22L59 34', '#fff2ac', 4) +
      line('M15 36L18 33M31 25L32 25M49 24L50 24M18 54L24 55', '#fff6b8', 2.2)),
    gold: coin(26, 49) + coin(27, 38) + coin(25, 27) + coin(27, 16) +
      group('rotate(24 54 49)',
        ellipse(54, 49, 21, 23, '#d4730a', 3.7) +
        ellipse(51, 48, 18, 22, '#ffdc3f', 2.5) +
        ellipse(51, 48, 13, 17, '#f39512', 2) +
        face('#ffe552', 'M51 34L55 44L62 48L55 52L51 62L47 52L40 48L47 44Z') +
        face('#fff69c', 'M51 34V48H40L47 44Z') +
        line('M38 41Q43 28 53 29', '#fffdb4', 2.9)) + glint(44, 27, 1) + glint(11, 16, .8),
    build: group('translate(2 7) scale(.92) rotate(39 40 40)',
      shape('#8f442c', 'M34 13L46 13L47 70L43 76H35L31 71L34 48Z') +
      face('#e29748', 'M36 13H40L39 73L34 70Z') +
      line('M34 48L45 44M34 56L45 52M33 64L45 60M34 71L45 67', '#602a26', 3) +
      shape('#e69924', 'M31 33H48V41L32 43Z', 3) +
      shape('#68748f', 'M9 15L15 10H46L58 13L70 26L70 34L54 29L43 33H14L9 29Z') +
      face('#b2cada', 'M11 16L15 12H45L57 15L66 25L51 22H11Z') +
      face('#ecfaff', 'M12 16L16 12H45L57 15L48 17Z') +
      shape('#adc5d4', 'M8 11L15 8L20 13V32L15 37L8 33Z', 3) +
      face('#f0ffff', 'M10 13L14 11V28L10 31Z') +
      shape('#eaa02b', 'M29 9L47 9L49 30L39 37L28 30Z', 3) +
      line('M31 28L32 12H43', '#fff69f', 2.8) +
      dot(39, 22, 5.2, '#a74722', 2) + dot(38, 21, 2.5, '#fff4aa')) + glint(29, 24, .8),
    bag:
      shape('#a54d29', 'M27 19Q26 4 41 4Q56 4 55 22L48 22Q46 11 41 11Q34 11 34 22Z') +
      shape('#77382e', 'M15 41L6 43L4 63L11 68H68L75 63L73 43L62 40Z') +
      line('M8 47L15 48M65 48L72 47', '#ffba54', 3) +
      shape('#a7512d', 'M16 28Q16 16 35 16H46Q63 16 64 31L66 64Q66 73 54 74H24Q13 74 13 62Z') +
      face('#cc7132', 'M19 33L60 33L63 61L55 68L18 66Z') +
      shape('#b36131', 'M13 23Q14 13 41 14Q65 13 67 23L64 36Q60 44 41 45Q22 45 15 36Z') +
      face('#ec9642', 'M16 24Q17 17 40 16Q62 16 64 23L62 31Q37 22 17 32Z') +
      line('M19 23Q23 18 42 19M18 34Q39 47 62 34', '#ffcc70', 2.4) +
      shape('#71362b', 'M34 15L46 15L45 44L40 50L35 44Z', 2.7) +
      shape('#ffbe39', 'M31 27H49V42H31Z', 2.8) +
      face('#7f3725', 'M35 31H45V38H35Z') + line('M40 29V35M34 29H46', '#ffed90', 2.7) +
      shape('#8c3b25', 'M23 51L39 49L56 51V65L51 69H28L23 65Z', 2.7) +
      shape('#df8135', 'M22 50H57L56 56L40 62L22 56Z', 2.7) +
      line('M25 53H52', '#ffc467', 2) + rivet(40, 58),
    quest: group('translate(0 1.5) rotate(16 40 40)',
      shape('#b66937', 'M13 12Q13 6 22 6H58L65 13V25H13Z') +
      shape('#f8dc8f', 'M19 13Q20 6 26 6H59L62 22Q59 45 62 62Q65 72 56 72H15L15 57Q23 41 19 13Z') +
      face('#fff4bc', 'M22 15L51 11L54 32L55 54L22 56L25 39Z') +
      shape('#efba65', 'M57 21Q54 12 58 7Q63 3 67 10L68 21Z', 3) +
      line('M29 19H47M26 25H50M27 33H43M26 40H38M25 46H33', '#98512d', 2.8) +
      shape('#e6a854', 'M18 55H56Q49 65 56 72H17Q7 67 12 59Q14 55 18 55Z', 3.4) +
      line('M17 68Q13 63 18 60H45', '#fff6b6', 3) +
      shape('#c52337', 'M43 50L60 45L70 68L60 65L54 73Z', 3) +
      dot(54, 48, 14, '#e4332f', 3.4) + dot(54, 48, 9, '#a61d33', 2) +
      face('#ffb543', 'M47 45L52 47L54 42L56 47L61 45L59 53H49Z') +
      line('M44 44Q47 37 55 37', '#ff9b60', 2.7)),
    map:
      shape('#ffdc91', 'M7 20L27 11L48 19L68 11L75 59L51 68L29 61L4 70Z') +
      face('#d1924d', 'M28 14L47 21L50 65L30 59Z') +
      face('#fff4bc', 'M9 22L25 15L27 59L6 66ZM50 21L66 14L73 57L53 64Z') +
      face('#94b64c', 'M9 40L16 24L20 30L25 23L26 39L18 45ZM51 40L68 28L70 46L65 53L52 57Z') +
      face('#58aebf', 'M7 51L21 47L32 50L41 44L54 47L71 37L72 44L55 52L43 49L32 55L21 52L7 57Z') +
      line('M27 14L29 59M48 21L51 65', '#94542d', 2.3) +
      line('M15 57L18 54M21 49L21 45M24 40L28 38M34 38L37 40M41 45L44 48M50 53L54 53', '#753822', 3.4) +
      shape('#dd2830', 'M55 51Q36 29 37 20C37 0 70-3 72 19Q73 30 55 51Z') +
      face('#ff533a', 'M54 45Q39 27 40 19Q41 7 55 7Z') +
      dot(55, 21, 7.8, '#ffdd88', 3) +
      line('M43 17Q45 11 51 10', '#ffbb79', 3),
    sword: group('translate(40 40) rotate(-44) scale(1.13) translate(-40 -40)', blade) +
      group('translate(40 40) rotate(44) scale(1.13) translate(-40 -40)', blade) +
      glint(60, 19, .9) + glint(21, 18, .67),
    crown:
      shape('#dc781b', 'M6 23L24 34L40 10L56 34L74 23L64 62Q41 69 16 62Z') +
      face('#ffe244', 'M9 27L25 37L40 14L55 37L71 27L62 50Q40 43 17 50Z') +
      face('#ffaf18', 'M40 15L47 43L55 37ZM11 30L25 37L18 46ZM69 30L62 46L55 37Z') +
      line('M15 38L24 42L37 23', '#fff7a2', 3) +
      shape('#ffd344', 'M14 50Q40 45 66 50L64 63Q40 69 16 63Z', 3) +
      line('M19 53Q41 49 61 53', '#fff7b1', 3) +
      shape('#d62737', 'M40 30L51 44L40 58L29 44Z', 3) +
      face('#ff7952', 'M32 44L40 33V44Z') + face('#961433', 'M40 44H48L40 55Z') +
      dot(23, 57, 4, '#2daeba', 2.3) + dot(57, 57, 4, '#2daeba', 2.3) +
      dot(7, 23, 5, '#f9b02c', 3) + dot(73, 23, 5, '#f9b02c', 3) +
      dot(40, 10, 6, '#ffcb31', 3) + glint(39, 9, .68) + glint(36, 41, .6),
    shield:
      shape('#d98528', 'M40 4L71 15L69 39Q67 60 40 75Q13 60 11 39L9 15Z') +
      face('#ffda52', 'M11 16L40 6L69 16L63 21L44 19L40 72Q17 58 13 40Z') +
      shape('#982037', 'M40 14L62 21L60 39Q59 52 40 65Q21 52 20 39L18 21Z', 3) +
      face('#dc2b32', 'M40 16V63Q23 52 22 38L20 22Z') +
      line('M13 20L15 37M17 16L40 9L54 14', '#fff5a9', 2.4) +
      face('#ffc93d', 'M40 21L45 31L56 34L45 39L40 55L35 39L24 34L35 31Z') +
      face('#fff5b1', 'M40 21V35H25L35 31Z') +
      rivet(15, 18) + rivet(65, 18) + rivet(40, 69),
    axe: group('translate(-6 4) rotate(39 40 40)',
      shape('#94472a', 'M34 7L43 5L46 10L45 70L41 76L33 74L32 66Z') +
      line('M37 42L36 69', '#e39a4d', 3) +
      line('M34 60L43 56M34 66L43 62M36 72L43 68', '#51292a', 3.1) +
      shape('#7d93b1', 'M23 15L54 12L65 8Q73 28 58 46L48 31H33L22 40Q12 30 15 12Z') +
      face('#c6dbe6', 'M17 15L25 18L54 14L64 11Q57 20 57 29L50 25L26 26L20 31Z') +
      face('#f8fffb', 'M64 11Q70 27 58 43L55 37Q63 28 64 11M17 15Q18 26 25 34L22 37Q15 28 17 15') +
      shape('#ffbd3c', 'M30 13L47 11L49 32L41 37L31 33Z', 3) +
      line('M34 30V16L43 15', '#fff5a4', 2.7) + rivet(40, 23)) + glint(60, 43, .75),
    potion:
      shape('#aa592e', 'M28 6L52 6L49 23H32Z') +
      face('#efa14f', 'M31 8H48L44 14L33 15Z') +
      shape('#86b5c8', 'M30 22H50L51 32C76 42 73 75 40 75C7 75 4 42 29 32Z') +
      face('#e9ffff', 'M32 25H44L43 34Q59 36 61 51L23 65Q8 45 31 34Z') +
      shape('#a1173e', 'M18 47Q28 39 40 45Q54 50 61 44C74 77 6 82 18 47Z', 2.6) +
      face('#fc3542', 'M20 47Q30 41 40 46Q50 51 60 46Q53 64 32 66Q17 62 20 47Z') +
      line('M25 51Q23 54 27 58M29 38L32 36', '#fffdcb', 3.7) +
      shape('#f2aa31', 'M26 15H54L55 24H25Z', 3) +
      line('M29 18H44', '#fff59c', 2.8) +
      dot(43, 56, 3, '#ffbb95') + dot(47, 40, 2.6, '#db3042') + glint(55, 37, .9),
    steel: line('M6 44 26 22 59 17 74 38 55 61 19 65Z','#5382a4',4)+face('#bbe5f0','M7 44 27 23 59 18 43 40Z')+face('#799dbf','M8 45 43 41 55 60 20 64Z')+face('#476186','M43 41 59 18 73 38 55 60Z')+line('M10 44 43 41 58 20','none',2)+face('#fff9d1','M36 20 39 29 49 31 39 34 37 43 34 34 24 32 34 29Z'),
    brassKey: shape('#e39a30','M24 34A17 17 0 1 1 35 45L28 52L34 58L27 65L21 59L15 65L9 59L5 55Z')+
      line('M14 55L38 31','#ffec92',4)+dot(46,25,9,'#4b2d28')+dot(46,25,5,'#ffffcb'),
    gem:
      shape('#1b628c', 'M4 32L20 11H59L76 32L40 71Z') +
      face('#49ebe7', 'M7 31L21 13H58L73 31L40 68Z') +
      face('#148bb8', 'M8 32H25L40 68ZM55 32H72L40 68Z') +
      face('#096094', 'M25 32L40 68L17 42ZM55 32L40 68L63 42Z') +
      face('#31c5d3', 'M25 32H55L40 68Z') +
      face('#a8fff6', 'M24 31L40 13L55 31ZM8 31L21 14L24 31Z') +
      line('M7 32H73M21 14L25 32L40 14L55 32L59 14M25 32L40 68L55 32', '#154367', 2.5) +
      line('M29 35H49M29 29L40 17', '#f5ffef', 2.8) + glint(24, 30, 1.4) + glint(63, 22, .7),
    wolf:
      shape('#66748a', 'M8 6L29 18L40 14L51 18L72 6L68 31L76 46L68 45L72 56L58 54L48 69L40 74L32 69L22 54L8 56L12 45L4 46L12 31Z') +
      face('#acbac8', 'M13 13L28 20L40 16L52 20L67 13L57 31L64 34L54 38L40 63L26 38L16 34L23 31Z') +
      face('#4e5066', 'M40 22L46 30L53 24L59 28L46 42L40 56L34 42L21 28L27 24L34 30Z') +
      face('#382633', 'M13 13L24 22L16 27ZM67 13L64 27L56 22Z') +
      face('#f5f5e5', 'M11 51L20 39L30 42L40 55L50 42L60 39L69 51L55 49L45 66L40 69L34 66L25 49Z') +
      shape('#ffb625', 'M19 32L32 37L33 43L25 41ZM61 32L55 41L47 43L48 37Z', 2.7) +
      shape('#353143', 'M31 55L40 52L49 55L45 62H35Z', 2.6) +
      line('M36 56L40 55L44 56', '#8d90a2', 2.3) +
      line('M34 67L40 63L46 67', ink, 2),
    chest:
      shape('#954023', 'M6 36V26Q7 12 20 12H60Q73 12 74 26V38L71 68H9Z') +
      face('#dd7833', 'M8 34V25Q10 15 20 15H60Q69 15 72 25V34ZM10 45H70L69 58H11Z') +
      line('M8 30H72M12 54H68M11 60H69', '#753024', 2.6) +
      shape('#e7a532', 'M11 67L9 22L14 15L20 13L21 67ZM59 67V13L66 15L71 22L69 67Z', 2.9) +
      shape('#421f26', 'M6 33H74V45H6Z', 3.2) +
      line('M9 35H71M10 44H70M12 65H68', '#ffc344', 3) +
      line('M13 28V21L17 17M23 18H56M63 18L66 22V28', '#fff298', 3) +
      shape('#ffc133', 'M28 30H52V50L40 57L28 50Z', 3.2) +
      line('M31 46V33H48', '#fff391', 2.5) +
      dot(40, 40, 4.7, ink) + face(ink, 'M40 39L45 49H35Z') +
      rivet(16, 53) + rivet(64, 53) + glint(61, 18, .8),
    bow:
      line('M6 21L59 74', ink, 5) + line('M6 21L59 74', '#ffe698', 2) +
      shape('#b66227', 'M6 22L12 15Q41 4 57 23Q75 41 65 68L58 74Q62 44 49 31Q34 18 6 22Z') +
      line('M12 18Q36 8 51 21M60 31Q70 45 63 63', '#ffcb63', 3.4) +
      shape('#fcbd31', 'M39 26L48 15L65 32L54 41Z', 2.9) +
      line('M16 64L66 14', ink, 8) + line('M16 64L66 14', '#ffe298', 3.3) +
      shape('#adcfdf', 'M52 12L74 6L68 28L63 17Z', 3) +
      face('#efffff', 'M58 13L71 9L63 16Z') +
      shape('#df3733', 'M5 64L21 48L23 57L32 59L16 75L8 72Z', 3) +
      line('M8 72L23 57', '#ffb452', 2.4),
    fire:
      shape('#dd3320', 'M41 76C18 76 7 60 10 41L18 48Q13 30 29 17L28 32Q39 21 35 4Q57 12 57 39L66 26Q81 68 41 76Z') +
      face('#ff7b1a', 'M40 72Q12 69 15 49L24 57Q19 39 25 31L30 42Q43 29 41 12Q56 29 51 50L65 37Q72 68 40 72Z') +
      face('#ffcf23', 'M40 72Q22 68 24 49L32 57Q44 43 43 31L50 57L58 47Q62 68 40 72Z') +
      face('#fff8ab', 'M40 72Q26 69 37 54L39 62L45 49Q56 69 40 72Z'),
    search:
      shape('#a4642b','M43 52L55 41L75 63Q79 71 68 76Z')+
      line('M54 51L71 68','#ffe197',4)+dot(31,31,27,'#fabc4a')+dot(31,31,21,'#287888')+
      face('#69c8c3','M15 39Q13 18 36 16L45 24Q28 20 15 39Z')+glint(23,22,.9)+glint(42,36,.55),
    citadel:
      shape('#e6c28b','M8 72V32H25V42H55V32H72V72Z')+
      shape('#fff0bd','M28 58V24H52V58Z')+
      shape('#e95137','M23 25L40 4L57 25ZM4 32L16 13L29 32ZM51 32L64 13L76 32Z')+
      face('#795044','M35 31H45V42H35ZM16 41H21V51H16ZM59 41H64V51H59Z')+
      shape('#734338','M30 72V61Q40 42 50 61V72Z',3)+line('M40 58V70','#bf8052',2),
    anvil:
      shape('#71879a','M9 27H36V21H74V36L60 40Q44 52 65 58L70 70H18L23 59Q43 54 30 44Q17 44 9 27Z')+
      face('#bedcec','M12 29H38V23H72V30L40 36H21Z')+
      face('#39415f','M55 38L42 42L36 53L24 62L61 59Q44 54 55 38Z')+
      line('M26 62H62','#ffe297',3)+glint(22,15,1.1)+glint(38,7,.5),
    codex:
      shape('#138589','M4 20L40 27L76 20V64L40 72L4 64Z')+
      shape('#ffda88','M9 12Q26 9 40 21Q54 9 71 12V57Q51 54 40 66Q29 54 9 57Z')+
      face('#fff1c4','M12 15Q28 14 38 24V56L12 46ZM42 24Q54 14 68 15V46L42 56Z')+
      line('M40 23V62M18 29L31 33M18 39L31 43','#a16134',3)+
      shape('#308f9b','M55 22L63 33L55 45L47 33Z',2)+glint(56,9,.88),
    silver:
      shape('#689ac0','M5 51L14 23L29 14L40 35L51 8L69 16L73 49L45 70L17 67Z')+
      face('#acdded','M8 50L23 32L28 17L38 36L25 64ZM42 39L52 12L58 29L46 65L31 64Z')+
      face('#f8ffff','M16 24L28 17L23 34L8 50ZM43 37L52 12L66 17L57 28Z')+
      line('M46 65L59 30L70 48M23 34L39 36L29 63',ink,2.3)+glint(58,21,1.55),
    millstone:
      dot(40,40,34,'#79737e',4)+dot(37,35,29,'#bfb9aa',3)+
      line('M11 23L29 30M43 8L40 22M62 24L48 31M30 61L36 48M15 49L27 41M64 41L51 39','#86776a',4)+
      dot(37,35,9,'#403446',3)+line('M14 19Q25 5 42 9','#fff4ce',4),
    fish:
      shape('#5aa1b4','M4 43Q25 8 54 34L72 22L68 40L75 59L53 49Q25 71 4 43Z')+
      face('#d1f7ea','M9 45Q32 53 55 40Q30 69 9 45Z')+
      line('M27 27Q37 40 27 55M40 33L35 39L41 43M49 35L45 40L49 43',ink,3)+dot(19,38,4,ink),
    heart:
      shape('#a51638', 'M40 72C29 61 5 48 5 28C5 9 28 3 40 19C52 3 75 9 75 28C75 48 51 61 40 72Z') +
      face('#eb3035', 'M40 63C27 52 8 44 8 27C10 10 28 8 40 24C51 10 67 10 71 25Q71 42 40 63Z') +
      face('#ff634d', 'M11 33Q6 17 23 13Q34 14 40 25Q49 12 59 14L41 40L29 26Z') +
      line('M13 28Q14 17 24 17M50 20Q56 15 62 19', '#ffe3b0', 4) +
      glint(18, 23, .84),
  };
  return (name) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 80 80" width="100%" height="100%" aria-hidden="true" stroke="${ink}" stroke-linecap="round" stroke-linejoin="round">${Object.prototype.hasOwnProperty.call(icons, name) ? icons[name] : ''}</svg>`;
})();
