import { periods } from "./timeline-metadata.js";
import { phrase } from "./i18n.js?v=africa";
import { ageRange, yearLabel, yearNumber } from "./dates.js?v=stable-grid";
import { topics, topicFor } from "./topics.js?v=africa";
import { events, buddhaLifeEvents } from "./milestone-index.js";

const featuredGroups = [
  {
    id: "chan-buddhism", featured: true,
    title: { en: "Chan Buddhism (Zen)", th: "พุทธศาสนาฉาน (เซน)" },
    dates: { en: "c. 500–857 CE", th: "ราว ค.ศ. 500–857" },
    members: ["bodhidharma-in-china", "huineng-dies", "huangbo-teachings-recorded"],
  },
  {
    id: "buddha-lifetime", featured: true,
    title: { en: "Life of the Buddha", th: "ช่วงชีวิตพระพุทธเจ้า" },
    dates: { en: "c. 563–483 BCE", th: "ราว 563–483 ปีก่อน ค.ศ." },
    members: [
      "birth-of-siddhartha-gautama",
      "buddhas-renunciation",
      "buddhas-enlightenment",
      "buddha-first-sermon",
      "pukkusati-potter", "assalayana-yona", "anatha-first-meeting", "pasenadi-young",
      "licchavi-mango", "ambapali-grove", "pukkusa-cloth",
      "sigala-directions", "upali-nalanda", "vasettha-birth", "rahula-mirror", "kasi-plough",
      "vassakara-vajji", "pataligama-crossing", "ananda-water", "malla-families", "subhadda-disciple",
      "kevattas-bird", "raft-teaching", "anatha-debt", "shopkeeper-trust", "dighajanu-livelihood",
      "buddhas-parinirvana",
      ...buddhaLifeEvents.filter(({ id }) => id !== "buddha-cremation").map(({ id }) => id),
    ],
  },
  {
    id: "three-kingdoms", featured: true,
    title: { en: "Three Kingdoms", th: "ยุคสามก๊ก" },
    dates: { en: "220–280 CE", th: "ค.ศ. 220–280" },
    members: [
      "cao-pi-founds-wei",
      "liu-bei-founds-shu-han",
      "sun-quan-wu-emperor",
      "shu-han-surrenders-to-wei",
      "western-jin-conquers-wu",
    ],
  },
];

