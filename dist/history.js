import { seaEvents } from "./history-sea.js";
import { eastEvents } from "./history-east.js";
import { crossroadsEvents } from "./history-crossroads.js";
import { antiquityEvents } from "./history-antiquity.js";
import { ancientWonderEvents } from "./history-wonders-ancient.js";
import { medievalWonderEvents } from "./history-wonders-medieval.js";
import { modernWonderEvents } from "./history-wonders-modern.js";
import { newPhysicsEvents } from "./history-science-physics-new.js";
import { newLifeEvents } from "./history-science-life-new.js";
import { newEarthEvents } from "./history-science-earth-new.js";
import { africanEvents } from "./history-africa.js";
import { southAmericanEvents } from "./history-south-america.js";
import { northAmericanEvents } from "./history-north-america.js";
import { chineseDynastyEvents } from "./history-chinese-dynasties.js";
import { maritimeEmpireEvents } from "./history-maritime-empires.js?v=maritime-empires";
import { empireExpansionEvents } from "./history-empires-expanded.js?v=empires-expanded";
import { thonburiEvents } from "./history-thonburi.js?v=thonburi";
import { rattanakosinEvents } from "./history-rattanakosin.js?v=rattanakosin";
import { thaiKingdomDetailEvents } from "./history-thai-kingdoms-expanded.js?v=thai-kingdoms-expanded";
import { thaiKingdomEvents } from "./history-thai-kingdoms.js?v=thai-kingdoms";
import { europeBuddhaEvents } from "./history-europe-buddha-era.js?v=europe-buddha";
import { earlyEgyptEvents } from "./history-early-egypt.js?v=early-egypt";
import { lateEgyptEvents } from "./history-egypt-buddha-era.js?v=early-egypt";
import { asianMathematicsEvents } from "./history-indian-chinese-mathematics.js?v=early-egypt";
import { buddhaEraMathematicsEvents } from "./history-buddha-era-mathematics.js?v=early-egypt";
import { modernMathematicsEvents } from "./history-modern-mathematics.js?v=early-egypt";
import { mathematicsMastersEvents } from "./history-mathematics-masters.js?v=early-egypt";
import { mathematicsScienceEvents } from "./history-mathematics-science.js?v=early-egypt";
import { scienceDiscoveryEvents } from "./history-science-discoveries.js?v=early-egypt";
import { digitalEvents } from "./history-digital.js?v=early-egypt";
import { expandedScienceEvents } from "./history-science-expanded.js?v=early-egypt";
import { scienceTechnologySpaceEvents } from "./history-science-technology-space.js?v=early-egypt";
import { societiesIdeasEvents } from "./history-societies-ideas.js?v=early-egypt";
import { additionalFaithEvents } from "./history-additional-faiths.js?v=early-egypt";
import { otherReligionEvents } from "./history-other-religions.js?v=early-egypt";
import { buddhistEvents } from "./history-buddhism.js?v=unique-illustrations";
import { ancientEvents } from "./history-ancient.js?v=early-egypt";
import { laterEvents } from "./history-later.js?v=early-egypt";

