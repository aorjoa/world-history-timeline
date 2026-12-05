// Selected stops from the academic reconstruction linked in the caption.
const xuanzang = {
  source: "https://frogbear.org/wp-content/uploads/2023/03/2.5.1_xuanzang_eng_oa-v2.pdf",
  image: "xuanzang.webp",
  height: 452,
  title: "xuanzangRoute",
  frame: [16, 197, -14, 82],
  crop: [183, 151, 212, 133],
  outbound: ["xian","wuwei","dunhuang","hami","turpan","karashahr","kucha","aksu","suyab","tashkent","samarkand","balkh","bamiyan","kapisa","peshawar","taxila","srinagar","mathura","kannauj","bodhgaya","nalanda"],
  inbound: ["nalanda","prayagraj","kapisa","tashkurgan","kashgar","yarkand","khotan","niya","dunhuang","xian"],
  stops: {
    xian: [34.26,108.94,"Chang’an (Xi’an)","ฉางอาน (ซีอาน)","Xi’an, China"],
    wuwei: [37.93,102.64,"Liangzhou (Wuwei)","เหลียงโจว (อู่เวย)","Wuwei, Gansu, China"],
    dunhuang: [40.14,94.66,"Dunhuang","ตุนหวง","Dunhuang, China"],
    hami: [42.83,93.52,"Hami","ฮามี่","Hami, Xinjiang, China"],
    turpan: [42.85,89.53,"Gaochang (Turpan)","เกาชาง (ถู่หลู่ฟาน)","Gaochang Ruins, Turpan, China"],
    karashahr: [42.06,86.57,"Karashahr","คาราชาร์","Yanqi, Xinjiang, China"],
    kucha: [41.72,82.96,"Kucha","คูฉา","Kuqa, Xinjiang, China"],
    aksu: [41.17,80.26,"Aksu","อักซู","Aksu City, Xinjiang, China"],
    suyab: [42.80,75.20,"Suyab","ซูยับ","Ak-Beshim, Kyrgyzstan"],
    tashkent: [41.31,69.28,"Tashkent","ทาชเคนต์","Tashkent, Uzbekistan"],
    samarkand: [39.66,66.98,"Samarkand","ซามาร์คันด์","Samarkand, Uzbekistan"],
    balkh: [36.76,66.90,"Balkh","บัลค์","Balkh, Afghanistan"],
    bamiyan: [34.83,67.83,"Bamiyan","บามิยัน","Buddhas of Bamiyan, Afghanistan"],
    kapisa: [34.95,69.27,"Kapisa (Bagram)","กปิศะ (บากรัม)","Bagram, Afghanistan"],
    peshawar: [34.01,71.57,"Peshawar (Gandhara)","เปศวาร์ (คันธาระ)","Peshawar, Pakistan"],
    taxila: [33.75,72.80,"Taxila","ตักศิลา","Taxila Museum, Pakistan"],
    srinagar: [34.08,74.80,"Srinagar (Kashmir)","ศรีนาการ์ (แคชเมียร์)","Srinagar, Kashmir"],
    mathura: [27.49,77.67,"Mathura","มถุรา","Mathura, India"],
    kannauj: [27.06,79.92,"Kannauj","กันเนาช์","Kannauj, India"],
    bodhgaya: [24.70,84.99,"Bodh Gaya","พุทธคยา","Mahabodhi Temple, Bodh Gaya, India"],
    nalanda: [25.14,85.44,"Nalanda","นาลันทา","Nalanda Mahavihara, India"],
    prayagraj: [25.43,81.85,"Prayaga (Prayagraj)","ประยาค (ประยาคราช)","Prayagraj, India"],
    tashkurgan: [37.77,75.23,"Tashkurgan","ทัชคูร์กัน","Tashkurgan, Xinjiang, China"],
    kashgar: [39.47,75.99,"Kashgar","คัชการ์","Kashgar, Xinjiang, China"],
    yarkand: [38.42,77.25,"Yarkand","ยาร์คันด์","Shache, Xinjiang, China"],
    khotan: [37.11,79.93,"Khotan","โขตาน","Hotan, Xinjiang, China"],
    niya: [38.02,82.72,"Niya","หนี่หยา","Niya Ruins, Xinjiang, China"],
  },
};

