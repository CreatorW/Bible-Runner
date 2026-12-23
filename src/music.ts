/** Je Kapitel ein Kirchenlied im Satz von J. S. Bach (gemeinfrei): ein Zeichen je Achtel, `.` hält den Ton. Alle auf D gesetzt. */
export const MUSIC: Record<number, { tune: string; bass: string }> = {
  // Wie schön leuchtet der Morgenstern
  1: {
    tune: 'i.p.mki.p.r.r.p.p.r.t.u.t.r.r.p.m.r.p.n.m.k...i...p...m...p...m...n.m.k.m.n.m.k.m.n.m.k...i...u.t.r.p.n.m.k...i.',
    bass: 'i.h.i.f.m.i.k.d.i.n.mkmop.k.8.d.i.b.d.fhi.d...i...h...i...d...i...k.m.nmkih.i.dpnmk.fdb.d.i...f.h.jlm.fhi.c.d.i.',
  },
  // Durch Adams Fall ist ganz verderbt
  2: {
    tune: 'i.i.i.g.i.e.d.b.ikl.n.i.k.l.k.i.l.l.ljigegi.g.e.i.i.i.g.edd...b.i.i.g.i.k.lki.g.n.p.n.ikl.k.i.k...i.....',
    bass: 'a.bde.8.a.b.6.b.b.igedb986d...6.i.db9.edb.679.2.e.a.b9764.6...b.a.b.g.edb.9.b.4.g.9.bde.9bd.edb.d.6.....',
  },
  // Was Gott tut, das ist wohlgetan
  3: {
    tune: 'd.i.k.m.npp.nmm.r.p.n.m.kmk.kii.p.r.r.k.k.p.p.i.m.k.i.h.ihf...d.p.n.m.k.mnk...i.',
    bass: '6.i.h.fdb.d.d.6.b.d.fhi.b.d...6.i.b.c.d.dba8a.b.6.d.dcdhmkifk.d.a.fhi.ihifb8d.6.',
  },
  // Ach wie flüchtig, ach wie nichtig
  4: {
    tune: 'i.k.l.l.l.n.p.p.p.p.n.l.k..ii...p.p.q.q.p.p.n.n.n.n.p.p.n.n.l.l.l.n.p.nlk.k.i.i.',
    bass: 'u.t.u.i.u.s.x.l.xwusrtu.n.p.i...ikminljigdi.n.b.gikglkigebg.l.9.q.pnhtu.o.p.u.i.',
  },
  // Von Gott will ich nicht lassen
  5: {
    tune: 'd.i.k.l.n.k..ig.g.i.i.k.k.d.....d.i.k.l.nlk..ig.g.i.i.k.k.d.....p.n.l.l.k.l.....k.l.n.p.p.n..lk.k.l.k.i.i.k..ig.ged.i.ikh.i.....',
    bass: '6.i.h.igf.g.c.d.9.e.f.g.h.i.....db9.8.6gedbde.d.8.9.a.b.c.d.....ige.f.g.4.9.....g.i.k.lkigfdfbg.gedbd9egedcdf.d.8.9.e.dbd16.....',
  },
  // Meinen Jesum lass ich nicht
  6: {
    tune: 'p.p.r.r.t.tuu...w.w.u.u.t.rtr...p...p.p.r.r.p.nmm...p.p.n.n.m.kmk...i...p.p.r.r.t.tuu...p.prrpnmkmk.i...',
    bass: 'ikminmnkp.d.i...dfhdfhikmkifk.8.d...ikminmkihjk.f...mkjfkihdimnkp.d.i...usrpnmkihfeaf...igfdbdfdb.d.i...',
  },
  // Wer nur den lieben Gott lässt walten
  7: {
    tune: 'd.i.k.l.k.i.k.h..fd.g.g.e.d.i.ikh.i.....k.l.n.p.p.npn.l.p.n.l.k.iklkk.i.',
    bass: 'i.9.d.6.8.9.b.d...d.d.i.kihgfedcd.6.....d.i.k.lkigebg.9.a.bdefghi.c.d.6.',
  },
  // Wär Gott nicht mit uns diese Zeit
  8: {
    tune: 'l.lkiklnp.n.n.l.l.k.ikl.n.k...i.n.p.p.kln.l.l.k.l.n.ikl.k.i.i.g.l.k.ikl.nlk...i.',
    bass: 'i.d.egikl.e.g.9.i.g.n.igedb.d.6.8.9bdeg.fhiklnp.igfdb.dfg.igikl.f.g.e.d9edb8d.6.',
  },
  // Dies sind die heilgen zehn Gebot
  9: {
    tune: 'i.i.i.i.i.ikm.n.n.p.p.n.i.ikm.n.n.p.p.n.i.k.i.g.i.k.m.n...lkikl.k.i.i.i...',
    bass: 'igfdbabdfgi.6.b.gfdfgikmn.igfdb.gfdb.abdfdcd.cd.ba8k.jk...d.fhi.dba6b.6...',
  },
  // Ein feste Burg ist unser Gott
  10: {
    tune: 'u.u.u.prt.utr.p.u.t.r.p.r.nmk.i.i.p.r.p.o.p...i.p.r.t.u.t.utr.p.r.r.p.rpn.m.u.t.r.p.rpn.m.k...i.',
    bass: 'utr.pnm.k.i.k.d.f.h.ikm.nmkid.i.ikm.kihik.d...m.kin.p.i.m.fhikd.kmn.mkj.k.f.f.m.n.ihf.h.i.b.d.6.',
  },
  // Singen wir aus Herzensgrund
  11: {
    tune: 'i.ikl.k...i.hii..hk.....kll..kn...p.l.k...i.....k.k.l.n...l.k.i...g.....n.p.r.s.r...p...o.p.....p...p.nlkln.p.n.l.k.....p...p.n.p.q.p.n.l.k.....kll..kn...p.l.k...i.....',
    bass: 'iklki.b.d.e.8.9.6.d.....d.i.g.f.h.d.i.b.d.6.....dfgfd.k.d.f.g.9.b.4.....g...f.d.igikl.i.k.d.....9bdb9.g...g.h.d.i.d.....l.h.i.k...8.9...b.d.....p.n.l.k.i.h.i.b.d.6.....',
  },
  // Der Herr ist mein getreuer Hirt
  12: {
    tune: 'ikm.n.p.n.m.k.m.m.m.kmnmk.i.k.i.ikm.n.p.n.m.k.m.m.m.kmnmk.i.k.i.i.k.m.n.m.k..jk.k.m.n.p.n.m.k.m.m.m.kmnmk.i.k.i...',
    bass: '6.ihf.d.8.abd.6.f.abd.8abdfdbd6.6.ihf.d.8.abd.6.f.abd.8abdfdbd6.i.h.g.f.d.bgdf8.dba.8.7.8.fdb.a.fhi.hfefcefabd6...',
  },
  // O Gott, du frommer Gott
  13: {
    tune: 'm.m.npp.nnm.mnp.i.k.m.k...i.m.m.npp.n.m.mnp.i.k.m.k...i.k.k.m.n.n.m.m.k.prr.pop.p.pnm.n.prr.k.m.m.k.k.i.',
    bass: 'a.fdb.d.d.6.i.h.f.dba6b8d16.ihfdb8d.d.6.f.a.b.nmkid.d.i.c8d.ba8.d.i.j.i.gilkk8d.pnmkigfdbab.d.ihfdbcd.i.',
  },
  // Warum betrübst du dich, mein Herz
  14: {
    tune: 'i.ikl.k.p.n.l.k.lki.p.n.p.ikm.n.l.k.p.pnl.k.....ikl.l.n.n.p.pnl.p.n.l.k.ikl.k.i.',
    bass: 'i.utu.pnl.k.i.p.i.u..sqpnmn.i.b.i.pnlprtu.p.....i.usqpqpsqpnl.q.lkihigedebd...i.',
  },
  // Aus tiefer Not schrei ich zu dir
  15: {
    tune: 'p...i.p.q.pnl.n.p...p...q.s.qpn.l.j.i...n...l.q.p.n.sqp.n...q...p.q.s.l.p.n.l...l...q.p.n.i.l.j.i.......',
    bass: 'g...e.d.b.d.edb.i...i...n.lji.j.e.g.i...e...d.b.9ljig.i.b...n...i.ged.e.g.4.9...e...b.i.j.e.c.b.a.b.6...',
  },
  // An Wasserflüssen Babylon
  16: {
    tune: 'p.r.pnmnp.nmn.m.k.m.n.p.nmkik.i.i.k.m.nmk.m.k.i.ikm.n.p.r.m.o.p.mnp.r.pnm.n...m.r.r.r.k.p.n.m.k.n.m.k.i.kig.f.d.d.i.k.m..np.nmk.mnk...i.',
    bass: 'i.b.d.f.hik.d.i.h.ihf.a.b.d...6.i.h.fdf.h.i.d.6.b.igfdbabdf.8.d.ikm.n.h.j.k.8.f.7.8ab8g.fdf.3.8.8.acd...c.d.8.d.a.f.d.ihf.a86.ba8.dbd.6.',
  },
  // Nun danket alle Gott
  17: {
    tune: 'p.p.p.r.r.p.....m.n.m.k.m.k...i.k.k.k.m.m.k.....k.mop.p.o.p.....p.r.p.n.m.n.....m.k.m.k..ii.....',
    bass: '6.ikmibdfbi.....i.h.i.dba6d...6.d.dfhd68a61.....d.ikmhifk8d.....6.ba878bdf8.....abd.ifb8d16.....',
  },
  // Vom Himmel hoch, da komm ich her
  18: {
    tune: 'u.t.r.trp.r.t.u.u.u.p.pnmnp.n.m.m.r.r.prt.utr.p.u.t.r.p.rpnmk.i...',
    bass: 'i.p.r.l.m.nmk.i.fhikmnprs.m.n.i.rpnmkihfd.f..hi.ikm..k.i.hfipdi...',
  },
  // Christ, unser Herr, zum Jordan kam
  19: {
    tune: 'ikl.n.p.n.s.rpp.n.s.r.p.n.l.k.i.i.n.n.k.p.p.o.p.p.u.u.wus.usr.p.r.s.r.p.n.pnl.k.ikl.n.pnl.nlk.i.u.u.u.w.u.s.r.p.',
    bass: 'i.i.g.l.g.gik.d.k.p.n.l.fhi.d.i.igfdb.g.fdk.8.d.pnm.n.g.lki.k.d.k.p.ikl.kih.i.d.igedb.9.edb.d.6.m.nprng.l.kik.d.',
  },
  // Valet will ich dir geben
  20: {
    tune: 'i.p.p.r.t.u...u.y.w.u.u.t.u.....uwy.y.w..utrt.p.t.u.t.r.r.p.....p.mnp.r.p.p.nmm.p.n.m.k.k.i.....',
    bass: 'ihikminmk.fhi.6.u.q.rpo.p.i.....i.utrpokmopomlm.m.rfhikik8d.....h.ikmin.mkj.k.f.a.bdfdb8d.6.....',
  },
  // O Haupt voll Blut und Wunden
  21: {
    tune: 'm.r.p.n.m.k...m.t.u.u.trt.r.....u.trp.r.t.u...u.p.r.p.nmn.m.....u.tuw.u.t.r...t.m.n.m.k.p.m.....',
    bass: 'rpn.m.k.i.b.d.i.e.fhikm.a.f.....f.k.m.nmk.i...i.i.n.j.k.8.f.....c.d.pom.k.i.k.d.i.k.mnp.d.i.....',
  },
  // Christ ist erstanden
  22: {
    tune: 'p.n.prs.u.p...p.lnpnl.kik.i.....l.n.n.i.g.l.n.p.pnl.n.pnl.k.i.k...i.i.i...i.......p.p.n.pqs.u.p.p.p.lnpnl.kik.i.l.n.n.i.g.l.n.p.p.pnl.p.l.k.i.k...i.i.i...i.......p.l.s.p.sqp.n.l.pnl.k.i.l.n.n.i.g.l.n.p.pnl.n.p.l.k.i.k...i.i.i...i.......',
    bass: 'i.k.gfd.e.i...h.ikl..9bed.i.....6.8..9bcd..edb9.h.i.k.lki..hi.d...a8a6bdebi...6...ikl..klnplq.l.l.h.i..klnp.d.e.d.8689b.d..b989.lki....klnpdi.g...abg..eebi...6...h.i.k.l.deg.4.9.h.i68ab.d.f.g..fd..iegl.9.e.jih.i..gf.d...edbabdeb6.......',
  },
  // Komm, Gott Schöpfer, Heiliger Geist
  23: {
    tune: 'i.k.i.g.i.n.p.n.n.i.m.n.p.r.r.p.p.rpn.k.i.m.o.p.i.n.k.g.k.i...i.',
    bass: 'u.s.n.p.r.k.i.n.s.r.p.n..mn.b.i.u.n.r.s.z.usr.p.r.kmn.p.k.m.n.i.',
  },
  // Jesu, meine Freude
  24: {
    tune: 'p.p.n.l.k...i...p.r.s.p.u...t...uwx.w.w.u.......p.p.q.p.n.n.l...p.r.srp.u.srr...p...p.p.n.l.k...i.......',
    bass: 'ikl.h.i.b.d.6...ikl.kln.moo.p...q.pnp.d.i.......ikl.n.igebg.9...l.kik.l.f.gik...d...ikl.fhi.c.d.6.......',
  },
  // Wachet auf, ruft uns die Stimme
  25: {
    tune: 'i.m.p..pp.p.r...p.....p.u.p.uwy.w.u.t.r.p.....p.u.p.r.m.nmk.i.p.p..nm.k.i.....p.p..nm.k.i.....k.m.n.m.p.r.t.u.uwy.w.u.p.u.p.r.m.nmk.i...',
    bass: 'i....mpnmkihifk.d.....pnmnmki.u.trpop.k.d.....igfhi.bdf.8.d.6.h.i.k.mnpdf.....m.hfd.ifbdi.....pnm.k.i.u.o.q.r.r.mnp.f.ikmkmibdf.8.d.6...',
  },
}
