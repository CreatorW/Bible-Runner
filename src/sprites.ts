// Jedes Zeichen ist ein Bildpunkt von 2 × 2 Pixeln, wie beim Original-Dino.

const COLORS: Record<string, string> = {
  k: '#2a1a2e', s: '#c98a5c', c: '#f0d9a0', C: '#cfae6c', w: '#efe9dc', r: '#c2453d', R: '#8c2f35',
  y: '#e9b44c', b: '#8d5a34', t: '#c8693c', T: '#9a4a2f', u: '#e08e55', d: '#a89a86', D: '#7d7063',
  g: '#6d8b3c', G: '#48642f', p: '#e8657a', P: '#b8425f', o: '#f2a24a', h: '#5b3a2e', H: '#3f2823',
  m: '#d9a441', n: '#35568f', v: '#9fd4e0', V: '#5aa3bd', B: '#3d6fa8', x: '#26477a', l: '#8f77b8', L: '#66518f',
}

const HERO_BODY = `
........cccccc.....bb.
.......cccccccc...b..b
......ccccccccc...b..b
......CCCCCCCCC......b
......ccssssss......b.
......ccsskssk......b.
......ccsssssss.....b.
......cwwsssss......b.
......cwwwwwww......b.
......Cwwwwwww......b.
.....rrrwwwwwr......b.
....rrrrwwwwrrr.....b.
....rrRrrwwrrrrr....b.
....rrRrrrwrrrrrrsssb.
....rrRrrrrrrr.rrsssb.
....rrRrrrrrr.......b.
....yyyyyyyyy.......b.
....rrrrrrrrrr......b.
...rrrrRrrrRrr......b.
...rrrRrrrrRrrr.....b.
...rrrRrrrrrRrr.....b.`
const STAND = `
.....ss....ss.......b.
.....ss....ss.......b.
.....kkk...kkk......b.`
const RUN_A = `
...ss........ss.....b.
..ss..........ss....b.
..kk..........kkk...b.`
const RUN_B = `
......ss.ss.........b.
.......sss..........b.
.......kkkk.........b.`

const DUCK_BODY = `
.................cccccc......
................cccccccc.....
......rrrrrrr..ccCCCCCCC.....
...rrrrrrrrrrrrccssssss......
..rrrrrrrrrrrrrccsskssk......
.rrRrrrrrrrrrrrcwsssssss.....
.rrRrrrrrrrrrrrwwwssss.......
.rrrRrrrrrrrrrrwwwwwww.......
..rryyyyrrrrrrr.wwww.........
..rrrrrrrrrrrrsss............
bbbbbbbbbbbbbbsssbbbbbbbbbbbb`
const DUCK_A = `
...ss........ss..............
..kk..........kkk............`
const DUCK_B = `
......ss..ss.................
.......kk.kkk................`

const CHARIOT = `
..............................kk........
.............................hhhk.......
............................hhhhhhh.....
....nyny...................kkhhhkhhh....
...ynynyn.................kkhhhhhhhhh...
...nssssn.................khhhhhh.hhh...
...ysskss................kkhhhhh........
....ssss.................khhhhhh........
...wwwwww.........bbbbbbbrrrrhhh........
..wwwwwwwsssssbbbb......hrrrhhhh........
..wwwwww..........hhhhhhhhhhhhhh........
mmmmmmmmm....HH.hhhhhhhhhhhhhhhh........
myymyymym...HH.hhhhhhhhhhhhhhhhh........
myymyymym...H..hhhhhhhhhhhhhhhh.........
mmmmmmmmmbbbbbbbhhhhhhhhhhhhhh..........
..kkkkk........hhhh.......hhhh..........
.k..k..k.......hhh.........hhh..........`
const CHARIOT_A = `
k...k...k.....hh............hhh.........
kkkkkkkkk....hh...............hh........
k...k...k....hh................hh.......
.k..k..k......kk................kk......
..kkkkk.................................`
const CHARIOT_B = `
k.k...k.k......hhh........hhh...........
k..k.k..k........hh.....hh..............
k..k.k..k.........hh...hh...............
.kk...kk...........kk.kk................
..kkkkk.................................`

