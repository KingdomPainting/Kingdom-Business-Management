// ─── Estimate domain: defaults, room geometry & cost calculations ─────────────
export const SHEENS = ['Flat','Matte','Eggshell','Satin','Pearl','Semi-Gloss','TBD'];

export const DEFAULT_PAINTS = [
  {n:'Benjamin Moore - Ultra Spec',g:50,p:225},
  {n:'Benjamin Moore - Ben',g:70,p:0},
  {n:'Benjamin Moore - Aura',g:115,p:535},
  {n:'Benjamin Moore - Aura Bath & Spa',g:110,p:0},
  {n:'Benjamin Moore - Advance',g:75,p:0},
  {n:'Sherwin Williams - Promar 200',g:50,p:225},
  {n:'Sherwin Williams - Duration Home',g:70,p:350},
  {n:'Sherwin Williams - Emerald',g:80,p:400},
  {n:'Sherwin Williams - Promar 400',g:35,p:140},
  {n:'Sherwin Williams - Pro Industrial Epoxy',g:75,p:0},
];
export const DEFAULT_CEILING_PAINTS = [
  {n:'Benjamin Moore - Waterborne Ceiling',g:75,p:0},
  {n:'Benjamin Moore - Ultra Spec Ceiling',g:50,p:0},
  {n:'Sherwin Williams - ProMar Ceiling',g:45,p:0},
];
export const DEFAULT_PRIMERS = [
  {n:'Benjamin Moore - Drywall Primer',g:35,p:0},
  {n:'Benjamin Moore - Stix Primer',g:85,p:0},
  {n:'Kilz - Original Oil Primer',g:70,p:0},
  {n:'Kilz - PVA Primer',g:25,p:0},
  {n:'Kilz - 1 Primer',g:35,p:0},
  {n:'Kilz - 2 Primer',g:55,p:0},
];
export const DEFAULT_COLOURS = [
  {n:'OC-65 Chantilly Lace',h:'#f5f5f2'},{n:'OC-117 Simply White',h:'#f7f4e8'},{n:'OC-17 White Dove',h:'#f3efe3'},
  {n:'OC-20 Pale Oak',h:'#e8ddd1'},{n:'OC-15 Baby Fawn',h:'#ede3d4'},{n:'OC-52 Gray Owl',h:'#d5d6cb'},
  {n:'OC-45 Swiss Coffee',h:'#ede8dc'},{n:'OC-22 Calm',h:'#d9d5c8'},{n:'OC-150 Brilliant White',h:'#f2f2ef'},
  {n:'OC-57 White Heron',h:'#f0ece0'},{n:'AF-50 Etiquette',h:'#e8e0d3'},
  {n:'HC-172 Revere Pewter',h:'#cbc6b8'},{n:'HC-173 Edgecomb Gray',h:'#cfc9bb'},
  {n:'HC-170 Stonington Gray',h:'#b5bab6'},{n:'HC-169 Coventry Gray',h:'#9da0a0'},
  {n:'HC-166 Kendall Charcoal',h:'#74756c'},{n:'HC-165 Boothbay Gray',h:'#afb8b5'},
  {n:'HC-105 Rockport Gray',h:'#979490'},{n:'AF-100 Pashmina',h:'#d4c9ba'},
  {n:'1560 Antique Pewter',h:'#b4b5a6'},
  {n:'HC-154 Hale Navy',h:'#434c59'},{n:'HC-156 Van Deusen Blue',h:'#4a5f75'},
  {n:'HC-144 Palladian Blue',h:'#a8bebe'},{n:'2136-40 Aegean Teal',h:'#617f80'},
  {n:'2123-50 Ocean Air',h:'#92afc0'},{n:"2062-20 Gentleman's Gray",h:'#3d4a57'},
  {n:'1634 Santorini Blue',h:'#6e8fa5'},
  {n:'HC-114 Saybrook Sage',h:'#9ea98c'},{n:'HC-188 Essex Green',h:'#3d4e40'},
  {n:'HC-158 Newburg Green',h:'#4a6057'},{n:'2144-40 Soft Fern',h:'#b1be9a'},
  {n:'1495 October Mist',h:'#b9c1a9'},{n:'462 Vintage Vogue',h:'#8fa08a'},
  {n:'2041-10 Hunter Green',h:'#2e4335'},
  {n:'HC-81 Manchester Tan',h:'#c9b89a'},{n:'HC-76 Davenport Tan',h:'#c2a882'},
  {n:'HC-72 Branchport Brown',h:'#8e6e52'},{n:'HC-9 Chestertown Buff',h:'#d4bc8a'},
  {n:'1001 North Creek Brown',h:'#7a5c42'},{n:'2100-20 Leather Saddle Brown',h:'#7a5038'},
  {n:'2130-10 Black Bean Soup',h:'#3a2820'},{n:'AF-180 Wenge',h:'#4a3830'},
  {n:'AF-290 Caliente',h:'#c13030'},{n:'HC-181 Heritage Red',h:'#8c2020'},
  {n:'2000-10 Red',h:'#b82020'},{n:'2090-40 Wild Flower',h:'#b04860'},
  {n:'2092-30 Boston Brick',h:'#9a4030'},{n:'AF-300 Dinner Party',h:'#7a2020'},
  {n:'105 Terra Mauve',h:'#c27860'},
  {n:'2175-70 Peach Parfait',h:'#f0c8a8'},{n:'AF-185 Venetian Portico',h:'#c87848'},
  {n:'AF-215 Italianate',h:'#c86830'},{n:'070 Topaz',h:'#c88030'},
  {n:'2015-10 Electric Orange',h:'#e05010'},
  {n:'AF-250 Head Over Heels',h:'#e8b8b0'},{n:'1191 Love and Happiness',h:'#e0a0a0'},
  {n:'052 Conch Shell',h:'#e8c0b0'},{n:"1296 Sailor's Delight",h:'#d49090'},
  {n:'2174-60 Dream Whip',h:'#f0d0c8'},{n:'2102-70 First Light',h:'#f0d8d8'},
  {n:'1444 New Age',h:'#a090b0'},{n:'2117-60 Winter Gray',h:'#c0b8c8'},
  {n:'2070-60 Lavender Mist',h:'#c8b8d8'},{n:'2071-60 Lily Lavender',h:'#c8b0d8'},
  {n:'2116-40 Hazy Lilac',h:'#9888a8'},{n:'2117-30 Shadow',h:'#807090'},
  {n:'CSP-305 Crisp Linen',h:'#ece0c0'},{n:'HC-6 Windham Cream',h:'#ead8a0'},
  {n:'2152-50 Golden Straw',h:'#e0c878'},{n:'HC-12 Concord Ivory',h:'#deca90'},
  {n:'HC-11 Marblehead Gold',h:'#d4b860'},
  {n:'HC-190 Black',h:'#1c1c1c'},{n:'2131-10 Black Satin',h:'#2a2820'},
  {n:'2131-20 Midnight',h:'#302e28'},{n:'2120-30 Witching Hour',h:'#2c2a30'},
  {n:'1610 French Beret',h:'#302828'},{n:'2124-10 Wrought Iron',h:'#282c2c'},
];
export const DEFAULT_SW_COLOURS = [
  {n:'SW 7029 Agreeable Gray',h:'#D1CBC1'},{n:'SW 7015 Repose Gray',h:'#CCC9C0'},
  {n:'SW 7036 Accessible Beige',h:'#D3C7B0'},{n:'SW 6258 Tricorn Black',h:'#2F2F30'},
  {n:'SW 7005 Pure White',h:'#EDECE6'},{n:'SW 7006 Extra White',h:'#EEEFEA'},
  {n:'SW 7008 Alabaster',h:'#EDEADF'},{n:'SW 7004 Snowbound',h:'#EDE8E0'},
  {n:'SW 7016 Mindful Gray',h:'#BAB6AB'},{n:'SW 7012 Creamy',h:'#EFE1C6'},
  {n:'SW 7014 Eider White',h:'#E3DED7'},{n:'SW 6106 Kilim Beige',h:'#C7B296'},
  {n:'SW 6119 Antique White',h:'#F0E4CB'},{n:'SW 7043 Worldly Gray',h:'#C5BFB2'},
  {n:'SW 6385 Dover White',h:'#F0E6CE'},{n:'SW 7044 Amazing Gray',h:'#ACA99B'},
  {n:'SW 6244 Naval',h:'#2E3441'},{n:'SW 7069 Iron Ore',h:'#434343'},
  {n:'SW 7042 Shoji White',h:'#E9E0CE'},{n:'SW 7030 Anew Gray',h:'#BFB6AA'},
  {n:'SW 0055 Light French Gray',h:'#C0BFB9'},{n:'SW 7064 Passive',h:'#CCC9C2'},
  {n:'SW 6204 Sea Salt',h:'#C5D5CB'},{n:'SW 7641 Colonnade Gray',h:'#BBB5A5'},
  {n:'SW 7011 Natural Choice',h:'#E8E0D1'},{n:'SW 7035 Aesthetic White',h:'#E8DFD0'},
  {n:'SW 7631 City Loft',h:'#D2CBC0'},{n:'SW 6140 Moderate White',h:'#EADECC'},
  {n:'SW 7632 Modern Gray',h:'#C3BAAB'},{n:'SW 9166 Drift of Mist',h:'#E7E2D4'},
  {n:'SW 7010 White Duck',h:'#E5DCC8'},{n:'SW 7013 Ivory Lace',h:'#F0E8D5'},
  {n:'SW 6073 Perfect Greige',h:'#B9AE9B'},{n:'SW 7526 Maison Blanche',h:'#E8DCCA'},
  {n:'SW 6105 Divine White',h:'#E9DDCA'},{n:'SW 7638 Jogging Path',h:'#D0C9BA'},
  {n:'SW 7019 Gauntlet Gray',h:'#838078'},{n:'SW 7672 Knitting Needles',h:'#B4AFA5'},
  {n:'SW 7045 Intellectual Gray',h:'#9E998E'},{n:'SW 7648 Big Chill',h:'#CED1CE'},
  {n:'SW 7023 Requisite Gray',h:'#B5AFA3'},{n:'SW 7046 Anonymous',h:'#A49F93'},
  {n:'SW 7657 Tinsmith',h:'#BBBCBB'},{n:'SW 7009 Pearly White',h:'#EEEAD9'},
  {n:'SW 7543 Avenue Tan',h:'#C3B39D'},{n:'SW 7070 Site White',h:'#E1DCD4'},
  {n:'SW 7018 Dovetail',h:'#7D7870'},{n:'SW 6476 Glimmer',h:'#D5E1DB'},
  {n:'SW 7028 Incredible White',h:'#ECE6D9'},{n:'SW 7637 Oyster White',h:'#D9D1C2'},
];
export const DEFAULT_SUPPLIES = [
  {n:'9" Roller',p:6},{n:'18" Roller',p:22},{n:'Mini Roller',p:3},
  {n:'FrogTape 4 Pack',p:38.8},{n:'Floor Shield 36x50',p:32.3},
  {n:'CGC Sheetrock 45 11kg',p:46},{n:'Norton Sanding Sponge',p:5.6},
];
export const DEFAULT_OVERHEAD_ITEMS = [
  {n:'Salary',v:50000},{n:'Gas',v:4000},{n:'Sprayer',v:1800},{n:'Ads',v:1000},
  {n:'Company Meals',v:750},{n:'Company Insurance',v:650},{n:'Accountant',v:500},
  {n:'Mechanical',v:500},{n:'Tools',v:500},{n:'Google Workplace',v:120},{n:'Website',v:50},
];
export const DEFAULT_WORKERS = [{n:'David',r:40,active:true},{n:'René',r:30,active:true},{n:'Nicky',r:18,active:false}];
export const DEFAULT_STANDARDS = {
  walls:{1:200,2:120,3:75},
  flatCeiling:{1:150,2:90,3:55},
  stuccoCeiling:{1:80,2:50,3:35},
  removeStucco:{rate:0.75},
  baseboards:{1:100,2:60,3:40},
  crown:{1:90,2:55,3:35},
  // Doors, door frames and windows are priced per unit: a set price and a time
  // per item, each multiplied by the count entered on the room card.
  doorFrames:{1:{unit:15,hr:0.2},2:{unit:30,hr:0.4},3:{unit:55,hr:0.7}},
  windows:{1:{unit:15,hr:0.2},2:{unit:30,hr:0.4},3:{unit:55,hr:0.7}},
  doors:{1:{unit:20,hr:0.25},2:{unit:40,hr:0.5},3:{unit:80,hr:1}},
  doorsFlat:{1:{unit:20,hr:0.25},2:{unit:40,hr:0.5},3:{unit:80,hr:1}},
  doors6Panel:{1:{unit:25,hr:0.3},2:{unit:50,hr:0.6},3:{unit:95,hr:1.2}},
  doorsCustom:{1:{unit:30,hr:0.35},2:{unit:60,hr:0.7},3:{unit:115,hr:1.4}},
  // Stairs — pieces per hour, except the landing which is sqft per hour.
  stairsTread:{1:12,2:8,3:5},
  stairsRisers:{1:16,2:10,3:6},
  stairsStringer:{1:10,2:6,3:4},
  stairsLanding:{1:150,2:90,3:55},
  stairsHandrail:{1:40,2:25,3:15},
  stairsBaluster:{1:30,2:20,3:12},
  stairsPost:{1:8,2:5,3:3},
  floor:{1:250,2:150,3:95},
};

