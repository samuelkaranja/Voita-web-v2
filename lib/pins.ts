// Sample data from the design. Replace with your API when it is ready.
import { NODES, ROAD, dist } from "./network";
import type { Pin, PinType, Status } from "./types";

type ReportRow = [PinType, string, number, number, Status, string, string, number, number, string?, string?, string?];
type GarageRow = [string, number, number, Status, string, string, string, string, string, number, number];
type ScoutRow = [string, number, number, string, string, string, number, string, number];

const WF: Record<string, string> = {a:'Lit at night',b:'Attendant on site',c:'Sanitary bins',d:'Lockable stalls',e:'Baby changing'};

/** Point at fraction t along a road, shifted sideways by `off`. */
function at(rid: string, t: number, off = 0) {
  const r = ROAD[rid];
  const p = r.n.map((k) => NODES[k]);
  const seg = p.slice(1).map((q, i) => dist(p[i], q));
  let d = t * seg.reduce((s, l) => s + l, 0);
  let i = 0;
  while (i < seg.length - 1 && d > seg[i]) d -= seg[i++];
  const f = Math.min(1, d / seg[i]);
  const a = p[i], b = p[i + 1];
  const dx = (b[0] - a[0]) / seg[i], dy = (b[1] - a[1]) / seg[i];
  return { x: a[0] + (b[0] - a[0]) * f - dy * off, y: a[1] + (b[1] - a[1]) * f + dx * off, a: r.n[i], b: r.n[i + 1], f, rid };
}

const REPORTS: ReportRow[] = [
 ['washroom','ngong',.47,-26,'v','Karibu Petrol, Ngong Road','',300,0,'abcd','Free with fuel','Open 24 hours'],
 ['pothole','ngong',.58,0,'v','Deep pothole, left lane','About 40 cm across. Slow down and keep right.',35,14],
 ['bump','ngong',.64,0,'p','Unmarked bump','New bump near the school crossing, no paint yet.',12,2],
 ['camera','ngong',.72,0,'v','Speed camera · 50 km/h','Fixed camera facing town-bound traffic.',600,40],
 ['flood','ngong',.86,0,'p','Water pooling after rain','Kerb lane under 10 to 15 cm of water.',18,1],
 ['bump','ngong',.3,0,'v','Rumble strips','Three strips before the junction.',2000,22],
 ['pothole','ngong',.18,0,'p','Pothole cluster','Several shallow holes across both lanes.',50,3],
 ['bump','uhuru',.66,0,'v','Rumble strips before the roundabout','',800,30],
 ['camera','uhuru',.76,0,'v','Speed camera · 50 km/h','',900,51],
 ['pothole','uhuru',.88,0,'p','Pothole near the bridge','Right lane, hard to see at night.',25,2],
 ['camera','uhuru',.3,0,'v','Speed camera · 80 km/h','',1000,60],
 ['flood','mombasa',.07,0,'v','Flooded underpass','One lane open. Water about 20 cm deep.',22,9],
 ['closure','mombasa',.15,0,'v','Lane closed for roadworks','Outer lane closed. Expect queues at peak hours.',240,33],
 ['pothole','mombasa',.25,0,'v','Pothole cluster, slow lane','',60,11],
 ['washroom','mombasa',.33,26,'p','Tumaini Plaza washroom','',40,1,'cd','KES 20','6am to 10pm'],
 ['camera','mombasa',.4,0,'v','Speed camera · 80 km/h','',1500,70],
 ['bump','mombasa',.5,0,'p','Speed bump, poorly marked','Faded paint, no sign on approach.',30,2],
 ['washroom','mombasa',.6,-26,'v','Safari Rest Stop','',300,0,'abcde','Free','Open 24 hours'],
 ['pothole','mombasa',.69,0,'p','Pothole near the airport turn-off','',15,1],
 ['camera','mombasa',.76,0,'v','Speed camera · 80 km/h','',2000,80],
 ['bump','mbagathi',.25,0,'v','Speed bump','Marked, with signage.',3000,18],
 ['pothole','mbagathi',.52,0,'v','Broken edge, both lanes','Tarmac crumbling at the kerb for about 50 m.',100,8],
 ['bump','mbagathi',.8,0,'v','Speed bump','',3000,12],
 ['camera','bypass',.45,0,'v','Speed camera · 80 km/h','',1200,45],
 ['flood','bypass',.62,0,'v','Dip floods after heavy rain','Avoid after storms. Water can reach 30 cm.',45,12],
 ['washroom','bypass',.78,26,'v','Bypass service station','',200,0,'abd','Free with fuel','Open 24 hours'],
 ['camera','bypass',.88,0,'v','Speed camera · 100 km/h','',1000,30],
 ['camera','waiyaki',.4,0,'v','Speed camera · 50 km/h','',900,44],
 ['pothole','waiyaki',.66,0,'p','Pothole by the bus stop','',70,4],
 ['washroom','waiyaki',.55,-26,'v','Mlimani filling station','',600,0,'acd','Free','6am to 11pm'],
 ['closure','kileleshwa',.45,0,'v','Road closed at Kileleshwa','Water main repairs. Use Argwings Kodhek Road.',4,6],
 ['camera','thika',.35,0,'v','Speed camera · 80 km/h','',900,62],
 ['flood','thika',.5,0,'p','Flooding on the service lane','',12,1],
 ['washroom','thika',.63,26,'v','Roysambu rest stop','',500,0,'abcd','KES 10','Open 24 hours'],
 ['camera','thika',.72,0,'v','Speed camera · 80 km/h','',900,38],
 ['bump','kiambu',.5,0,'v','Three speed bumps','Close together, outside the school.',4000,20],
 ['pothole','jogoo',.3,0,'v','Pothole, inner lane','',150,7],
 ['bump','jogoo',.45,0,'v','Speed bump','',3000,15],
 ['pothole','jogoo',.62,0,'p','Pothole pair near the market','',40,2],
 ['bump','langata',.2,0,'v','Speed bump at the school','',3000,25],
 ['pothole','langata',.42,0,'p','Pothole after the bridge','',55,3],
 ['camera','langata',.56,0,'v','Speed camera · 50 km/h','',900,33],
 ['washroom','langata',.76,26,'v','Karen shopping strip','',300,0,'abcde','Free','8am to 9pm'],
 ['bump','argwings',.5,0,'v','Two speed bumps','',3000,19]
];