const buddhaSource = ["The Metropolitan Museum of Art", "https://www.metmuseum.org/essays/life-of-the-buddha"];
const buddhaNote = "These approximate dates follow the traditional chronology used for this view. Other chronologies place the Buddha’s life later.";
const referenceEvents = [
  {
    id: "birth-of-siddhartha-gautama", image: "birth-of-siddhartha-gautama-scene", imageCaption: "Illustrated reconstruction", lane: "buddhism", year: -563, date: "c. 563 BCE",
    title: "Birth of Siddhartha Gautama", group: "religions", region: "South Asia",
    place: "Lumbinī, present-day Nepal", names: "Buddha Shakyamuni Sakyamuni", featured: true,
    summary: "In Buddhist tradition, Siddhartha was born beneath a sal tree in Lumbini Grove, in present-day Nepal. Thai Theravada tradition commemorates his birth on the full moon of the sixth lunar month.",
    note: "Lunar dates and ages follow Thai Theravada tradition, not a conversion from a securely dated contemporary record. The approximate plotting years follow this timeline’s chronology; other chronologies differ.",
    significance: ["Buddhists remember his birth as one of the major events of his life.", "Lumbinī became an important pilgrimage site."],
    source: buddhaSource,
  },
  {
    id: "buddhas-renunciation", image: "buddhas-renunciation-scene", imageCaption: "Illustrated reconstruction", lane: "buddhism", year: -534, date: "c. 534 BCE",
    title: "The Great Renunciation", shortTitle: "Renunciation", group: "religions", region: "South Asia",
    place: "Himalayan foothills", names: "Buddha Siddhartha Gautama palace",
    summary: "According to Buddhist tradition, Siddhartha undertook the Great Renunciation at age 29, leaving palace life and his royal inheritance to seek liberation from suffering.",
    note: "Lunar dates and ages follow Thai Theravada tradition, not a conversion from a securely dated contemporary record. The approximate plotting years follow this timeline’s chronology; other chronologies differ.",
    significance: ["The story marks Siddhartha’s decision to seek a way beyond suffering.", "It introduces the Middle Way, a core idea in Buddhist teaching."],
    source: buddhaSource,
  },
  {
    id: "buddhas-enlightenment", image: "buddhas-enlightenment-scene", imageCaption: "Illustrated reconstruction", sequence: 10, lane: "buddhism", year: -528, date: "c. 528 BCE",
    title: "Enlightenment of the Buddha", shortTitle: "Enlightenment", group: "religions", region: "South Asia",
    place: "Bodh Gayā, India", names: "Buddha Siddhartha Gautama Bodhi tree awakening Four Noble Truths Noble Eightfold Path อริยสัจ 4 อริยสัจสี่ ตัณหา มรรคมีองค์แปด",
    summary: "According to Buddhist tradition, beneath the Bodhi tree at Bodh Gaya, Siddhartha saw how suffering arises and how it can end. When craving leads us to cling to what we love, change brings distress. He realised that craving can cease and discovered a practice leading to freedom, the Noble Eightfold Path.",
    note: "Thai Theravada tradition places the awakening at age 35 on the full moon of the sixth lunar month. The year is approximate and varies by chronology.",
    significance: ["The Four Noble Truths describe suffering, its origin, its cessation and the way to its cessation.", "Having realised liberation himself, the Buddha later taught this path to five ascetics in the Deer Park at Isipatana."],
    source: ["SN 56.11 · Dhammacakkappavattana Sutta", "https://www.dhammatalks.org/suttas/SN/SN56_11.html"],
  },
  {
    id: "buddhas-parinirvana", image: "buddhas-parinirvana-scene", imageCaption: "Illustrated reconstruction", sequence: 30, lane: "buddhism", year: -483, date: "c. 483 BCE",
    title: "Parinirvana of the Buddha", shortTitle: "Parinirvana (death)", group: "religions", region: "South Asia",
    place: "Kuśinagara, India", names: "Buddha Siddhartha Gautama Kushinagar death",
    summary: "According to Buddhist tradition, the Buddha entered parinirvana at age 80, lying on his right side between twin sal trees in the Mallas’ sal grove at Kushinagar. Thai Theravada tradition commemorates this on the full moon of the sixth lunar month.",
    note: "Lunar dates and ages follow Thai Theravada tradition, not a conversion from a securely dated contemporary record. The approximate plotting years follow this timeline’s chronology; other chronologies differ.",
    significance: ["Kuśinagara became a major pilgrimage destination.", "The reclining Buddha became a familiar image across Buddhist artistic traditions."],
    source: buddhaSource,
  },
  {
    id: "solons-reforms", lane: "greece", year: -594, date: "c. 594 BCE",
    title: "Solon’s reforms in Athens", group: "civilizations", region: "Europe",
    place: "Athens, Greece", names: "Solon Athenian democracy Attica",
    summary: "The Athenian lawgiver Solon cancelled certain debts, revised the laws, and changed how property qualified citizens for public office.",
    significance: ["The reforms responded to social conflict in Archaic Athens.", "They helped create conditions for later political changes in the city."],
    source: ["The Metropolitan Museum of Art", "https://www.metmuseum.org/toah/ht/04/eusb.html"],
  },
  {
    id: "battle-of-marathon", lane: "greece", year: -490,
    title: "Battle of Marathon", group: "civilizations", region: "Europe",
    place: "Marathon, Greece", names: "Athens Plataea Persian Wars Darius",
    summary: "Athenians and Plataeans defeated a Persian expeditionary force at Marathon. The victory ended that expedition, and another Persian invasion followed a decade later.",
    significance: ["The battle was a turning point in the first Persian invasion of mainland Greece.", "Athenians commemorated their victory in monuments and literature."],
    source: ["The Metropolitan Museum of Art", "https://www.metmuseum.org/toah/ht/04/eusb.html"],
  },
  {
    id: "founding-of-the-roman-republic", lane: "rome", year: -509,
    title: "Founding of the Republic", group: "civilizations", region: "Europe",
    place: "Rome, Italy", names: "Roman Republic Tarquin Roman Kingdom",
    summary: "Roman tradition dates the end of the monarchy and founding of the Republic to 509 BCE. Public offices and the Senate became central to the new system.",
    note: "509 BCE is the traditional date. Sources for early Rome were written much later.",
    significance: ["The Republic governed Rome during its expansion across Italy and the Mediterranean.", "The transition shaped later Roman ideas about kingship and civic government."],
    source: ["The Metropolitan Museum of Art", "https://www.metmuseum.org/essays/the-roman-republic"],
  },
  {
    id: "birth-of-confucius", lane: "china", year: -551,
    title: "Birth of Confucius", group: "philosophies", region: "East Asia",
    place: "Qufu, Lu (China)", names: "Kongzi Kong Qiu Confucianism Analects",
    portrait: true, context: "China (Eastern Zhou)",
    summary: "Confucius (Kongzi) was born in 551 BCE by traditional accounts. A teacher and philosopher, he developed ideas on ethics, proper conduct, and social harmony that shaped Chinese society and East Asian culture.",
    significance: ["Founded the tradition that became known as Confucianism", "Shaped Chinese political, social, and educational thought", "Influenced later cultures in Korea, Japan, and Vietnam"],
    source: ["Stanford Encyclopedia of Philosophy", "https://plato.stanford.edu/entries/confucius/"],
  },
  {
    id: "warring-states-period", lane: "china", year: -475, date: "c. 475 BCE",
    title: "Start of the Warring States Period", shortTitle: "Warring States begin", group: "empires", region: "East Asia",
    place: "Eastern Zhou China", names: "Warring States Qin Zhou",
    summary: "Historians commonly use about 475 BCE to mark the start of the Warring States period, when rival states competed across the declining Zhou realm.",
    note: "The boundaries of this period are conventional. Other chronologies use a different starting year.",
    significance: ["Military competition helped drive changes in government and society.", "The period ended with Qin’s unification of China in 221 BCE."],
    source: ["Columbia University, Asia for Educators", "https://afe.easia.columbia.edu/tps/1000bce_cn.htm"],
  },
  {
    id: "cyrus-founds-achaemenid-empire", lane: "persia", year: -550,
    title: "Cyrus the Great founds the Achaemenid Empire", group: "empires", region: "West Asia",
    place: "Persia (present-day Iran)", names: "Cyrus II Astyages Medes Persian Empire",
    summary: "Cyrus II defeated the Median ruler Astyages around 550 BCE. His victories laid the foundations of the Achaemenid Empire and its expansion across western Asia.",
    significance: ["The Achaemenids united many peoples and regions under one imperial administration.", "Cyrus’s successors extended the empire into Egypt and Central Asia."],
    source: ["OpenStax, World History", "https://openstax.org/books/world-history-volume-1/pages/4-3-the-persian-empire"],
  },
];