// Per-unit standard for doors, door frames and windows: a set price and a time
// for one item. Anything still holding an old sqft/hr or lf/hr number predates
// this and falls back to the default, so the Standards tab can be reviewed.
export const UNIT_STD_KEYS=['doors','doorsFlat','doors6Panel','doorsCustom','doorFrames','windows'];
export function unitStd(std, key, coats){
  const c = coats||2;
  const v = std?.[key]?.[c];
  if(v && typeof v==='object') return { unit:+v.unit||0, hr:+v.hr||0 };
  const d = DEFAULT_STANDARDS[key]?.[c] || {};
  return { unit:+d.unit||0, hr:+d.hr||0 };
}
// How many windows a room is quoting: the measured list, else a plain count.
export function roomWindowCount(room){
  return (room?.windows?.dims?.length) || (+room?.windows?.count||0) || 0;
}

// Paint-selection groups on the room card. Each maps to the room.paint fields it
// owns, and can be synced across every room via the "All rooms" box.
export const PAINT_GROUPS={
  walls:   ['wallProduct','wallColour','wallSheen','wallsPrimer'],
  ceiling: ['ceilProduct','ceilColour','ceilSheen','ceilingPrimer'],
  trim:    ['trimProduct','trimColour','trimSheen','trimPrimer'],
  stairs:  ['stairsProduct','stairsColour','stairsSheen','stairsPrimer'],
  floor:   ['floorProduct','floorColour','floorSheen','floorPrimer'],
  custom:  ['customProduct','customColour','customSheen','customPrimer','customQty','customUnit','customQty2','customUnit2'],
};
export function paintGroupOfField(f){
  return Object.keys(PAINT_GROUPS).find(g=>PAINT_GROUPS[g].includes(f));
}

