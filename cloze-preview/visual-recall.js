"use strict";

window.ECG_WHOLE_GROUPS = {
  "013-r01": [
    "広範な誘導でSTが上昇する。",
    "対側誘導で鏡像性ST低下が乏しい。急性前壁心筋梗塞との鑑別に使う。",
    "aVRではST低下があり、V1ではST上昇がない。",
  ],
  "013-r02": [
    "急性期に上昇していたSTが改善する。",
    "巨大陰性T波（教材の目安は10 mm超）とQT延長が現れる。",
  ],
  "009-r01": [
    "A型は陽性から終末陰性へ変わる二相性T波。",
    "B型は深い陰性T波。",
    "胸痛などの症状が改善したときに出やすい。",
    "LAD近位部の高度狭窄を疑う手がかり。",
  ],
  "009-r02": [
    "J点でSTが低下し、T波に向かって上行する。",
    "高く、対称性のT波を認める。",
    "教材ではLAD近位部の閉塞に対応する。",
  ],
};

window.ECG_WAVE_CASES = [
  {id:"case-001",source:"001",title:"胸部誘導と四肢誘導のP波",crop:[6,62,170,247],prompt:"この形を基準に、心房負荷で変わる点を説明する。",answers:[
    "右房負荷ではP波高を測る。Ⅱは2.5 mm以上、V1の陽性部分は2 mm以上が教材の目安。",
    "左房負荷ではⅡのP幅（120 ms以上）と、V1の終末陰性成分の幅・深さ（小マス1×1超）を確認。"
  ]},
  {id:"case-005",source:"005",title:"2誘導のST偏位",aid:"005",prompt:"波形のどこを測り、何を推定するか。",answers:[
    "基線からV3のST低下量とⅢのST上昇量をそれぞれ測り、V3の低下量をⅢの上昇量で割る。",
    "0.5未満でRCA近位、0.5〜1.2でRCA遠位、1.2超でLCXが候補。"
  ]},
  {id:"case-009a",source:"009",title:"前胸部誘導：胸痛軽快後の波形",crop:[23,130,389,302],prompt:"2種類のT波を読み、背景の病態を考える。",answers:[
    "左は陽性から終末陰性の二相性T波、右は深い陰性T波。",
    "Wellens症候群。教材ではLAD近位部の高度狭窄が背景。"
  ]},
  {id:"case-009b",source:"009",title:"前胸部誘導：胸痛時の波形",crop:[424,75,605,304],prompt:"STからT波までを読み、冠動脈病変を考える。",answers:[
    "J点のST低下から上行性に移行し、高い対称性T波に続く。",
    "de Winterパターン。急性冠閉塞、特にLADを疑う手がかり。"
  ]},
  {id:"case-013a",source:"013",title:"急性胸痛時の12誘導心電図",plot:"stress-acute",prompt:"確認する誘導と所見を3つ挙げ、候補となる病態を考える。",answers:[
    "広範な誘導にST上昇。",
    "下壁などの対側誘導に鏡像性ST低下が乏しい。",
    "aVRにST低下があり、V1にST上昇がない。",
    "この組み合わせはたこつぼ心筋症を支持しうる。急性前壁心筋梗塞も鑑別。"
  ]},
  {id:"case-013b",source:"013",title:"胸痛発症から数日後の12誘導心電図",plot:"stress-late",prompt:"前回STが上昇していた。今回の変化を説明する。",answers:[
    "以前のST上昇は改善している。",
    "広範な深い陰性T波と、QT延長が目立つ。",
    "教材のたこつぼ心筋症・亜急性期に合う変化。経過や他の検査も含めて鑑別する。"
  ]},
  {id:"case-016",source:"016",title:"幅広いQRSの計測",aid:"016",prompt:"2区間を見比べ、比を何に使うか説明する。",answers:[
    "MDI＝QRS開始から最大偏位までの時間÷QRS全幅。",
    "教材では0.5未満が心内膜側、0.5超が心外膜側を支持する目安。"
  ]},
  {id:"case-024",source:"024",title:"規則的な狭いQRS頻拍",aid:"024",prompt:"上段・下段を分類し、機序の候補を挙げる。",answers:[
    "上段はshort RP′。通常型AVNRTやAVRTを考える。",
    "下段はlong RP′。心房頻拍・稀有型AVNRT・遅い副伝導路を介するAVRTを考える。"
  ]},
  {id:"case-026",source:"026",title:"RR間隔が不均等なⅡ誘導",crop:[145,38,806,177],prompt:"間隔の変化と、基線で先に確認する点を説明する。",answers:[
    "RRは絶対不整ではなく、規則性のある波形が基線に繰り返して現れるかを確認する。",
    "画像は心房粗動の症例。房室伝導比の変動でRR間隔が変わりうる。"
  ]},
  {id:"case-027",source:"027",title:"規則的なwide QRS頻拍の計測",aid:"027",prompt:"この矢印の意味と、VTを支持するほかの手がかりを挙げる。",answers:[
    "RS時間はR波の開始からS波の最深部。100 ms付近が教材の判定点。",
    "胸部全誘導でRSがない、房室解離、VTを支持するV1・V6などの形態も手がかり。"
  ]},
  {id:"case-030",source:"030",title:"先天性QT延長の3つのT波",crop:[193,147,1094,336],prompt:"左・中・右のT波の特徴と病型を説明する。",answers:[
    "左は幅広いT波。LQT1を考える。",
    "中央は低振幅でノッチがあるT波。LQT2を考える。",
    "右は長い等電位STに続く遅いT波。LQT3を考える。"
  ]},
  {id:"case-032",source:"032",title:"V1のQRS終末からT波まで",aid:"032",prompt:"矢印の小さな波と、その背景に考える疾患を挙げる。",answers:[
    "QRS直後、T波開始前に見える小さな振れはε波の模式例。",
    "V1–V3の陰性T波なども合わせ、不整脈原性右室心筋症（ARVC）を考える。"
  ]},
  {id:"case-033a",source:"033",title:"心室ペーシング時の12誘導・左の例",crop:[286,69,509,572],prompt:"ペーシング位置と、そう考える所見を説明する。",answers:[
    "右室心尖部ペーシングの例。",
    "下壁誘導・V4–V6にQS型が目立ち、QRSが広い。"
  ]},
  {id:"case-033b",source:"033",title:"心室ペーシング時の12誘導・右の例",crop:[900,69,1107,572],prompt:"ペーシング位置と、そう考える所見を説明する。",answers:[
    "右室中隔ペーシングの例。",
    "V5–V6が陽性の左脚ブロック様。QRSは心尖部ペーシングより狭い傾向。"
  ]},
  {id:"case-042",source:"042",title:"透析患者のⅡ誘導",plot:"high-k",prompt:"P・QRS・Tを自分で順に読み、背景を推定する。",answers:[
    "はっきりしたP波を認めない。",
    "QRS幅が広い。",
    "尖った高いテント状T波。",
    "病歴と合わせて高カリウム血症を疑う。"
  ]},
  {id:"case-046",source:"046",title:"Ⅱ誘導とV1のP波",crop:[708,67,1127,251],prompt:"波形の形と、どこで伝導が変わっているかを説明する。",answers:[
    "Ⅱに幅の広い陽性→陰性の二相性P波、V1では終末陰性成分の延長。",
    "心房間ブロック。Bachmann束を介する伝導が障害され、左房が下から上に興奮。"
  ]},
  {id:"case-052",source:"052",title:"T波の後の小さな振れ",aid:"052",prompt:"左右の違いを読み、背景を考える。",answers:[
    "左は陽性U波。目立つ場合は徐脈や低カリウム血症など。",
    "右は陰性U波。虚血を示唆することがあり、対側のST変化も探す。"
  ]},
  {id:"case-053",source:"053",title:"J点の後のSTの傾き",aid:"053",prompt:"3つの形を左から説明し、虚血を示唆する形を挙げる。",answers:[
    "左は上行性、中は水平型、右は下降型のST低下。",
    "水平型・下降型は虚血を示唆。上行性は偽陽性も多い。"
  ]},
];

