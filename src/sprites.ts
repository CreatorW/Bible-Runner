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
  vine: `
......bg.......
....gggb.......
......bbggg....
.......bg......`.repeat(11) + `
.....gggbg.....
....ggggbggg...
....gGggbggG...
.....G.gb.G....
......gGg......
.....ggGgg.....
......gGg......
.......G.......
.......G.......`,
  thornVine: `
......hb..b....
..b...hhbb.....
...bbhh........
......hb.......`.repeat(11) + `
...b.hhb.b.....
....bbhhb......
...b.bhbhbb....
..b.bhhbhh.b...
....bhbbbh.....
...bbhhbhhb....
..b...bhb..b...
......bh.......
.......b.......`,
  banner: `
.rrrrryyyrrrrr.
.rrrrryyyrrrrR.
.nnnnnyyynnnnn.
.nnnnnyyynnnnx.`.repeat(11) + `
.rrrrryyyrrrrr.
.rrrrryyyrrrrR.
.yyyyyyyyyyyyy.
.rrrrryyyrrrrr.
.RrrrryyyrrrrR.
.yyyyyyyyyyyyy.
.c.c.c.c.c.c.c.
.c.c.c.c.c.c.c.
.C.C.C.C.C.C.C.`,
  roller: `
.....dddddd.....
...dddddddddd...
..ddddDDdddddd..
.dddddddddddDdd.
.ddDdddddddddDd.
ddddddddDDddddDD
dddddddDDDDddddD
ddDDddddDDdddddD
ddDDdddddddddDDD
dddddddddddddDDD
ddddDddddddDDDDD
.dddddddddddDDD.
.DdddddDDddDDDD.
..DddddddDDDDD..
...DDDDDDDDDD...
.....DDDDDD.....`,
  planks: `
.uuuuuuuuuuuu...
.bbbbbbbbbbbbh..
................
..uuuuuuuuuuuuu.
..bbbbbbbbbbbbh.
................
uuuuuuuuuuuuuu..
bbbbbbbbbbbbbh..
................
.uuuuuuuuuuuuuuu
.bbbbbbbbbbbbbbh
.hh..........hh.
.hh..........hh.`,
  bucket: `
..dddddd..
.d......d.
d........d
kkkkkkkkkk
bkkhkkkkkb
bbkbbbbkbb
bbkbbbbbbb
dddddddddd
.bbbbbbbh.
.bbbbbbbh.
.bbbbbbbh.
.dddddddd.
..bbbbbh..
..hhhhhh..`,
  stump: `
...cccccccc...
..cCCccccCCc..
.bcccCCCCcccb.
.bbccccccccbb.
.bhbbbbbbbbhb.
.bbbhbbbhbbbb.
.bbbhbbbhbbbh.
.bhbbbbbhbbbh.
.bhbbhbbbbbbh.
.bbbbhbbbhbbh.
.bbbbhbbbhbbh.
.bhbbbbbbbbhh.
.bhbbbhbbbbhh.
bbbbbbhbbbbbhh
bbbhbbbbbhbbbh
bhh.bbhbb.hhbh
h...hhh.h...hh`,
  log: `
.....hhhhhh.....
...hhbbbbbbhh...
..hbbccccccbbh..
.hbccccccccccbh.
.hbccCCCCCCccbh.
hbccCccccccCccbh
hbccCccCCccCccbh
hbccCcCbbCcCccbh
hbccCcCbCccCccbh
hbccCccCcccCccbh
hbccCccccccCccbh
.hbccCCCCCCccbh.
.hbccccccccccbh.
..hbbccccccbbh..
...hhbbbbbbhh...
.....hhhhhh.....`,
  fountain: `
....w..w....
..w..vv..w..
.v.wvvvvw.v.
w.vvvwwvvv.w
.vvVvwwvVvv.
vv.VvwwvV.vv
v..VvwwvV..v
w..VvwwvV..w
...VvwwvV...
.v.VvwwvV.v.
...VvwwvV...
...VvwwvV...
...VvwvvV...
...VvwwvV...
...VvvwvV...
...VvwwvV...
...VvwwvV...
..vVvwwvVv..
..vVvwwvVv..
.vvVvwwvVvv.
.vVVvwwvVVv.
vvVvvwwvvVvv
wvvwvvvvwvvw
.wwvwwwwvww.`,
  wood: `
............
......uuuu..
.....uccccb.
....ucCbCcb.
...uuccccbb.
..uuuubbbbh.
.uccccbuuuu.
ucCbCcuccccb
uccccbucCbCb
.bbbb.uccccb
.......bbbb.
............`,
  pitch: `
............
...dddddd...
..d......d..
.d........d.
.kkkkkkkkkk.
.DkkhhkkkkD.
.DDkDDDkDDD.
.dDkDDDDDDD.
.dDDDDDDDDD.
.ddDDDDDDDD.
..ddDDDDDD..
...DDDDDD...`,
  dove: `
......ww....
.....www....
....wwww.ww.
...wwww.wwkw
d..wwwwwwwwo
dwwwwwwwww.g
.dwwwwwww.gg
..dwwwww..gG
...ddww..gg.
....o.o..G..
............
............`,
  altar: `
.....o......
....oyo.o...
...oyyoyo...
..oyycyyo...
..royycyor..
dddddddddddd
dDdddDddddDd
DDDDDDDDDDDD
.dddDdddDdd.
.ddDDdddDdd.
.DDDDDDDDDD.
.ddDdddDddd.`,
  rainbow: `
............
...rrrrrr...
..rroooorr..
.rrooyyoorr.
.rooyggyoor.
rooyggggyoor
royggBBggyor
roygBllBgyor
royBl..lByor
royBl..lByor
wwwwl..lwwww
.www....www.`,
  ladder: `
.bb.........bb.
.bh.........bh.
.bbuuuuuuuuubb.
.hbbbbbbbbbbhb.`.repeat(11) + `
.bb.........bb.
.bh.........bh.
.bbuuuuuuuuubb.
.hbbbbbbbbbbhb.
.bb.........bb.
.bh.........bh.
.bbuuuuuuuuubb.
.hbbbbbbbbbbhb.
.h...........h.`,
  cart: `
......uuuu.uuuu.....
......tttt.tttt.....
...uuuu.uuuu.uuuu...
...tttt.tttt.tttt...
bb.uuu.uuuu.uuuu.b..
.bbttt.tttt.tttt.bb.
..bbbbbbbbbbbbbbbbb.
..bhhhhhhhhhhhhhhhb.
..bbbbbbbbbbbbbbbbb.
.....hhhh....hhhh...
....hh..hh..hh..hh..
....h.hh.h..h.hh.h..
....h.hh.h..h.hh.h..
....hh..hh..hh..hh..
.....hhhh....hhhh...`,
  brick: `
............
............
...uuuuuuuuu
..uuuuuuuuuT
.uuuuuuuuuTT
ttttttttttTT
tTtttttTttTT
ttttTtttttT.
tttttttttt..
TTTTTTTTTT..
............
............`,
  tablet: `
.uuuuuuuuuu.
uuuuuuuuuuub
uTuTTuTuTuub
uuuuuuuuuuub
uTTuTuuTTuub
uuuuuuuuuuub
uTuTuTTuTuub
uuuuuuuuuuub
uTTTuTuuuuub
uuuuuuuuuuub
.bbbbbbbbbb.
............`,
  bundle: `
b...........
.b..........
..b.kk......
...brrr.....
...rbrrrr...
..rrrbrRrr..
.rrcrrbrrrr.
.rrrrrrbrcr.
.rRrrcrrbrr.
.rrrrrrRrbr.
..rrRrrrr.b.
...rrrrr...b`,
  globe: `
....BBBB....
..BBggBBBB..
.BgggggBBgB.
.BggggBBggB.
BBgggBBBgggB
BBBggBBBBggB
BBBBgBBBBBBB
BBBggggBBBgB
.BBggggBBBB.
.BBBggBBBgB.
..BBgBBBBB..
....BBBB....`,
  flame: `
.....r......
.....rr.....
....rrr.....
...rror.r...
...roorrr...
..rroooorr..
..rooyooor..
.rrooyyoorr.
.rooyyyyoor.
.rooycyyoor.
..rooyyyor..
...rroorr...`,
  tumbleweed: `
.....hb.bh......
...bh.bbb.hb....
..b.bbh.bh.bb...
.h.bh.bb.hb.bh..
.bb.hbbhbb.h.bb.
b.hbb.h.bbbh.h.b
.bb.hbb.b.bbb.bh
hb.b.bhbb.h.bbb.
b.hbbb.bbbb.hb.b
.bb.h.bb.h.bb.hb
h.bbb.hbbb.b.bb.
.b.h.bb.h.bbh.b.
.hbbb.hb.bb.bbh.
..b.hbb.hb.h.b..
...bb.hbb.bbb...
.....b.hb.b.....`,
  childA: `
....hhhhh.
...hhhhhhh
...hhsssss
...hsskssk
...hssssss
....sssss.
....vvvvv.
...vvvvvvv
..svvvvvvs
...vvvvvv.
...VVVVVV.
...vvvvvv.
...vvvvvv.
....s..s..
...ss..ss.
...k....k.`,
  childB: `
....hhhhh.
...hhhhhhh
...hhsssss
...hsskssk
...hssssss
....sssss.
....vvvvv.
...vvvvvvv
..svvvvvvs
...vvvvvv.
...VVVVVV.
...vvvvvv.
...vvvvvv.
....ss.s..
....ss.s..
....kk.kk.`,
  staff: `
......bbb...
.....b...b..
.....b...b..
.........b..
........bb..
.......bb...
......bb....
.....bb.....
....bb......
...bb.......
..bb........
..b.........`,
  well: `
..hhhhhhhh..
.hbbbbbbbbh.
..b..d...b..
..b..d...b..
..b.bbb..b..
..b.bvb..b..
dddddddddddd
dDddDdddDddd
DDDDDDDDDDDD
dddDdddDdddd
.dDddDdddDd.
.DDDDDDDDDD.`,
  ram: `
............
.......CCC..
......CwwwC.
......CwCkw.
.wwwww.CCwwh
wwwwwwwwwww.
wwwwwwwwww..
wdwwwwdwww..
.wwwwwwww...
.wd..wd.....
.h...h......
.h...h......`,
  angel: `
.....yyyy...
....y....y..
.....hhhh...
....hhssss..
....hsskssk.
ww..hsssss..
www..wwww...
wwwwwwwwww..
.wwwwwwwwws.
..wwwwwwwws.
...wdwwww...
....wwwww...
....wwwwww..
....wwwwww..
...wwwwwww..
...wwwwwww..`,
  lentils: `
............
...d...d....
..d...d.....
...d...d....
............
.tTttTtttT..
buttuTttutb.
bbbbbbbbbbb.
.bhbbbbbhb..
.bbbbhbbbb..
..bbbbbbb...
....hhh.....`,
  pillow: `
............
............
............
...dddddd...
..dddddddD..
.ddDdddddDD.
.dddddddddD.
dddddDddddDD
ddddddddDdDD
dDddddddddDD
DDDDDDDDDDDD
.DDDDDDDDDD.`,
  heavenLadder: `
...y....y...
...yccccy...
...y....y...
...y....y...
..yccccccy..
..y......y..
..y......y..
..yccccccy..
.y........y.
.y........y.
.yccccccccy.
.y........y.`,
  oil: `
....bbb.....
....uuu.....
.....u..uu..
....uuu...u.
...uuuuuuu..
..uuyyyuuu..
..uyyyyyuu..
..uyyyyyuT..
..uuyyyuuT..
..uuuuuuTT..
...uuuuTT...
...TTTTT....`,
  sack: `
.....bb.......
....bccb......
.....bb.......
....cccc......
...cccccc.....
..ccccccccC...
.cccccccccCC..
.ccccccccccCC.
cccccyccccccC.
ccccyyyccccCC.
cccccyccccccC.
ccccyyycccccCC
cccccycccccCCC
.ccccyccccCCC.
.CcccccccCCCC.
..CCCCCCCCCC..`,
  grainSack: `
....bb......
...ccccb....
....bb......
...cccc.....
..ccccccC...
.cccyccccC..
.ccyyyccCC..
.cccycccCC..
.ccyyyccCC..
.cccyccCCC..
.CccccCCCC..
..CCCCCCC...`,
  camel: `
...........oo...
..........ooko..
..........oooo..
...oo.....oo....
..oooo...oo.....
.oorrroo.oo.....
oorryrrooo......
ooorrrooooo.....
oooooooooo......
o.ooooooo.......
o.oo...oo.......
..o.....o.......
..o.....o.......
..o.....o.......
..tt....tt......
................`,
  cow: `
............
w..w........
.ww.........
wkww........
pwwwwbbbwww.
.wwwbbbbwwww
..wwwbbwwwbw
..wwwwwwwbbw
..wwwwwwwwww
..wwwwpwwww.
..ww...ww...
..kk...kk...`,
  thinCow: `
............
d..d........
.dd.........
dkdd........
pdddd..ddd..
.dddddDdddd.
...dDdDdDd.d
...ddddddd.d
...d....d...
...d....d...
...d....d...
...k....k...`,
  coat: `
...yyyyyy...
..ppggBByy..
.pppggBByyy.
pp.pggBBy.yy
pp.pggBBy.yy
p..pggBBy..y
...pggBBy...
...pggBBy...
..ppggBByy..
..ppggBByy..
..ppggBByy..
............`,
  silver: `
............
....dddd....
...dwwwwd...
...dwddwd...
...dwwwwd...
.ddddddddd..
dwwwwdwwwwd.
dwddwdwddwd.
dwwwwdwwwwd.
.dddd.dddd..
............
............`,
  ring: `
....BvvB....
...BvvvvB...
...BBvvBB...
....yBBy....
...yyyyyy...
..yy....yy..
..y......y..
.yy......yy.
.yy......yy.
..y......y..
..yy....yy..
...yyyyyy...`,
  scorpion: `
..tttt..........
.tt..tt.........
.t....t.........
.T....tt........
.......tt....tt.
.......tt...t..t
..t.tttttttt.tt.
.ttttttttttttt..
.tTTTTTTTTTk.tt.
..t.t.t.t.t.t..t
.t..t..t.t...tt.`,
  rockfall: `
.....dddddd.....
...dddddddddd...
..dddwddddddDd..
.dddwwdddddddDd.
.ddwdddddDdddDD.
ddddddddDDddddDD
dddddddddddddDDD
dddDddddddddddDD
ddDDDdddddDddDDD
dddDdddddDDdddDD
ddddddddddddDDDD
.ddddDddddddDDD.
.dddDDdddddDDDD.
..DddddddDDDDD..
...DDDDDDDDDD...
.....DDDDDD.....`,
  quail: `
............
............
....bbb.....
...bcbbb....
..bbckbbo...
..bbbbb.....
.bbCbbbb....
bbCbbCbbb...
bbbCbbbcb...
.bbbbbccc...
...bbbcc....
....o.o.....`,
  mannaJar: `
....w.w.....
...wcwww....
..wwwwcww...
...tttttt...
....TTTT....
...tuuttt...
..tuutttTT..
..tuttttTT..
..tutttTTT..
..ttttttTT..
...ttttTT...
....TTTT....`,
  horn: `
.........cc.
........cccc
........cCwc
.......ccCCc
.......cCCc.
......ccCCc.
.....ccCCc..
....ccCCcc..
.cccCCCcc...
bccCCCcc....
bCCCccc.....
.bccc.......`,
  tables: `
..ddd..ddd..
.dwwwddwwwd.
dwwwwDwwwwwd
dwkkwDwkkkwd
dwwwwDwwwwwd
dwkkwDwkkwwd
dwwwwDwwwwwd
dwkwwDwkkkwd
dwwwwDwwwwwd
dwkkwDwkkwwd
dwwwwDwwwwwd
DDDDDDDDDDDD`,
  earring: `
.....yy.....
....y..y....
....y.......
....yy......
...yyyyy....
..yy...yy...
..y.....y...
..y.....y...
..yy...yy...
...yyyyy....
....mrm.....
.....m......`,
  covenantArk: `
.yy......yy.
yyyy....yyyy
.yyyy..yyyy.
..yyy..yyy..
.mmmmmmmmmm.
yyyyyyyyyyyy
.ymmmmmmmmy.
.ymyymmyymy.
bbbbbbbbbbbb
.ymmmmmmmmy.
.yyyyyyyyyy.
.y........y.`,
  calf: `
................y..y
...............yyyy.
...............ykyyy
..............yyyyyy
.yyyyyyyyyyyyyyymm..
yyyyyyyyyyyyyyyy....
y.yycyyyyyyyyyyy....
y.yyccyyyyyyyyym....
y.yyyyyyyyymmyym....
..yyyymmmmmmyyym....
..yym.......yym.....
..yym.......yym.....
..yy........yy......
..yy........yy......
..mm........mm......
..mm........mm......`,
  scroll: `
.b........b.
bbb......bbb
.b........b.
.bccccccccb.
.bckkckkkcb.
.bccccccccb.
.bckkkkckcb.
.bccccccccb.
.bckckkkkcb.
.b........b.
bbb......bbb
.b........b.`,
  flax: `
..n..n..n...
.nyn.n.nyn..
..n.nyn.n...
..g..n..g.n.
...g.g.g.nyn
...g.g.g..n.
....ggg.gg..
....bbbb....
....ggg.....
...gg.gg....
...g..g.g...
..gg..g..g..`,
  stones: `
............
....dddd....
...dwdddD...
...dddddD...
....DDDD....
.dddd.dddd..
dwdddDdwddD.
ddddDDdddDD.
.DDDD.DDDD..
dddddddddddd
dwdddDdddddD
.DDDDDDDDDD.`,
  cord: `
..rrrr......
.rr..rr.....
.r....r.....
.rr..rr.....
..rrrr......
...rrrrr....
......rrr...
..rrrr..rr..
.rr..rrrrr..
.r.....rr...
.rr.........
..pp........`,
  sheaf: `
..y..y..y..y..
.yyy.yy.yy.yy.
yymyyymyyymyyy
yyymyymyymyyyy
.yyymymymyyyy.
.yymymymymyyy.
..yymymymyyy..
..yyymymyyy...
...yymymyy....
...bbbbbbb....
...hbbbbbh....
...yymymyy....
...ymymymy....
..yymymymyy...
..ymyymyymy...
..ymyymyymy...
.yymyymyymyy..
.ymyyymyyymy..
.ymy.ymy.ymy..
yym..ymy..myy.`,
  sickle: `
....dwww....
..ddwdddww..
.dw.....ddw.
.d.......dw.
..........dw
..........dw
..........dw
.........dw.
........bd..
.......bb...
......bb....
.....bb.....`,
  waterJar: `
....tttt....
.....tt.....
....tttt.t..
...tuttttTt.
..tuutttTTt.
..tuttttTTt.
..tuttttTTt.
..ttttttTt..
...ttttTT...
...tttTTT...
....tTTT....
....TTTT....`,
  sandal: `
............
............
......bb....
.....b..b...
....b...b...
.bb.b..bb...
.b.bbbb.bb..
.b..bb...b..
cccccccccccc
.cCCCCCCCCCc
.bbbbbbbbbb.
............`,
  crown: `
............
.....r......
y....y....y.
yy..yyy..yy.
yyyyyyyyyyy.
yymyymyymyy.
yyyyyyyyyyy.
yBymyrymyBy.
yyyyyyyyyyy.
mmmmmmmmmmm.
yyyyyyyyyyy.
............`,
  goliath: `
...........rrrrrr.........
..........rrrrrrrrr.......
.........mmmmmmmmmrr......
........mmyyyyyymmm.rr....
........mmmmmmmmmmm..r....
........yyyyyyyyyyy.......
........sssssssssmm.......
........sssssssssmm.......
.......ssssssssssmm.......
......sskksssksssmm.......
......ssssssssssmmm.......
.......shhhhhhsshmm.......
.......hhkkkhhhhhm........
........hhhhhhhhhh........
.........hhhhhhhh.........
....mmmmmmhhhhhmmmmmm.....
mmmmmymmmymmmymmmymmmm....
mmmmmmmymmmymmmymmmmmm....
mmmmmymmmymmmymmmymmmm....
mmmmmmmymmmymmmymmmmmm....
sss..ymmmymmmymmmy..ss....
sss..mmymmmymmmymm..ss....
sss..ymmmymmmymmmy..ss....
sss..mmymmmymmmymm..ss....
sss..ymmmymmmymmmy..ss....
sss..mmymmmymmmymm..ss....
.....ymmmymmmymmmy..ss....
.....mmymmmymmmymm........
.....ymmmymmmymmmy........
.....mmymmmymmmymm........
.....rrrrrrrrrrrrr........
.....RrRRrRRrRRrRR........
.....RrRRrRRrRRrRR........
.....RrRRrRRrRRrRR........
.....RrRRrRRrRRrRR........
.....RrRRrRRrRRrRR........
.....RrRRrRRrRRrRR........
.....sssss...sssss........
.....sssss...sssss........
.....sssss...sssss........
.....mmyym...mmyym........
.....mmyym...mmyym........
.....mmyym...mmyym........
.....mmyym...mmyym........
.....mmyym...mmyym........
....bbbbbb..bbbbbb........
...kkkkkkk.kkkkkkk........
...kkkkkkk.kkkkkkk........`,
  lionRun: `
...TTTT...............
..TTTTTTT.............
.TTmmmTTTT.........hh.
.TmmmmmTTT..........m.
.Tkmkmmmmmmmmmmmm...m.
TTmmmmmTTTmmmmmmmm.mm.
TTkkmmmTTTmmmmmmmmmm..
.TmmmmTTTTmmmmmmmmm...
.TTkkTTTTmmmmmmmmmm...
..TTTTTTmmmmmmmmmmm...
....TTTmmmmmmmmmmmm...
.....mmmm.....mmmmmm..
....mmm.mm...mmm..mm..
...mmm...mm.mmm....mm.
..uu......uuuu.....uu.
......................`,
  bear: `
...hh..hh.............
...hhhhhh....hhhhh....
..hhhhhhhhhhhhhhhhhh..
..hkhhkhhhhhhhhhhhhhh.
.bbbhhhhhhhhhhhhhhhhh.
.kbbbhhhhhhhhhhhhhhhhh
.bbbbhhhhhhhhhhhhhhhhh
..kkhhhhhhhhhhhhhhhhhh
...hhhhhhhhhhhhhhhhhhh
....HhhhhhhhhhhhhhhhhH
.....HhhhhhhhhhhhhhhhH
.....hhhhhHHHHHHhhhhhH
.....hhhhh......hhhhh.
.....hhhh.......hhhh..
.....hhhh.......hhhh..
....hhhhh......hhhhh..
....ckckk......ckckk..`,
  harp: `
..yy........
.y..yy......
.y....yyy...
.yy.c.c..yy.
..y.c.c.c.y.
..y.c.c.c.y.
..yyc.c.c.y.
...yc.c.c.y.
...yyyc.c.y.
.....yyyc.y.
.......yyyy.
.......mmmm.`,
  cheese: `
............
............
......yyyy..
....yyyyyyy.
..yyyycccyyy
.yyyccccccyy
yyyyyyyyyyyy
ymmyyyyymmyy
ymmyymmyyyyy
yyyyymmyyymm
yyyyyyyyyymm
.mmmmmmmmmm.`,
  sling: `
.bb.........
b..b........
b..b........
.bbb.......b
...b......bb
...bb....bb.
....b....b..
....bb..bb..
.....tttt...
....tddwdt..
....tddddt..
.....tttt...`,
  house: `
.....rr.....
....rrrr....
...rrRRrr...
..rrRRRRrr..
.rrRRRRRRrr.
rrRRRRRRRRrr
.cccccccccc.
.cnncccnncc.
.cnncbbnncc.
.ccccbbcccc.
.ccccbbcccc.
.CCCCbbCCCC.`,
  cedar: `
.....gg.....
....gggg....
...GgggGG...
.....gg.....
..gggggggg..
.GGggggggGG.
....gggg....
ggggggggggg.
GGGggggggGGG
.....bb.....
.....bh.....
....bbhh....`,
  lampstand: `
r.r.r.r.r.r.
y.y.y.y.y.y.
y.y.y.y.y.y.
y.y.yyy.y.y.
y.y..y..y.y.
y.yyyyyyy.y.
y....y....y.
yyyyyyyyyyy.
.....y......
.....y......
....yyy.....
...mmmmm....`,
  gem: `
............
...vvvvvv...
..vwwvvvVV..
.vwwvvvvvVV.
vvvvvvvvvVVV
VVVVVVVVVVBB
.VvvVVVVBBB.
..VvVVVBBB..
...VVVVBB...
....VVBB....
.....VB.....
............`,
  tornCloak: `
.llll..llll.
llllll.lllll
lllLll..llll
llLlll.lLlll
lllll...llll
llLll..llLll
lllll...llll
lLlll..llllL
llllll..lll.
ll.lll.ll.l.
l...l...l...
............`,
  lamp: `
.........y..
........yoy.
........yry.
.........o..
........bb..
..ttttttttt.
.tuuttttttt.
ttuttttttT..
t.tttttTT...
tt.tttTT....
....TTTT....
...TTTTTT...`,
  raven: `
............
....kkk.....
...kkwkk....
.yykkkkk....
yy.kkkkkk...
uuokxkkkkk..
ouo.kxxkkkk.
.o..kkxxkkkk
.....kkkkkkk
......kk.kkk
......D.D..k
.....DD.DD..`,
  flourPot: `
....wwww....
...wwwwww...
..wwwwwwww..
.TTTTTTTTTT.
..utttttTT..
.uttttttttT.
.utwttwttTT.
.uttwttwtTT.
.uttttttttT.
.utttttttTT.
..tttttTTT..
...TTTTTT...`,
  smallCloud: `
............
.....ww.....
...wwwwww...
..wwwwwwww..
.wwwwwwwwww.
wwwwwwwwwwww
wwvwwwvwwwvw
.vvvvvvvvvv.
............
..B...B..B..
.B...B..B...
............`,
  barrel: `
.....hhhhhh.....
...hhbbbbbbhh...
..hbbbmbbbbbbh..
.hbbbbmbbbbbbbh.
.hbbkkkkkkkkbbh.
hbbkbbbmbbbbkbbh
hbbkbbbmbbbbkbbh
hbbkbbbmbbbbkbbh
hbbkbbbmkkbbkbbh
hbbkbbbmkkbbkbbh
hbbkbbbmbbbbkbbh
.hbbkkkkkkkkbbh.
.hbbbbmbbbbbbbh.
..hbbbmbbbbbbh..
...hhbbbbbbhh...
.....hhhhhh.....`,
  lots: `
............
............
...wwww.....
..wwwwwd....
..wkwwwd....
..wwwkwd....
..wwwwwdttt.
...dddd.uttT
...rrr.utktT
..rRRRruttkT
..rrwrrutttT
...rrr..TTT.`,
  seaweed: `
..g......g..
..gg....gg..
...g....g...
..gg.g..gg..
..g..gg..g..
..gg..g.gg..
...g.gg.g...
..gg.g..gg..
..g..gg..g..
..gg..g.gg..
...gGgGgg...
....GGGG....`,
  sackcloth: `
............
...bb..bb...
..bCbbbbCb..
.bbbCbbCbbb.
bbCbbbbbbCbb
bb.bCbbCb.bb
b..bbbbbb..b
...bCbbCb...
...bbbbbb...
..bbCbbCbb..
..bCbbbbCb..
..b.bb.b.b..`,
  castor: `
.....gg.....
.gg.gggg.gg.
ggggGggGgggg
.gggGGGGggg.
gg.ggGGgg.gg
ggggGggGgggg
.gGg.gg.gGg.
.....gG.....
.....gG.....
.....gG.....
....bbbb....
...bhbbhb...`,
  bigFish: `
............
.....x......
....xBBx...B
..BBBBBBB.BB
.BBBBBBBBBBB
BwkBBBBBBBB.
BBBBBxBBBBB.
.kkBxxBBBBBB
BvvvvvvvB.BB
.vvvvvvv...B
...vvvv.....
............`,
  blaze: `
......r.......
......rr......
.r....rr..r...
.r...rrr..r...
.rr..rtrr.rr..
..r.rrttr.rr..
..rrrtttrrrr..
..rrttottrrr..
.rrtttotttrrr.
.rrttooottrrr.
.rrtoooottrrr.
rrttoooootttrr
rrttooyooottrr
rttooyyyoottrr
rttooyyyyoottr
rttoyywyyoottr
rttoyywwyyottr
.rtoyywwyyotr.
.rttoywwyoott.
..rrtoyyootr..`,
  lionAsleep: `
................................
................................
................................
................................
..............mmmmmmmmmmm.......
...TTTT.....mmmmmmmmmmmmmmm.....
..TTTTTT..mmmmmmmmmmmmmmmmmm....
.TTmmmTTTmmmmmmmmmmmmmmmmmmmm...
TTmmmmmTTTmmmmmmmmmmmmmmmmmmm...
TmmmmmmTTTmmmmmmmmmmmmmCmmmmm.TT
TkkmkkmTTTmmmmmmmmmmmmCmmmmmm.TT
TmmmmmmTTmmmmmmmmmmmmCmmmmmm.mm.
kkmmmmTTTCmmmmmmmmmmCmmmmmmmmm..
.mmmmTTTmmmmmmm..mmmmmmmmmmm....
...uuuuuuuu.......uuuuuuu.......`,
  lionAwake: `
..TTTTT.........................
.TTTTTTTT.......................
TTmTTmTTTT......................
TTmmmmmTTT......................
TwkmwkmTTTT...mmmmmmmmmmm.......
TmmmmmmTTTTmmmmmmmmmmmmmmmm.....
TmkkmmmTTTTmmmmmmmmmmmmmmmmm....
.mmmmmTTTTTmmmmmmmmmmmmmmmmmm...
..kkkTTTTTmmmmmmmmmmmmmmmmmmm.TT
..TTTTTTTTmmmmmmmmmmmmmCmmmmm.TT
...TTTTTTTmmmmmmmmmmmmCmmmmmm.m.
....TTTTmmmmmmmmmmmmmCmmmmmm.mm.
....mmmmmCmmmmmmmmmmCmmmmmmmmm..
...mmmmmmmmmmmm..mmmmmmmmmmm....
...uuuuuuuu.......uuuuuuu.......`,
  vegetables: `
..gg.g......
.ggg.gg.gg..
..gGgg.gggg.
...Gg..gGgg.
...oo...ww..
..oooo.wwww.
..otoo.wwwww
..oooo.wwpww
..otoo.pwwpp
...oo...ppp.
...ot....p..
....o.......`,
  cuneiform: `
............
.uuuuuuuuuu.
uuhhuhuhhuut
uuhuuhuuhuut
uuuuuuuuuuut
uuhuhhuhuuut
uuhuuhuhhuut
uuuuuuuuuuut
uuhhuuhuhuut
uuuhuuhuuuut
.ttttttttttt
............`,
  statue: `
....mmmm....
....yyyy....
....ykky....
.....yy.....
..yyyyyyyy..
..ymyyyymy..
..y.yyyy.y..
..y.mmmm.y..
....y..y....
....y..y....
....y..y....
..dddddddd..`,
  letter: `
............
.cccccccccc.
.ccccccccccC
.chhhchhhccC
.ccccccccccC
.chhchhhhccC
.ccccccccccC
.chhhhccrrrC
.cccccccrRrC
.ccccccccrrC
..CCCCCCrCrC
............`,
  fox: `
............
.t.......t..
.tt.....tt..
.tut...tut..
.tttttttttt.
.ttkttttktt.
.wtttttttw..
..wwttttww.t
...wwkkww.tt
....tttttttt
....tttttttw
....kk..kkww`,
  gate: `
..dddddddd..
.ddwddddwdd.
ddwbbbbbbwdd
ddbbhbbhbbdd
ddbbhbbhbbdd
ddbbhbbhbbdd
ddyyyyyyyydd
ddbbhbbhbbdd
ddbbhyyhbbdd
ddbbhbbhbbdd
ddyyyyyyyydd
ddbbhbbhbbdd`,
  swaddle: `
............
....wwww....
...wsssww...
...wsksks...
...wsssss...
..wwwsswww..
..wdwwwwdw..
..wwddddww..
..wdwwwwdw..
...wddddw...
...wwwwww...
....wwww....`,
  manger: `
............
............
.sss........
sshsswwwww..
ssssswdwwdw.
yssswwwdwwwy
yyyyyyyyyyyy
.bbbbbbbbbb.
.bmbbbbbbmb.
..bbbbbbbb..
..bb....bb..
.bb......bb.`,
  crib: `
.........y............
...sss...y...y........
..sssss.wwwwww...y....
..shshswwdwwwdww..y...
.yssssswwwwdwwwwwyyyy.
yyyssswwwdwwwdwwwwyyyy
yyyyyyyyyyyyyyyyyyyyyy
.bbbbbbbbbbbbbbbbbbbb.
..bmbbbmbbbbbbmbbbmb..
...bbbbbbbbbbbbbbbb...
....bbbbbbbbbbbbbb....
......bb......bb......
.....bb........bb.....
....bb..........bb....`,
  song: `
............
.....yyyyyy.
.....yyyyyy.
.....y....y.
.....y....y.
.....y....y.
.....y....y.
...yyy..yyy.
..yyyy.yyyy.
..yyyy.yyyy.
...yy...yy..
............`,
  lantern: `
....mmmm....
...m....m...
...m....m...
..mmmmmmmm..
...myyyym...
...myooym...
...myowym...
...myowym...
...myooym...
...myyyym...
..mmmmmmmm..
............`,
  wave: `
.....wwww.........
...wwvvvvww.......
..wvvVVVVvvw......
.wvVVBBBVVVvw.....
.wV.w.wBBBVVvw....
w..w...wBBBVVvw...
w.......wBBBVVvw..
.........wBBBVVvw.
.........VBBBBVVvw
........VBBBBBBVVv
.......VBBBBBBBBVV
......VBBBBBBBBBBV
....VVBBBnnBBBBBBB
..VVBBBBnnnnBBBBBB
VVBBBBnnnnnnnnBBBB
BBBBnnnnnnnnnnnnBB`,
  crest: `
......wwww......
....wwvvvvww....
...wvvVVVvvvw...
..wvVVBBVVVvvw..
.wvVBBBBBVVVvw..
.wV.w.wBBBVVvw..
w..w...wBBVVVvw.
w..w....BBBVVvw.
.......VBBBVVvw.
.......VBBBVVvw.
......VBBBBVVVvw
......VBBBBBVVvw
......VBBBBBVVvw
.....VBBBBBBVVVw
.....VBBnBBBBVVv
.....VBnnBBBBVVv
....VBBnnnBBBBVV
....VBnnnnBBBBVV
...VBBnnnnnBBBBV
...VBnnnnnnBBBBV
..VBBnnnnnnnBBBB
.VBBnnnnnnnnnBBB
VBBnnnnnnnnnnnBB
BBnnnnnnnnnnnnnB`,
  net: `
wwwwwwwwwwww
w.w.w.w.w.w.
.w.w.w.w.w.w
w.w.w.w.w.w.
.w.w.VVw.w..
..wVVVVVVw..
..w.kVVVwV..
...wVVVVw...
...w.w.w.w..
....w.w.w...
.....www....
......b.....`,
  loaves: `
............
...oooo.....
..ouuuuoooo.
..uoououuuuo
..tuuutuuoou
...tttttuuut
.oooo...ttt.
ouuuuoVV..V.
uoouuVVVVVV.
tuuutkVVVVV.
.ttt..VV..V.
............`,
  basket: `
............
...oo.oo....
..ouuouuoo..
.ouuouuouuo.
mmmmmmmmmmmm
bmbmbmbmbmbm
.bmbmbmbmbm.
.mbmbmbmbmb.
.bmbmbmbmbm.
..mbmbmbmb..
..bmbmbmbm..
...bbbbbb...`,
  cushion: `
............
............
y..........y
.rrrrrrrrrr.
.rrryrrryrr.
.rrrrrrrrrR.
.rryrrryrrR.
.rrrrrrrrRR.
.RRRRRRRRRR.
y..........y
............
............`,
  iconPause: `
..........
.ccc..ccc.
.ccc..ccc.
.ccc..ccc.
.ccc..ccc.
.ccc..ccc.
.ccc..ccc.
.ccc..ccc.
.ccc..ccc.
..........`,
  iconPlay: `
..........
..cc......
..cccc....
..cccccc..
..ccccccc.
..ccccccc.
..cccccc..
..cccc....
..cc......
..........`,
  iconSound: `
....c.....
...cc..c..
.cccc...c.
.cccc.c..c
.cccc.c..c
.cccc.c..c
.cccc.c..c
.cccc...c.
...cc..c..
....c.....`,
  iconMute: `
....c.....
...cc.....
.cccc.....
.cccc.r..r
.cccc..rr.
.cccc..rr.
.cccc.r..r
.cccc.....
...cc.....
....c.....`,
  thistle: `
....l....l....
...lpl..lpl...
..lpppllpppl..
...ggg..ggg...
...ggg..ggg...
w...g....g...w
gg..g....g..gg
.gg.gg..gg.gg.
w.gggg..gggg.w
gg..gg.gg..gg.
.ggg.gggg.ggg.
...gggGGggg...
w.gg.gGGg.gg.w
ggg..gGGg..ggg
...gggGGggg...
..gg..GG..gg..
......GG......`,
  thorns: `
.......b.......
..b....h...b...
...h..hh..h....
...hh.h..hh..b.
.b..h.hh.h..h..
..h.hh.hhh.hh..
..hh.h.hh..h...
b..hhhhh..hh.b.
.h..hhh..hh.h..
.hh..hhhhh.hh..
..hhh.hhh.hh..b
b...hhhh.hh..h.
.h.b.hhhhh..hh.
.hh..hhhh..hh..
..hhh.hhhhhh...
b..hhhhhh.....b
.h...hhh..b..h.
.hhh.hhhh.h.hh.
...hhhhhhhhhh..
.b..hhhhhhh....
..h..hhhh...b..
..hhhhhhhhhh...
....hhhhhh.....
...hhhhhhhh....`,
  snake: `
..................
...lll............
..llkll...........
prlllll...........
..lllLl...........
.....lLl....lll...
......lLl..lLLll..
.......lLllLl.lLl.
........lLLl...lLl
.........ll.....ll`,
  leaf: `
.....gg.....
.gg..gg..gg.
.gGg.gG.gGg.
.ggGggGgGgg.
..ggGgGGgg..
gggggGGggggg
gGGGGGGGGGGg
.gggGGGgggg.
..gGggGgGg..
.gGg.GG.gGg.
..g..GG..g..
.....GG.....`,
  wind: `
............
......vvv...
.....v...v..
.........v..
wwwwwwwwv...
............
vvvvvvvvvvv.
...........v
wwwwwww.v..v
.......w.vv.
...w..w.....
....ww......`,
  star: `
.....yy.....
.....yy.....
....yccy....
....yccy....
yyyyccccyyyy
.yyccwwccyy.
..yccwwccy..
...yccccy...
..yccyyccy..
..yyy..yyy..
.yy......yy.
............`,
  heart: `
............
..rrr..rrr..
.rppprrpppr.
rppwpppppppr
rpwppppppppr
rppppppppppr
rppppppppppr
.rppppppppr.
..rppppppr..
...rppppr...
....rppr....
.....rr.....`,
  fur: `
...bb..bb...
..bbbccbbb..
.bbhbccbbbb.
bbbbbbbbhbbb
bhb.bbbb.bbb
bb..bhbb..bb
....bbbb....
...bbbbhb...
...bhbbbb...
..bbbbbhbb..
..bbhbbbbb..
..b.bb.b.b..`,
  grain: `
......y.....
.....yyy....
..y..ymy..y.
..yy.yyy.yy.
...yymymyy..
..y.yyyyy.y.
..yyymymyyy.
...yyyyyyy..
.....yby....
......b.....
.....bb.....
.....b......`,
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