export const earliestYear = -4000;
export const present = new Date().getFullYear();
export const events = [
  ...africanEvents,
  ...southAmericanEvents, ...northAmericanEvents, ...chineseDynastyEvents, ...ancientEvents, ...referenceEvents, ...laterEvents, ...buddhistEvents, ...otherReligionEvents, ...additionalFaithEvents, ...societiesIdeasEvents, ...scienceTechnologySpaceEvents, ...expandedScienceEvents, ...digitalEvents, ...scienceDiscoveryEvents, ...seaEvents, ...eastEvents, ...crossroadsEvents, ...antiquityEvents,
  ...ancientWonderEvents, ...medievalWonderEvents, ...modernWonderEvents, ...newPhysicsEvents, ...newLifeEvents, ...newEarthEvents, ...mathematicsScienceEvents, ...mathematicsMastersEvents, ...modernMathematicsEvents, ...buddhaEraMathematicsEvents, ...asianMathematicsEvents, ...lateEgyptEvents, ...earlyEgyptEvents, ...europeBuddhaEvents, ...thaiKingdomEvents, ...thaiKingdomDetailEvents, ...rattanakosinEvents, ...thonburiEvents, ...empireExpansionEvents, ...maritimeEmpireEvents].sort((a, b) => a.year - b.year || (a.sequence ?? 0) - (b.sequence ?? 0));