// Stair components, in the order they appear on the room card and the Standards
// page. `dims` marks the landing, which is measured L × W instead of counted.
export const STAIR_ITEMS = [
  {k:'tread',    label:'Tread',    std:'stairsTread'},
  {k:'risers',   label:'Risers',   std:'stairsRisers'},
  {k:'stringer', label:'Stringer', std:'stairsStringer'},
  {k:'landing',  label:'Landing',  std:'stairsLanding', dims:true},
  {k:'handrail', label:'Handrail', std:'stairsHandrail'},
  {k:'baluster', label:'Baluster', std:'stairsBaluster'},
  {k:'post',     label:'Post',     std:'stairsPost'},
];
export const DEFAULT_SETTINGS = { hourlyRate:65, labourBuffer:1.25, taxRate:13, discount:0 };

// ─── ESTIMATE HELPER FUNCTIONS ───────────────────────────────────────────────
export function newRoom(id, number){
  return {
    id, name:`Room ${number}`, length:0, width:0, height:'', irregular:false, irregularSqft:0, prepHrs:0,
    wallSegs:[{l:0,h:''},{l:0,h:''},{l:0,h:''},{l:0,h:''}],
    ceilSegs:[{l:0,w:0},{l:0,w:0}],
    walls:{enabled:true,coats:2}, ceiling:{enabled:false,coats:2,type:'flat',removeStucco:false},
    baseboards:{enabled:false,coats:2}, crown:{enabled:false,coats:2},
    doorFrames:{enabled:false,coats:2,count:0},
    doors:{enabled:false,flat:{count:0,coats:2},sixPanel:{count:0,coats:2},custom:{count:0,coats:2}},
    windows:{enabled:false,coats:2,dims:[{l:0,w:0}]},
    stairs:{enabled:false,
      tread:{count:0,coats:2}, risers:{count:0,coats:2}, stringer:{count:0,coats:2},
      landing:{coats:2,dims:[{l:0,w:0}]},
      handrail:{count:0,coats:2}, baluster:{count:0,coats:2}, post:{count:0,coats:2}},
    floor:{enabled:false,coats:2,dims:[{l:0,w:0}]},
    custom:{enabled:false,items:[{name:'',coats:2,cost:'',hours:''}]},
    prep:{furniture:false,plastic:false,outlets:false,drywall:false,caulking:false,cleanup:false,custom:''},
    paint:{wallProduct:'',wallColour:'',wallSheen:'',ceilProduct:'',ceilColour:'',ceilSheen:'',trimProduct:'',trimColour:'',trimSheen:'',wallsPrimer:'',ceilingPrimer:'',trimPrimer:'',
      stairsProduct:'',stairsColour:'',stairsSheen:'',stairsPrimer:'',
      floorProduct:'',floorColour:'',floorSheen:'',floorPrimer:'',
      customProduct:'',customColour:'',customSheen:'',customPrimer:'',customQty:'',customUnit:'gal',customQty2:'',customUnit2:'pail'},
    notes:'', supplies:[], paintSync:[], excludePaintCost:false,
  };
}

