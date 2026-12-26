export const topics = {
  empires: {
    "thai-kingdoms": ["Thai kingdoms and early polities", "อาณาจักรไทยและรัฐยุคต้น"],
    "south-asian-empires": ["South Asian empires", "จักรวรรดิเอเชียใต้"],
    "chinese-dynasties": ["Chinese states and dynasties", "รัฐและราชวงศ์จีน"],
    "persian-empires": ["Persian empires and dynasties", "จักรวรรดิและราชวงศ์เปอร์เซีย"],
    "roman-empire": ["Roman Kingdom and Empire", "อาณาจักรและจักรวรรดิโรมัน"],
    "byzantine-empire": ["Byzantine Empire", "จักรวรรดิไบแซนไทน์"],
    "ottoman-empire": ["Ottoman Empire", "จักรวรรดิออตโตมัน"],
    "mongol-empire": ["Mongol Empire", "จักรวรรดิมองโกล"],
    "british-empire": ["British Empire", "จักรวรรดิอังกฤษ"],
    "french-empire": ["French Empire", "จักรวรรดิฝรั่งเศส"],
    "spanish-empire": ["Spanish Empire", "จักรวรรดิสเปน"],
    "portuguese-empire": ["Portuguese Empire", "จักรวรรดิโปรตุเกส"],
  },
  religions: {
    buddhism: ["Buddhism", "พุทธศาสนา"],
    christianity: ["Christianity", "คริสต์ศาสนา"],
    islam: ["Islam", "ศาสนาอิสลาม"],
    hinduism: ["Hinduism", "ศาสนาฮินดู"],
    judaism: ["Judaism", "ศาสนายิว"],
    jainism: ["Jainism", "ศาสนาเชน"],
    sikhism: ["Sikhism", "ศาสนาซิกข์"],
  },
  philosophies: {
    confucianism: ["Confucianism", "ลัทธิขงจื๊อ"],
    "greek-philosophy": ["Greek philosophy", "ปรัชญากรีก"],
    daoism: ["Daoist philosophy", "ปรัชญาเต๋า"],
    stoicism: ["Stoicism", "ปรัชญาสโตอิก"],
  },
  civilizations: {
    humanity: ["Humanity Timeline", "เส้นเวลามนุษยชาติ"],
    independence: ["Paths to independence", "เส้นทางสู่เอกราช"],
    "historical-figures": ["People who shaped history", "บุคคลสำคัญในประวัติศาสตร์"],
    "ancient-levant": ["Anatolia and the Levant", "อานาโตเลียและเลแวนต์"],
    "ancient-southeast": ["Early Southeast Asia", "เอเชียตะวันออกเฉียงใต้ยุคต้น"],
    "ancient-northeast": ["Early Korea and Japan", "เกาหลีและญี่ปุ่นยุคต้น"],
    "african-history": ["African history", "ประวัติศาสตร์แอฟริกา"],
    "south-american-history": ["South American history", "ประวัติศาสตร์อเมริกาใต้"],
    "north-american-history": ["North American history", "ประวัติศาสตร์อเมริกาเหนือ"],
    "celtic-europe": ["Early Celtic Europe", "ยุโรปเคลต์ยุคต้น"],
    "south-asia": ["South Asia", "เอเชียใต้"],
    greece: ["Greece", "กรีซ"],
    "rome-italy": ["Rome and Italy", "โรมและอิตาลี"],
    china: ["China", "จีน"],
    "persia-iran": ["Persia and Iran", "เปอร์เซียและอิหร่าน"],
    mesopotamia: ["Mesopotamia", "เมโสโปเตเมีย"],
    egypt: ["Egypt", "อียิปต์"],
    andes: ["Andean civilizations", "อารยธรรมแอนดีส"],
  },
  science: {
    "earth-sciences": ["Earth sciences", "ธรณีวิทยาและโลกศาสตร์"],
    mathematics: ["Mathematics", "คณิตศาสตร์"], astronomy: ["Astronomy", "ดาราศาสตร์"], medicine: ["Medicine", "การแพทย์"],
    physics: ["Physics", "ฟิสิกส์"], chemistry: ["Chemistry", "เคมี"], "life-sciences": ["Life sciences", "วิทยาศาสตร์ชีวภาพ"],
  },
  technology: {
    computing: ["Computing", "คอมพิวเตอร์"], internet: ["Internet", "อินเทอร์เน็ต"], ai: ["Artificial intelligence", "ปัญญาประดิษฐ์ (AI)"],
    "transport-navigation": ["Transport and navigation", "การขนส่งและการนำทาง"],
    printing: ["Printing", "การพิมพ์"], "industrial-engineering": ["Industrial engineering", "วิศวกรรมอุตสาหกรรม"], "electronics-computing": ["Electronics and computing", "อิเล็กทรอนิกส์และคอมพิวเตอร์"],
  },
  space: {
    "robotic-missions": ["Robotic missions", "ภารกิจไร้คนขับ"], "human-spaceflight": ["Human spaceflight", "การบินอวกาศของมนุษย์"], "space-observatories": ["Space observatories", "หอดูดาวอวกาศ"],
  },
};