const ART = {
  heroStand: HERO_BODY + STAND,
  heroA: HERO_BODY + RUN_A,
  heroB: HERO_BODY + RUN_B,
  duckA: DUCK_BODY + DUCK_A,
  duckB: DUCK_BODY + DUCK_B,
  chariotA: CHARIOT + CHARIOT_A,
  chariotB: CHARIOT + CHARIOT_B,
  jar: `
..TTTTT..
...ttt...
...uTt...
..uuttt..
.uuttttT.
uuttttttT
utttttttT
yyyyyyyyy
utyttytyT
tyttyttyT
yyyyyyyyy
uttttttTT
.utttttT.
.utttttT.
..tttTT..
..tttTT..
...TTT...`,
  bricks: `
....uuuuuTuuuuu.
....tttttTttttt.
....tttttTttttt.
....TTTTTTTTTTT.
..uuuuuTuuuuuTuu
..tttttTtttttTtt
..tttttTtttttTtt
..TTTTTTTTTTTTTT
uuuuTuuuuuTuuuuu
ttttTtttttTttttt
ttttTtttttTttttt
TTTTTTTTTTTTTTTT
uuuuuuTuuuuuTuuu
ttttttTtttttTttt`,
  pillar: `
...c....cc...
..ccc..cccC..
..cccccccCC..
.cccccccccCC.
.CCCCCCCCCCC.
..cBcccBcCC..
..cBcrcBcCC..
..cccrcccCC..
..crrrrrcCC..
..cccrcccCC..
..cBcccBcCC..
..cBBBBBcCC..
..cccccccCC..
..cyyyyycCC..
..cycccycCC..
..cycycycCC..
..cycccycCC..
..cyyyyycCC..
..cccccccCC..
..cBcBcBcCC..
..cBcBcBcCC..
..cccccccCC..
.cccccccccCC.
ccccccccccCCC
CCCCCCCCCCCCC`,
  bush: `
.......b.......
..g....b...g...
..gg..gb..gg...
...bg..b.gb..g.
.g..b.gb.b..gg.
.gg.b..bb..gb..
..bb.b.b..b..g.
g..b.bgb.b.gb..
gg..bb.bb.bb..g
.bb..b.b.b...gg
..gb..bbb..bbb.
g...b..b..b..g.
gbb..b.b.b.bb..
...bb.bbb.b....
.g...bbbbb..bbg
..bbb..b..bb...
......bbb......`,
  rock: `
......dddd........
....ddddddd..dd...
...ddddddDDdddddd.
..dddddddDDddddDD.
..ddddDdddddddDDD.
.dddddDDddddddDDD.
.ddddddDddddDDDDD.
dddddddddddDDDdDDD
ddddDdddddddDDddDD
dddDDdddddddddddDD
ddddddddDDDddddDDD
dddddddDDDDDDDDDDD
DDDDDDDDDDDDDDDDDD`,
  boulder: `
.....ddd........
...ddddddd......
..dddddddDD.....
..ddddddDDD.....
.ddddDddddDD....
.dddDDddddDD....
.ddddDdddDDD....
..dddddddDDDD...
.dddddddddDDD...
.ddddddDddDDD...
ddddddDDdddDDD..
ddddddDddddDDD..
dddDdddddddDDD..
ddDDddddddDDDD..
dddDdddddDDDDDD.
ddddddddDDdddDD.
ddddddddDddddDDD
dddddDddddddDDDD
ddddDDdddddddDDD
dddddDdddddddDDD
ddddddddddDddDDD
dddddddddDDDDDDD
dddddddDDDDDDDDD
DDDDDDDDDDDDDDDD`,
  coral: `
..p.......p...
..p...p...pp..
.pp...p..p.p..
.p.p..pp.p....
.p.p.pp..pp.p.
.pp..p...p.pp.
..p..pp.pp.p..
p.pp..p.p.pp.p
p..p..ppp.p..p
pp.pp.pP.pp.pp
.p..p.pPpp.pp.
.pp.pppP.p.p..
..ppPpPPppPp..
...pPPPPPPP...
....PPPPPP....
.....PPPP.....
...PPPPPPPP...`,
  tallCoral: `
......l......
..l...l...l..
..l..ll...l..
..ll.l..l.l..
l..l.l..lll..
l..lll...l..l
ll..ll..ll..l
.l...l..l..ll
.ll..ll.l..l.
..l...lll.ll.
..ll..lL..l..
...ll.lL.ll..
l...llLL.l...
ll...lLLll..l
.ll..lLLl..ll
..ll.lLL..ll.
...lllLL.ll..
....llLLll...
.....lLLL....
.....lLLL....
.....lLLL....
....llLLL....
....lLLLLL...
...llLLLLL...
..LLLLLLLLL..`,
  birdA: `
...........ww..........
..........www..........
.........wwww..........
........wwwww..........
.......wwwwww..........
...kk..wwwwww..........
..kkkk.wwwwwwww........
.kk.kkkwwwwwwwwwww.....
kk....wwwwwwwwwwwwwkk..
k......wwwwwwwwwwwwwkkk
k.........wwwwwww...kk.
............s..........
.............sss.......
.......................`,
  birdB: `
.......................
.......................
.......................
...kk..................
..kkkk.wwwwwwww........
.kk.kkkwwwwwwwwwww.....
kk....wwwwwwwwwwwwwkk..
k.....wwwwwwwwwwwwwwkkk
k......wwwwwwwwww...kk.
.......wwwwww..........
........wwwww..........
.........wwww..........
..........wws..........
...........w.sss.......`,
  fish: `
.........oo............
........ooooo..........
.....vvvvvvvvvv......o.
...vvvvvvvvvvvvvv...oo.
..vvkvvVvvVvvvvvvv.oo..
.vvvvvVvvVvvVvvvvvooo..
.vvvvvVvvVvvVvvvvvooo..
..wwwwVvvVvvVvvvVV.oo..
...wwwwwwwwwwwVVV...oo.
.....wwwwwwwwww......o.
........oooo...........
.........oo............`,
  bread: `
............
...uuuuuu...
.uuccccccuu.
uccckccccccu
uccccccckccu
uckccccccccu
ucccccckcccu
uccckccccctu
.utccccccut.
..ttttttt...
............
............`,
  cup: `
.wwwwwwwwww.
.dwwwwwwwwd.
.wddddddddd.
.wwvwwwwwdd.
..wvwwwwdd..
..wwwwwwdd..
...wwwwdd...
.....wd.....
.....wd.....
.....wd.....
...wwwwdd...
..wwwwwwdd..`,
  cloak: `
...BB..BB...
..BBByyBBB..
.BBBByyBBBB.
BBBBByyBBBBB
BBxBByyBBxBB
BB.BByyBB.BB
...BByyBB...
...BByyBB...
..BBByyBBB..
..BxByyBxB..
..BxByyBxB..
..yyyyyyyy..`,
  chest: `
............
............
.bbbbbbbbbb.
bbbbbbbbbbbb
byybbbbbbyyb
hhhhhhhhhhhh
byybbyybbyyb
bbbbbyybbbbb
bhbbbbbbbbhb
bhbbbbbbbbhb
bbbbbbbbbbbb
hhhhhhhhhhhh`,
  lamb: `
............
.......www..
.......wwkk.
..wwwwwwkkkk
.wwwwwwwwkk.
wwwdwwwwww..
wwwwwwdwww..
wwdwwwwwww..
.wwwwwwwww..
..kk...kk...
..kk...kk...
............`,
  drum: `
....yyyy....
..rrccccrr..
.rccccccccr.
.yccccccccy.
rccccccccccr
rccccccccccr
rccccccccccr
.yccccccccy.
.rccccccccr.
..rrccccrr..
....yyyy....
............`,
  treasure: `
....................
....................
....................
...bbbbbbbbbbbbbb...
..bbbbbbbbbbbbbbbb..
.yyybbbbbbbbbbbbyyy.
.yyybbbbbbbbbbbbyyy.
.yyyyyyyyyyyyyyyyyy.
.hhhhhhhhhhhhhhhhhh.
.yyybbbbyyyybbbbyyy.
.yyybbbbykkybbbbyyy.
.yyybbbbyyyybbbbyyy.
.yyybbbbbbbbbbbbyyy.
.yyyyyyyyyyyyyyyyyy.
.hhhhhhhhhhhhhhhhhh.`,
  treasureOpen: `
..hhhhhhhhhhhhhhhh..
.yyyhhhhhhhhhhhhyyy.
.yyyhhhhhhhhhhhhyyy.
.yyyhhhhhhhhhhhhyyy.
.yyyyyyyyyyyyyyyyyy.
..cccccccccccccccc..
..cwcwcwcwcwcwcwcc..
.yyyyyyyyyyyyyyyyyy.
.hhhhhhhhhhhhhhhhhh.
.yyybbbbyyyybbbbyyy.
.yyybbbbykkybbbbyyy.
.yyybbbbyyyybbbbyyy.
.yyybbbbbbbbbbbbyyy.
.yyyyyyyyyyyyyyyyyy.
.hhhhhhhhhhhhhhhhhh.`,
  spark: `
.....yy.....
.....yy.....
..yyyccyyy..
..ycccccwy..
.yccccccccy.
yycckcckccyy
yycckcckccyy
.ycpccccpcy.
..ycckkccy..
..yyccccyy..
.....yy.....
.....yy.....`,
  light: `
.....c......
..c..c...c..
...c....c...
.....yy.....
....ywwy....
cc.ywwwwy.cc
...ywwwwy...
....ywwy....
.....yy.....
...c....c...
..c..c...c..
.....c......`,
  cloud: `
............
....www.....
...wwwwww...
..wwwwwwww..
.wwwwwwwwww.
wwwwwwwwwwww
wwwwwwwwwwww
.vvvvvvvvvv.
............
..B..B..B...
.B..B..B....
............`,
  tree: `
....ggg.....
..gggggggg..
.ggrggggggg.
.ggggggrggg.
ggggggggggGg
gggrgggggGGg
.ggggGgrGGg.
..GGGbbGGG..
.....bb.....
.....bb.....
.....bb.....
....bbbb....`,
  sun: `
.....yy.....
..y......y..
....yyyy....
...ymmmmy...
..ymmmmmmy..
y.ymkmmkmy.y
y.ymmmmmmy.y
..ymmkkmmy..
...ymmmmy...
....yyyy....
..y......y..
.....yy.....`,
  smallFish: `
............
....oo......
...oooo.....
..vvvvvv...o
.vvvvVvvv.oo
vvkvvVvvVooo
vvvvvVvvVooo
.wwwvVvvv.oo
..wwwwvv...o
...oo.......
............
............`,
  lion: `
......TTTT..
.....TTttTT.
h...TTmmmmTT
.b..TmkmmkmT
.b..TmmmmmmT
.bmmTTmkkmTT
.mmmmTTmmTT.
.mmmmmTTTT..
.mmmmmmmm...
.mm.mm.mm...
.mm.mm.mm...
.ss.ss.ss...`,
  elephant: `
.....ddddddd......
...ddddddddddd....
..dddddddDDdddd...
.ddddddddDDDdddd..
dddddddddDDDdkdd..
dddddddddDDDddddd.
dddddddddDDddddddd
Ddddddddddddd.w.dd
D.ddddddddddd...dd
..ddddddddddd...dd
..ddd...ddd....dd.
..ddd...ddd.......
..ddd...ddd.......
..ddd...ddd.......
..DDD...DDD.......
..DDD...DDD.......`,
  adam: `
...hhhhhh...
..hhhhhhhh..
..hhssssss..
..hsskssks..
..ssssssss..
...ssskss...
....ssss....
..ssssssss..
.ssssssssss.
.ss.ssss.ss.
.ss.ssss.ss.
.ss.ssss.ss.`,
  eve: `
...hhhhhh...
..hhhhhhhh..
.hhhssssss..
.hhsskssks..
.hhsssssss..
.hhhsskss...
.hhhssss....
.hhhhhhhhh..
.hhhhhhhhhh.
.hhhhhhhhhh.
.hhhhhhhhhh.
.hhhhhhhhhs.`,
}