export function roomWallSqft(room){
  if(room.irregular){
    // Each wall segment carries its own height; fall back to the room height when blank.
    const h = room.height||0;
    return Math.max(0,(room.wallSegs||[]).reduce((s,seg)=>s+((+seg.l)||0)*(((+seg.h)||h)||0),0)) || (room.irregularSqft||0);
  }
  return Math.max(0, 2*(room.length+room.width)*(room.height||0));
}
export function roomCeilSqft(room){
  if(room.irregular && room.ceilSegs?.length){
    const s = room.ceilSegs.reduce((t,seg)=>t+((+seg.l)||0)*((+seg.w)||0),0);
    if(s>0) return s;
  }
  return (room.length||0)*(room.width||0);
}
export function roomPerimLF(room){ return 2*((room.length||0)+(room.width||0)); }
export function roomWindowLF(room){
  if(!room.windows?.enabled) return 0;
  const dims = room.windows?.dims || [{l:0,w:0}];
  return dims.reduce((t,d)=>t+2*(((+d.l)||0)+((+d.w)||0)),0);
}
// Total landing area (L × W per landing) across a room's stairs.
export function roomLandingSqft(room){
  if(!room.stairs?.enabled) return 0;
  return (room.stairs.landing?.dims||[]).reduce((t,d)=>t+((+d.l)||0)*((+d.w)||0),0);
}
// Total floor area (L × W per section) for a room.
export function roomFloorSqft(room){
  if(!room.floor?.enabled) return 0;
  return (room.floor.dims||[]).reduce((t,d)=>t+((+d.l)||0)*((+d.w)||0),0);
}
export function roomDoorCount(room){
  if(!room.doors?.enabled) return 0;
  if(typeof room.doors.count==='number') return room.doors.count;
  return (room.doors.flat?.count||0)+(room.doors.sixPanel?.count||0)+(room.doors.custom?.count||0);
}
export function roomTrimLF(room){
  const p = roomPerimLF(room);
  const ex = roomExcluded(room);
  let lf = 0;
  if(room.baseboards?.enabled && !ex.has('baseboards')) lf += p;
  if(room.crown?.enabled && !ex.has('crown')) lf += p;
  if(room.doorFrames?.enabled && !ex.has('doorFrames')) lf += p;
  if(room.windows?.enabled && !ex.has('windows')) lf += roomWindowLF(room);
  return lf;
}

// Surfaces switched off in the Breakdown tab. Keys match the `key` on each
// calcRoomLines() entry; an excluded surface contributes no hours and no cost.
export function roomExcluded(room){
  return new Set(Array.isArray(room?.excludedSurfaces)?room.excludedSurfaces:[]);
}