function caseWaveform(plot) {
  const full = plot !== "high-k";
  const w = 546;
  const h = full ? 225 : 124;
  const canvas = document.createElement("canvas");
  canvas.width = w*3;
  canvas.height = h*3;
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", full
    ? "I・II・III、aVR・aVL・aVF、V1からV6までの模式心電図"
    : "Ⅱ誘導の模式心電図");
  const g = canvas.getContext("2d");
  g.scale(3,3);
  const paper = "#fffafb";
  g.fillStyle = paper;
  g.fillRect(0,0,w,h);
  for (let x = 0; x < w; x += 5) {
    g.strokeStyle = x % 25 ? "#f5e2e5" : "#edd0d7";
    g.beginPath();
    g.moveTo(x,0);
    g.lineTo(x,h);
    g.stroke();
  }
  for (let y = 0; y < h; y += 5) {
    g.strokeStyle = y % 25 ? "#f5e2e5" : "#edd0d7";
    g.beginPath();
    g.moveTo(0,y);
    g.lineTo(w,y);
    g.stroke();
  }

  function addBeat(x, base, options) {
    const { st=0, r=13, s=4, t=6, delay=0, broad=false, p=2, stretch=1 } = options;
    const px = (v) => x+v*stretch;
    const py = (v) => base-v;
    const point = (a,b) => [px(a),py(b)];
    const path = new Path2D();
    const l = (a,b) => path.lineTo(...point(a,b));
    const c = (a,b,d,e,f,j) => path.bezierCurveTo(...point(a,b),...point(d,e),...point(f,j));
    path.moveTo(...point(0,0));
    l(11,0);
    c(16,0,17,p,21,p);
    c(24,p,26,0,30,0);
    l(34,0);
    c(36,0,38,-1,40,-1);
    c(45,-1,45,r,48,r);
    c(51,r,52,-s,56,-s);
    const j = broad ? 73 : 63;
    c(60,-s,j-3,st,j,st);
    l(j+7+delay,st);
    c(j+15+delay,st,86+delay,t,91+delay,t);
    c(98+delay,t,103+delay,0,111+delay,0);
    l(123+delay,0);
    g.strokeStyle = "#183543";
    g.lineWidth = 1.5;
    g.lineCap = "round";
    g.stroke(path);
  }

  function lead(text,x,y) {
    g.font = "bold 15px system-ui, sans-serif";
    g.fillStyle = "#193844";
    g.fillText(text,x,y);
  }

  if (full) {
    const leadNames = [
      ["Ⅰ","aVR","V1","V4"], ["Ⅱ","aVL","V2","V5"], ["Ⅲ","aVF","V3","V6"]
    ];
    const acute = [[5,-5,0,9],[4,4,5,10],[0,0,7,8]];
    const late = [[-10,3,3,-18],[-9,-11,-11,-20],[-4,-6,-15,-17]];
    leadNames.forEach((names,row) => names.forEach((name,column) => {
      const x = column*136+5;
      const y = row*75;
      const chest = name.startsWith("V") ? Number(name[1]) : 0;
      const r = name === "aVR" ? 3 : chest ? (chest<3 ? 6+chest*3 : 17) : 15;
      const s = name === "aVR" ? 16 : chest<3 && chest>0 ? 14 : 3;
      lead(name,x+3,y+15);
      addBeat(x+4,y+42,{r,s,st:plot==="stress-acute"?acute[row][column]:0,
        t:plot==="stress-acute"?(name==="aVR"?-4:name==="V1"?2:8):late[row][column],
        delay:plot==="stress-acute"?0:16,stretch:.90});
    }));
  } else {
    lead("Ⅱ",12,22);
    for (const x of [14,191,368]) addBeat(x,75,{r:22,s:18,p:0,t:34,broad:true,stretch:1.35});
  }
  const figure = document.createElement("figure");
  figure.className = "study-figure case-plot";
  const caption = document.createElement("figcaption");
  caption.textContent = "学習用の模式心電図";
  figure.append(canvas,caption);
  return figure;
}