const laneTopics = {
  empires: {
    buddhism: "south-asian-empires", china: "chinese-dynasties", persia: "persian-empires",
    greece: "byzantine-empire", rome: "roman-empire",
  },
  religions: { buddhism: "buddhism" },
  philosophies: { china: "confucianism", greece: "greek-philosophy" },
  civilizations: {
    buddhism: "south-asia", greece: "greece", rome: "rome-italy", china: "china", persia: "persia-iran",
  },
  science: {}, technology: {}, space: {},
};

const entryTopics = {
  "early-buddhist-carvings-china": "buddhism",
  "hagia-sophia-dedicated": "christianity",
  "mansa-musa-pilgrimage": "islam",
  "constantinople-dedicated": "byzantine-empire",
  "rome-sacks-corinth": "roman-empire",
  "greece-ottoman-rule": "ottoman-empire",
  "fall-of-constantinople": "ottoman-empire",
  "mongol-capture-of-baghdad": "mongol-empire",
  "yuan-dynasty-proclaimed": "mongol-empire",
  "china-yuan-dynasty": "mongol-empire",
  "sumerian-city-states": "mesopotamia",
  "great-pyramid-of-giza": "egypt",
  "machu-picchu-built": "andes",
};

export function topicFor(entry) {
  return entry.topic ?? entryTopics[entry.id] ?? laneTopics[entry.group]?.[entry.lane];
}

export const continents = {
  asia: { name: "Asia", color: "china", image: "tang-dynasty-founded" },
  europe: { name: "Europe", color: "greece", image: "florence-cathedral-dome" },
  africa: { name: "Africa", color: "buddhism", image: "great-pyramid-of-giza" },
  "north-america": { name: "North America", color: "rome", image: "apollo-11-moon-landing" },
  "south-america": { name: "South America", color: "persia", image: "machu-picchu-built" },
  oceania: { name: "Oceania", color: "connections" },
  americas: { name: "Americas", color: "connections" },
};

export const topicBanners = {
  "ancient-levant": "hattusa-gates",
  "ancient-southeast": "ban-chiang-bronze",
  "ancient-northeast": "ganghwa-dolmens",
  "earth-sciences": "wegener-continental-drift-book",
  computing: "eniac-public-unveiling", internet: "arpanet-first-message", ai: "alphago-lee-sedol-match",
  mathematics: "plimpton-322-mathematics", astronomy: "copernicus-heliocentric-book", medicine: "fleming-penicillin-observation", "transport-navigation": "wright-first-powered-flight",
  "south-asian-empires": "ashoka-lumbini-pillar",
  "chinese-dynasties": "tang-dynasty-founded",
  "persian-empires": "cyrus-founds-achaemenid-empire",
  "roman-empire": "octavian-becomes-augustus",
  "byzantine-empire": "constantinople-dedicated",
  "ottoman-empire": "fall-of-constantinople",
  "mongol-empire": "yuan-dynasty-proclaimed",
  buddhism: "buddhas-enlightenment",
  christianity: "hagia-sophia-dedicated",
  islam: "mansa-musa-pilgrimage",
  hinduism: "brihadisvara-temple-consecrated",
  judaism: "second-temple-completed",
  jainism: "mahavira-renounces",
  sikhism: "adi-granth-installed",
  confucianism: "birth-of-confucius",
  "greek-philosophy": "aristotle-lyceum",
  daoism: "daodejing-early-manuscripts",
  stoicism: "zeno-stoic-school",
  "south-asia": "harappan-cities",
  greece: "solons-reforms",
  "rome-italy": "florence-cathedral-dome",
  china: "zheng-he-first-voyage",
  "persia-iran": "safavid-dynasty-founded",
  mesopotamia: "sumerian-city-states",
  egypt: "great-pyramid-of-giza",
  andes: "machu-picchu-built",
  physics: "newton-principia-published", chemistry: "curies-radium-discovery", "life-sciences": "dna-double-helix-model",
  printing: "gutenberg-bible-printed", "industrial-engineering": "watt-separate-condenser-patent", "electronics-computing": "kilby-integrated-circuit",
  "robotic-missions": "sputnik-one-launched", "human-spaceflight": "gagarin-first-human-orbit", "space-observatories": "webb-telescope-launched",
};

const regionContinents = {
  "Central Asia": "asia", "East Asia": "asia", "South Asia": "asia",
  "Southeast Asia": "asia", "West Asia": "asia", Europe: "europe", Africa: "africa",
  "North America": "north-america", "South America": "south-america",
  Americas: "americas", Oceania: "oceania",
};
const americanEntries = {
  "machu-picchu-built": "south-america",
  "apollo-11-moon-landing": "north-america",
};

export function continentFor(entry) {
  return americanEntries[entry.id] ?? regionContinents[entry.region];
}