export function calcRoom(room, settings){
  const std = settings._standards || DEFAULT_STANDARDS;
  const ex = roomExcluded(room);
  const wallSqft = roomWallSqft(room);
  const ceilSqft = roomCeilSqft(room);
  const perimLF = roomPerimLF(room);
  const winLF = roomWindowLF(room);
  let hrs = 0;
  if(!ex.has('walls') && room.walls?.enabled && wallSqft) hrs += wallSqft / (std.walls?.[room.walls.coats] || 120);
  if(!ex.has('ceiling') && room.ceiling?.enabled && ceilSqft){
    const cstd = room.ceiling.type==='stucco' ? (std.stuccoCeiling||std.flatCeiling) : std.flatCeiling;
    hrs += ceilSqft / (cstd?.[room.ceiling.coats] || 90);
  }
  let stuccoCost = 0;
  let stuccoHrs = 0;
  if(!ex.has('removeStucco') && room.ceiling?.enabled && ceilSqft && room.ceiling.removeStucco){
    stuccoHrs = ceilSqft / 28;
    stuccoCost = ceilSqft * (std.removeStucco?.rate || 0.75);
  }
  if(!ex.has('baseboards') && room.baseboards?.enabled && perimLF) hrs += perimLF / (std.baseboards?.[room.baseboards.coats] || 60);
  if(!ex.has('crown') && room.crown?.enabled && perimLF) hrs += perimLF / (std.crown?.[room.crown.coats] || 55);
  // Doors, door frames and windows are priced per unit. The set price is the
  // whole charge for the item, so it goes straight onto the cost; the per-item
  // time feeds the project hours for scheduling rather than a second charge.
  let unitCost = 0, unitHrs = 0;
  const addUnits = (key,coats,count,exKey)=>{
    const n = +count||0;
    if(!(n>0) || ex.has(exKey)) return;
    const u = unitStd(std,key,coats);
    unitCost += u.unit*n;
    unitHrs  += u.hr*n;
  };
  if(room.doorFrames?.enabled) addUnits('doorFrames',room.doorFrames.coats,room.doorFrames.count,'doorFrames');
  if(room.doors?.enabled){
    const fl=room.doors.flat||{};const sp=room.doors.sixPanel||{};const cu=room.doors.custom||{};
    addUnits('doorsFlat',fl.coats,fl.count,'doors:flat');
    addUnits('doors6Panel',sp.coats,sp.count,'doors:sixPanel');
    addUnits('doorsCustom',cu.coats,cu.count,'doors:custom');
  } else addUnits('doors',room.doors?.coats,room.doors?.count,'doors');
  if(room.windows?.enabled) addUnits('windows',room.windows.coats,roomWindowCount(room),'windows');
  if(room.stairs?.enabled){
    STAIR_ITEMS.forEach(it=>{
      if(it.dims) return;
      const item = room.stairs[it.k] || {};
      const n = +item.count || 0;
      if(n>0 && !ex.has(`stairs:${it.k}`)) hrs += n / (std[it.std]?.[item.coats||2] || DEFAULT_STANDARDS[it.std][item.coats||2]);
    });
    const landSqft = roomLandingSqft(room);
    if(landSqft>0 && !ex.has('stairs:landing')){
      const lc = room.stairs.landing?.coats || 2;
      hrs += landSqft / (std.stairsLanding?.[lc] || DEFAULT_STANDARDS.stairsLanding[lc]);
    }
  }
  const floorSqft = roomFloorSqft(room);
  if(floorSqft>0 && !ex.has('floor')){
    const fc = room.floor?.coats || 2;
    hrs += floorSqft / (std.floor?.[fc] || DEFAULT_STANDARDS.floor[fc]);
  }
  if(!ex.has('prep')) hrs += (room.prepHrs || 0);
  // Unlisted surfaces: the cost is typed in directly, so it is added to the total
  // rather than derived from hours; the hours still count toward the project total.
  let customCost = 0, customHrs = 0;
  if(room.custom?.enabled){
    (room.custom.items||[]).forEach((it,i)=>{
      if(ex.has(`custom:${i}`)) return;
      customCost += parseFloat(it.cost)||0;
      customHrs  += parseFloat(it.hours)||0;
    });
  }
  // Labour cost = (hours / field workers) × total-hourly-rate-all-workers × buffer.
  // Hours are split across the active field workers so the cost matches the
  // Breakdown tab (which shows per-worker hours); totalHrs stays raw (man-hours).
  const workers = Math.max(1, settings.fieldWorkers || 1);
  const cost = (hrs / workers) * (settings.hourlyRate || 65) * (settings.labourBuffer || 1.25) + stuccoCost + customCost + unitCost;
  return { wallSqft, ceilSqft, perimLF, winLF, totalHrs: hrs + stuccoHrs + customHrs + unitHrs, cost };
}

export function calcTotals(rooms, settings, materialCost=0){
  const labourSubtotal = rooms.reduce((s,r) => s + calcRoom(r,settings).cost, 0);
  // Discount: percentage of the labour subtotal and/or a flat dollar amount.
  const discount = labourSubtotal * ((settings.discountPct||0)/100) + (settings.discountFlat||0);
  const discounted = Math.max(0, labourSubtotal - discount);
  // HST applies to the whole subtotal — labour and materials alike.
  const subtotal = discounted + materialCost;
  const taxAmt = subtotal * ((settings.taxRate||13)/100);
  const total = subtotal + taxAmt;
  const deposit = total * 0.35;          // 35% deposit
  const midway = total * 0.35;           // 35% halfway payment
  const balance = total - deposit - midway; // 30% final payment
  return { labourSubtotal, discounted, taxAmt, total, deposit, midway, balance, materialCost };
}