// Use across-category stories when the event IDs establish a direct connection.
const stories = [
  ["upper-mun", "Village life at Ban Non Wat", "ชีวิตชุมชนบ้านโนนวัด", ["wat-ochre", "wat-cluster", "wat-iron", "wat-coffin", "wat-spinning", "wat-floors"]],
  ["udon-prehistory", "Ban Chiang and Ban Na Di", "บ้านเชียงและบ้านนาดี", ["chiang-carinated", "chiang-sherds", "chiang-iron", "nadi-chaff", "nadi-wax"]],
  ["tha-kae", "Ornament makers at Tha Kae", "ช่างเครื่องประดับท่าแค", ["thakae-shell", "thakae-jade"]],
  ["lopburi-plain", "Copper and crops in Lopburi", "ทองแดงและพืชไร่ในลพบุรี", ["lopburi-ore", "nonpawai-slag", "nil-ingots", "lopburi-millet", "lopburi-rice"]],
  ["don-ta-phet", "Exchange at Ban Don Ta Phet", "การแลกเปลี่ยนที่บ้านดอนตาเพชร", ["taphet-carnelian", "taphet-bronze", "taphet-glass", "taphet-tools"]],
  ["kra-seas", "Two shores of the Thai peninsula", "สองฝั่งคาบสมุทรไทย", ["samkaeo-hills", "samkaeo-stone", "samkaeo-glass", "samkaeo-jade", "samkaeo-upland", "samkaeo-pulses", "phukhao-food", "phukhao-ceramics"]],
  ["lao-jars", "The stone jars of Laos", "ไหหินในลาว", ["lao-jar-quarry", "lao-jar-fields"]],
  ["cambodia-metals", "Iron Age Cambodia", "ยุคเหล็กในกัมพูชา", ["prohear-jars", "mekong-glass"]],
  ["early-vietnam", "Northern Vietnam before the common era", "เวียดนามเหนือก่อนคริสต์ศักราช", ["redriver-harvest", "dongson-vessels"]],
  ["sea-jade", "Sa Huynh and the island jade network", "ซาหวิ่ญกับเส้นทางหยกของหมู่เกาะ", ["sahuynh-sands", "sahuynh-jade", "anaro-jade"]],
  ["bukit", "Workshops on the Sabah coast", "งานช่างบนชายฝั่งซาบาห์", ["sabah-pottery", "sabah-obsidian"]],
  ["east-music", "Music and diplomacy", "ดนตรีกับการทูตในยุคชุนชิว", ["jin-musical-gifts", "kuang-ruler", "jizha-music", "jizha-zichan", "zhou-wuyi"]],
  ["east-zheng", "Zichan and government in Zheng", "จื่อฉ่านกับการปกครองแคว้นเจิ้ง", ["zichan-tribute", "zichan-fields", "zichan-school", "zichan-lodging", "zichan-boyou", "zheng-fire"]],
  ["east-qi", "Advisers and scribes of Qi", "ที่ปรึกษาและอาลักษณ์แคว้นฉี", ["qi-scribes", "yan-grain", "yan-soup"]],
  ["east-chu", "Diplomacy between Jin and Chu", "การทูตระหว่างจิ้นกับฉู่", ["guo-covenant", "chu-shen", "jin-chu-marriage"]],
  ["east-lu", "Power in the state of Lu", "การแย่งอำนาจในแคว้นหลู่", ["lu-jin-rites", "lu-zhao-exile", "lu-bi"]],
  ["east-chu-return", "The restoration of Chu", "การกู้แคว้นฉู่", ["shen-baoxu", "chu-restored"]],
  ["indus-persia", "The Indus and the Persian court", "ลุ่มสินธุกับราชสำนักเปอร์เซีย", [
    "gandara-foundation", "scylax-indus", "hindush-darius", "indus-gold", "susa-ivory",
    "susa-gandara-wood", "darius-throne-bearers", "apadana-gandara", "apadana-hindush",
  ]],
  ["court-physicians", "Physicians across kingdoms", "แพทย์ข้ามอาณาจักร", [
    "jivaka-taxila", "sais-house-life", "democedes-darius", "democedes-italy",
  ]],
  ["cambyses-allies", "Cambyses and his allies", "แคมไบซีสกับพันธมิตร", [
    "polycrates-ships", "phanes-cambyses", "sinai-water", "phoenician-refusal",
  ]],
  ["persia-thrace", "Persia reaches the northern Aegean", "เปอร์เซียขยายสู่อีเจียนเหนือ", [
    "mandrocles-bosporus", "danube-ionians", "amyntas-envoys", "athos-storm",
  ]],
  ["ionian-crisis", "Ionia under Persian rule", "ไอโอเนียใต้อำนาจเปอร์เซีย", [
    "histiaeus-susa", "hecataeus-india", "aristagoras-map", "athens-ionian-aid",
    "sardis-fire", "cyprus-onesilus", "chios-recaptured", "artaphernes-survey",
  ]],
  ["india-to-greece", "From the Indus to Greece with Xerxes", "จากสินธุสู่กรีซในขบวนเซอร์ซีส", [
    "xerxes-athos-canal", "eion-grain", "xerxes-indian-muster", "xerxes-hellespont",
    "doriscus-review", "mardonius-indian-units",
  ]],
  ["last-babylonian-king", "The reign of Nabonidus", "รัชกาลนาโบนิดัส", ["nabonidus-accession", "ennigaldi-ur", "nabonidus-tayma", "harran-ehulhul"]],
  ["wu-yue", "Wu and Yue", "รัฐอู๋และเยว่", ["wu-helu", "wu-zuili", "wu-huangchi", "wu-suzhou-capital", "wu-captures-ying", "goujian-kuaiji", "wu-han-canal", "yue-annexes-wu"]],
  ["confucius-life", "Life of Confucius", "ช่วงชีวิตขงจื๊อ", ["birth-of-confucius", "kong-ritual", "kong-jiagu", "kong-strings", "kong-shao", "kong-qi-government", "kong-kuang", "kong-song-tree", "kong-zheng-gate", "kong-chen-cai", "kong-yan-hui", "confucius-leaves-lu", "confucius-returns-lu", "confucius-burial"]],
  ["early-magadha", "The rise of Magadha", "การขยายอำนาจของแคว้นมคธ", ["magadha-annexes-anga", "ajatasattu-accession", "pataligrama-fortification"]],
  ["lydia-sardis", "Lydia and its coinage", "ลีเดียและการผลิตเหรียญ", ["lydia-coins", "lydia-media-eclipse", "croesus-bimetallic", "sardis-cyrus"]],
  ["new-kingdom-egypt", "Egypt’s New Kingdom", "อียิปต์ยุคอาณาจักรใหม่", ["ahmose-avaris", "punt-voyage", "amarna-capital", "tutankhamun-burial", "egypt-hatti-treaty", "abu-simbel-temples"]],
  ["nineveh-royal", "The Assyrian capital at Nineveh", "นีนะเวห์ เมืองหลวงอัสซีเรีย", ["nineveh-library", "nineveh-falls"]],
  ["persian-wars", "Greco-Persian Wars", "สงครามกรีก–เปอร์เซีย", ["ionian-revolt-start", "miletus-falls",
    "aegina-earth-water", "eretria-exiles", "battle-of-marathon", "laurion-fleet", "isthmus-council",
    "thermopylae-pass", "artemisium-fleets", "athens-evacuation", "artemisia-phaleron", "battle-of-salamis", "delphi-serpent"]],
  ["modern-olympics", "Modern Olympic Games in Athens", "โอลิมปิกสมัยใหม่ที่เอเธนส์", ["first-modern-olympics", "athens-olympics-return"]],
  ["shang-zhou-qin", "From Shang and Zhou to Qin unification", "จากซางและโจวสู่การรวมจีนของฉิน", [
    "shang-dynasty-emerges", "shang-oracle-bones-anyang", "western-zhou-begins", "zhou-court-moves-luoyang",
    "warring-states-period", "qin-unifies-china",
  ]],
  ["ming-court-and-voyages", "Ming China and Zheng He’s voyages", "จีนสมัยหมิงและการเดินเรือของเจิ้งเหอ", [
    "ming-dynasty-founded", "zheng-he-first-voyage", "forbidden-city-completed",
  ]],
  ["rise-and-end-of-qing", "Rise and fall of the Qing dynasty", "การสถาปนาและการสิ้นสุดราชวงศ์ชิง", ["qing-enters-beijing", "xinhai-revolution"]],
  ["ptolemaic-egypt", "Mathematics and the royal court in Ptolemaic Egypt", "คณิตศาสตร์และราชสำนักอียิปต์สมัยทอเลมี", [
    "euclid-elements", "eratosthenes-earth-measurement", "rosetta-decree-issued",
  ]],
  ["early-roman-republic", "Early Roman Republic", "สาธารณรัฐโรมันยุคต้น", ["founding-of-the-roman-republic", "capitoline-jupiter-dedication", "plebs-secession", "roman-twelve-tables"]],
];