type Person = 'man' | 'woman' | 'adamLeaf' | 'eveLeaf' | 'adamFur' | 'eveFur' | 'noah' | 'noahWife' | 'builder' | 'mason' | 'abraham' | 'sara' | 'jacob' | 'rahel' | 'esau' | 'josephCoat' | 'josephSlave' | 'josephLord' | 'israelite' | 'joshua' | 'priest' | 'rahab' | 'rut' | 'noomi' | 'boas' | 'david' | 'davidKing' | 'bote' | 'elijah' | 'jonah' | 'daniel' | 'danielOld' | 'nehemiah' | 'shepherd' | 'maria' | 'josef' | 'andreas' | 'jesus'
export type Name = keyof typeof ART | `${Person}${'A' | 'B'}` | 'heroRaised' | 'ravenA' | 'ravenB'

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
  // Alle anderen sind Moses Figur ohne Stab, in anderen Farben.
  const adam = { b: '.', w: 'h', c: 'h', C: 'H' }
  const eve = { b: '.', c: 'h', C: 'H' }
  const people: Record<Person, Record<string, string>> = {
    woman: { b: '.', w: 'B', c: 'l', C: 'L', r: 'B', R: 'x', y: 'c' },
    man: { b: '.', w: 'h', c: 'w', C: 'd', r: 'g', R: 'G', y: 'b' },
    adamLeaf: { ...adam, r: 'g', R: 'G', y: 'G' },
    eveLeaf: { ...eve, w: 'g', r: 'g', R: 'G', y: 'G' },
    adamFur: { ...adam, r: 'b', R: 'H', y: 'c' },
    noah: { b: '.', r: 'm', R: 'b', y: 'h', c: 'd', C: 'D' },
    noahWife: { b: '.', w: 'V', c: 'p', C: 'P', r: 'V', R: 'n', y: 'c' },
    abraham: { c: 'w', C: 'd', r: 'c', R: 'C', y: 'r' },
    sara: { b: '.', w: 'p', c: 'c', C: 'C', r: 'p', R: 'P', y: 'c' },
    jacob: { b: '.', w: 'h', r: 'V', R: 'n', y: 'c', c: 'y', C: 'm' },
    rahel: { b: '.', w: 'o', r: 'o', R: 't', y: 'c', c: 'l', C: 'L' },
    esau: { b: '.', w: 't', r: 'g', R: 'G', y: 'b', c: 't', C: 'T' },
    josephCoat: { b: '.', w: 'p', r: 'p', R: 'B', y: 'g', c: 'h', C: 'H' },
    josephSlave: { b: '.', w: 'C', r: 'C', R: 'b', y: 'b', c: 'h', C: 'H' },
    josephLord: { b: '.', w: 's', r: 'w', R: 'd', y: 'y', c: 'n', C: 'y' },
    israelite: { b: '.', w: 'p', r: 'p', R: 'P', y: 'c', c: 'w', C: 'd' },
    joshua: { b: '.', w: 'h', r: 'n', R: 'x', y: 'y', c: 'r', C: 'R' },
    priest: { b: '.', w: 'd', r: 'w', R: 'd', y: 'n', c: 'w', C: 'd' },
    rahab: { b: '.', w: 'r', r: 'r', R: 'R', y: 'c', c: 'm', C: 'b' },
    rut: { b: '.', w: 'l', r: 'l', R: 'L', y: 'y', c: 'w', C: 'd' },
    noomi: { b: '.', w: 'd', r: 'd', R: 'D', y: 'b', c: 'n', C: 'x' },
    boas: { b: '.', w: 'h', r: 'r', R: 'R', y: 'y', c: 'c', C: 'C' },
    david: { b: '.', w: 's', r: 'o', R: 't', y: 'b', c: 'h', C: 'H' },
    davidKing: { b: '.', w: 'h', r: 'l', R: 'L', y: 'y', c: 'y', C: 'm' },
    bote: { b: '.', w: 'h', r: 'V', R: 'n', y: 'y', c: 'r', C: 'R' },
    elijah: { b: '.', w: 'd', r: 'b', R: 'H', y: 'k', c: 'c', C: 'C' },
    jonah: { b: '.', w: 'h', r: 'v', R: 'V', y: 'b', c: 'w', C: 'd' },
    daniel: { b: '.', w: 's', r: 'w', R: 'd', y: 'r', c: 'r', C: 'R' },
    danielOld: { b: '.', w: 'd', r: 'w', R: 'd', y: 'r', c: 'r', C: 'R' },
    nehemiah: { b: '.', w: 'h', r: 'g', R: 'G', y: 'y', c: 'l', C: 'L' },
    shepherd: { b: '.', w: 's', r: 'c', R: 'C', y: 'r', c: 'r', C: 'R' },
    maria: { b: '.', w: 'B', r: 'B', R: 'x', y: 'w', c: 'w', C: 'd' },
    josef: { b: '.', w: 'h', r: 'b', R: 'H', y: 'c', c: 'c', C: 'C' },
    andreas: { b: '.', w: 'h', r: 'r', R: 'R', y: 'c', c: 'h', C: 'H' },
    jesus: { b: '.', w: 'h', r: 'w', R: 'd', y: 'n', c: 'h', C: 'H' },
    builder: { b: '.', w: 'h', r: 'r', R: 'R', y: 'y', c: 'w', C: 'd' },
    mason: { b: '.', w: 'k', r: 't', R: 'T', y: 'c', c: 'l', C: 'L' },
    eveFur: { ...eve, w: 't', r: 't', R: 'T', y: 'c' },
  }
  for (const [who, swap] of Object.entries(people) as [Person, Record<string, string>][]) {
    for (const leg of ['A', 'B'] as const) {
      sprites[`${who}${leg}`] = paint(ART[`hero${leg}`], swap)
    }
  }
  for (const wing of ['A', 'B'] as const) sprites[`raven${wing}`] = paint(ART[`bird${wing}`], { w: 'k', k: 'x', s: 'D' })
  sprites.heroRaised = paint(ART.heroStand, { b: '.' })
  return sprites
}