const GARAGES: GarageRow[] = [
 ['ngong',.52,26,'v',"Mwangi Auto Garage",'Toyota · Subaru','KES 1,500 to 3,500','4.8 (32 reviews)','Mon to Sat, 8am to 6pm',2000,0],
 ['uhuru',.6,-26,'v','Upper Hill Motor Works','Subaru · Mazda','KES 2,000 to 4,500','4.7 (51 reviews)','Mon to Sat, 8am to 6pm',4000,0],
 ['waiyaki',.5,26,'v','Baraka Auto Care','BMW · Mercedes','KES 3,500 to 8,000','4.6 (19 reviews)','Mon to Fri, 8am to 5pm',6000,0],
 ['langata',.3,-26,'v',"Lang'ata Service Centre",'All makes','KES 1,500 to 3,000','4.5 (44 reviews)','Daily, 7am to 7pm',3000,0],
 ['bypass',.55,-26,'v','Bypass Mechanics','Toyota · Isuzu','KES 1,200 to 3,000','4.6 (27 reviews)','Daily, 7am to 8pm',5000,0],
 ['mombasa',.45,-26,'p',"Otieno's Garage",'Mazda · Nissan','KES 1,200 to 2,800','',"Mon to Sat, 8am to 6pm",4300,3],
 ['jogoo',.5,26,'p','Tumaini Tyre & Alignment','Tyres and wheel alignment','KES 500 to 2,000','','Daily, 7am to 7pm',900,5],
 ['thika',.56,-26,'p','Roysambu Auto Electricals','Auto electrics, all makes','KES 1,000 to 4,000','','Mon to Sat, 8am to 6pm',2200,2]
];

const SCOUTS: ScoutRow[] = [
 ['ngong',.4,-30,'Wangari N.','0087','4.9 (118 visits)',1,'Second opinion · ride home · company on the road',6],
 ['mombasa',.22,30,'Brian O.','0112','4.8 (64 visits)',1,'Second opinion · ride home',9],
 ['mbagathi',.62,30,'Achieng K.','0141','4.9 (87 visits)',1,'Second opinion · company on the road',7],
 ['thika',.45,30,'Kevin M.','0095','4.7 (52 visits)',0,'Ride home · company on the road',14],
 ['waiyaki',.3,-30,'Faith W.','0076','4.9 (140 visits)',1,'Second opinion · ride home · company on the road',11],
 ['jogoo',.38,-30,'Peter K.','0133','4.8 (41 visits)',1,'Second opinion · ride home',10],
 ['langata',.62,-30,'Mercy A.','0150','4.9 (73 visits)',0,'Second opinion · company on the road',12]
];

export const SAMPLE_PINS: Pin[] = [
  ...REPORTS.map(([type, rid, t, off, st, title, desc, age, seen, f, fee, hrs]) => ({
    ...at(rid, t, off), type, st, title, desc, age, seen, fee, hrs,
    feats: f?.split("").map((k) => WF[k]),
  })),
  ...GARAGES.map(([rid, t, off, st, title, makes, price, rating, hrs, age, seen]) => ({
    ...at(rid, t, off), type: "garage" as const, st, title, desc: "", age, seen, makes, price, rating, hrs,
  })),
  ...SCOUTS.map(([rid, t, off, title, no, rating, free, does, eta]) => ({
    ...at(rid, t, off), type: "scout" as const, st: "v" as const, title, no, rating, free: !!free, does, eta, age: 0, seen: 0, desc: "",
  })),
].map((p, id) => ({ ...p, id }));

export const countType = (t: PinType) => SAMPLE_PINS.filter((p) => p.type === t).length;