export const groups = {
  empires: { label: "Empires", singular: "Empire", icon: "crown", color: "#e69b00" },
  religions: { label: "Religions", singular: "Religion", icon: "lotus", color: "#f31862" },
  philosophies: { label: "Philosophies", singular: "Philosophy", icon: "temple", color: "#203870" },
  civilizations: { label: "Civilizations", singular: "Civilization", icon: "layers", color: "#f31862" },
  science: { label: "Science", singular: "Science", icon: "atom", color: "#087e8b" },
  technology: { label: "Technology", singular: "Technology", icon: "chip", color: "#7651b8" },
  space: { label: "Space Exploration", singular: "Space mission", icon: "rocket", color: "#2354a4" },
};

export const lanes = {
  buddhism: {
    icon: "lotus", region: "South Asia",
    headings: [
      [-3000, "Early South Asia", "Indus Valley"], [-650, "Buddhism", "South Asia"],
      [-261, "Buddhism in India", "South Asia"], [100, "Buddhism across Asia", "Silk Roads"],
      [700, "Buddhist Asia", "Across Asia"], [1200, "Buddhist Traditions", "Across Asia"],
      [1800, "Modern Buddhism", "Across Asia"],
    ],
  },
  greece: {
    icon: "laurel", region: "Europe",
    headings: [
      [-3000, "Aegean World", "Eastern Mediterranean"], [-800, "Greece", "Classical World"],
      [-480, "Classical Greece", "Eastern Mediterranean"], [-323, "Hellenistic World", "Eastern Mediterranean"],
      [-146, "Roman Greece", "Eastern Mediterranean"], [330, "Byzantine World", "Eastern Mediterranean"],
      [1453, "Ottoman Greece", "Eastern Mediterranean"], [1821, "Modern Greece", "Europe"],
    ],
  },
  rome: {
    icon: "laurel", region: "Europe",
    headings: [
      [-3000, "Early Italy", "Italian Peninsula"], [-753, "Rome", "Italian Peninsula"],
      [-27, "Roman Empire", "Mediterranean"], [476, "Medieval Italy", "Italian Peninsula"],
      [1300, "Renaissance Italy", "Italian Peninsula"], [1550, "Early Modern Italy", "Italian Peninsula"],
      [1861, "Modern Italy", "Europe"],
    ],
  },
  china: {
    icon: "yin-yang", region: "East Asia",
    headings: [
      [-3000, "Early China", "East Asia"], [-1600, "Shang China", "East Asia"],
      [-1046, "Zhou China", "East Asia"], [-770, "China", "East Asia"], [-221, "Qin China", "East Asia"],
      [-202, "Han China", "East Asia"], [220, "Divided China", "East Asia"], [581, "Sui China", "East Asia"],
      [618, "Tang China", "East Asia"], [907, "Five Dynasties", "East Asia"], [960, "Song China", "East Asia"],
      [1271, "Yuan China", "East Asia"], [1368, "Ming China", "East Asia"],
      [1644, "Qing China", "East Asia"], [1912, "Modern China", "East Asia"],
    ],
  },
  persia: {
    icon: "rosette", region: "West Asia",
    headings: [
      [-3000, "Ancient West Asia", "Mesopotamia and Iran"], [-678, "Persia", "West Asia"],
      [-550, "Achaemenid Persia", "West Asia"], [-330, "Hellenistic Persia", "West Asia"],
      [-247, "Parthian Empire", "West Asia"], [224, "Sasanian Persia", "West Asia"],
      [651, "Islamic Iran", "West Asia"], [1256, "Ilkhanid Persia", "West Asia"],
      [1501, "Safavid Persia", "West Asia"], [1736, "Early Modern Iran", "West Asia"],
      [1925, "Modern Iran", "West Asia"],
    ],
  },
  connections: { icon: "globe", region: null, headings: [[-3000, "Across the World", "Related histories"]] },
};

