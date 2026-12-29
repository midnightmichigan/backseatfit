// BackseatFit solver — estimates only. Always follow vehicle + seat manuals
// and confirm each seat installs independently tight (<1in movement at belt path).
const SEATS = [
  {id:"keyfit-max", name:"Chicco KeyFit Max", type:"infant", width:16.7, price:230, rf:[4,30], ff:null, booster:null, note:"Narrow infant carrier"},
  {id:"mesa", name:"UPPAbaby Mesa", type:"infant", width:17.0, price:330, rf:[4,35], ff:null, booster:null, note:"Infant carrier"},
  {id:"peg-viaggio", name:"Peg Perego Primo Viaggio 4-35", type:"infant", width:17.0, price:350, rf:[4,35], ff:null, booster:null, note:"Infant carrier"},
  {id:"doona", name:"Doona", type:"infant", width:17.4, price:550, rf:[4,35], ff:null, booster:null, note:"Carrier + stroller"},
  {id:"slimfit3", name:"Graco SlimFit3 LX", type:"all-in-one", width:16.7, price:280, rf:[5,40], ff:[26.5,65], booster:[40,100], note:"Narrowest all-in-one; cupholders fold in"},
  {id:"radian3r", name:"Diono Radian 3R", type:"convertible", width:16.9, price:230, rf:[5,50], ff:[22,65], booster:[40,120], note:"Narrow belt path, long RF life"},
  {id:"clek-fllo", name:"Clek Fllo", type:"convertible", width:16.9, price:430, rf:[14,50], ff:[22,65], booster:null, note:"Narrow, rigid LATCH FF"},
  {id:"poplar-s", name:"Britax Poplar S", type:"convertible", width:17.0, price:300, rf:[5,50], ff:[22,65], booster:null, note:"Slim convertible"},
  {id:"crosstown", name:"Safety 1st Crosstown Slim", type:"all-in-one", width:17.0, price:200, rf:[5,40], ff:[30,65], booster:[40,100], note:"Budget slim all-in-one"},
  {id:"scenera", name:"Cosco Scenera Next", type:"convertible", width:17.5, price:60, rf:[5,40], ff:[22,40], booster:null, note:"Budget travel seat"},
  {id:"trooper", name:"Baby Trend Trooper Slim", type:"all-in-one", width:17.75, price:150, rf:[4,40], ff:[30,65], booster:[40,100], note:"Light slim all-in-one"},
  {id:"guide65", name:"Safety 1st Guide 65", type:"convertible", width:18.0, price:110, rf:[5,40], ff:[22,65], booster:null, note:"Compact convertible"},
  {id:"nextfit", name:"Chicco NextFit", type:"convertible", width:19.0, price:330, rf:[5,40], ff:[22,65], booster:null, note:"Wide — hard 3-across"},
  {id:"extend2fit", name:"Graco Extend2Fit", type:"convertible", width:19.5, price:250, rf:[4,50], ff:[22,65], booster:null, note:"Wide — hard 3-across"},
  {id:"everystage", name:"Evenflo EveryStage", type:"all-in-one", width:19.0, price:260, rf:[4,50], ff:[22,65], booster:[40,120], note:"Wide all-in-one"},
  {id:"tranzitions", name:"Graco Tranzitions", type:"harness-booster", width:17.5, price:130, rf:null, ff:[22,65], booster:[40,100], note:"Narrow harness booster"},
  {id:"myfit", name:"Chicco MyFit", type:"harness-booster", width:17.5, price:230, rf:null, ff:[25,65], booster:[40,100], note:"Harness booster"},
  {id:"turbobooster", name:"Graco TurboBooster", type:"booster", width:16.5, price:60, rf:null, ff:null, booster:[40,100], note:"Highback booster"},
  {id:"monterey", name:"Diono Monterey", type:"booster", width:17.5, price:150, rf:null, ff:null, booster:[40,120], note:"Highback booster"},
  {id:"olli", name:"Clek Olli", type:"backless", width:13.5, price:140, rf:null, ff:null, booster:[40,120], note:"Narrow backless booster"},
  {id:"bubblebum", name:"BubbleBum", type:"backless", width:13.0, price:40, rf:null, ff:null, booster:[40,100], note:"Inflatable travel booster"}
];
const VEHICLES = [
  {name:"Measure my bench (best)", bench:54},
  {name:"Toyota Camry (approx rear hip room)", bench:54.6},
  {name:"Honda Accord (approx)", bench:55.4},
  {name:"Hyundai Sonata (approx)", bench:56.1},
  {name:"Mazda3 (approx)", bench:53.5},
  {name:"Compact SUV (typical usable)", bench:52},
  {name:"Midsize SUV (typical usable)", bench:55},
  {name:"Minivan 2nd row bench (typical)", bench:57},
  {name:"Full-size truck crew cab (typical)", bench:60}
];
function modesFor(seat, kid){
  const out=[];
  const w=kid.weight, m=kid.ageMonths;
  if(seat.rf && w>=seat.rf[0] && w<=seat.rf[1] && m<72 && !(seat.type==="infant"&&m>18)) out.push("RF");
  if(seat.ff && w>=seat.ff[0] && w<=seat.ff[1] && m>=24) out.push("FF");
  if(seat.booster && w>=seat.booster[0] && w<=seat.booster[1] && m>=48) out.push("Booster");
  // Safety floor: under 24 months must ride rear-facing in this planner.
  if(m<24) return out.filter(x=>x==="RF");
  // Prefer RF under 4y when seat allows: keep both, scoring rewards RF.
  return out;
}
function eligibleSeats(kid){
  return SEATS.map(s=>({seat:s, modes:modesFor(s,kid)})).filter(x=>x.modes.length);
}
function puzzleBonus(modes){
  // Different shell heights can puzzle: RF beside FF/booster saves a little.
  let b=0;
  for(let i=0;i<2;i++){ if(modes[i]!==modes[i+1]) b+=0.35; }
  return b;
}
function permutations(a){
  if(a.length<2) return [a];
  const out=[];
  a.forEach((v,i)=>{ permutations([...a.slice(0,i),...a.slice(i+1)]).forEach(p=>out.push([v,...p])); });
  return out;
}
function solve(input){
  const {bench, kids, budget, ownedIds} = input;
  const owned = {};
  (ownedIds||[]).forEach(id=>owned[id]=(owned[id]||0)+1);
  const perKid = kids.map(eligibleSeats);
  if(perKid.some(x=>!x.length)) return {plans:[], error:"No eligible seat in database for one child — check age/weight."};
  const plans=[];
  for(const a of perKid[0]) for(const b of perKid[1]) for(const c of perKid[2]){
    const picks=[a,b,c];
    for(const m0 of a.modes) for(const m1 of b.modes) for(const m2 of c.modes){
      const modes=[m0,m1,m2];
      const rawWidth=picks.reduce((s,p)=>s+p.seat.width,0);
      const effWidth=rawWidth-puzzleBonus(modes);
      const margin=bench-effWidth;
      if(margin < -0.5) continue; // keep near-misses, label them
      // cost: owned instances are free
      const used={}; let cost=0; const buy=[];
      picks.forEach(p=>{
        used[p.seat.id]=(used[p.seat.id]||0)+1;
        if(used[p.seat.id] <= (owned[p.seat.id]||0)){ /* owned */ }
        else { cost+=p.seat.price; buy.push(p.seat); }
      });
      if(budget && cost>budget) continue;
      // best layout: booster on a door, RF middle bonus, widest by door
      let bestLayout=null, bestLayoutScore=-1e9;
      const items=picks.map((p,i)=>({seat:p.seat, mode:modes[i], kid:i}));
      for(const layout of permutations(items)){
        let s=0;
        if(layout[1].mode==="RF") s+=2;
        if(layout[0].mode==="Booster"||layout[2].mode==="Booster") s+=2;
        if(layout[1].mode==="Booster") s-=3; // buckle access
        s += Math.max(layout[0].seat.width, layout[2].seat.width)*0.1;
        if(s>bestLayoutScore){bestLayoutScore=s; bestLayout=layout;}
      }
      const rfBonus=modes.filter((m,i)=>m==="RF"&&kids[i].ageMonths<48).length*3;
      const pref = picks.reduce((s,p)=>s+(p.seat.type==="booster"?2:p.seat.type==="all-in-one"?2:p.seat.type==="convertible"?1:0),0);
      const score = margin*2.5 + rfBonus + bestLayoutScore + pref - cost/90 - Math.max(0,-margin)*30;
      plans.push({picks:picks.map(p=>p.seat), modes, layout:bestLayout, rawWidth, effWidth, margin, cost, buy, score,
        verdict: margin>=1.5?"Comfortable fit":margin>=0?"Tight but plausible":"Near miss — likely too wide"});
    }
  }
  plans.sort((x,y)=>y.score-x.score);
  // de-dupe identical seat sets+modes
  const seen=new Set(), out=[];
  for(const p of plans){
    const k=p.picks.map(s=>s.id).sort().join("+")+"|"+[...p.modes].sort().join(",");
    if(seen.has(k)) continue; seen.add(k); out.push(p);
    if(out.length>=8) break;
  }
  return {plans:out};
}
if(typeof module!=="undefined") module.exports={SEATS,VEHICLES,solve,modesFor};