export function calcRoomLines(room, settings){
  const std = settings._standards || DEFAULT_STANDARDS;
  const lines = [];
  const rate = (settings.hourlyRate||65) * (settings.labourBuffer||1.25);
  const wallSqft = roomWallSqft(room);
  const ceilSqft = roomCeilSqft(room);
  const perimLF = roomPerimLF(room);
  const winLF = roomWindowLF(room);
  if(room.walls?.enabled && wallSqft){
    const r = std.walls?.[room.walls.coats]||120;
    const h = wallSqft/r;
    lines.push({key:'walls',surface:'Walls',area:Math.round(wallSqft),areaUnit:'sqft',coats:room.walls.coats,rate:r,rateLabel:'sqft/hr',hours:h,cost:h*rate});
  }
  if(room.ceiling?.enabled && ceilSqft){
    const cstd = room.ceiling.type==='stucco' ? (std.stuccoCeiling||std.flatCeiling) : std.flatCeiling;
    const r = cstd?.[room.ceiling.coats]||90;
    const h = ceilSqft/r;
    lines.push({key:'ceiling',surface:'Ceiling',area:Math.round(ceilSqft),areaUnit:'sqft',coats:room.ceiling.coats,rate:r,rateLabel:'sqft/hr',hours:h,cost:h*rate});
    if(room.ceiling.removeStucco){
      const rr = 28;
      const hh = ceilSqft / rr;
      const directCost = ceilSqft * (std.removeStucco?.rate || 0.75);
      lines.push({key:'removeStucco',surface:'Remove Stucco',area:Math.round(ceilSqft),areaUnit:'sqft',coats:0,rate:rr,rateLabel:'sqft/hr',hours:hh,cost:directCost});
    }
  }
  if(room.baseboards?.enabled && perimLF){
    const r = std.baseboards?.[room.baseboards.coats]||60;
    const h = perimLF/r;
    lines.push({key:'baseboards',surface:'Baseboards',area:Math.round(perimLF),areaUnit:'lf',coats:room.baseboards.coats,rate:r,rateLabel:'lf/hr',hours:h,cost:h*rate});
  }
  if(room.crown?.enabled && perimLF){
    const r = std.crown?.[room.crown.coats]||55;
    const h = perimLF/r;
    lines.push({key:'crown',surface:'Crown',area:Math.round(perimLF),areaUnit:'lf',coats:room.crown.coats,rate:r,rateLabel:'lf/hr',hours:h,cost:h*rate});
  }
  // Per-unit items: the set price is the line's cost outright, so they are
  // flagged direct and carry no area.
  const unitLine=(key,stdKey,label,coats,count)=>{
    const n=+count||0;
    if(!(n>0)) return;
    const u=unitStd(std,stdKey,coats);
    lines.push({key,surface:`${label} (${n})`,area:null,areaUnit:'',coats:coats||2,
      rate:u.unit,rateLabel:'$/ea',hours:u.hr*n,cost:u.unit*n,direct:true});
  };
  if(room.doorFrames?.enabled) unitLine('doorFrames','doorFrames','Door Frames',room.doorFrames.coats,room.doorFrames.count);
  if(room.doors?.enabled){
    const types=[['Flat',room.doors.flat,'doorsFlat','doors:flat'],['6 Panel',room.doors.sixPanel,'doors6Panel','doors:sixPanel'],['Custom',room.doors.custom,'doorsCustom','doors:custom']];
    types.forEach(([label,dt,stdKey,exKey])=>unitLine(exKey,stdKey,`Doors - ${label}`,dt?.coats,dt?.count));
  } else unitLine('doors','doors','Doors',room.doors?.coats,room.doors?.count);
  if(room.windows?.enabled) unitLine('windows','windows','Windows',room.windows.coats,roomWindowCount(room));
  if(room.stairs?.enabled){
    STAIR_ITEMS.forEach(it=>{
      if(it.dims) return;
      const item = room.stairs[it.k] || {};
      const n = +item.count || 0;
      if(!(n>0)) return;
      const c = item.coats||2;
      const r = std[it.std]?.[c] || DEFAULT_STANDARDS[it.std][c];
      const h = n/r;
      lines.push({key:`stairs:${it.k}`,surface:`Stairs — ${it.label}`,area:n,areaUnit:'ea',coats:c,rate:r,rateLabel:'ea/hr',hours:h,cost:h*rate});
    });
    const landSqft = roomLandingSqft(room);
    if(landSqft>0){
      const c = room.stairs.landing?.coats || 2;
      const r = std.stairsLanding?.[c] || DEFAULT_STANDARDS.stairsLanding[c];
      const h = landSqft/r;
      lines.push({key:'stairs:landing',surface:`Stairs — Landing (${room.stairs.landing?.dims?.length||0})`,area:Math.round(landSqft),areaUnit:'sqft',coats:c,rate:r,rateLabel:'sqft/hr',hours:h,cost:h*rate});
    }
  }
  const floorSqft = roomFloorSqft(room);
  if(floorSqft>0){
    const c = room.floor?.coats || 2;
    const r = std.floor?.[c] || DEFAULT_STANDARDS.floor[c];
    const h = floorSqft/r;
    lines.push({key:'floor',surface:`Floor (${room.floor?.dims?.length||0})`,area:Math.round(floorSqft),areaUnit:'sqft',coats:c,rate:r,rateLabel:'sqft/hr',hours:h,cost:h*rate});
  }
  if(room.prepHrs > 0){
    const h = room.prepHrs;
    lines.push({key:'prep',surface:'Prep Work',area:h,areaUnit:'hrs',coats:0,rate:1,rateLabel:'hr',hours:h,cost:h*rate});
  }
  if(room.custom?.enabled){
    (room.custom.items||[]).forEach((it,i)=>{
      const name=(it.name||'').trim();
      const h=parseFloat(it.hours)||0, cst=parseFloat(it.cost)||0;
      if(!name && !h && !cst) return;
      lines.push({key:`custom:${i}`,surface:name||`Other surface ${i+1}`,area:null,areaUnit:'',
        coats:+it.coats||0,rate:0,rateLabel:'',hours:h,cost:cst,direct:true});
    });
  }
  return lines;
}

// Each product carries its own buffer percentages, one for its gallon price and
// one for its pail price: 25 turns a $10 gallon into $12.50. A product saved
// before the buffers existed falls back to 25%, matching the old global buffer.
const DEFAULT_PAINT_BUFFER = 25;
function withBuffer(price, pct){
  const p = (pct===undefined||pct===null||pct==='') ? DEFAULT_PAINT_BUFFER : (parseFloat(pct)||0);
  return (price||0) * (1 + p/100);
}

// Coverage: one gallon covers 400 sqft, one pail (5 gallons) covers 2000 sqft.
export const GALLON_SQFT = 400;
export const PAIL_SQFT = 2000;
// Whole pails and gallons needed for an area, pails first.
export function paintUnits(sqft){
  if(!(sqft>0)) return { pails:0, gallons:0 };
  if(sqft<=PAIL_SQFT) return { pails:0, gallons:Math.ceil(sqft/GALLON_SQFT) };
  const pails = Math.floor(sqft/PAIL_SQFT);
  const rem = sqft - pails*PAIL_SQFT;
  return { pails, gallons: rem>0 ? Math.ceil(rem/GALLON_SQFT) : 0 };
}
export function paintQtyStr(sqft){
  const { pails, gallons } = paintUnits(sqft);
  const parts = [];
  if(pails>0) parts.push(`${pails} pail${pails>1?'s':''}`);
  if(gallons>0) parts.push(`${gallons} gal`);
  return parts.join(' + ');
}

