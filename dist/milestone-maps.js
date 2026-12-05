// Regional basemaps use Natural Earth 1:110m country boundaries.
// The lunar map and landing coordinates come from NASA's CGI Moon Kit and NSSDCA.
const frames = {
  asia: { name: "Asia", bounds: [16, 197, -14, 82] },
  europe: { name: "Europe", bounds: [-18, 52, 31, 73] },
  africa: { name: "Africa", bounds: [-25, 61, -39, 39] },
  "south-america": { name: "South America", bounds: [-92, -28, -59, 16] },
  moon: { name: "Moon", bounds: [-180, 180, -90, 90], height: 360 },
};

const athens = [37.984, 23.728, "europe", "Athens, Greece"];
const rome = [41.893, 12.483, "europe", "Rome, Italy"];
const istanbul = [41.009, 28.978, "europe", "Sultanahmet, Istanbul"];
const beijing = [39.907, 116.392, "asia", "Beijing, China"];
const oslo = [59.911, 10.734, "europe", "Oslo City Hall, Norway"];
const tehran = [35.69, 51.42, "asia", "Tehran, Iran"];
const lumbini = [27.469, 83.276, "asia", "Lumbini Sanskritik, Nepal"];

// For regions and journeys, the search describes the representative site shown by the pin.
const locations = {
  "nativity-of-jesus": [31.704, 35.207, "asia", "Church of the Nativity, Bethlehem", true],
  "jesus-crucifixion-resurrection": [31.778, 35.23, "asia", "Church of the Holy Sepulchre, Jerusalem", true],
  "pentecost-jerusalem": [31.772, 35.229, "asia", "Cenacle, Jerusalem", true],
  "first-council-nicaea": [40.429, 29.721, "asia", "Iznik, T\u00fcrkiye", true],
  "luther-ninety-five-theses": [51.866, 12.636, "europe", "All Saints Church, Wittenberg, Germany", true],
  "islam-first-revelation": [21.458, 39.859, "asia", "Hira Cave, Mecca, Saudi Arabia", true],
  "hijra-to-medina": [24.468, 39.611, "asia", "Medina, Saudi Arabia", true],
  "return-to-mecca-630": [21.423, 39.826, "asia", "Kaaba, Mecca, Saudi Arabia", true],
  "farewell-pilgrimage-arafat": [21.355, 39.984, "asia", "Mount Arafat, Saudi Arabia", true],
  "uthmanic-quran-standardization": [24.468, 39.611, "asia", "Medina, Saudi Arabia", true],
  "siddhartha-austerities": [24.696, 84.992, "asia", "Uruvela, Bodh Gaya, Bihar, India", true],
  "siddhartha-abandons-austerities": [24.696, 84.992, "asia", "Uruvela, Bodh Gaya, Bihar, India", true],
  "sujata-milk-rice-offering": [24.695, 85.004, "asia", "Sujata Garh, Bakraur, Bihar, India", true],
  "buddha-descent-sankassa": [27.335, 79.27, "asia", "Sankisa, Uttar Pradesh, India", true],
  "buddha-cremation": [26.733, 83.901, "asia", "Ramabhar Stupa, Kushinagar, India", true],
  "tapussa-bhallika-refuge": [24.696, 84.992, "asia", "Mahabodhi Temple, Bodh Gaya, India", true],
  "anattalakkhana-sermon": [25.381, 83.025, "asia", "Dhamek Stupa, Sarnath, India"],
  "yasa-joins-sangha": [25.381, 83.025, "asia", "Sarnath, India"],
  "first-sixty-missionaries": [25.381, 83.025, "asia", "Sarnath, India"],
  "fire-sermon-gaya": [24.78, 84.994, "asia", "Brahmayoni Hill, Gaya, India", true],
  "veluvana-donated": [25.028, 85.42, "asia", "Venu Van, Rajgir, India"],
  "sariputta-moggallana-ordination": [25.028, 85.42, "asia", "Venu Van, Rajgir, India", true],
  "ovada-patimokkha-assembly": [25.028, 85.42, "asia", "Venu Van, Rajgir, India"],
  "rahula-novice-ordination": [27.577, 83.055, "asia", "Tilaurakot, Nepal", true],
  "jetavana-donated": [27.509, 82.04, "asia", "Jetavana Monastery, Shravasti, India"],
  "bhikkhuni-sangha-founded": [25.996, 85.11, "asia", "Kutagarasala Vihara, Vaishali, India", true],
  "angulimala-ordination": [27.509, 82.04, "asia", "Jetavana Monastery, Shravasti, India", true],
  "buddha-relinquishes-life": [25.988, 85.129, "asia", "Vaishali, Bihar, India", true],
  "buddha-final-meal": [26.668, 84.062, "asia", "Fazilnagar, Uttar Pradesh, India", true],
  "buddha-first-sermon": [25.381, 83.025, "asia", "Dhamek Stupa, Sarnath, India"],
  "first-buddhist-council": [25.017, 85.414, "asia", "Saptaparni Cave, Rajgir, India", true],
  "sanchi-buddhist-sanctuary": [23.479, 77.74, "asia", "Sanchi Stupa, India"],
  "mahinda-sri-lanka": [8.35, 80.516, "asia", "Mihintale, Sri Lanka"],
  "pali-canon-written": [7.497, 80.621, "asia", "Aluvihare Rock Temple, Matale, Sri Lanka"],
  "mogao-caves-founded": [40.04, 94.804, "asia", "Mogao Caves, Dunhuang, China"],
  "nalanda-monastic-learning": [25.136, 85.443, "asia", "Nalanda Mahavihara, India"],
  "buddhism-japan-introduction": [34.471, 135.82, "asia", "Asuka, Nara, Japan", true],
  "diamond-sutra-printed": [40.04, 94.804, "asia", "Mogao Caves, Dunhuang, China", true],
  "tripitaka-koreana-carved": [35.802, 128.098, "asia", "Haeinsa Temple, South Korea", true],
  "siam-nikaya-sri-lanka": [7.288, 80.641, "asia", "Malwathu Maha Viharaya, Kandy, Sri Lanka", true],
  "kuthodaw-canon-inscribed": [22.005, 96.113, "asia", "Kuthodaw Pagoda, Mandalay, Myanmar"],
  "sixth-buddhist-council": [16.87, 96.128, "asia", "Maha Pasana Cave, Yangon, Myanmar"],
  "ambedkar-embraces-buddhism": [21.128, 79.067, "asia", "Deekshabhoomi, Nagpur, India"],
  "proto-elamite-tablets": [32.19, 48.26, "asia", "Susa Archaeological Site, Shush, Iran"],
  "sumerian-city-states": [31.32, 45.64, "asia", "Uruk, Warka, Iraq", true],
  "harappan-cities": [27.33, 68.14, "asia", "Mohenjo-daro, Pakistan", true],
  "great-pyramid-of-giza": [29.9792, 31.1342, "africa", "Great Pyramid of Giza, Egypt"],
  "minoan-palaces": [35.298, 25.163, "europe", "Palace of Knossos, Crete", true],
  "shang-dynasty-emerges": [34.75, 113.67, "asia", "Zhengzhou Shang Dynasty Ruins, China", true],
  "mycenae-lion-gate": [37.731, 22.756, "europe", "Lion Gate of Mycenae, Greece"],
  "western-zhou-begins": [34.23, 108.72, "asia", "Fenghao Sites, Xi’an, China", true],
  "villanovan-communities": [44.477, 11.455, "europe", "Villanova, Castenaso, Italy", true],
  "solons-reforms": athens,
  "birth-of-siddhartha-gautama": lumbini,
  "birth-of-confucius": [35.596, 116.985, "asia", "Qufu, China"],
  "cyrus-founds-achaemenid-empire": [30.196, 53.179, "asia", "Pasargadae, Iran", true],
  "buddhas-renunciation": [27.57, 83.05, "asia", "Tilaurakot, Nepal", true],
  "buddhas-enlightenment": [24.696, 84.992, "asia", "Mahabodhi Temple, Bodh Gaya, India"],
  "founding-of-the-roman-republic": rome,
  "battle-of-marathon": [38.118, 23.979, "europe", "Marathon Tomb, Greece"],
  "buddhas-parinirvana": [26.741, 83.888, "asia", "Mahaparinirvana Temple, Kushinagar, India"],
  "warring-states-period": [34.68, 112.45, "asia", "Luoyang, Henan, China", true],
  "aristotle-lyceum": [37.974, 23.743, "europe", "Aristotle’s Lyceum, Athens"],
  "achaemenid-rule-ends": [29.935, 52.891, "asia", "Persepolis, Iran", true],
  "ashoka-lumbini-pillar": [27.469, 83.276, "asia", "Ashoka Pillar, Lumbini, Nepal"],
  "parthian-dynasty-begins": [37.951, 58.197, "asia", "Ancient Nisa, Turkmenistan", true],
  "qin-unifies-china": [34.33, 108.71, "asia", "Xianyang, Shaanxi, China"],
  "rome-sacks-corinth": [37.906, 22.88, "europe", "Ancient Corinth, Greece"],
  "octavian-becomes-augustus": rome,
  "gandharan-buddha-images": [33.746, 72.801, "asia", "Taxila, Pakistan", true],
  "early-buddhist-carvings-china": [34.58, 119.17, "asia", "Kongwangshan, Lianyungang, China"],
  "sasanian-empire-begins": [33.093, 44.58, "asia", "Ctesiphon, Iraq", true],
  "constantinople-dedicated": istanbul,
  "ajanta-caves-expanded": [20.552, 75.703, "asia", "Ajanta Caves, India"],
  "last-western-roman-emperor-deposed": [44.418, 12.204, "europe", "Ravenna, Italy"],
  "hagia-sophia-dedicated": [41.009, 28.98, "europe", "Hagia Sophia, Istanbul"],
  "tang-dynasty-founded": [34.26, 108.94, "asia", "Xi’an, China"],
  "xuanzang-pilgrimage": [25.136, 85.443, "asia", "Nalanda Mahavihara, India", true],
  "sasanian-rule-ends": [37.66, 62.19, "asia", "Ancient Merv, Turkmenistan"],
  "todaiji-great-buddha": [34.689, 135.84, "asia", "Todai-ji, Nara, Japan"],
  "borobudur-built": [-7.608, 110.204, "asia", "Borobudur Temple, Indonesia"],
  "song-dynasty-founded": [34.8, 114.31, "asia", "Kaifeng, China"],
  "shahnameh-completed": [36.485, 59.518, "asia", "Tus, Iran"],
  "fourth-crusade-constantinople": istanbul,
  "mongol-capture-of-baghdad": [33.315, 44.367, "asia", "Baghdad, Iraq"],
  "yuan-dynasty-proclaimed": beijing,
  "mansa-musa-pilgrimage": [21.423, 39.826, "asia", "Mecca, Saudi Arabia", true],
  "ming-dynasty-founded": [32.06, 118.79, "asia", "Nanjing, China"],
  "zheng-he-first-voyage": [31.516, 121.257, "asia", "Liuhe, Taicang, China", true],
  "florence-cathedral-dome": [43.773, 11.256, "europe", "Florence Cathedral, Italy"],
  "machu-picchu-built": [-13.163, -72.545, "south-america", "Machu Picchu, Peru"],
  "fall-of-constantinople": istanbul,
  "safavid-dynasty-founded": [38.08, 46.29, "asia", "Tabriz, Iran"],
  "dalai-lama-title": [36.9, 100.18, "asia", "Qinghai Lake, China", true],
  "qing-enters-beijing": beijing,
  "greek-war-of-independence": [37.51, 22.37, "europe", "Peloponnese, Greece", true],
  "kingdom-of-italy-proclaimed": [45.069, 7.685, "europe", "Palazzo Carignano, Turin, Italy"],
  "first-modern-olympics": [37.968, 23.741, "europe", "Panathenaic Stadium, Athens"],
  "iran-constitutional-revolution": tehran,
  "xinhai-revolution": [30.541, 114.309, "asia", "Wuchang Uprising Memorial, Wuhan, China"],
  "people-republic-of-china-founded": [39.908, 116.397, "asia", "Tiananmen, Beijing, China"],
  "treaties-of-rome": [41.893, 12.483, "europe", "Capitoline Hill, Rome, Italy"],
  "apollo-11-moon-landing": [0.67416, 23.47314, "moon"],
  "iranian-revolution": tehran,
  "dalai-lama-peace-prize": oslo,
  "shirin-ebadi-nobel": oslo,
  "athens-olympics-return": athens,
  "change-six-moon-samples": [-41.6385, -153.9852, "moon", null, true],
};

export function milestoneMap(id) {
  const location = locations[id];
  if (!location) return null;
  const [lat, lon, region, query, representative] = location;
  const { name, bounds: [west, east, south, north], height = 424 } = frames[region];
  const url = region === "moon"
    ? new URL("https://www.google.com/maps/space/moon/@" + lat + "," + lon + ",900000m/data=!3m1!1e3")
    : new URL("https://www.google.com/maps/search/");
  if (query) {
    url.searchParams.set("api", "1");
    url.searchParams.set("query", query);
  }
  return { region, name, query, representative, height, url,
    x: (lon - west) / (east - west) * 100, y: (north - lat) / (north - south) * 100 };
}
