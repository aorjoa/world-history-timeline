import { humanityEvents } from "./history-humanity.js";
import { independenceEvents } from "./history-independence.js";
import { lifeEvents } from "./history-lives.js";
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

export { earliestYear, present, groups, lanes, periods } from "./timeline-metadata.js";
export const events = [
  ...africanEvents,
  ...independenceEvents,
  ...southAmericanEvents, ...northAmericanEvents, ...chineseDynastyEvents, ...ancientEvents, ...referenceEvents, ...laterEvents, ...buddhistEvents, ...otherReligionEvents, ...additionalFaithEvents, ...societiesIdeasEvents, ...scienceTechnologySpaceEvents, ...expandedScienceEvents, ...digitalEvents, ...scienceDiscoveryEvents, ...seaEvents, ...eastEvents, ...crossroadsEvents, ...antiquityEvents, ...lifeEvents, ...humanityEvents,
  ...ancientWonderEvents, ...medievalWonderEvents, ...modernWonderEvents, ...newPhysicsEvents, ...newLifeEvents, ...newEarthEvents, ...mathematicsScienceEvents, ...mathematicsMastersEvents, ...modernMathematicsEvents, ...buddhaEraMathematicsEvents, ...asianMathematicsEvents, ...lateEgyptEvents, ...earlyEgyptEvents, ...europeBuddhaEvents, ...thaiKingdomEvents, ...thaiKingdomDetailEvents, ...rattanakosinEvents, ...thonburiEvents, ...empireExpansionEvents, ...maritimeEmpireEvents].sort((a, b) => a.year - b.year || (a.sequence ?? 0) - (b.sequence ?? 0));
