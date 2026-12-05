const shang = ["Smithsonian National Museum of Asian Art · Anyang", "https://asia.si.edu/whats-on/exhibitions/anyang-chinas-ancient-city-of-kings/"];
const zhou = ["The Met · Shang and Zhou Dynasties", "https://www.metmuseum.org/essays/shang-and-zhou-dynasties-the-bronze-age-of-china"];
const han = ["The Met · Han Dynasty", "https://www.metmuseum.org/essays/han-dynasty-206-b-c-220-a-d"];
const rivalStates = ["Rafe de Crespigny · East Asian History", "https://www.eastasianhistory.org/sites/default/files/article-content/01/EAH01_01.pdf"];
const westernJin = ["Rafe de Crespigny · East Asian History", "https://www.eastasianhistory.org/sites/default/files/article-content/02/EAH02_07.pdf"];

const records = [
  {
    id: "shang-oracle-bones-anyang", year: -1250, date: "c. 1250 BCE",
    title: "Oracle-bone inscriptions at Anyang", place: "Yinxu, Anyang",
    summary: "Late Shang diviners carved records of royal consultations on animal bones and turtle shells at the capital in present-day Anyang.",
    significance: "The inscriptions preserve some of the earliest surviving examples of Chinese writing.",
    source: shang, pin: [36.126, 114.309, "asia", "Yinxu, Anyang, China"],
    th: ["จารึกกระดูกเสี่ยงทายที่อันหยาง", "แหล่งโบราณคดีอินซวี เมืองอันหยาง", "ผู้ประกอบพิธีในราชสำนักซางสลักบันทึกการเสี่ยงทายลงบนกระดูกสัตว์และกระดองเต่าที่นครหลวงบริเวณอันหยางในปัจจุบัน", "จารึกเหล่านี้เป็นหลักฐานอักษรจีนเก่าแก่ที่สุดกลุ่มหนึ่งที่ยังหลงเหลืออยู่"],
  },
  {
    id: "zhou-court-moves-luoyang", year: -770,
    title: "The Zhou court moves east to Luoyang", place: "Luoyang, Henan",
    summary: "After the fall of the Western Zhou capital, King Ping established his court in the Luoyang area. The move marks the conventional start of Eastern Zhou.",
    significance: "As Zhou royal power declined, regional states gained room to act independently.",
    source: zhou, pin: [34.68, 112.45, "asia", "Luoyang, Henan, China", true],
    th: ["ราชสำนักโจวย้ายไปลั่วหยาง", "ลั่วหยาง มณฑลเหอหนาน", "หลังนครหลวงของโจวตะวันตกล่มสลาย พระเจ้าโจวผิงหวังย้ายราชสำนักมาตั้งในบริเวณลั่วหยาง เหตุการณ์นี้ถือเป็นจุดเริ่มต้นของยุคโจวตะวันออก", "เมื่ออำนาจของราชสำนักโจวลดลง รัฐต่าง ๆ มีอิสระในการปกครองตนเองมากขึ้น"],
  },
  {
    id: "liu-bang-becomes-han-emperor", year: -202,
    title: "Liu Bang takes the Han imperial title", place: "Dingtao area, Shandong",
    summary: "After defeating Xiang Yu in the Chu–Han struggle, Liu Bang took the imperial title and became known posthumously as Gaozu of Han.",
    significance: "Liu Bang first became King of Han in 206 BCE. His accession as emperor in 202 BCE marks a separate step in establishing the dynasty.",
    source: han, pin: [35.07, 115.58, "asia", "Dingtao District, Shandong, China", true],
    th: ["หลิวปังขึ้นเป็นจักรพรรดิฮั่น", "บริเวณติ้งเถา มณฑลซานตง", "หลังเอาชนะเซี่ยงอวี่ในสงครามฉู่–ฮั่น หลิวปังขึ้นเป็นจักรพรรดิ ภายหลังเป็นที่รู้จักในพระนามฮั่นเกาจู่", "หลิวปังได้เป็นฮั่นอ๋องเมื่อ 206 ปีก่อน ค.ศ. และขึ้นเป็นจักรพรรดิในอีกสี่ปีต่อมา"],
  },
  {
    id: "battle-red-cliffs", year: 208,
    title: "Battle of Red Cliffs", place: "Middle Yangtze near Chibi, Hubei",
    summary: "The forces of Sun Quan and Liu Bei defeated Cao Cao’s forces on the Yangtze. The site shown on the map is a traditional identification.",
    significance: "The battle took place in the late Han and helped set the stage for the Three Kingdoms.",
    source: rivalStates, pin: [29.88, 113.63, "asia", "Chibi Ancient Battlefield, Hubei, China", true],
    th: ["ศึกผาแดง", "ลุ่มแม่น้ำแยงซีตอนกลาง ใกล้ชื่อปี้ มณฑลหูเป่ย์", "กองกำลังของซุนกวนและเล่าปี่เอาชนะทัพโจโฉที่แม่น้ำแยงซี จุดบนแผนที่อิงตำแหน่งที่ระบุสืบต่อกันมา", "ศึกนี้เกิดในปลายราชวงศ์ฮั่นและปูทางสู่การแบ่งอำนาจในยุคสามก๊ก"],
  },
  {
    id: "cao-pi-founds-wei", year: 220,
    title: "Cao Pi founds Cao Wei", place: "Luoyang, capital of Cao Wei",
    summary: "Emperor Xian abdicated in favor of Cao Pi, who took the imperial title and founded Wei. Luoyang became the capital.",
    significance: "The transfer ended the Eastern Han and marks the conventional start of the Three Kingdoms period.",
    source: rivalStates, pin: [34.73, 112.64, "asia", "Han and Wei Luoyang Ancient City, China", true],
    th: ["โจผีสถาปนาวุยก๊ก", "ลั่วหยาง นครหลวงของวุยก๊ก", "พระเจ้าฮั่นเหี้ยนเต้สละราชสมบัติให้โจผี ผู้ขึ้นเป็นจักรพรรดิและสถาปนาวุยก๊กโดยมีลั่วหยางเป็นนครหลวง", "การเปลี่ยนราชวงศ์ครั้งนี้สิ้นสุดฮั่นตะวันออกและเป็นจุดเริ่มยุคสามก๊กตามการแบ่งสมัยทั่วไป"],
  },
  {
    id: "liu-bei-founds-shu-han", year: 221,
    title: "Liu Bei proclaims Shu Han", place: "Chengdu, Sichuan",
    summary: "Liu Bei assumed the imperial title at Chengdu and called his state Han. Historians commonly refer to it as Shu Han.",
    significance: "Liu Bei’s court claimed to continue the Han dynasty and challenged Wei’s succession.",
    source: rivalStates, pin: [30.66, 104.06, "asia", "Chengdu, Sichuan, China", true],
    th: ["เล่าปี่สถาปนาจ๊กก๊ก", "เฉิงตู มณฑลเสฉวน", "เล่าปี่ขึ้นเป็นจักรพรรดิที่เฉิงตูและเรียกรัฐของตนว่าฮั่น ในทางประวัติศาสตร์มักเรียกว่าจ๊กฮั่นหรือจ๊กก๊ก", "ราชสำนักของเล่าปี่อ้างการสืบทอดราชวงศ์ฮั่นและท้าทายความชอบธรรมของวุยก๊ก"],
  },
  {
    id: "sun-quan-wu-emperor", year: 229,
    title: "Sun Quan becomes emperor of Wu", place: "Wuchang, present-day Ezhou",
    summary: "Sun Quan proclaimed himself emperor at Wuchang and moved his capital to Jianye later that year.",
    significance: "Wu joined Wei and Shu Han in claiming imperial status. Sun Quan had previously ruled as King of Wu.",
    source: rivalStates, pin: [30.39, 114.89, "asia", "Ezhou, Hubei, China", true],
    th: ["ซุนกวนขึ้นเป็นจักรพรรดิง่อก๊ก", "อู่ชาง หรือเอ้อโจวในปัจจุบัน", "ซุนกวนประกาศตนเป็นจักรพรรดิที่อู่ชางและย้ายราชธานีไปเจี้ยนเย่ในปีเดียวกัน", "หลังดำรงตำแหน่งอ๋องมาก่อน ซุนกวนยกสถานะง่อก๊กเป็นจักรวรรดิเช่นเดียวกับวุยก๊กและจ๊กก๊ก"],
  },
  {
    id: "shu-han-surrenders-to-wei", year: 263,
    title: "Shu Han surrenders to Wei", place: "Chengdu, Sichuan",
    summary: "Wei armies invaded Shu Han. Liu Shan surrendered after Deng Ai’s force reached the Chengdu plain.",
    significance: "The surrender ended Shu Han and placed its territory under Wei control.",
    source: rivalStates, pin: [30.66, 104.06, "asia", "Chengdu, Sichuan, China", true],
    th: ["จ๊กก๊กยอมจำนนต่อวุยก๊ก", "เฉิงตู มณฑลเสฉวน", "กองทัพวุยก๊กบุกจ๊กก๊ก เล่าเสี้ยนยอมจำนนหลังทัพเตงงายเข้าสู่ที่ราบเฉิงตู", "การยอมจำนนทำให้จ๊กก๊กสิ้นสุดลงและดินแดนตกอยู่ใต้การปกครองของวุยก๊ก"],
  },
  {
    id: "western-jin-conquers-wu", year: 280,
    title: "Western Jin conquers Wu", place: "Jianye, present-day Nanjing",
    summary: "Western Jin forces advanced on Jianye and the Wu emperor Sun Hao surrendered. Western Jin had succeeded Wei in 265.",
    significance: "The fall of Wu ended the Three Kingdoms and brought their former territories under Western Jin.",
    source: westernJin, pin: [32.06, 118.79, "asia", "Nanjing, Jiangsu, China", true],
    th: ["จิ้นตะวันตกพิชิตง่อก๊ก", "เจี้ยนเย่ หรือนานกิงในปัจจุบัน", "ทัพจิ้นตะวันตกรุกเข้าเจี้ยนเย่และซุนโฮ จักรพรรดิแห่งง่อก๊ก ยอมจำนน ก่อนหน้านั้นจิ้นตะวันตกได้สืบอำนาจจากวุยก๊กใน ค.ศ. 265", "การสิ้นสุดของง่อก๊กปิดฉากยุคสามก๊กและรวมดินแดนของทั้งสามรัฐไว้ใต้จิ้นตะวันตก"],
  },
];

export const chineseDynastyEvents = records.map(({ th, pin, significance, ...event }) => ({
  ...event, image: event.id + "-scene", imageCaption: "Illustrative reconstruction",
  lane: "china", region: "East Asia", group: "empires", topic: "chinese-dynasties",
  names: th[0] + " " + th[1], significance: [significance],
}));

export const chineseDynastyThaiEvents = Object.fromEntries(records.map(({ id, th: [title, place, summary, significance] }) =>
  [id, { title, place, summary, significance: [significance], imageCaption: "ภาพจำลองเหตุการณ์" }]));

export const chineseDynastyLocations = Object.fromEntries(records.map(({ id, pin }) => [id, pin]));