export function calcPaintCosts(rooms, allPaints, allCeilPaints, allPrimers, allColours){
  const colMap = {};
  // A room with "Don't charge for paint" ticked still contributes its area, so
  // quantities keep showing in the Breakdown, but its share of the cost is
  // dropped. `freeArea` tracks that share, since one colour can be shared
  // between a charged room and an uncharged one.
  let freeRoom = false;
  // `area` is the coated area (area x coats) and drives quantity and cost.
  // `raw` is the plain surface area, carried through for display only.
  const addCol = (product,colour,sheen,surface,area,raw)=>{
    if(!product||!area) return;
    const key = `${product}·${colour||''}·${sheen||''}·${surface}`;
    if(!colMap[key]) colMap[key] = {product,colour:colour||'',sheen:sheen||'',surface,area:0,rawArea:0,freeArea:0};
    colMap[key].area += area;
    colMap[key].rawArea += (raw===undefined?area:raw);
    if(freeRoom) colMap[key].freeArea += area;
  };
  rooms.forEach(r=>{
    freeRoom = !!r.excludePaintCost;
    // Surfaces switched off in the Breakdown tab buy no paint.
    const ex = roomExcluded(r);
    const on = k => !ex.has(k);
    const ws = roomWallSqft(r), cs = roomCeilSqft(r);
    const trimLF = roomTrimLF(r);
    // Paintable surface = area × number of coats (each coat covers the surface once)
    const perim = roomPerimLF(r);
    const trimCoated =
      (r.baseboards?.enabled && on('baseboards') ? perim*(r.baseboards.coats||2) : 0) +
      (r.crown?.enabled && on('crown') ? perim*(r.crown.coats||2) : 0) +
      (r.doorFrames?.enabled && on('doorFrames') ? perim*(r.doorFrames.coats||2) : 0) +
      (r.windows?.enabled && on('windows') ? roomWindowLF(r)*(r.windows.coats||2) : 0);
    if(r.walls?.enabled && ws && on('walls')){
      if(r.walls.coats===3 && r.paint?.wallsPrimer){ addCol(r.paint.wallsPrimer,'','','Walls (Primer)',ws,ws); addCol(r.paint.wallProduct,r.paint.wallColour,r.paint.wallSheen,'Walls (2 Coats)',ws*2,ws); }
      else addCol(r.paint?.wallProduct,r.paint?.wallColour,r.paint?.wallSheen,'Walls',ws*(r.walls.coats||1),ws);
    }
    if(r.ceiling?.enabled && cs && on('ceiling')){
      if(r.ceiling.coats===3 && r.paint?.ceilingPrimer){ addCol(r.paint.ceilingPrimer,'','','Ceiling (Primer)',cs,cs); addCol(r.paint.ceilProduct,r.paint.ceilColour,r.paint.ceilSheen,'Ceiling (2 Coats)',cs*2,cs); }
      else addCol(r.paint?.ceilProduct,r.paint?.ceilColour,r.paint?.ceilSheen,'Ceiling',cs*(r.ceiling.coats||1),cs);
    }
    const doorsOn = r.doors?.enabled
      ? ((r.doors.flat?.count>0 && on('doors:flat')) || (r.doors.sixPanel?.count>0 && on('doors:sixPanel')) || (r.doors.custom?.count>0 && on('doors:custom')))
      : (r.doors?.count>0 && on('doors'));
    const hasTrim = trimLF>0 || doorsOn || (r.windows?.count>0 && on('windows'));
    if(hasTrim && trimLF){
      const needsPrimer = ((r.baseboards?.coats===3&&on('baseboards'))||(r.crown?.coats===3&&on('crown'))||(r.doorFrames?.coats===3&&on('doorFrames'))||(r.doors?.coats===3&&on('doors'))||(r.windows?.coats===3&&on('windows'))||(r.doors?.flat?.coats===3&&on('doors:flat'))||(r.doors?.sixPanel?.coats===3&&on('doors:sixPanel'))||(r.doors?.custom?.coats===3&&on('doors:custom'))) && r.paint?.trimPrimer;
      if(needsPrimer){ addCol(r.paint.trimPrimer,'','','Trim (Primer)',trimLF,trimLF); addCol(r.paint.trimProduct,r.paint.trimColour,r.paint.trimSheen,'Trim (2 Coats)',trimLF*2,trimLF); }
      else addCol(r.paint?.trimProduct,r.paint?.trimColour,r.paint?.trimSheen,'Trim',trimCoated,trimLF);
    }
    // Stairs: only the landing has a measured area, so paint quantity is based on
    // that; the counted components (treads, balusters, …) carry no sqft figure.
    const landSqft = roomLandingSqft(r);
    if(r.stairs?.enabled && landSqft && on('stairs:landing')){
      const lc = r.stairs.landing?.coats||2;
      if(lc===3 && r.paint?.stairsPrimer){ addCol(r.paint.stairsPrimer,'','','Stairs (Primer)',landSqft,landSqft); addCol(r.paint.stairsProduct,r.paint.stairsColour,r.paint.stairsSheen,'Stairs (2 Coats)',landSqft*2,landSqft); }
      else addCol(r.paint?.stairsProduct,r.paint?.stairsColour,r.paint?.stairsSheen,'Stairs',landSqft*lc,landSqft);
    }
    const flSqft = roomFloorSqft(r);
    if(flSqft && on('floor')){
      const fc = r.floor?.coats||2;
      if(fc===3 && r.paint?.floorPrimer){ addCol(r.paint.floorPrimer,'','','Floor (Primer)',flSqft,flSqft); addCol(r.paint.floorProduct,r.paint.floorColour,r.paint.floorSheen,'Floor (2 Coats)',flSqft*2,flSqft); }
      else addCol(r.paint?.floorProduct,r.paint?.floorColour,r.paint?.floorSheen,'Floor',flSqft*fc,flSqft);
    }
  });
  // Unlisted surfaces have no measured area, so their paint is entered by hand as
  // a number of gallons or pails rather than derived from sqft.
  const manMap = {};
  rooms.forEach(r=>{
    if(!r.custom?.enabled) return;
    const prod=r.paint?.customProduct;
    if(!prod) return;
    const entries=[
      [r.paint.customQty,  r.paint.customUnit  || 'gal'],
      [r.paint.customQty2, r.paint.customUnit2 || 'pail'],
    ];
    entries.forEach(([q,u])=>{
      const qty=parseFloat(q)||0;
      if(!(qty>0)) return;
      const unit=u==='pail'?'pail':'gal';
      const key=`${prod}·${r.paint.customColour||''}·${r.paint.customSheen||''}`;
      if(!manMap[key]) manMap[key]={product:prod,colour:r.paint.customColour||'',sheen:r.paint.customSheen||'',surface:'Other Surfaces',gal:0,pail:0,freeGal:0,freePail:0};
      manMap[key][unit]+=qty;
      if(r.excludePaintCost) manMap[key][unit==='pail'?'freePail':'freeGal']+=qty;
    });
  });
  const allProducts = [...(allPaints||[]),...(allCeilPaints||[]),...(allPrimers||[])];
  let total = 0;
  const lines = Object.values(colMap).map(cm=>{
    // Quantity and cost are based on the paintable surface (area x coats), the
    // same figure the per-room labour breakdown shows. cm.rawArea is the plain
    // area and is carried through for the Sqft column only.
    const sqft = cm.area;
    const pObj = allProducts.find(p=>p.n===cm.product);
    const { pails, gallons: extraGallons } = paintUnits(sqft);
    const gallons = extraGallons;
    const qtyStr = paintQtyStr(sqft) || '—';
    // Cost: pails at the pail price + remaining gallons at the gallon price
    const gPrice = pObj?.g||0, pPrice = pObj?.p||0;
    const perGal  = withBuffer(gPrice||pPrice/5||0, pObj?.pb);
    const perPail = withBuffer(pPrice||gPrice*5||0, pObj?.pb);
    let lineCost = 0;
    if(pObj && sqft>0){
      if(pails>0 && pPrice>0) lineCost = pails*perPail + extraGallons*perGal;
      else lineCost = gallons*perGal;
    }
    // Drop the share of the cost that came from rooms not charging for paint.
    // The quantity above is untouched, so the Breakdown still shows it.
    const chargeable = cm.area>0 ? Math.max(0, 1-(cm.freeArea/cm.area)) : 1;
    lineCost *= chargeable;
    total += lineCost;
    const hex = cm.colour ? ((allColours||[]).find(c=>c.n===cm.colour)?.h||'#ccc') : '';
    return { ...cm, sqft, sqftRaw: cm.rawArea, qtyStr, lineCost, hex };
  });
  const manualLines = Object.values(manMap).map(m=>{
    const pObj = allProducts.find(p=>p.n===m.product);
    const gPrice = pObj?.g||0, pPrice = pObj?.p||0;
    const perGal  = withBuffer(gPrice||pPrice/5||0, pObj?.pb);
    const perPail = withBuffer(pPrice||gPrice*5||0, pObj?.pb);
    // Quantities below stay whole; only the charged amount drops the share
    // entered in rooms that are not charging for paint.
    const lineCost = (m.pail-(m.freePail||0))*perPail + (m.gal-(m.freeGal||0))*perGal;
    total += lineCost;
    // Two quantity strings: a compact one for the Breakdown table and a
    // spelled-out one for the quote and contract documents.
    const parts=[], longParts=[];
    if(m.pail>0){ parts.push(`${m.pail} pail${m.pail!==1?'s':''}`); longParts.push(`${m.pail} pail${m.pail!==1?'s':''}`); }
    if(m.gal>0){  parts.push(`${m.gal} gal`);                       longParts.push(`${m.gal} gallon${m.gal!==1?'s':''}`); }
    const hex = m.colour ? ((allColours||[]).find(c=>c.n===m.colour)?.h||'#ccc') : '';
    return {...m, sqft:0, sqftRaw:0, qtyStr:parts.join(' + ')||'—', qtyLong:longParts.join(' and '), lineCost, hex, manual:true};
  });
  return { lines:[...lines,...manualLines], total };
}

export function calcRoomSupplyCost(room, allSupplies){
  return (room.supplies||[]).reduce((t,s)=>{
    if(!s.name) return t;
    const sup = (allSupplies||[]).find(x=>x.n===s.name);
    return t + (sup ? sup.p * ((+s.qty)||1) : 0);
  },0);
}

// Derived paint name arrays — computed from paint settings state
export const WALL_PAINTS = DEFAULT_PAINTS.map(p=>p.n);
export const TRIM_PAINTS = DEFAULT_PAINTS.map(p=>p.n);
export const CEILING_PAINTS = DEFAULT_CEILING_PAINTS.map(p=>p.n);
export const COLOURS = DEFAULT_COLOURS.map(c=>c.n);
export const CEILING_COLOURS = DEFAULT_COLOURS.map(c=>c.n);