export type Name = keyof typeof ART | `${'man' | 'woman'}${'' | 'Duck'}${'A' | 'B'}` | 'heroRaised'

function paint(art: string, swap: Record<string, string> = {}) {
  const rows = art.trim().split('\n')
  const canvas = document.createElement('canvas')
  canvas.width = rows[0].length * 2
  canvas.height = rows.length * 2
  const g = canvas.getContext('2d')!
  rows.forEach((row, y) => [...row].forEach((char, x) => {
    const color = COLORS[swap[char] ?? char]
    if (!color) return
    g.fillStyle = color
    g.fillRect(x * 2, y * 2, 2, 2)
  }))
  return canvas
}

export function loadSprites() {
  const sprites = Object.fromEntries(Object.entries(ART).map(([name, art]) => [name, paint(art)])) as Record<Name, HTMLCanvasElement>
  // Das Volk ist Moses Figur ohne Stab, in anderen Farben.
  const woman = { b: '.', w: 'B', c: 'l', C: 'L', r: 'B', R: 'x', y: 'c' }
  const man = { b: '.', w: 'h', c: 'w', C: 'd', r: 'g', R: 'G', y: 'b' }
  for (const [who, swap] of [['woman', woman], ['man', man]] as const) {
    for (const leg of ['A', 'B'] as const) {
      sprites[`${who}${leg}`] = paint(ART[`hero${leg}`], swap)
      sprites[`${who}Duck${leg}`] = paint(ART[`duck${leg}`], swap)
    }
  }
  sprites.heroRaised = paint(ART.heroStand, { b: '.' })
  return sprites
}