const phases = {
  humanity: [
    [-3500000000, -541000001, "Early life and complex cells", "ชีวิตแรกเริ่มและเซลล์ซับซ้อน"],
    [-541000000, -251900001, "Animal and plant evolution", "วิวัฒนาการของสัตว์และพืช"],
    [-251900000, -201400001, "Triassic dinosaurs", "ไดโนเสาร์ยุคไทรแอสซิก"],
    [-201400000, -145000001, "Jurassic dinosaurs", "ไดโนเสาร์ยุคจูแรสซิก"],
    [-145000000, -66000001, "Cretaceous dinosaurs", "ไดโนเสาร์ยุคครีเทเชียส"],
    [-66000000, -7000001, "Mammals and early apes", "สัตว์เลี้ยงลูกด้วยนมและเอปยุคแรก"],
    [-7000000, -10001, "Human evolution and prehistory", "วิวัฒนาการมนุษย์และยุคก่อนประวัติศาสตร์"],
    [-10000, -1201, "Farming and early cities", "เกษตรกรรมและเมืองยุคแรก"],
    [-1200, 499, "The classical world", "โลกยุคคลาสสิก"],
    [500, 1491, "Medieval societies", "สังคมยุคกลาง"],
    [1492, 1799, "The early modern world", "โลกสมัยใหม่ตอนต้น"],
    [1800, Infinity, "Modern global society", "สังคมโลกสมัยใหม่"],
  ],
  independence: [
    [1945, 1959, "Independence after World War II", "เอกราชหลังสงครามโลกครั้งที่สอง"],
    [1960, 1964, "The Year of Africa and its aftermath", "ปีแห่งแอฟริกาและการเปลี่ยนแปลงต่อมา"],
    [1965, 1974, "New republics and kingdoms", "สาธารณรัฐและราชอาณาจักรเอกราช"],
    [1975, 1984, "Island states and the end of colonial rule", "รัฐหมู่เกาะและการสิ้นสุดการปกครองอาณานิคม"],
    [1985, Infinity, "Referendums and new states", "ประชามติและการเกิดรัฐใหม่"],
  ],
  "african-history": [
    [-4000, 669, "Early African states and cities", "รัฐและเมืองแอฟริกายุคต้น"],
    [670, 1450, "Trade networks and medieval kingdoms", "เครือข่ายการค้าและอาณาจักรยุคกลาง"],
    [1451, 1803, "Kingdoms and the Atlantic world", "อาณาจักรกับโลกแอตแลนติก"],
    [1804, 1955, "State building and colonial expansion", "การสร้างรัฐและการขยายอาณานิคม"],
    [1956, Infinity, "Independence, rights and African unity", "เอกราช สิทธิ และเอกภาพแอฟริกา"],
  ],
  "south-american-history": [
    [-4000, 1491, "Early South American societies", "สังคมอเมริกาใต้ยุคต้น"],
    [1492, 1572, "Conquest and Indigenous resistance", "การพิชิตและการต่อต้านของชนพื้นเมือง"],
    [1573, 1809, "Colonial societies and rebellions", "สังคมอาณานิคมและการลุกฮือ"],
    [1810, 1828, "South American independence", "การต่อสู้เพื่อเอกราชในอเมริกาใต้"],
    [1829, Infinity, "States, rights and modernization", "รัฐ สิทธิ และการเปลี่ยนสู่สมัยใหม่"],
  ],
  "north-american-history": [
    [-4000, 1491, "Early North American societies", "สังคมอเมริกาเหนือยุคต้น"],
    [1492, 1762, "Colonial North America", "อเมริกาเหนือยุคอาณานิคม"],
    [1763, 1791, "American Revolution and the republic", "การปฏิวัติอเมริกาและการตั้งสาธารณรัฐ"],
    [1792, 1860, "Expansion, independence and displacement", "การขยายดินแดน เอกราช และการบังคับย้ายถิ่น"],
    [1861, Infinity, "War, federation and rights", "สงคราม สหพันธรัฐ และสิทธิพลเมือง"],
  ],
  egypt: [
    [-3500, -3000, "Origins of the Egyptian state", "การก่อตัวของรัฐอียิปต์"],
    [-2700, -2500, "Egypt’s pyramid builders", "ยุคสร้างพีระมิดอียิปต์"],
    [-664, -526, "Saite Egypt", "อียิปต์สมัยราชวงศ์ซาอิส"],
    [-525, -404, "Egypt under Persian rule", "อียิปต์ใต้การปกครองของเปอร์เซีย"],
  ],
  "chinese-dynasties": [
    [-206, 219, "Han dynasty", "ราชวงศ์ฮั่น"],
    [581, 907, "Sui and Tang China", "จีนสมัยสุยและถัง"],
  ],
  buddhism: [
    [-483, -50, "Early Buddhist communities and texts", "ชุมชนและคัมภีร์พุทธยุคต้น"],
    [1, 900, "Buddhism spreads across Asia", "พุทธศาสนาเผยแผ่ทั่วเอเชีย"],
    [901, Infinity, "Buddhist traditions and renewal", "จารีตและการฟื้นฟูพุทธศาสนา"],
  ],
  mathematics: [
    [-4000, -301, "Early mathematics and geometry", "คณิตศาสตร์และเรขาคณิตยุคต้น"],
    [-300, 500, "Mathematics in the ancient world", "คณิตศาสตร์ในโลกโบราณ"],
    [501, 1500, "Arithmetic and algebra in Asia", "เลขคณิตและพีชคณิตในเอเชีย"],
    [1501, 1799, "Analytic geometry and calculus", "เรขาคณิตวิเคราะห์และแคลคูลัส"],
    [1800, 1899, "Nineteenth-century mathematics", "คณิตศาสตร์คริสต์ศตวรรษที่ 19"],
    [1900, Infinity, "Modern mathematics", "คณิตศาสตร์สมัยใหม่"],
  ],
};