export const periods = {
  buddhism: [
    [-2600, -1900, "Indus cities (c. 2600–1900 BCE)", "civilizations"],
    [-322, -185, "Maurya Empire (c. 322–185 BCE)", "empires"],
    [320, 550, "Gupta period (c. 320–550 CE)", "empires"],
  ],
  greece: [
    [-3000, -1100, "Aegean Bronze Age (c. 3000–1100 BCE)", "civilizations"],
    [-800, -480, "Archaic Period (c. 800–480 BCE)", "civilizations"],
    [-480, -323, "Classical Period (480–323 BCE)", "civilizations", 1, true],
    [-323, -31, "Hellenistic Period (323–31 BCE)", "civilizations"],
    [330, 1453, "Byzantine Empire (330–1453 CE)", "empires"],
    [1453, 1821, "Ottoman rule (dates vary by region)", "empires"],
    [1830, present, "Independent Greece (1830–present)", "civilizations"],
  ],
  rome: [
    [-900, -500, "Etruscan cities (c. 900–500 BCE)", "civilizations", 1, true],
    [-753, -509, "Roman Kingdom (traditional dates: 753–509 BCE)", "empires"],
    [-509, -27, "Roman Republic (509–27 BCE)", "civilizations"],
    [-27, 476, "Roman Empire in the West (27 BCE–476 CE)", "empires"],
    [1300, 1600, "Italian Renaissance (c. 1300–1600 CE)", "civilizations"],
    [1861, present, "Unified Italy (1861–present)", "civilizations"],
  ],
  china: [
    [-1600, -1046, "Shang Dynasty (c. 1600–1046 BCE)", "empires"],
    [-1046, -770, "Western Zhou (c. 1046–770 BCE)", "empires", 0, true],
    [-770, -256, "Eastern Zhou Dynasty (770–256 BCE)", "empires"],
    [-770, -476, "Spring and Autumn Period (770–476 BCE)", "civilizations", 1],
    [-475, -221, "Warring States Period (c. 475–221 BCE)", "civilizations", 1, true],
    [-221, -206, "Qin Dynasty (221–206 BCE)", "empires"],
    [-206, 220, "Han Dynasty (206 BCE–220 CE)", "empires"],
    [618, 907, "Tang Dynasty (618–907 CE)", "empires"],
    [960, 1279, "Song Dynasty (960–1279 CE)", "empires"],
    [1271, 1368, "Yuan Dynasty (1271–1368 CE)", "empires", 1],
    [1368, 1644, "Ming Dynasty (1368–1644 CE)", "empires"],
    [1644, 1912, "Qing Dynasty (1644–1912 CE)", "empires"],
    [1949, present, "People’s Republic of China (1949–present)", "civilizations"],
  ],
  persia: [
    [-3000, -539, "Elam (c. 3000–539 BCE)", "civilizations", 1, true],
    [-678, -550, "Median Empire (c. 678–550 BCE)", "empires"],
    [-550, -330, "Achaemenid Empire (550–330 BCE)", "empires"],
    [-247, 224, "Parthian Empire (247 BCE–224 CE)", "empires"],
    [224, 651, "Sasanian Empire (224–651 CE)", "empires"],
    [1501, 1736, "Safavid Dynasty (1501–1736 CE)", "empires"],
    [1789, 1925, "Qajar Dynasty (1789–1925 CE)", "empires"],
    [1925, 1979, "Pahlavi Dynasty (1925–1979 CE)", "empires"],
    [1979, present, "Islamic Republic of Iran (1979–present)", "civilizations"],
  ],
  connections: [],
};