const zhengHe = {
  title: "zhengHeRoute",
  source: "https://civilizationsincontact.org/1_themes/mingvoy/1stvoy.html",
  image: "zheng-he.webp",
  height: 490,
  frame: [16, 197, -14, 82],
  crop: [192, 192, 264, 222],
  outbound: ["liujiagang", "champa", "java", "malacca", "aru", "semudera", "lambri", "ceylon", "quilon", "calicut"],
  inbound: ["calicut", "palembang", "liujiagang"],
  // Water waypoints sketch the sailing corridors without creating extra stop pins.
  outboundLine: ["liujiagang", [28, 123], [23, 119], "champa", [7, 110], [-1, 108], [-5, 109], "java",
    [-5, 109], [-1, 106], [0.6, 104.2], "malacca", "aru", "semudera", [5.8, 95.5], "lambri",
    [5.8, 93.8], [5.1, 81], "ceylon", [6.1, 78.3], [7.5, 76.6], "quilon", "calicut"],
  inboundLine: ["calicut", [7.5, 76.6], [5, 81], [5.8, 94.5], [5.4, 98.5], [2.1, 102.5],
    [1.2, 104.3], [-2, 105], "palembang", [-2, 105], [1, 106], [12, 113], [23, 119], [28, 123], "liujiagang"],
  stops: {
    liujiagang: [31.515, 121.255, "Liujiagang (Liuhe)", "หลิวเจียก่าง (หลิวเหอ)", "Liuhe, Taicang, China"],
    champa: [13.777, 109.233, "Champa (Quy Nhon area)", "จามปา (บริเวณกวีเญิน)", "Quy Nhon, Vietnam", true],
    java: [-7.17, 112.73, "Java (Surabaya area)", "ชวา (บริเวณสุราบายา)", "Tanjung Perak, Surabaya, Indonesia", true],
    palembang: [-2.99, 104.76, "Palembang", "ปาเล็มบัง", "Palembang, Indonesia"],
    malacca: [2.196, 102.248, "Malacca", "มะละกา", "Malacca, Malaysia", true],
    aru: [3.778, 98.684, "Aru (Deli area)", "อารู (บริเวณเดลี)", "Belawan, Medan, Indonesia", true],
    semudera: [5.141, 97.198, "Semudera (Samudera Pasai)", "เซอมูเดอรา (ซามูเดอราปาไซ)", "Samudera Pasai, Aceh, Indonesia"],
    lambri: [5.605, 95.291, "Lambri (near Banda Aceh)", "ลัมบรี (ใกล้บันดาอาเจะฮ์)", "Lamreh, Aceh, Indonesia", true],
    ceylon: [6.03, 80.216, "Ceylon (Galle area)", "ซีลอน (บริเวณกอลล์)", "Galle, Sri Lanka", true],
    quilon: [8.886, 76.586, "Quilon (Kollam)", "กวีลอน (โกลลัม)", "Kollam, Kerala, India", true],
    calicut: [11.25, 75.779, "Calicut (Kozhikode)", "กาลิกัต (โกฬิโกฏ)", "Kozhikode, Kerala, India"],
  },
};

const mansaMusa = {
  title: "mansaMusaRoute",
  source: "https://caravans.library.northwestern.edu/tour/mansa-musas-hajj-to-mecca/",
  image: "mansa-musa.webp",
  height: 380,
  frame: [-25, 61, -39, 39],
  crop: [84, 22, 504, 166],
  outbound: ["niani", "walata", "taghaza", "tuat", "ghat", "giza", "cairo", "mecca", "medina"],
  inbound: ["medina", "cairo", "ghadames", "gao", "timbuktu", "niani"],
  stops: {
    niani: [11.39, -8.38, "Niani (traditional starting point)", "นีอานี (จุดเริ่มต้นตามประเพณี)", "11.39,-8.38", true],
    walata: [17.3, -7.02, "Walata", "วาลาตา", "Oualata, Mauritania", true],
    taghaza: [23.6, -5, "Taghaza", "ตาฆาซา", "Taghaza, Mali", true],
    tuat: [27.87, -0.29, "Tuat oases (Adrar area)", "โอเอซิสตูอัต (บริเวณอัดราร์)", "Adrar, Algeria", true],
    ghat: [24.97, 10.18, "Ghat (Fezzan)", "ฆัต (เฟซซาน)", "Ghat, Libya", true],
    giza: [29.979, 31.134, "Giza", "กีซา", "Giza Pyramid Complex, Egypt"],
    cairo: [30.03, 31.26, "Cairo", "ไคโร", "Cairo Citadel, Egypt"],
    mecca: [21.423, 39.826, "Mecca", "เมกกะ", "Masjid al-Haram, Mecca, Saudi Arabia"],
    medina: [24.468, 39.611, "Medina", "มะดีนะฮ์", "Al Masjid an Nabawi, Medina, Saudi Arabia", true],
    ghadames: [30.13, 9.5, "Ghadames", "ฆอดาเมส", "Old Town of Ghadames, Libya", true],
    gao: [16.27, -0.045, "Gao", "เกา", "Gao, Mali"],
    timbuktu: [16.77, -3.01, "Timbuktu", "ทิมบักตู", "Timbuktu, Mali", true],
  },
};

const journeys = new Map([
  ["xuanzang-pilgrimage", xuanzang],
  ["zheng-he-first-voyage", zhengHe],
  ["mansa-musa-pilgrimage", mansaMusa],
]);

export function milestoneRoute(id, language) {
  const journey = journeys.get(id);
  if (!journey) return null;
  const { image, height, title, source, stops, outbound, inbound,
    frame: [west, east, south, north], crop: [left, top, width, depth],
    outboundLine = outbound, inboundLine = inbound } = journey;
  const project = ([lat, lon]) => ({
    x: (720 * (lon - west) / (east - west) - left) / width * 100,
    y: (424 * (north - lat) / (north - south) - top) / depth * 100,
  });
  const points = Object.fromEntries(Object.entries(stops).map(([key, stop]) => {
    const [, , en, th, query, uncertain] = stop;
    const url = new URL("https://www.google.com/maps/search/");
    url.searchParams.set("api", "1");
    url.searchParams.set("query", query);
    return [key, { ...project(stop), name: language === "th" ? th : en, url, uncertain }];
  }));
  const line = (segments) => segments.map((segment) => typeof segment === "string" ? points[segment] : project(segment));
  return { image, height, title, source, points, outbound, inbound,
    outboundLine: line(outboundLine), inboundLine: line(inboundLine) };
}