function groupTitle(en, th = phrase(en, "th")) {
  return { en, th };
}

function slug(title) {
  return title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

const definitions = new Map();
const membership = new Map();

function register(group) {
  definitions.set(group.id, group);
  for (const id of group.members) membership.set(id, group);
}

featuredGroups.forEach(register);
for (const [id, en, th, members] of stories) register({ id, title: groupTitle(en, th), members });

function candidates(event) {
  const topic = topicFor(event);
  const topicLabels = topics[event.group]?.[topic];
  if (!topicLabels) return [];
  const broad = { id: event.group + "-" + topic, title: groupTitle(...topicLabels) };
  const phase = phases[topic]?.find(([from, to]) => event.year >= from && event.year <= to);
  if (phase) {
    return [{ id: broad.id + "-" + slug(phase[2]), title: groupTitle(phase[2], phase[3]) }, broad];
  }
  if (event.id === "constantinople-dedicated") return [broad];
  if (event.context === "Rattanakosin") {
    const [id, en, th] = event.year < 1855
      ? ["rattanakosin-early", "Early Rattanakosin", "รัตนโกสินทร์ตอนต้น"]
      : event.year < 1932
        ? ["siam-reforms", "Reform and modernization in Siam", "การปฏิรูปและการปรับสยามสู่สมัยใหม่"]
        : ["constitutional-thailand", "Thailand in the constitutional era", "ไทยสมัยรัฐธรรมนูญ"];
    return [{ id, title: groupTitle(en, th) }, broad];
  }
  if (event.context && ["thai-kingdoms", "south-asian-empires"].includes(topic)) {
    const context = event.id === "taksin-birth-ayutthaya" ? "Rise of Taksin" : event.context;
    return [{ id: broad.id + "-" + slug(context), title: groupTitle(context) }, broad];
  }
  const era = periods[event.lane]?.findLast(([from, to, name, category]) =>
    event.group === category && event.year >= from && event.year <= to &&
    topicFor({ lane: event.lane, group: category }) === topic);
  if (era) {
    const title = era[2].split(" (")[0];
    return [{ id: broad.id + "-" + slug(title), title: groupTitle(title) }, broad];
  }
  return [broad];
}

const unassigned = events.filter(({ id }) => !membership.has(id)).map((event) => ({ event, choices: candidates(event) }));
for (const useBroaderGroup of [false, true]) {
  const buckets = new Map();
  for (const { event, choices } of unassigned) {
    if (membership.has(event.id)) continue;
    const choice = useBroaderGroup ? choices.at(-1) : choices[0];
    if (!choice) continue;
    if (!buckets.has(choice.id)) buckets.set(choice.id, { ...choice, members: [] });
    buckets.get(choice.id).members.push(event.id);
  }
  for (const group of buckets.values()) {
    const existing = definitions.get(group.id);
    if (existing) {
      existing.members.push(...group.members);
      for (const id of group.members) membership.set(id, existing);
    } else if (group.members.length > 1) {
      register(group);
    }
  }
}

export function milestoneGroup(event) {
  return membership.get(event.id);
}

export function milestoneGroupById(id) {
  return definitions.get(id);
}

export function milestoneGroupDates(group, first, last, language) {
  if (group.dates) return group.dates[language];
  if (last <= -13000) return ageRange(first, last, language);
  if (first === last) return language === "th"
    ? (first < 0 ? yearNumber(first) + " ปีก่อน ค.ศ." : "ค.ศ. " + first)
    : yearLabel(first);
  if (first < 0 && last < 0) {
    return yearNumber(first) + "–" + yearNumber(last) + (language === "th" ? " ปีก่อน ค.ศ." : " BCE");
  }
  if (first > 0 && last > 0) {
    return language === "th" ? "ค.ศ. " + first + "–" + last : first + "–" + last + " CE";
  }
  return language === "th" ? yearNumber(first) + " ปีก่อน ค.ศ. – ค.ศ. " + last : yearLabel(first) + " – " + yearLabel(last);
}

// Preserve the shared year order. Short interruptions can sit inside a panel;
// a long interruption makes a new panel. Panels in one column never overlap.
export function milestoneGroupPanels(markers) {
  const positions = new Map();
  markers.forEach(({ events: [event] }, index) => {
    const group = milestoneGroup(event);
    if (!group) return;
    if (!positions.has(group)) positions.set(group, []);
    positions.get(group).push(index);
  });

  const proposals = [];
  for (const [group, indices] of positions) {
    let members = [];
    for (const index of indices) {
      if (members.length && !group.featured && index - members.at(-1) > 3) {
        proposals.push({ group, members });
        members = [];
      }
      members.push(index);
    }
    proposals.push({ group, members });
  }

  const occupied = new Set();
  const panels = new Map();
  proposals.sort((a, b) => Number(Boolean(b.group.featured)) - Number(Boolean(a.group.featured)) ||
    b.members.length - a.members.length || a.members[0] - b.members[0]);
  for (const { group, members } of proposals) {
    let section = [];
    const addSection = () => {
      if (section.length < 2 && !group.featured) return;
      const first = section[0];
      const last = section.at(-1);
      const panel = { group, first, last };
      for (let index = first; index <= last; index++) occupied.add(index);
      for (const index of section) panels.set(index, panel);
    };
    for (const index of members) {
      const previous = section.at(-1);
      const blocked = occupied.has(index) || (previous !== undefined &&
        [...occupied].some((between) => between > previous && between < index));
      if (blocked) {
        addSection();
        section = [];
      }
      if (!occupied.has(index)) section.push(index);
    }
    addSection();
  }
  return panels;
}
