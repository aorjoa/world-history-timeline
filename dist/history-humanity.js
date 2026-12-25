import { dinosaurEvents, dinosaurThaiEvents, dinosaurLocations } from "./history-dinosaurs.js";
import { ancientLifeEvents, ancientLifeThaiEvents, ancientLifeLocations } from "./history-ancient-life.js";
import { additionalHumanityEvents, additionalHumanityThaiEvents, additionalHumanityLocations } from "./history-humanity-additions.js";

export const humanityEvents = [
  ...additionalHumanityEvents,
  ...ancientLifeEvents,
  ...dinosaurEvents,
  {
    "id": "humanity-sahelanthropus",
    "year": -6500000,
    "date": "c. 6–7 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Sahelanthropus ซาเฮแลนโทรปัสในแอฟริกากลาง",
    "image": "humanity-sahelanthropus",
    "title": "Sahelanthropus in central Africa",
    "summary": "A skull from Chad combines small canines with a forward opening for the spine.",
    "place": "Toros-Menalla, Chad",
    "significance": [
      "Its position near the human–chimpanzee split remains debated."
    ],
    "imageCaption": "AI illustration · A possible appearance of Sahelanthropus in central Africa",
    "source": [
      "Smithsonian · Sahelanthropus",
      "https://humanorigins.si.edu/evidence/human-fossils/species/sahelanthropus-tchadensis"
    ]
  },
  {
    "id": "humanity-ardipithecus",
    "year": -4400000,
    "date": "c. 4.4 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Ardipithecus อาร์ดีทั้งเดินและปีนป่าย",
    "image": "humanity-ardipithecus",
    "title": "Ardi walks and climbs",
    "summary": "Ardipithecus ramidus had a grasping big toe and a pelvis compatible with upright walking.",
    "place": "Aramis, Ethiopia",
    "significance": [
      "Walking on two legs could coexist with life in trees."
    ],
    "imageCaption": "AI illustration · Ardipithecus in an East African woodland",
    "source": [
      "Wikipedia · Ardipithecus",
      "https://en.wikipedia.org/wiki/Ardipithecus"
    ]
  },
  {
    "id": "humanity-australopithecus-afarensis",
    "year": -3200000,
    "date": "c. 3.2 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Australopithecus afarensis ลูซีเดินตัวตรง",
    "image": "humanity-australopithecus-afarensis",
    "title": "Lucy walks upright",
    "summary": "The angle of Lucy’s thigh bone brought her knees under her body.",
    "place": "Hadar, Ethiopia",
    "significance": [
      "Habitual upright walking preceded the large brains of later humans."
    ],
    "imageCaption": "AI illustration · Skeletal reconstruction of Australopithecus afarensis walking upright",
    "source": [
      "Wikipedia · Australopithecus afarensis",
      "https://en.wikipedia.org/wiki/Australopithecus_afarensis"
    ]
  },
  {
    "id": "humanity-lomekwi",
    "year": -3300000,
    "date": "c. 3.3 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Lomekwi การกะเทาะหินที่โลเมกวี",
    "image": "humanity-lomekwi",
    "title": "Stone striking at Lomekwi",
    "summary": "Large cores and detached flakes lay west of Lake Turkana.",
    "place": "Lomekwi, Kenya",
    "significance": [
      "The tools predate the oldest widely accepted fossils of Homo. Their makers are unknown."
    ],
    "imageCaption": "AI illustration · Making stone tools at Lomekwi",
    "source": [
      "Nature · Lomekwi 3",
      "https://www.nature.com/articles/nature14464"
    ]
  },
  {
    "id": "humanity-homo-habilis",
    "year": -1800000,
    "date": "c. 1.8 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Homo habilis โฮโมแฮบิลิสที่โอลดูไว โฮโมแฮบิลิส",
    "image": "humanity-homo-habilis",
    "title": "Homo habilis at Olduvai",
    "summary": "Jaw and hand bones from the gorge helped define Homo habilis.",
    "place": "Olduvai Gorge, Tanzania",
    "significance": [
      "Several hominin species lived in East Africa during the early stone tool era."
    ],
    "imageCaption": "AI illustration · Homo habilis in the Olduvai Gorge",
    "source": [
      "Wikipedia · Homo habilis",
      "https://en.wikipedia.org/wiki/Homo_habilis"
    ]
  },
  {
    "id": "humanity-homo-erectus",
    "year": -1850000,
    "date": "c. 1.85 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Homo erectus มนุษย์สกุลโฮโมเข้าสู่ยูเรเชีย โฮโมอิเร็กตัส",
    "image": "humanity-homo-erectus",
    "title": "Early Homo reaches Eurasia",
    "summary": "Stone artifacts and fossils document early occupation in the Caucasus.",
    "place": "Dmanisi, Georgia",
    "significance": [
      "The Dmanisi finds show that relatively small-brained people dispersed far from Africa."
    ],
    "imageCaption": "AI illustration · Early members of the genus Homo in the Caucasus",
    "source": [
      "Smithsonian · Homo erectus",
      "https://humanorigins.si.edu/evidence/human-fossils/species/homo-erectus"
    ]
  },
  {
    "id": "humanity-control-of-fire-by-early-humans",
    "year": -1000000,
    "date": "c. 1 million years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Control of fire by early humans ร่องรอยไฟในถ้ำวันเดอร์เวิร์ก การควบคุมไฟของมนุษย์ในยุคแรกเริ่ม",
    "image": "humanity-control-of-fire-by-early-humans",
    "title": "Fire deep inside Wonderwerk Cave",
    "summary": "Microscopic plant ash and burnt bone survive far inside the cave.",
    "place": "Wonderwerk Cave, South Africa",
    "significance": [
      "Burning near people is stronger evidence for using fire than for knowing how to ignite it."
    ],
    "imageCaption": "AI illustration · Early humans gathered around a fire at Wonderwerk Cave",
    "source": [
      "Wikipedia · Control of fire by early humans",
      "https://en.wikipedia.org/wiki/Control_of_fire_by_early_humans"
    ]
  },
  {
    "id": "humanity-neanderthal",
    "year": -128000,
    "date": "c. 130,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Neanderthal นีแอนเดอร์ทัลแต่งกรงเล็บนกอินทรี นีแอนเดอร์ทาล",
    "image": "humanity-neanderthal",
    "title": "Neanderthals modify eagle talons",
    "summary": "Eight eagle claws at Krapina bear cuts or traces of wear.",
    "place": "Krapina, Croatia",
    "significance": [
      "They may have formed ornaments long before modern humans reached this region."
    ],
    "imageCaption": "AI illustration · Neanderthals working with eagle talons",
    "source": [
      "Wikipedia · Neanderthal",
      "https://en.wikipedia.org/wiki/Neanderthal"
    ]
  },
  {
    "id": "humanity-denisovan",
    "year": -158000,
    "date": "c. 160,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Denisovan เดนิโซวันบนที่ราบสูงทิเบต เดนิโซแวน",
    "image": "humanity-denisovan",
    "title": "Denisovans on the Tibetan Plateau",
    "summary": "Proteins in a jawbone link the Xiahe fossil to Denisovans.",
    "place": "Baishiya Cave, China",
    "significance": [
      "An archaic human population lived at high altitude well before recent settlement."
    ],
    "imageCaption": "AI illustration · An imagined Denisovan community on the Tibetan Plateau",
    "source": [
      "Wikipedia · Denisovan",
      "https://en.wikipedia.org/wiki/Denisovan"
    ]
  },
  {
    "id": "humanity-early-modern-human",
    "year": -313000,
    "date": "c. 315,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Early modern human โฮโมเซเปียนส์ยุคต้นในโมร็อกโก",
    "image": "humanity-early-modern-human",
    "title": "Early Homo sapiens in Morocco",
    "summary": "Fossils pair a modern-looking face with an elongated braincase.",
    "place": "Jebel Irhoud, Morocco",
    "significance": [
      "Different parts of modern human anatomy evolved at different rates."
    ],
    "imageCaption": "AI illustration · An early Homo sapiens in North Africa",
    "source": [
      "Wikipedia · Early modern human",
      "https://en.wikipedia.org/wiki/Early_modern_human"
    ]
  },
  {
    "id": "humanity-recent-african-origin-of-modern-humans",
    "year": -58000,
    "date": "c. 60,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Recent African origin of modern humans การกระจายตัวครั้งใหญ่จากแอฟริกา",
    "image": "humanity-recent-african-origin-of-modern-humans",
    "title": "A major dispersal out of Africa",
    "summary": "Genetic evidence traces much ancestry outside Africa to expansions roughly 70,000–50,000 years ago.",
    "place": "Red Sea region",
    "significance": [
      "Earlier journeys also occurred. The crossing points remain uncertain."
    ],
    "imageCaption": "AI illustration · A group travelling along a possible migration route out of Africa",
    "source": [
      "Wikipedia · Recent African origin of modern humans",
      "https://en.wikipedia.org/wiki/Recent_African_origin_of_modern_humans"
    ]
  },
  {
    "id": "humanity-early-human-migrations",
    "year": -48000,
    "date": "c. 50,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Oceania",
    "names": "Early human migrations มนุษย์ตั้งถิ่นฐานในซาฮูล การอพยพของมนุษย์ในยุคแรกเริ่ม",
    "image": "humanity-early-human-migrations",
    "title": "People settle Sahul",
    "summary": "People reached the landmass joining Australia and New Guinea by at least about 50,000 years ago.",
    "place": "Arnhem Land, Australia",
    "significance": [
      "Even with lower seas the journey required water crossings."
    ],
    "imageCaption": "AI illustration · People reaching the ancient continent of Sahul",
    "source": [
      "Wikipedia · Early human migrations",
      "https://en.wikipedia.org/wiki/Early_human_migrations"
    ]
  },
  {
    "id": "humanity-paleolithic",
    "year": -38000,
    "date": "c. 40,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Southeast Asia",
    "names": "Paleolithic ภาพสัตว์บนผนังถ้ำบอร์เนียว ยุคหินเก่า",
    "image": "humanity-paleolithic",
    "title": "An animal painted in Borneo",
    "summary": "Mineral crust over a red animal figure provides a minimum age of about 40,000 years.",
    "place": "East Kalimantan, Indonesia",
    "significance": [
      "Early figurative art extended across Southeast Asia."
    ],
    "imageCaption": "AI illustration · The making of animal art in a Borneo cave",
    "source": [
      "Wikipedia · Paleolithic",
      "https://en.wikipedia.org/wiki/Paleolithic"
    ]
  },
  {
    "id": "humanity-upper-paleolithic",
    "year": -38000,
    "date": "c. 40,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Upper Paleolithic มนุษย์สิงโตงาช้าง ยุคหินเก่าตอนปลาย",
    "image": "humanity-upper-paleolithic",
    "title": "The ivory Lion Man",
    "summary": "A carver combined a human body with a lion’s head in mammoth ivory.",
    "place": "Hohlenstein-Stadel, Germany",
    "significance": [
      "The figure preserves an imagined creature beyond everyday observation."
    ],
    "imageCaption": "AI illustration · The Lion Man figurine carved from mammoth ivory",
    "source": [
      "Wikipedia · Upper Paleolithic",
      "https://en.wikipedia.org/wiki/Upper_Paleolithic"
    ]
  },
  {
    "id": "humanity-cave-painting",
    "year": -34000,
    "date": "c. 36,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Cave painting ฝูงสัตว์บนผนังถ้ำโชเว",
    "image": "humanity-cave-painting",
    "title": "Animals animate Chauvet Cave",
    "summary": "Artists used charcoal and rock contours to depict lions and rhinoceroses.",
    "place": "Chauvet Cave, France",
    "significance": [
      "Overlapping outlines give the animals a sense of movement."
    ],
    "imageCaption": "AI illustration · Animal paintings on the walls of Chauvet Cave",
    "source": [
      "Wikipedia · Cave painting",
      "https://en.wikipedia.org/wiki/Cave_painting"
    ]
  },
  {
    "id": "humanity-peopling-of-the-americas",
    "year": -20000,
    "date": "c. 22,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Peopling of the Americas รอยเท้าริมทะเลสาบยุคน้ำแข็ง",
    "image": "humanity-peopling-of-the-americas",
    "title": "Footprints beside an Ice Age lake",
    "summary": "Human tracks survive in sediments dated to about 23,000–21,000 years ago.",
    "place": "White Sands, New Mexico",
    "significance": [
      "The dates place people south of the North American ice sheets before the end of the glacial maximum."
    ],
    "imageCaption": "AI illustration · Human tracks beside an Ice Age lake at White Sands",
    "source": [
      "National Park Service · White Sands",
      "https://www.nps.gov/whsa/learn/nature/fossilized-footprints.htm"
    ]
  },
  {
    "id": "humanity-beringia",
    "year": -13000,
    "date": "c. 15,000 years ago",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Beringia เบริงเจียเชื่อมสองทวีป เบอรินเจีย",
    "image": "humanity-beringia",
    "title": "Beringia connects two continents",
    "summary": "Low sea levels exposed a broad plain linking Siberia with Alaska.",
    "place": "Bering Strait",
    "significance": [
      "The landscape supported movement between continents. No single crossing date explains the peopling of the Americas."
    ],
    "imageCaption": "AI illustration · The landscape of Beringia during the Ice Age",
    "source": [
      "Wikipedia · Beringia",
      "https://en.wikipedia.org/wiki/Beringia"
    ]
  },
  {
    "id": "humanity-neolithic-revolution",
    "year": -10000,
    "date": "c. 10000 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Neolithic Revolution เริ่มเพาะปลูกธัญพืชป่า การปฏิวัติยุคหินใหม่",
    "image": "humanity-neolithic-revolution",
    "title": "Wild cereals enter cultivation",
    "summary": "Communities tending wild grain began to change which plants reproduced.",
    "place": "Middle Euphrates, Syria",
    "significance": [
      "Farming emerged gradually alongside gathering and hunting."
    ],
    "imageCaption": "AI illustration · Early cereal cultivation in the Fertile Crescent",
    "source": [
      "Wikipedia · Neolithic Revolution",
      "https://en.wikipedia.org/wiki/Neolithic_Revolution"
    ]
  },
  {
    "id": "humanity-gobekli-tepe",
    "year": -9600,
    "date": "c. 9600 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Göbekli Tepe ชุมชนตั้งเสาหินสลัก เกอเบ็กลีเทแพ",
    "image": "humanity-gobekli-tepe",
    "title": "Communities raise carved pillars",
    "summary": "Builders set massive T-shaped stones in circular enclosures.",
    "place": "Göbekli Tepe, Türkiye",
    "significance": [
      "Large groups coordinated construction while wild foods still sustained them."
    ],
    "imageCaption": "AI illustration · Carved stone pillars at Göbekli Tepe",
    "source": [
      "Wikipedia · Göbekli Tepe",
      "https://en.wikipedia.org/wiki/G%C3%B6bekli_Tepe"
    ]
  },
  {
    "id": "humanity-jericho",
    "year": -8000,
    "date": "c. 8000 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Jericho ชาวเจริโคสร้างหอหิน เยรีโค",
    "image": "humanity-jericho",
    "title": "Jericho builds a stone tower",
    "summary": "An internal staircase climbed through a stone tower beside the settlement wall.",
    "place": "Tell es-Sultan, Jericho",
    "significance": [
      "The labor investment is clear even though the tower’s purpose remains uncertain."
    ],
    "imageCaption": "AI illustration · The stone tower in the early settlement at Jericho",
    "source": [
      "Wikipedia · Jericho",
      "https://en.wikipedia.org/wiki/Jericho"
    ]
  },
  {
    "id": "humanity-neolithic",
    "year": -8200,
    "date": "c. 8200 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Neolithic ชาวบ้านเริ่มจัดการฝูงแกะ ยุคหินใหม่",
    "image": "humanity-neolithic",
    "title": "Villagers begin managing sheep",
    "summary": "Dung deposits and slaughter patterns suggest that villagers kept animals close to home.",
    "place": "Aşıklı Höyük, Türkiye",
    "significance": [
      "Herding changed how families secured meat across seasons."
    ],
    "imageCaption": "AI illustration · Early shepherds tending sheep",
    "source": [
      "Wikipedia · Neolithic",
      "https://en.wikipedia.org/wiki/Neolithic"
    ]
  },
  {
    "id": "humanity-catalhoyuk",
    "year": -7100,
    "date": "c. 7100 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Çatalhöyük ชุมชนที่เข้าบ้านทางหลังคา ชาทัลเฮอยึค",
    "image": "humanity-catalhoyuk",
    "title": "A town entered through roofs",
    "summary": "People built mudbrick homes side by side and climbed down through roof openings.",
    "place": "Çatalhöyük, Türkiye",
    "significance": [
      "Roofs served as paths through a settlement with few streets."
    ],
    "imageCaption": "AI illustration · Rooftop access to homes at Çatalhöyük",
    "source": [
      "Wikipedia · Çatalhöyük",
      "https://en.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk"
    ]
  },
  {
    "id": "humanity-rice",
    "year": -6500,
    "date": "c. 6500 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Rice การปลูกข้าวขยายในลุ่มแยงซี ข้าว",
    "image": "humanity-rice",
    "title": "Rice cultivation spreads along the Yangtze",
    "summary": "Rice remains record a long transition from gathering to cultivation in wetlands.",
    "place": "Lower Yangtze, China",
    "significance": [
      "Farmers gradually selected plants that held ripe grains longer."
    ],
    "imageCaption": "AI illustration · Rice farming in the Yangtze basin",
    "source": [
      "Wikipedia · Rice",
      "https://en.wikipedia.org/wiki/Rice"
    ]
  },
  {
    "id": "humanity-maize",
    "year": -6700,
    "date": "c. 6700 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Maize จุดเริ่มต้นข้าวโพดในเม็กซิโก ข้าวโพด",
    "image": "humanity-maize",
    "title": "Maize takes root in Mexico",
    "summary": "Starch on grinding tools records early maize processing in the Balsas valley.",
    "place": "Balsas basin, Mexico",
    "significance": [
      "Selection transformed teosinte into a crop that spread across the Americas."
    ],
    "imageCaption": "AI illustration · Early maize cultivation in Mexico",
    "source": [
      "Wikipedia · Maize",
      "https://en.wikipedia.org/wiki/Maize"
    ]
  },
  {
    "id": "humanity-history-of-agriculture",
    "year": -5000,
    "date": "c. 5000 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Oceania",
    "names": "History of agriculture เกษตรกรบนที่สูงปรับพื้นที่ชุ่มน้ำ",
    "image": "humanity-history-of-agriculture",
    "title": "Highland farmers shape wetlands",
    "summary": "People at Kuk raised mounds for cultivation in damp highland soils.",
    "place": "Kuk Swamp, Papua New Guinea",
    "significance": [
      "New Guinea provides evidence of an independent route to agriculture."
    ],
    "imageCaption": "AI illustration · Cultivating wetlands in the New Guinea highlands",
    "source": [
      "Wikipedia · History of agriculture",
      "https://en.wikipedia.org/wiki/History_of_agriculture"
    ]
  },
  {
    "id": "humanity-sumer",
    "year": -3500,
    "date": "c. 3500 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Sumer อูรุกขยายรอบกลุ่มอาคารใหญ่ ซูเมอร์",
    "image": "humanity-sumer",
    "title": "Uruk grows around monumental precincts",
    "summary": "Builders used standardized bricks and decorated walls with colored clay cones.",
    "place": "Uruk, Iraq",
    "significance": [
      "Repeated designs reveal coordination across large building projects."
    ],
    "imageCaption": "AI illustration · A view of the city of Uruk",
    "source": [
      "Wikipedia · Sumer",
      "https://en.wikipedia.org/wiki/Sumer"
    ]
  },
  {
    "id": "humanity-egyptian-hieroglyphs",
    "year": -3200,
    "date": "c. 3200 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Egyptian hieroglyphs ป้ายจารึกที่อบีดอส ไฮโรกลิฟอียิปต์",
    "image": "humanity-egyptian-hieroglyphs",
    "title": "Inscribed labels at Abydos",
    "summary": "Small perforated tags in tomb U-j bear signs associated with goods and places.",
    "place": "Abydos, Egypt",
    "significance": [
      "Early Egyptian writing helped manage deliveries to an elite burial."
    ],
    "imageCaption": "AI illustration · Inscribed tags at Abydos in ancient Egypt",
    "source": [
      "Wikipedia · Egyptian hieroglyphs",
      "https://en.wikipedia.org/wiki/Egyptian_hieroglyphs"
    ]
  },
  {
    "id": "humanity-cuneiform",
    "year": -2600,
    "date": "c. 2600 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Cuneiform เสมียนคัดรายการคำศัพท์ อักษรรูปลิ่ม",
    "image": "humanity-cuneiform",
    "title": "Scribes copy lists of words",
    "summary": "Clay tablets from Fara arrange occupations, objects and other words in lists.",
    "place": "Shuruppak, Iraq",
    "significance": [
      "Copying lists helped pass cuneiform knowledge to new scribes."
    ],
    "imageCaption": "AI illustration · A scribe working with a clay tablet",
    "source": [
      "Wikipedia · Cuneiform",
      "https://en.wikipedia.org/wiki/Cuneiform"
    ]
  },
  {
    "id": "humanity-ancient-egypt",
    "year": -2500,
    "date": "c. 2500 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Ancient Egypt กลุ่มพีระมิดเมนคาอูเร อียิปต์โบราณ",
    "image": "humanity-ancient-egypt",
    "title": "Menkaure’s pyramid complex",
    "summary": "Builders faced lower courses of the smallest major Giza pyramid with granite.",
    "place": "Giza, Egypt",
    "significance": [
      "Transporting stone from Aswan connected distant quarries to royal construction."
    ],
    "imageCaption": "AI illustration · Menkaure’s pyramid complex at Giza",
    "source": [
      "Wikipedia · Ancient Egypt",
      "https://en.wikipedia.org/wiki/Ancient_Egypt"
    ]
  },
  {
    "id": "humanity-indus-valley-civilisation",
    "year": -2500,
    "date": "c. 2500 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "South Asia",
    "names": "Indus Valley Civilisation สระใหญ่โมเฮนโจดาโร อารยธรรมลุ่มแม่น้ำสินธุ",
    "image": "humanity-indus-valley-civilisation",
    "title": "The Great Bath holds water",
    "summary": "Builders sealed a brick tank with bitumen and provided stairs at both ends.",
    "place": "Mohenjo-daro, Pakistan",
    "significance": [
      "The installation shows collective water engineering even though its use is debated."
    ],
    "imageCaption": "AI illustration · The Great Bath of Mohenjo-daro",
    "source": [
      "Wikipedia · Indus Valley Civilisation",
      "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation"
    ]
  },
  {
    "id": "humanity-shang-dynasty",
    "year": -1250,
    "date": "c. 1250 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Shang dynasty สุสานฟู่ห่าวกับอาวุธสำริด ราชวงศ์ชาง",
    "image": "humanity-shang-dynasty",
    "title": "Fu Hao’s tomb receives bronze weapons",
    "summary": "Axes and inscribed vessels accompanied the Shang royal woman Fu Hao.",
    "place": "Anyang, China",
    "significance": [
      "Oracle texts connect the burial goods with a woman who commanded troops."
    ],
    "imageCaption": "AI illustration · Bronze objects associated with Fu Hao",
    "source": [
      "Wikipedia · Shang dynasty",
      "https://en.wikipedia.org/wiki/Shang_dynasty"
    ]
  },
  {
    "id": "humanity-late-bronze-age-collapse",
    "year": -1200,
    "date": "c. 1200 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Late Bronze Age collapse จดหมายเหตุอูการิตสิ้นสุดลง การล่มสลายปลายยุคสัมฤทธิ์",
    "image": "humanity-late-bronze-age-collapse",
    "title": "Ugarit’s palace archives fall silent",
    "summary": "Fire destroyed a port whose letters described threats and appeals for aid.",
    "place": "Ugarit, Syria",
    "significance": [
      "Its loss records one part of a wider breakdown in Bronze Age trade."
    ],
    "imageCaption": "AI illustration · The palace archives of Ugarit",
    "source": [
      "Wikipedia · Late Bronze Age collapse",
      "https://en.wikipedia.org/wiki/Late_Bronze_Age_collapse"
    ]
  },
  {
    "id": "humanity-iron-age",
    "year": -800,
    "date": "c. 800 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Iron Age เครื่องเหล็กในหลุมศพแถบแอลป์ ยุคเหล็ก",
    "image": "humanity-iron-age",
    "title": "Iron objects enter Alpine graves",
    "summary": "Burials near salt mines contained iron weapons alongside bronze goods.",
    "place": "Hallstatt, Austria",
    "significance": [
      "The metals overlapped as new skills spread across central Europe."
    ],
    "imageCaption": "AI illustration · Iron objects in the Hallstatt burial grounds",
    "source": [
      "Wikipedia · Iron Age",
      "https://en.wikipedia.org/wiki/Iron_Age"
    ]
  },
  {
    "id": "humanity-mesopotamia",
    "year": -575,
    "date": "575 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Mesopotamia อิฐเคลือบประดับประตูบาบิโลน เมโสโปเตเมีย",
    "image": "humanity-mesopotamia",
    "title": "Glazed bricks mark Babylon’s gateway",
    "summary": "Blue bricks bearing bulls and dragons lined the Ishtar Gate.",
    "place": "Babylon, Iraq",
    "significance": [
      "Visitors encountered symbols of divine protection on the processional route."
    ],
    "imageCaption": "AI illustration · The glazed brick gateway of Babylon",
    "source": [
      "Wikipedia · Mesopotamia",
      "https://en.wikipedia.org/wiki/Mesopotamia"
    ]
  },
  {
    "id": "humanity-achaemenid-empire",
    "year": -520,
    "date": "c. 520 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Achaemenid Empire ดาริอัสจารึกสิทธิครองอำนาจหลายภาษา จักรวรรดิอะคีเมนิด",
    "image": "humanity-achaemenid-empire",
    "title": "Darius carves a multilingual claim to rule",
    "summary": "The king narrated his rise in Old Persian, Elamite and Babylonian on a cliff.",
    "place": "Behistun, Iran",
    "significance": [
      "Parallel texts later helped scholars decipher cuneiform."
    ],
    "imageCaption": "AI illustration · The royal rock relief at Behistun",
    "source": [
      "Wikipedia · Achaemenid Empire",
      "https://en.wikipedia.org/wiki/Achaemenid_Empire"
    ]
  },
  {
    "id": "humanity-peloponnesian-war",
    "year": -415,
    "date": "415 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Peloponnesian War เอเธนส์ส่งทัพบุกซิซิลี สงครามเพโลพอนนีเซียน",
    "image": "humanity-peloponnesian-war",
    "title": "Athens launches its Sicilian expedition",
    "summary": "An Athenian fleet crossed the sea to challenge Syracuse.",
    "place": "Syracuse, Sicily",
    "significance": [
      "The loss of ships and crews two years later weakened Athens against Sparta."
    ],
    "imageCaption": "AI illustration · The Athenian fleet bound for Sicily",
    "source": [
      "Wikipedia · Peloponnesian War",
      "https://en.wikipedia.org/wiki/Peloponnesian_War"
    ]
  },
  {
    "id": "humanity-maurya-empire",
    "year": -256,
    "date": "c. 256 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "South Asia",
    "names": "Maurya Empire อโศกส่งสารถึงข้าราชการแคว้นกลิงคะ ราชวงศ์โมริยะ",
    "image": "humanity-maurya-empire",
    "title": "Ashoka addresses officials in Kalinga",
    "summary": "Rock edicts instructed administrators to exercise restraint in punishment.",
    "place": "Dhauli, India",
    "significance": [
      "The inscriptions show how Mauryan ideals reached a conquered region."
    ],
    "imageCaption": "AI illustration · Ashoka’s edicts in Kalinga",
    "source": [
      "Wikipedia · Maurya Empire",
      "https://en.wikipedia.org/wiki/Maurya_Empire"
    ]
  },
  {
    "id": "humanity-qin-dynasty",
    "year": -214,
    "date": "214 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Qin dynasty ช่างฉินเชื่อมสองลุ่มน้ำ ราชวงศ์ฉิน",
    "image": "humanity-qin-dynasty",
    "title": "Qin engineers link two river basins",
    "summary": "The Lingqu Canal connected tributaries of the Yangtze and Pearl river systems.",
    "place": "Lingqu Canal, China",
    "significance": [
      "Grain could reach Qin forces campaigning in the south by water."
    ],
    "imageCaption": "AI illustration · The Lingqu Canal linking river systems in Qin China",
    "source": [
      "Wikipedia · Qin dynasty",
      "https://en.wikipedia.org/wiki/Qin_dynasty"
    ]
  },
  {
    "id": "humanity-han-dynasty",
    "year": -138,
    "date": "138 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Han dynasty จางเชียนออกเดินทางไปตะวันตก ราชวงศ์ฮั่น",
    "image": "humanity-han-dynasty",
    "title": "Zhang Qian sets out west",
    "summary": "A Han envoy sought an alliance with the Yuezhi against the Xiongnu.",
    "place": "Chang’an, China",
    "significance": [
      "His reports expanded court knowledge of Central Asian markets and states."
    ],
    "imageCaption": "AI illustration · Zhang Qian’s journey to the west",
    "source": [
      "Wikipedia · Han dynasty",
      "https://en.wikipedia.org/wiki/Han_dynasty"
    ]
  },
  {
    "id": "humanity-silk-road",
    "year": 313,
    "date": "c. 313 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Silk Road พ่อค้าซอกเดียส่งจดหมายกลับบ้าน เส้นทางสายไหม",
    "image": "humanity-silk-road",
    "title": "Sogdian traders send letters home",
    "summary": "Letters found near a watchtower describe trade and upheaval in Chinese cities.",
    "place": "Dunhuang, China",
    "significance": [
      "Family correspondence reveals the people behind Silk Road commerce."
    ],
    "imageCaption": "AI illustration · Sogdian merchants along the Silk Road",
    "source": [
      "Wikipedia · Silk Road",
      "https://en.wikipedia.org/wiki/Silk_Road"
    ]
  },
  {
    "id": "humanity-roman-republic",
    "year": -91,
    "date": "91 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Roman Republic พันธมิตรอิตาลีลุกฮือต่อโรม สาธารณรัฐโรมัน",
    "image": "humanity-roman-republic",
    "title": "Rome’s Italian allies revolt",
    "summary": "Disputes over citizenship erupted into the Social War.",
    "place": "Asculum, Italy",
    "significance": [
      "Rome extended citizenship across much of Italy during the conflict."
    ],
    "imageCaption": "AI illustration · The Social War between Rome and its Italian allies",
    "source": [
      "Wikipedia · Roman Republic",
      "https://en.wikipedia.org/wiki/Roman_Republic"
    ]
  },
  {
    "id": "humanity-punic-wars",
    "year": -202,
    "date": "202 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Punic Wars สคิปิโอชนะฮันนิบาลที่ซามา สงครามพิวนิก",
    "image": "humanity-punic-wars",
    "title": "Scipio defeats Hannibal at Zama",
    "summary": "Roman troops and Numidian cavalry broke the Carthaginian army.",
    "place": "Zama region, Tunisia",
    "significance": [
      "The settlement ended the Second Punic War and restricted Carthage’s fleet."
    ],
    "imageCaption": "AI illustration · Roman and Carthaginian forces at Zama",
    "source": [
      "Wikipedia · Punic Wars",
      "https://en.wikipedia.org/wiki/Punic_Wars"
    ]
  },
  {
    "id": "humanity-christianity",
    "year": 380,
    "date": "380 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Christianity กฤษฎีกาเทสซาโลนิกา ศาสนาคริสต์",
    "image": "humanity-christianity",
    "title": "The Edict of Thessalonica",
    "summary": "Imperial law endorsed the Nicene form of Christianity.",
    "place": "Thessalonica, Greece",
    "significance": [
      "The court gave one side of a theological dispute legal authority."
    ],
    "imageCaption": "AI illustration · Imperial authority and Christianity in late Roman times",
    "source": [
      "Wikipedia · Christianity",
      "https://en.wikipedia.org/wiki/Christianity"
    ]
  },
  {
    "id": "humanity-gupta-empire",
    "year": 400,
    "date": "c. 400 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "South Asia",
    "names": "Gupta Empire ผู้อุปถัมภ์คุปตะสร้างศาสนสถานอุทัยคีรี จักรวรรดิคุปตะ",
    "image": "humanity-gupta-empire",
    "title": "Gupta patrons transform Udayagiri",
    "summary": "Rock cutters carved shrines and a monumental relief of Vishnu rescuing the Earth.",
    "place": "Udayagiri, India",
    "significance": [
      "Inscriptions connect religious patronage to the Gupta court."
    ],
    "imageCaption": "AI illustration · Rock carvings at Udayagiri under the Guptas",
    "source": [
      "Wikipedia · Gupta Empire",
      "https://en.wikipedia.org/wiki/Gupta_Empire"
    ]
  },
  {
    "id": "humanity-roman-empire",
    "year": 212,
    "date": "212 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Roman Empire คาราคัลลาขยายสิทธิพลเมืองโรมัน จักรวรรดิโรมัน",
    "image": "humanity-roman-empire",
    "title": "Caracalla widens Roman citizenship",
    "summary": "An imperial edict granted citizenship to nearly all free inhabitants of the empire.",
    "place": "Rome, Italy",
    "significance": [
      "Free provincial residents gained a common legal status while slavery persisted."
    ],
    "imageCaption": "AI illustration · Roman citizenship in the reign of Caracalla",
    "source": [
      "Wikipedia · Roman Empire",
      "https://en.wikipedia.org/wiki/Roman_Empire"
    ]
  },
  {
    "id": "humanity-maya-civilization",
    "year": 615,
    "date": "615 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Maya civilization ปากัลครองบัลลังก์ปาเลงเก อารยธรรมมายา",
    "image": "humanity-maya-civilization",
    "title": "Pakal takes the throne at Palenque",
    "summary": "The young Maya ruler began a reign lasting nearly seven decades.",
    "place": "Palenque, Mexico",
    "significance": [
      "Court builders transformed the city’s palace and funerary architecture."
    ],
    "imageCaption": "AI illustration · Pakal’s accession at Palenque",
    "source": [
      "Wikipedia · Maya civilization",
      "https://en.wikipedia.org/wiki/Maya_civilization"
    ]
  },
  {
    "id": "humanity-byzantine-empire",
    "year": 532,
    "date": "532 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Byzantine Empire กบฏนิกาสั่นคลอนจัสติเนียน จักรวรรดิไบแซนไทน์",
    "image": "humanity-byzantine-empire",
    "title": "The Nika revolt threatens Justinian",
    "summary": "Rival racing factions united against the government in the Hippodrome.",
    "place": "Constantinople",
    "significance": [
      "The court survived a bloody confrontation and rebuilt much of the capital."
    ],
    "imageCaption": "AI illustration · Constantinople during the Nika revolt",
    "source": [
      "Wikipedia · Byzantine Empire",
      "https://en.wikipedia.org/wiki/Byzantine_Empire"
    ]
  },
  {
    "id": "humanity-islam",
    "year": 632,
    "date": "632 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Islam อบูบักร์รับตำแหน่งผู้นำต่อจากมุฮัมมัด ศาสนาอิสลาม",
    "image": "humanity-islam",
    "title": "Abu Bakr succeeds Muhammad as leader",
    "summary": "Members of the community pledged allegiance to Abu Bakr after Muhammad’s death.",
    "place": "Medina, Arabia",
    "significance": [
      "The choice opened a lasting debate over legitimate leadership."
    ],
    "imageCaption": "AI illustration · Travellers arriving in Medina in the seventh century",
    "source": [
      "Wikipedia · Islam",
      "https://en.wikipedia.org/wiki/Islam"
    ]
  },
  {
    "id": "humanity-umayyad-caliphate",
    "year": 711,
    "date": "711 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Umayyad Caliphate ฏอริกข้ามสู่ไอบีเรีย รัฐเคาะลีฟะฮ์อุมัยยะฮ์",
    "image": "humanity-umayyad-caliphate",
    "title": "Tariq crosses to Iberia",
    "summary": "Forces under Tariq ibn Ziyad crossed the strait from North Africa.",
    "place": "Gibraltar",
    "significance": [
      "The campaign laid the foundations of al-Andalus."
    ],
    "imageCaption": "AI illustration · Tariq’s crossing to the Iberian Peninsula",
    "source": [
      "Wikipedia · Umayyad Caliphate",
      "https://en.wikipedia.org/wiki/Umayyad_Caliphate"
    ]
  },
  {
    "id": "humanity-abbasid-caliphate",
    "year": 762,
    "date": "762 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Abbasid Caliphate อัลมันศูรวางผังแบกแดด รัฐเคาะลีฟะฮ์อับบาซียะฮ์",
    "image": "humanity-abbasid-caliphate",
    "title": "Al-Mansur lays out Baghdad",
    "summary": "The Abbasid caliph chose a site beside the Tigris for a circular capital.",
    "place": "Baghdad, Iraq",
    "significance": [
      "Proximity to river and overland routes drew merchants and scholars."
    ],
    "imageCaption": "AI illustration · The founding of Baghdad under al-Mansur",
    "source": [
      "Wikipedia · Abbasid Caliphate",
      "https://en.wikipedia.org/wiki/Abbasid_Caliphate"
    ]
  },
  {
    "id": "humanity-islamic-golden-age",
    "year": 850,
    "date": "c. 850 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Islamic Golden Age คณะหุนัยน์แปลตำราแพทย์กรีก ยุคทองของอิสลาม",
    "image": "humanity-islamic-golden-age",
    "title": "Hunayn’s circle translates Greek medicine",
    "summary": "Hunayn ibn Ishaq and colleagues compared manuscripts while translating Galen into Syriac and Arabic.",
    "place": "Baghdad, Iraq",
    "significance": [
      "Their terminology let later readers compare and challenge older accounts."
    ],
    "imageCaption": "AI illustration · Scholars translating medical works in Baghdad",
    "source": [
      "Wikipedia · Islamic Golden Age",
      "https://en.wikipedia.org/wiki/Islamic_Golden_Age"
    ]
  },
  {
    "id": "humanity-tang-dynasty",
    "year": 751,
    "date": "751 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Central Asia",
    "names": "Tang dynasty ทัพถังและอับบาซียะฮ์ปะทะที่ทาลัส ราชวงศ์ถัง",
    "image": "humanity-tang-dynasty",
    "title": "Tang and Abbasid armies meet at Talas",
    "summary": "An Abbasid coalition defeated a Tang expedition in Central Asia.",
    "place": "Talas Valley",
    "significance": [
      "The battle reveals how local alliances shaped competition between distant courts."
    ],
    "imageCaption": "AI illustration · The encounter between Tang and Abbasid forces at Talas",
    "source": [
      "Wikipedia · Tang dynasty",
      "https://en.wikipedia.org/wiki/Tang_dynasty"
    ]
  },
  {
    "id": "humanity-viking-age",
    "year": 793,
    "date": "793 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Viking Age นักรบทางเรือโจมตีลินดิสฟาร์น",
    "image": "humanity-viking-age",
    "title": "Raiders strike Lindisfarne",
    "summary": "Seaborne raiders plundered a monastery off the Northumbrian coast.",
    "place": "Lindisfarne, England",
    "significance": [
      "Contemporary letters show how the attack shook Christian networks across Europe."
    ],
    "imageCaption": "AI illustration · The raid on the island of Lindisfarne",
    "source": [
      "Wikipedia · Viking Age",
      "https://en.wikipedia.org/wiki/Viking_Age"
    ]
  },
  {
    "id": "humanity-song-dynasty",
    "year": 1023,
    "date": "1023 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Song dynasty รัฐบาลซ่งเข้าควบคุมเงินกระดาษ ราชวงศ์ซ่ง",
    "image": "humanity-song-dynasty",
    "title": "Song officials take charge of paper money",
    "summary": "Officials established a bureau for jiaozi notes previously issued by merchants.",
    "place": "Chengdu, China",
    "significance": [
      "Paper claims reduced the need to move heavy iron coins."
    ],
    "imageCaption": "AI illustration · The use of paper money in Song China",
    "source": [
      "Wikipedia · Song dynasty",
      "https://en.wikipedia.org/wiki/Song_dynasty"
    ]
  },
  {
    "id": "humanity-gunpowder",
    "year": 1044,
    "date": "1044 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Gunpowder ตำราซ่งบันทึกเรื่องดินปืน ดินปืน",
    "image": "humanity-gunpowder",
    "title": "A Song manual records gunpowder",
    "summary": "The court sponsored a military compendium describing early gunpowder weapons.",
    "place": "Kaifeng, China",
    "significance": [
      "The text preserves a dated record of a technology already in use."
    ],
    "imageCaption": "AI illustration · A Song dynasty military treatise on gunpowder",
    "source": [
      "Wikipedia · Gunpowder",
      "https://en.wikipedia.org/wiki/Gunpowder"
    ]
  },
  {
    "id": "humanity-compass",
    "year": 1119,
    "date": "1119 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Compass เข็มทิศนำทางเรือยามฟ้าปิด เข็มทิศ",
    "image": "humanity-compass",
    "title": "A compass guides sailors in cloudy weather",
    "summary": "Zhu Yu described pilots consulting a magnetic needle when stars and sun disappeared.",
    "place": "Guangzhou, China",
    "significance": [
      "Navigators gained an independent check on direction at sea."
    ],
    "imageCaption": "AI illustration · Navigation by compass at sea",
    "source": [
      "Wikipedia · Compass",
      "https://en.wikipedia.org/wiki/Compass"
    ]
  },
  {
    "id": "humanity-khmer-empire",
    "year": 967,
    "date": "967 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Southeast Asia",
    "names": "Khmer Empire พิธีอุทิศปราสาทบันทายศรี อาณาจักรพระนคร",
    "image": "humanity-khmer-empire",
    "title": "Banteay Srei is consecrated",
    "summary": "Brahmin patrons dedicated a sandstone temple to Shiva north of Angkor.",
    "place": "Banteay Srei, Cambodia",
    "significance": [
      "Its carved lintels show the resources available to patrons outside the royal family."
    ],
    "imageCaption": "AI illustration · The temple of Banteay Srei",
    "source": [
      "Wikipedia · Khmer Empire",
      "https://en.wikipedia.org/wiki/Khmer_Empire"
    ]
  },
  {
    "id": "humanity-crusades",
    "year": 1148,
    "date": "1148 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "West Asia",
    "names": "Crusades สงครามครูเสดครั้งที่สองหยุดชะงักที่ดามัสกัส สงครามครูเสด",
    "image": "humanity-crusades",
    "title": "The Second Crusade stalls at Damascus",
    "summary": "Crusading armies abandoned their siege after only a few days.",
    "place": "Damascus, Syria",
    "significance": [
      "The attack damaged relations with a potential ally against rival powers."
    ],
    "imageCaption": "AI illustration · The siege of Damascus during the Second Crusade",
    "source": [
      "Wikipedia · Crusades",
      "https://en.wikipedia.org/wiki/Crusades"
    ]
  },
  {
    "id": "humanity-mongol-empire",
    "year": 1235,
    "date": "1235 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Mongol Empire เออเกอเดขยายคาราโครัม จักรวรรดิมองโกล",
    "image": "humanity-mongol-empire",
    "title": "Ögedei develops Karakorum",
    "summary": "The great khan ordered permanent buildings at a center of mobile imperial rule.",
    "place": "Karakorum, Mongolia",
    "significance": [
      "Artisans and envoys from distant regions met at the Mongol capital."
    ],
    "imageCaption": "AI illustration · Karakorum under Ögedei Khan",
    "source": [
      "Wikipedia · Mongol Empire",
      "https://en.wikipedia.org/wiki/Mongol_Empire"
    ]
  },
  {
    "id": "humanity-yuan-dynasty",
    "year": 1260,
    "date": "1260 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Yuan dynasty กุบไลออกเงินกระดาษชุดใหม่ ราชวงศ์หยวน",
    "image": "humanity-yuan-dynasty",
    "title": "Kublai issues a new paper currency",
    "summary": "Kublai’s government introduced Zhongtong notes in northern China.",
    "place": "Shangdu, China",
    "significance": [
      "A common currency linked taxation and trade across Mongol territories in China."
    ],
    "imageCaption": "AI illustration · Paper currency under Kublai Khan",
    "source": [
      "Wikipedia · Yuan dynasty",
      "https://en.wikipedia.org/wiki/Yuan_dynasty"
    ]
  },
  {
    "id": "humanity-hundred-years-war",
    "year": 1415,
    "date": "1415 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Hundred Years' War พลธนูอังกฤษที่อาแซ็งกูร์ สงครามร้อยปี",
    "image": "humanity-hundred-years-war",
    "title": "English archers at Agincourt",
    "summary": "Henry V’s army defeated French forces on a narrow muddy field.",
    "place": "Azincourt, France",
    "significance": [
      "Victory strengthened English demands in subsequent negotiations over France."
    ],
    "imageCaption": "AI illustration · English longbowmen at Agincourt",
    "source": [
      "Wikipedia · Hundred Years' War",
      "https://en.wikipedia.org/wiki/Hundred_Years%27_War"
    ]
  },
  {
    "id": "humanity-black-death",
    "year": 1347,
    "date": "1347 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Black Death กาฬมรณะถึงซิซิลี กาฬมรณะ",
    "image": "humanity-black-death",
    "title": "The Black Death reaches Sicily",
    "summary": "Chroniclers linked ships arriving in Messina with a devastating outbreak.",
    "place": "Messina, Sicily",
    "significance": [
      "Mediterranean ports became gateways for a pandemic that transformed labor markets."
    ],
    "imageCaption": "AI illustration · Sicily at the time of the Black Death",
    "source": [
      "Wikipedia · Black Death",
      "https://en.wikipedia.org/wiki/Black_Death"
    ]
  },
  {
    "id": "humanity-renaissance",
    "year": 1490,
    "date": "c. 1490 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Renaissance เลโอนาร์โดศึกษาสัดส่วนมนุษย์ สมัยฟื้นฟูศิลปวิทยา",
    "image": "humanity-renaissance",
    "title": "Leonardo studies human proportions",
    "summary": "Leonardo tested Vitruvius’s account of the body with a drawing within a square and circle.",
    "place": "Milan, Italy",
    "significance": [
      "Measurement and drawing became ways to interrogate an ancient text."
    ],
    "imageCaption": "AI illustration · Leonardo da Vinci working with dividers and geometric shapes",
    "source": [
      "Wikipedia · Renaissance",
      "https://en.wikipedia.org/wiki/Renaissance"
    ]
  },
  {
    "id": "humanity-columbian-exchange",
    "year": 1494,
    "date": "1494 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Columbian exchange ปศุสัตว์โลกเก่าเข้าสู่ชุมชนใหม่",
    "image": "humanity-columbian-exchange",
    "title": "Old World livestock arrives in new settlements",
    "summary": "Colonists raised imported pigs and cattle on Hispaniola.",
    "place": "La Isabela, Hispaniola",
    "significance": [
      "Grazing animals altered land use and threatened Indigenous gardens during the Columbian Exchange."
    ],
    "imageCaption": "AI illustration · Livestock brought across the Atlantic",
    "source": [
      "Wikipedia · Columbian exchange",
      "https://en.wikipedia.org/wiki/Columbian_exchange"
    ]
  },
  {
    "id": "humanity-reformation",
    "year": 1530,
    "date": "1530 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Reformation ลูเทอแรนเสนอคำสารภาพความเชื่อเอาก์สบวร์ก การปฏิรูปศาสนาฝ่ายโปรเตสแตนต์",
    "image": "humanity-reformation",
    "title": "Lutherans present the Augsburg Confession",
    "summary": "Princes and cities presented a statement of faith to Charles V.",
    "place": "Augsburg, Germany",
    "significance": [
      "The document gave dispersed reformers a shared doctrinal reference."
    ],
    "imageCaption": "AI illustration · The presentation of the Augsburg Confession",
    "source": [
      "Wikipedia · Reformation",
      "https://en.wikipedia.org/wiki/Reformation"
    ]
  },
  {
    "id": "humanity-scientific-revolution",
    "year": 1632,
    "date": "1632 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Scientific Revolution กาลิเลโอตีพิมพ์บทสนทนา การปฏิวัติวิทยาศาสตร์",
    "image": "humanity-scientific-revolution",
    "title": "Galileo publishes his Dialogue",
    "summary": "Three fictional speakers weighed rival accounts of Earth’s motion.",
    "place": "Florence, Italy",
    "significance": [
      "The book brought astronomical arguments into public debate and a church trial."
    ],
    "imageCaption": "AI illustration · Galileo at the time of the publication of his Dialogue",
    "source": [
      "Wikipedia · Scientific Revolution",
      "https://en.wikipedia.org/wiki/Scientific_Revolution"
    ]
  },
  {
    "id": "humanity-atlantic-slave-trade",
    "year": 1637,
    "date": "1637 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Africa",
    "names": "Atlantic slave trade กองกำลังดัตช์ยึดปราสาทเอลมินา",
    "image": "humanity-atlantic-slave-trade",
    "title": "Dutch forces seize Elmina Castle",
    "summary": "The Dutch West India Company captured a Portuguese trading fort on the Gold Coast.",
    "place": "Elmina, Ghana",
    "significance": [
      "The fort became a major place of confinement before enslaved Africans were forced across the Atlantic."
    ],
    "imageCaption": "AI illustration · Elmina Castle on the West African coast",
    "source": [
      "Wikipedia · Atlantic slave trade",
      "https://en.wikipedia.org/wiki/Atlantic_slave_trade"
    ]
  },
  {
    "id": "humanity-dutch-east-india-company",
    "year": 1619,
    "date": "1619 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Southeast Asia",
    "names": "Dutch East India Company บริษัทวีโอซีสร้างบาตาเวีย บริษัทอินเดียตะวันออกของเนเธอร์แลนด์",
    "image": "humanity-dutch-east-india-company",
    "title": "The VOC builds Batavia",
    "summary": "Dutch company forces destroyed Jayakarta and established a fortified headquarters.",
    "place": "Batavia, Indonesia",
    "significance": [
      "The port concentrated military power and trade administration in Southeast Asia."
    ],
    "imageCaption": "AI illustration · Dutch trading operations at Batavia",
    "source": [
      "Wikipedia · Dutch East India Company",
      "https://en.wikipedia.org/wiki/Dutch_East_India_Company"
    ]
  },
  {
    "id": "humanity-thirty-years-war",
    "year": 1618,
    "date": "1618 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Thirty Years' War เหตุโยนคนออกหน้าต่างที่ปราก สงครามสามสิบปี",
    "image": "humanity-thirty-years-war",
    "title": "The Prague defenestration",
    "summary": "Protestant nobles threw royal officials from a castle window.",
    "place": "Prague, Czechia",
    "significance": [
      "The Bohemian revolt widened into the Thirty Years’ War."
    ],
    "imageCaption": "AI illustration · The crisis at Prague Castle in 1618",
    "source": [
      "Wikipedia · Thirty Years' War",
      "https://en.wikipedia.org/wiki/Thirty_Years%27_War"
    ]
  },
  {
    "id": "humanity-english-civil-war",
    "year": 1645,
    "date": "1645 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "English Civil War ฝ่ายรัฐสภาชนะที่เนสบี สงครามกลางเมืองอังกฤษ",
    "image": "humanity-english-civil-war",
    "title": "Parliament wins at Naseby",
    "summary": "The New Model Army broke the king’s main field army.",
    "place": "Naseby, England",
    "significance": [
      "Captured royal letters gave Parliament material for a public campaign."
    ],
    "imageCaption": "AI illustration · The battlefield at Naseby",
    "source": [
      "Wikipedia · English Civil War",
      "https://en.wikipedia.org/wiki/English_Civil_War"
    ]
  },
  {
    "id": "humanity-glorious-revolution",
    "year": 1688,
    "date": "1688 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Glorious Revolution วิลเลียมแห่งออเรนจ์ขึ้นฝั่งที่ทอร์เบย์ การปฏิวัติอันรุ่งโรจน์",
    "image": "humanity-glorious-revolution",
    "title": "William of Orange lands at Torbay",
    "summary": "A Dutch invasion fleet landed troops in southwest England.",
    "place": "Brixham, England",
    "significance": [
      "Defections left James II unable to retain power."
    ],
    "imageCaption": "AI illustration · William of Orange’s arrival at Torbay",
    "source": [
      "Wikipedia · Glorious Revolution",
      "https://en.wikipedia.org/wiki/Glorious_Revolution"
    ]
  },
  {
    "id": "humanity-american-revolution",
    "year": 1776,
    "date": "1776 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "American Revolution วอชิงตันจู่โจมกองทหารเทรนตัน การปฏิวัติอเมริกา",
    "image": "humanity-american-revolution",
    "title": "Washington surprises the Trenton garrison",
    "summary": "Continental troops crossed the Delaware and captured Hessian soldiers.",
    "place": "Trenton, USA",
    "significance": [
      "The victory restored confidence during a difficult winter for the revolution."
    ],
    "imageCaption": "AI illustration · Washington’s campaign at Trenton",
    "source": [
      "Wikipedia · American Revolution",
      "https://en.wikipedia.org/wiki/American_Revolution"
    ]
  },
  {
    "id": "humanity-french-revolution",
    "year": 1789,
    "date": "1789 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "French Revolution ชาวปารีสบุกคุกบัสตีย์ การปฏิวัติฝรั่งเศส",
    "image": "humanity-french-revolution",
    "title": "Parisians storm the Bastille",
    "summary": "A crowd searching for gunpowder took the royal fortress on 14 July.",
    "place": "Paris, France",
    "significance": [
      "Popular intervention changed the balance between the crown and the National Assembly."
    ],
    "imageCaption": "AI illustration · The storming of the Bastille in Paris",
    "source": [
      "Wikipedia · French Revolution",
      "https://en.wikipedia.org/wiki/French_Revolution"
    ]
  },
  {
    "id": "humanity-industrial-revolution",
    "year": 1771,
    "date": "1771 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Industrial Revolution อาร์กไรต์สร้างโรงปั่นฝ้ายพลังน้ำ การปฏิวัติอุตสาหกรรม",
    "image": "humanity-industrial-revolution",
    "title": "Arkwright builds a water-powered cotton mill",
    "summary": "Waterwheels drove spinning frames under one roof.",
    "place": "Cromford, England",
    "significance": [
      "Machine speed and shift schedules reorganized the working day."
    ],
    "imageCaption": "AI illustration · Water-powered cotton spinning at Cromford",
    "source": [
      "Wikipedia · Industrial Revolution",
      "https://en.wikipedia.org/wiki/Industrial_Revolution"
    ]
  },
  {
    "id": "humanity-steam-engine",
    "year": 1712,
    "date": "1712 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Steam engine นิวโคเมนสูบน้ำจากเหมือง เครื่องจักรไอน้ำ",
    "image": "humanity-steam-engine",
    "title": "Newcomen pumps water from a mine",
    "summary": "An atmospheric steam engine powered a pump near Dudley.",
    "place": "Dudley, England",
    "significance": [
      "Drainage allowed miners to work deeper coal seams."
    ],
    "imageCaption": "AI illustration · Newcomen’s steam engine at a mine",
    "source": [
      "Wikipedia · Steam engine",
      "https://en.wikipedia.org/wiki/Steam_engine"
    ]
  },
  {
    "id": "humanity-railway-transport",
    "year": 1830,
    "date": "1830 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Railway transport เปิดทางรถไฟลิเวอร์พูล–แมนเชสเตอร์ การขนส่งระบบราง",
    "image": "humanity-railway-transport",
    "title": "Liverpool and Manchester open their railway",
    "summary": "Steam locomotives connected a major port with an industrial city.",
    "place": "Liverpool, England",
    "significance": [
      "Scheduled passenger and freight services offered a model for later railways."
    ],
    "imageCaption": "AI illustration · The Liverpool and Manchester Railway",
    "source": [
      "Wikipedia · Railway transport",
      "https://en.wikipedia.org/wiki/Railway_transport"
    ]
  },
  {
    "id": "humanity-napoleonic-wars",
    "year": 1815,
    "date": "1815 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Napoleonic Wars นโปเลียนพ่ายที่วอเตอร์ลู สงครามนโปเลียน",
    "image": "humanity-napoleonic-wars",
    "title": "Napoleon is defeated at Waterloo",
    "summary": "Wellington’s allied army and Blücher’s Prussians defeated Napoleon near Brussels.",
    "place": "Waterloo, Belgium",
    "significance": [
      "The defeat ended Napoleon’s return to power and led to exile on Saint Helena."
    ],
    "imageCaption": "AI illustration · The Battle of Waterloo",
    "source": [
      "Wikipedia · Napoleonic Wars",
      "https://en.wikipedia.org/wiki/Napoleonic_Wars"
    ]
  },
  {
    "id": "humanity-american-civil-war",
    "year": 1863,
    "date": "1863 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "American Civil War ฝ่ายสหภาพรักษาเกตตีสเบิร์ก สงครามกลางเมืองอเมริกา",
    "image": "humanity-american-civil-war",
    "title": "Union forces hold Gettysburg",
    "summary": "Three days of fighting forced Robert E. Lee to retreat from Pennsylvania.",
    "place": "Gettysburg, USA",
    "significance": [
      "The Confederacy lost its chance to win a major victory on northern soil that summer."
    ],
    "imageCaption": "AI illustration · Union troops at Gettysburg",
    "source": [
      "Wikipedia · American Civil War",
      "https://en.wikipedia.org/wiki/American_Civil_War"
    ]
  },
  {
    "id": "humanity-world-war-i",
    "year": 1916,
    "date": "1916 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "World War I เริ่มยุทธการแวร์เดิง สงครามโลกครั้งที่หนึ่ง",
    "image": "humanity-world-war-i",
    "title": "The battle of Verdun begins",
    "summary": "German artillery opened a prolonged offensive against the French fortress zone.",
    "place": "Verdun, France",
    "significance": [
      "The struggle made the human cost of industrial attrition visible across Europe."
    ],
    "imageCaption": "AI illustration · The Western Front at Verdun",
    "source": [
      "Wikipedia · World War I",
      "https://en.wikipedia.org/wiki/World_War_I"
    ]
  },
  {
    "id": "humanity-russian-revolution",
    "year": 1917,
    "date": "1917 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Russian Revolution บอลเชวิคยึดพระราชวังฤดูหนาว การปฏิวัติรัสเซีย",
    "image": "humanity-russian-revolution",
    "title": "Bolsheviks take the Winter Palace",
    "summary": "Revolutionaries arrested ministers of the Provisional Government.",
    "place": "Petrograd, Russia",
    "significance": [
      "Power shifted to a new government promising peace and land reform."
    ],
    "imageCaption": "AI illustration · The Winter Palace during the Russian Revolution",
    "source": [
      "Wikipedia · Russian Revolution",
      "https://en.wikipedia.org/wiki/Russian_Revolution"
    ]
  },
  {
    "id": "humanity-treaty-of-versailles",
    "year": 1919,
    "date": "1919 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Treaty of Versailles ลงนามสนธิสัญญาแวร์ซาย สนธิสัญญาแวร์ซาย",
    "image": "humanity-treaty-of-versailles",
    "title": "The Treaty of Versailles is signed",
    "summary": "Germany and the Allied powers signed peace terms in the Hall of Mirrors.",
    "place": "Versailles, France",
    "significance": [
      "Borders, reparations and military restrictions shaped postwar politics."
    ],
    "imageCaption": "AI illustration · The signing of the Treaty of Versailles",
    "source": [
      "Wikipedia · Treaty of Versailles",
      "https://en.wikipedia.org/wiki/Treaty_of_Versailles"
    ]
  },
  {
    "id": "humanity-great-depression",
    "year": 1929,
    "date": "1929 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Great Depression ตลาดหุ้นวอลล์สตรีตพังทลาย ภาวะเศรษฐกิจตกต่ำครั้งใหญ่",
    "image": "humanity-great-depression",
    "title": "Wall Street suffers a market crash",
    "summary": "Panic selling accelerated in the final days of October.",
    "place": "Wall Street, New York",
    "significance": [
      "The crash damaged confidence as a deeper international depression unfolded."
    ],
    "imageCaption": "AI illustration · Wall Street during the crash of 1929",
    "source": [
      "Wikipedia · Great Depression",
      "https://en.wikipedia.org/wiki/Great_Depression"
    ]
  },
  {
    "id": "humanity-world-war-ii",
    "year": 1939,
    "date": "1939 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "World War II เยอรมนีบุกโปแลนด์ สงครามโลกครั้งที่สอง",
    "image": "humanity-world-war-ii",
    "title": "Germany invades Poland",
    "summary": "German forces attacked by land, sea and air on 1 September.",
    "place": "Westerplatte, Poland",
    "significance": [
      "Britain and France declared war two days later, widening the conflict in Europe."
    ],
    "imageCaption": "AI illustration · The invasion of Poland in September 1939",
    "source": [
      "Wikipedia · World War II",
      "https://en.wikipedia.org/wiki/World_War_II"
    ]
  },
  {
    "id": "humanity-the-holocaust",
    "year": 1945,
    "date": "1945 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "The Holocaust การปลดปล่อยเอาชวิทซ์ ฮอโลคอสต์",
    "image": "humanity-the-holocaust",
    "title": "Auschwitz is liberated",
    "summary": "Soviet soldiers found thousands of surviving prisoners in the Nazi camp complex.",
    "place": "Auschwitz, Poland",
    "significance": [
      "Survivor testimony and physical evidence documented mass murder during the Holocaust."
    ],
    "imageCaption": "AI illustration · Auschwitz-Birkenau in the winter of liberation",
    "source": [
      "Wikipedia · The Holocaust",
      "https://en.wikipedia.org/wiki/The_Holocaust"
    ]
  },
  {
    "id": "humanity-united-nations",
    "year": 1945,
    "date": "1945 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "United Nations ผู้แทนลงนามกฎบัตรสหประชาชาติ สหประชาชาติ",
    "image": "humanity-united-nations",
    "title": "Delegates sign the UN Charter",
    "summary": "Representatives of fifty countries signed the charter on 26 June.",
    "place": "San Francisco, USA",
    "significance": [
      "It established a framework for collective security and international cooperation."
    ],
    "imageCaption": "AI illustration · Delegates at the signing of the United Nations Charter",
    "source": [
      "Wikipedia · United Nations",
      "https://en.wikipedia.org/wiki/United_Nations"
    ]
  },
  {
    "id": "humanity-atomic-bombings-of-hiroshima-and-nagasaki",
    "year": 1945,
    "date": "1945 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Atomic bombings of Hiroshima and Nagasaki ระเบิดปรมาณูทำลายใจกลางฮิโรชิมะ การทิ้งระเบิดปรมาณูที่ฮิโรชิมะและนางาซากิ",
    "image": "humanity-atomic-bombings-of-hiroshima-and-nagasaki",
    "title": "An atomic bomb destroys central Hiroshima",
    "summary": "The United States dropped an atomic bomb on Hiroshima on 6 August.",
    "place": "Hiroshima, Japan",
    "significance": [
      "Survivors faced lasting effects of radiation as the world entered the nuclear age."
    ],
    "imageCaption": "AI illustration · The aftermath of the atomic bombing of Hiroshima",
    "source": [
      "Wikipedia · Atomic bombings of Hiroshima and Nagasaki",
      "https://en.wikipedia.org/wiki/Atomic_bombings_of_Hiroshima_and_Nagasaki"
    ]
  },
  {
    "id": "humanity-cold-war",
    "year": 1947,
    "date": "1947 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Cold War มาร์แชลเสนอแผนฟื้นฟูยุโรป สงครามเย็น",
    "image": "humanity-cold-war",
    "title": "Marshall proposes European recovery aid",
    "summary": "George Marshall called for coordinated reconstruction at Harvard University.",
    "place": "Cambridge, Massachusetts",
    "significance": [
      "American aid deepened ties among Western economies as Cold War divisions hardened."
    ],
    "imageCaption": "AI illustration · George Marshall’s speech on European recovery",
    "source": [
      "Wikipedia · Cold War",
      "https://en.wikipedia.org/wiki/Cold_War"
    ]
  },
  {
    "id": "humanity-berlin-wall",
    "year": 1989,
    "date": "1989 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Berlin Wall เปิดด่านกำแพงเบอร์ลิน กำแพงเบอร์ลิน",
    "image": "humanity-berlin-wall",
    "title": "Berlin Wall crossings open",
    "summary": "Crowds gathered at checkpoints after a confused announcement about travel rules.",
    "place": "Berlin, Germany",
    "significance": [
      "The opening reunited families and accelerated German reunification."
    ],
    "imageCaption": "AI illustration · The opening of the Berlin Wall crossings",
    "source": [
      "Wikipedia · Berlin Wall",
      "https://en.wikipedia.org/wiki/Berlin_Wall"
    ]
  },
  {
    "id": "humanity-korean-war",
    "year": 1953,
    "date": "1953 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Korean War ลงนามสงบศึกเกาหลี สงครามเกาหลี",
    "image": "humanity-korean-war",
    "title": "The Korean armistice is signed",
    "summary": "Military representatives agreed to cease fire and separate opposing forces.",
    "place": "Panmunjom, Korea",
    "significance": [
      "A demilitarized zone divided the peninsula without a final peace treaty."
    ],
    "imageCaption": "AI illustration · The signing of the Korean Armistice Agreement",
    "source": [
      "Wikipedia · Korean War",
      "https://en.wikipedia.org/wiki/Korean_War"
    ]
  },
  {
    "id": "humanity-vietnam-war",
    "year": 1975,
    "date": "1975 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Southeast Asia",
    "names": "Vietnam War ไซ่ง่อนแตก สงครามเวียดนาม",
    "image": "humanity-vietnam-war",
    "title": "The fall of Saigon",
    "summary": "North Vietnamese forces entered the presidential palace on 30 April.",
    "place": "Saigon, Vietnam",
    "significance": [
      "The war ended and formal reunification followed the next year."
    ],
    "imageCaption": "AI illustration · Saigon in April 1975",
    "source": [
      "Wikipedia · Vietnam War",
      "https://en.wikipedia.org/wiki/Vietnam_War"
    ]
  },
  {
    "id": "humanity-cuban-missile-crisis",
    "year": 1962,
    "date": "1962 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Cuban Missile Crisis วิกฤตการณ์ขีปนาวุธคิวบา วิกฤตการณ์ขีปนาวุธคิวบา",
    "image": "humanity-cuban-missile-crisis",
    "title": "The Cuban missile crisis",
    "summary": "Aerial photographs revealed Soviet missile installations in Cuba.",
    "place": "San Cristóbal, Cuba",
    "significance": [
      "Negotiations averted nuclear confrontation and encouraged direct crisis communication."
    ],
    "imageCaption": "AI illustration · The confrontation over missiles in Cuba",
    "source": [
      "Wikipedia · Cuban Missile Crisis",
      "https://en.wikipedia.org/wiki/Cuban_Missile_Crisis"
    ]
  },
  {
    "id": "humanity-space-race",
    "year": 1975,
    "date": "1975 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Space Race อะพอลโลและโซยุซเชื่อมต่อในวงโคจร การแข่งขันอวกาศ",
    "image": "humanity-space-race",
    "title": "Apollo and Soyuz dock in orbit",
    "summary": "American and Soviet crews opened a passage between spacecraft launched from separate continents.",
    "place": "Kennedy Space Center, USA",
    "significance": [
      "The joint mission tested international rescue and docking arrangements after years of rivalry."
    ],
    "imageCaption": "AI illustration · Apollo and Soyuz meeting in Earth orbit",
    "source": [
      "Wikipedia · Space Race",
      "https://en.wikipedia.org/wiki/Space_Race"
    ],
    "note": "The pin marks the American launch site. The docking took place in Earth orbit."
  },
  {
    "id": "humanity-apollo-11",
    "year": 1969,
    "date": "1969 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Oceania",
    "names": "Apollo 11 อะพอลโล 11 กลับจากดวงจันทร์ อะพอลโล 11",
    "image": "humanity-apollo-11",
    "title": "Apollo 11 returns from the Moon",
    "summary": "Columbia splashed down on 24 July with three astronauts and lunar samples.",
    "place": "North Pacific splashdown",
    "significance": [
      "The first crewed lunar landing now yielded rocks that laboratories on Earth could study."
    ],
    "imageCaption": "AI illustration · Apollo 11 returning to the Pacific Ocean",
    "source": [
      "Wikipedia · Apollo 11",
      "https://en.wikipedia.org/wiki/Apollo_11"
    ],
    "note": "The pin marks the recovery area in the North Pacific."
  },
  {
    "id": "humanity-international-space-station",
    "year": 1998,
    "date": "1998 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Central Asia",
    "names": "International Space Station ซาร์ยาเริ่มการประกอบสถานีอวกาศ สถานีอวกาศนานาชาติ",
    "image": "humanity-international-space-station",
    "title": "Zarya begins space station assembly",
    "summary": "A Proton rocket carried the first International Space Station module into orbit.",
    "place": "Baikonur, Kazakhstan",
    "significance": [
      "Zarya supplied power and control while crews added new sections."
    ],
    "imageCaption": "AI illustration · Launch of Zarya, the first module of the International Space Station",
    "source": [
      "Wikipedia · International Space Station",
      "https://en.wikipedia.org/wiki/International_Space_Station"
    ]
  },
  {
    "id": "humanity-internet",
    "year": 1987,
    "date": "1987 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Internet เอ็นเอสเอฟเน็ตเชื่อมศูนย์วิจัย อินเทอร์เน็ต",
    "image": "humanity-internet",
    "title": "Merit wins the NSFNET upgrade",
    "summary": "The National Science Foundation chose Michigan’s Merit Network to upgrade its academic backbone.",
    "place": "Ann Arbor, USA",
    "significance": [
      "Regional networks could share a national backbone."
    ],
    "imageCaption": "AI illustration · Computer networking during the NSFNET expansion",
    "source": [
      "Wikipedia · Internet",
      "https://en.wikipedia.org/wiki/Internet"
    ]
  },
  {
    "id": "humanity-world-wide-web",
    "year": 1990,
    "date": "1990 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "World Wide Web เว็บเซิร์ฟเวอร์แรกเริ่มทำงาน เวิลด์ไวด์เว็บ",
    "image": "humanity-world-wide-web",
    "title": "The first web server goes online",
    "summary": "Tim Berners-Lee ran a browser and server on a NeXT computer at CERN.",
    "place": "CERN, Switzerland",
    "significance": [
      "Working software made linked documents accessible over a network."
    ],
    "imageCaption": "AI illustration · The first web server at CERN",
    "source": [
      "Wikipedia · World Wide Web",
      "https://en.wikipedia.org/wiki/World_Wide_Web"
    ]
  },
  {
    "id": "humanity-personal-computer",
    "year": 1977,
    "date": "1977 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Personal computer คอมโมดอร์เปิดตัวเพ็ต คอมพิวเตอร์ส่วนบุคคล",
    "image": "humanity-personal-computer",
    "title": "Commodore shows the PET",
    "summary": "The prototype combined a keyboard, screen and cassette storage in a single computer.",
    "place": "Las Vegas, USA",
    "significance": [
      "Buyers could use a complete machine without assembling a kit."
    ],
    "imageCaption": "AI illustration · The Commodore PET personal computer",
    "source": [
      "Wikipedia · Personal computer",
      "https://en.wikipedia.org/wiki/Personal_computer"
    ]
  },
  {
    "id": "humanity-smartphone",
    "year": 2008,
    "date": "2008 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Smartphone เปิดตัวโทรศัพท์แอนดรอยด์รุ่นแรก สมาร์ทโฟน",
    "image": "humanity-smartphone",
    "title": "The first Android phone is unveiled",
    "summary": "T-Mobile introduced the G1 with a touchscreen and sliding keyboard.",
    "place": "New York, USA",
    "significance": [
      "Android offered a software platform that multiple handset makers could adopt."
    ],
    "imageCaption": "AI illustration · The first commercial Android smartphone",
    "source": [
      "Wikipedia · Smartphone",
      "https://en.wikipedia.org/wiki/Smartphone"
    ]
  },
  {
    "id": "humanity-artificial-intelligence",
    "year": 1966,
    "date": "1966 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "Artificial intelligence เอลิซาจำลองบทสนทนา ปัญญาประดิษฐ์",
    "image": "humanity-artificial-intelligence",
    "title": "ELIZA simulates conversation",
    "summary": "Joseph Weizenbaum described a program that transformed typed phrases into replies.",
    "place": "MIT, Cambridge, USA",
    "significance": [
      "Users’ reactions raised questions about why people attribute understanding to machines."
    ],
    "imageCaption": "AI illustration · Conversing with ELIZA at a computer terminal",
    "source": [
      "Wikipedia · Artificial intelligence",
      "https://en.wikipedia.org/wiki/Artificial_intelligence"
    ]
  },
  {
    "id": "humanity-human-genome-project",
    "year": 2001,
    "date": "2001 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Human Genome Project นักวิจัยเผยแพร่ร่างจีโนมมนุษย์ โครงการจีโนมมนุษย์",
    "image": "humanity-human-genome-project",
    "title": "Researchers publish a draft human genome",
    "summary": "An international consortium published its initial analysis of the human DNA sequence.",
    "place": "Hinxton, England",
    "significance": [
      "A public reference let researchers compare findings across laboratories."
    ],
    "imageCaption": "AI illustration · Researchers studying the human genome",
    "source": [
      "Wikipedia · Human Genome Project",
      "https://en.wikipedia.org/wiki/Human_Genome_Project"
    ]
  },
  {
    "id": "humanity-dolly-sheep",
    "year": 1996,
    "date": "1996 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Dolly (sheep) กำเนิดแกะดอลลี ดอลลี (แกะ)",
    "image": "humanity-dolly-sheep",
    "title": "Dolly the sheep is born",
    "summary": "Dolly was the first mammal cloned from an adult body cell.",
    "place": "Roslin, Scotland",
    "significance": [
      "Her birth changed how scientists understood specialization in adult cells."
    ],
    "imageCaption": "AI illustration · Dolly the sheep at the Roslin Institute",
    "source": [
      "Wikipedia · Dolly (sheep)",
      "https://en.wikipedia.org/wiki/Dolly_(sheep)"
    ]
  },
  {
    "id": "humanity-world-population",
    "year": 2022,
    "date": "2022 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "North America",
    "names": "World population ประชากรโลกแตะแปดพันล้านคน ประชากรโลก",
    "image": "humanity-world-population",
    "title": "World population reaches eight billion",
    "summary": "The UN designated 15 November as the estimated date for this demographic milestone.",
    "place": "UN Headquarters, New York",
    "significance": [
      "The estimate reflects longer lives and sharply different growth rates across regions."
    ],
    "imageCaption": "AI illustration · A city crowd as global population reaches eight billion",
    "source": [
      "United Nations · Day of Eight Billion",
      "https://www.un.org/en/dayof8billion"
    ],
    "note": "The pin marks UN headquarters. This estimate applies to the entire planet."
  },
  {
    "id": "humanity-confucianism",
    "year": -478,
    "date": "c. 478 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "East Asia",
    "names": "Confucianism ตั้งศาลขงจื๊อที่ชวีฟู่ ลัทธิขงจื๊อ",
    "image": "humanity-confucianism",
    "title": "A shrine honors Confucius in Qufu",
    "summary": "Tradition dates the conversion of Confucius’s home into a memorial shrine to the year after his death.",
    "place": "Qufu, China",
    "significance": [
      "Rituals at his hometown helped sustain a community around his teachings."
    ],
    "imageCaption": "AI illustration · A shrine to Confucius at Qufu",
    "source": [
      "Wikipedia · Confucianism",
      "https://en.wikipedia.org/wiki/Confucianism"
    ]
  },
  {
    "id": "humanity-buddhism",
    "year": -380,
    "date": "c. 380 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "South Asia",
    "names": "Buddhism สงฆ์ถกพระวินัยที่ไวศาลี ศาสนาพุทธ",
    "image": "humanity-buddhism",
    "title": "Monks debate discipline at Vaishali",
    "summary": "Buddhist accounts describe a second council over disputed monastic practices, including acceptance of money.",
    "place": "Vaishali, India",
    "significance": [
      "Different accounts preserve debates about how communities should interpret common rules."
    ],
    "imageCaption": "AI illustration · Buddhist monks discussing monastic discipline at Vaishali",
    "source": [
      "Wikipedia · Buddhism",
      "https://en.wikipedia.org/wiki/Buddhism"
    ],
    "note": "The council’s date depends on the chronology used for the Buddha’s death."
  },
  {
    "id": "humanity-plato",
    "year": -375,
    "date": "c. 375 BCE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Plato เพลโตสำรวจความยุติธรรมในอุตมรัฐ เพลโต",
    "image": "humanity-plato",
    "title": "Plato explores justice in the Republic",
    "summary": "A dialogue about justice moves between the character of a person and the organization of a city.",
    "place": "Athens, Greece",
    "significance": [
      "The imagined city made education and political authority subjects of philosophical inquiry."
    ],
    "imageCaption": "AI illustration · Plato and the question of justice",
    "source": [
      "Wikipedia · Plato",
      "https://en.wikipedia.org/wiki/Plato"
    ]
  },
  {
    "id": "humanity-assassination-of-archduke-franz-ferdinand",
    "year": 1914,
    "date": "1914 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Assassination of Archduke Franz Ferdinand การลอบปลงพระชนม์ที่ซาราเยโว การลอบปลงพระชนม์อาร์ชดยุกฟรันทซ์ แฟร์ดีนันท์",
    "image": "humanity-assassination-of-archduke-franz-ferdinand",
    "title": "Assassination in Sarajevo",
    "summary": "Gavrilo Princip shot Archduke Franz Ferdinand and Sophie on 28 June.",
    "place": "Sarajevo, Bosnia and Herzegovina",
    "significance": [
      "Decisions by European governments during the July Crisis turned the assassination into a wider war."
    ],
    "imageCaption": "AI illustration · A Sarajevo street before the assassination in 1914",
    "source": [
      "Wikipedia · Assassination of Archduke Franz Ferdinand",
      "https://en.wikipedia.org/wiki/Assassination_of_Archduke_Franz_Ferdinand"
    ]
  },
  {
    "id": "humanity-normandy-landings",
    "year": 1944,
    "date": "1944 CE",
    "group": "civilizations",
    "topic": "humanity",
    "lane": "connections",
    "region": "Europe",
    "names": "Normandy landings ฝ่ายสัมพันธมิตรยกพลขึ้นบกที่นอร์ม็องดี การยกพลขึ้นบกที่นอร์ม็องดี",
    "image": "humanity-normandy-landings",
    "title": "Allied forces land in Normandy",
    "summary": "Airborne troops and seaborne forces attacked German defenses on 6 June.",
    "place": "Normandy, France",
    "significance": [
      "The beachheads supported the liberation of France and a sustained offensive in western Europe."
    ],
    "imageCaption": "AI illustration · Allied troops landing on the Normandy coast",
    "source": [
      "Wikipedia · Normandy landings",
      "https://en.wikipedia.org/wiki/Normandy_landings"
    ]
  }
];

export const humanityThaiEvents = {
  ...additionalHumanityThaiEvents,
  ...ancientLifeThaiEvents,
  ...dinosaurThaiEvents,
  "humanity-sahelanthropus": {
    "title": "ซาเฮแลนโทรปัสในแอฟริกากลาง",
    "summary": "กะโหลกจากชาดมีเขี้ยวเล็กและช่องต่อกระดูกสันหลังค่อนไปด้านหน้า",
    "place": "ทอรอสเมนัลลา ชาด",
    "significance": [
      "ตำแหน่งบนสายวิวัฒนาการใกล้จุดแยกมนุษย์กับชิมแปนซียังเป็นข้อถกเถียง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ลักษณะที่เป็นไปได้ของซาเฮแลนโทรปัสในแอฟริกากลาง",
    "source": [
      "Smithsonian · Sahelanthropus",
      "https://humanorigins.si.edu/evidence/human-fossils/species/sahelanthropus-tchadensis"
    ]
  },
  "humanity-ardipithecus": {
    "title": "อาร์ดีทั้งเดินและปีนป่าย",
    "summary": "อาร์ดิพิเทคัส รามิดัสมีนิ้วหัวแม่เท้าสำหรับยึดเกาะและเชิงกรานที่เอื้อต่อการเดินตัวตรง",
    "place": "อารามิส เอธิโอเปีย",
    "significance": [
      "การเดินสองขาเกิดร่วมกับการใช้ชีวิตบนต้นไม้ได้"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · อาร์ดิพิเทคัสในป่าโปร่งแอฟริกาตะวันออก",
    "source": [
      "Wikipedia · Ardipithecus",
      "https://en.wikipedia.org/wiki/Ardipithecus"
    ]
  },
  "humanity-australopithecus-afarensis": {
    "title": "ลูซีเดินตัวตรง",
    "summary": "แนวกระดูกต้นขาของลูซีทำให้เข่าอยู่ใต้ลำตัว",
    "place": "ฮาดาร์ เอธิโอเปีย",
    "significance": [
      "การเดินตัวตรงเป็นประจำเกิดก่อนสมองจะขยายใหญ่ในมนุษย์รุ่นหลัง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · โครงกระดูกจำลองของออสตราโลพิเทคัส อะฟาเรนซิส ในท่าเดินตัวตรง",
    "source": [
      "Wikipedia · Australopithecus afarensis",
      "https://en.wikipedia.org/wiki/Australopithecus_afarensis"
    ]
  },
  "humanity-lomekwi": {
    "title": "การกะเทาะหินที่โลเมกวี",
    "summary": "พบแกนหินขนาดใหญ่และสะเก็ดหินทางตะวันตกของทะเลสาบเทอร์คานา",
    "place": "โลเมกวี เคนยา",
    "significance": [
      "เครื่องมือเก่ากว่าฟอสซิลสกุลโฮโมที่ยอมรับกันทั่วไป ยังไม่รู้แน่ว่าใครทำขึ้น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การกะเทาะเครื่องมือหินที่โลเมกวี",
    "source": [
      "Nature · Lomekwi 3",
      "https://www.nature.com/articles/nature14464"
    ]
  },
  "humanity-homo-habilis": {
    "title": "โฮโมแฮบิลิสที่โอลดูไว",
    "summary": "กระดูกขากรรไกรและมือจากหุบผาเป็นหลักฐานในการจำแนกโฮโมแฮบิลิส",
    "place": "โอลดูไว แทนซาเนีย",
    "significance": [
      "มนุษย์โบราณหลายสายพันธุ์อาศัยในแอฟริกาตะวันออกยุคเริ่มใช้เครื่องมือหิน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · โฮโม ฮาบิลิส ในหุบเขาโอลดูไว",
    "source": [
      "Wikipedia · Homo habilis",
      "https://en.wikipedia.org/wiki/Homo_habilis"
    ]
  },
  "humanity-homo-erectus": {
    "title": "มนุษย์สกุลโฮโมเข้าสู่ยูเรเชีย",
    "summary": "เครื่องมือหินและฟอสซิลบ่งชี้การอยู่อาศัยในคอเคซัสยุคต้น",
    "place": "ดมานิซี จอร์เจีย",
    "significance": [
      "หลักฐานที่ดมานิซีชี้ว่ามนุษย์สมองค่อนข้างเล็กเดินทางไกลจากแอฟริกาได้"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · มนุษย์สกุลโฮโมยุคแรกในคอเคซัส",
    "source": [
      "Smithsonian · Homo erectus",
      "https://humanorigins.si.edu/evidence/human-fossils/species/homo-erectus"
    ]
  },
  "humanity-control-of-fire-by-early-humans": {
    "title": "ร่องรอยไฟในถ้ำวันเดอร์เวิร์ก",
    "summary": "พบเถ้าพืชขนาดจิ๋วและกระดูกไหม้ลึกเข้าไปในถ้ำ",
    "place": "ถ้ำวันเดอร์เวิร์ก แอฟริกาใต้",
    "significance": [
      "หลักฐานสนับสนุนการใช้ไฟ แต่ยังบอกไม่ได้ว่าคนจุดไฟเองเป็นหรือไม่"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · มนุษย์ยุคแรกล้อมกองไฟในถ้ำวันเดอร์เวิร์ก",
    "source": [
      "Wikipedia · Control of fire by early humans",
      "https://en.wikipedia.org/wiki/Control_of_fire_by_early_humans"
    ]
  },
  "humanity-neanderthal": {
    "title": "นีแอนเดอร์ทัลแต่งกรงเล็บนกอินทรี",
    "summary": "กรงเล็บนกอินทรีแปดชิ้นที่คราปินามีรอยตัดหรือรอยสึก",
    "place": "คราปินา โครเอเชีย",
    "significance": [
      "อาจมีการทำเครื่องประดับก่อนมนุษย์ปัจจุบันเข้ามาในภูมิภาคนี้นานมาก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · นีแอนเดอร์ทัลดัดแปลงกรงเล็บนกอินทรี",
    "source": [
      "Wikipedia · Neanderthal",
      "https://en.wikipedia.org/wiki/Neanderthal"
    ]
  },
  "humanity-denisovan": {
    "title": "เดนิโซวันบนที่ราบสูงทิเบต",
    "summary": "โปรตีนในขากรรไกรเชื่อมโยงฟอสซิลเซี่ยเหอกับเดนิโซวัน",
    "place": "ถ้ำไป๋สือหยา จีน",
    "significance": [
      "มนุษย์โบราณอยู่ในพื้นที่สูงก่อนการตั้งถิ่นฐานสมัยหลังมาก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ชุมชนเดนิโซวันบนที่ราบสูงทิเบตตามข้อสันนิษฐาน",
    "source": [
      "Wikipedia · Denisovan",
      "https://en.wikipedia.org/wiki/Denisovan"
    ]
  },
  "humanity-early-modern-human": {
    "title": "โฮโมเซเปียนส์ยุคต้นในโมร็อกโก",
    "summary": "ฟอสซิลมีใบหน้าคล้ายคนปัจจุบันแต่กะโหลกส่วนหุ้มสมองยังยาว",
    "place": "เจเบลอีร์ฮูด โมร็อกโก",
    "significance": [
      "ลักษณะทางกายวิภาคของมนุษย์ปัจจุบันพัฒนาด้วยอัตราต่างกัน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · โฮโม เซเปียนส์ยุคแรกในแอฟริกาเหนือ",
    "source": [
      "Wikipedia · Early modern human",
      "https://en.wikipedia.org/wiki/Early_modern_human"
    ]
  },
  "humanity-recent-african-origin-of-modern-humans": {
    "title": "การกระจายตัวครั้งใหญ่จากแอฟริกา",
    "summary": "หลักฐานพันธุกรรมสืบเชื้อสายคนส่วนใหญ่นอกแอฟริกาไปถึงการขยายถิ่นราว 70,000–50,000 ปีก่อน",
    "place": "ภูมิภาคทะเลแดง",
    "significance": [
      "มีการเดินทางก่อนหน้านั้นด้วย จุดข้ามที่แน่นอนยังไม่ชัดเจน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · กลุ่มคนเดินทางตามเส้นทางหนึ่งที่อาจใช้ในการอพยพออกจากแอฟริกา",
    "source": [
      "Wikipedia · Recent African origin of modern humans",
      "https://en.wikipedia.org/wiki/Recent_African_origin_of_modern_humans"
    ]
  },
  "humanity-early-human-migrations": {
    "title": "มนุษย์ตั้งถิ่นฐานในซาฮูล",
    "summary": "มนุษย์มาถึงแผ่นดินที่เชื่อมออสเตรเลียกับนิวกินีอย่างน้อยราวห้าหมื่นปีก่อน",
    "place": "อาร์เนมแลนด์ ออสเตรเลีย",
    "significance": [
      "แม้ระดับทะเลต่ำลง การเดินทางก็ยังต้องข้ามน้ำ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ผู้คนเดินทางถึงผืนทวีปซาฮูลในอดีต",
    "source": [
      "Wikipedia · Early human migrations",
      "https://en.wikipedia.org/wiki/Early_human_migrations"
    ]
  },
  "humanity-paleolithic": {
    "title": "ภาพสัตว์บนผนังถ้ำบอร์เนียว",
    "summary": "ชั้นแร่ทับภาพสัตว์สีแดงช่วยกำหนดอายุขั้นต่ำราวสี่หมื่นปี",
    "place": "กาลีมันตันตะวันออก อินโดนีเซีย",
    "significance": [
      "เอเชียตะวันออกเฉียงใต้มีศิลปะรูปเหมือนมาตั้งแต่ยุคต้น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การวาดรูปสัตว์ในถ้ำบนเกาะบอร์เนียว",
    "source": [
      "Wikipedia · Paleolithic",
      "https://en.wikipedia.org/wiki/Paleolithic"
    ]
  },
  "humanity-upper-paleolithic": {
    "title": "มนุษย์สิงโตงาช้าง",
    "summary": "ช่างแกะงาแมมมอธเป็นร่างมนุษย์ที่มีหัวสิงโต",
    "place": "โฮเลินชไตน์ชตาเดิล เยอรมนี",
    "significance": [
      "รูปสลักเก็บภาพสิ่งมีชีวิตจากจินตนาการที่ไม่มีให้เห็นในธรรมชาติ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · รูปสลักมนุษย์สิงโตจากงาแมมมอธ",
    "source": [
      "Wikipedia · Upper Paleolithic",
      "https://en.wikipedia.org/wiki/Upper_Paleolithic"
    ]
  },
  "humanity-cave-painting": {
    "title": "ฝูงสัตว์บนผนังถ้ำโชเว",
    "summary": "ศิลปินใช้ถ่านและส่วนโค้งของหินวาดสิงโตกับแรด",
    "place": "ถ้ำโชเว ฝรั่งเศส",
    "significance": [
      "เส้นที่เหลื่อมกันสร้างความรู้สึกว่าสัตว์กำลังเคลื่อนไหว"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ภาพสัตว์บนผนังถ้ำโชเวต์",
    "source": [
      "Wikipedia · Cave painting",
      "https://en.wikipedia.org/wiki/Cave_painting"
    ]
  },
  "humanity-peopling-of-the-americas": {
    "title": "รอยเท้าริมทะเลสาบยุคน้ำแข็ง",
    "summary": "พบรอยเท้าคนในตะกอนอายุราว 23,000–21,000 ปี",
    "place": "ไวต์แซนส์ นิวเม็กซิโก",
    "significance": [
      "อายุรอยเท้าบ่งชี้ว่ามีคนอยู่ใต้แนวธารน้ำแข็งอเมริกาเหนือก่อนสิ้นช่วงน้ำแข็งแผ่กว้างที่สุด"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · รอยเท้ามนุษย์ริมทะเลสาบยุคน้ำแข็งที่ไวต์แซนส์",
    "source": [
      "National Park Service · White Sands",
      "https://www.nps.gov/whsa/learn/nature/fossilized-footprints.htm"
    ]
  },
  "humanity-beringia": {
    "title": "เบริงเจียเชื่อมสองทวีป",
    "summary": "น้ำทะเลที่ลดระดับเผยที่ราบกว้างเชื่อมไซบีเรียกับอลาสกา",
    "place": "ช่องแคบเบริง",
    "significance": [
      "ภูมิประเทศเอื้อต่อการเดินทางข้ามทวีป การตั้งถิ่นฐานในอเมริกาไม่อาจอธิบายด้วยวันข้ามเพียงครั้งเดียว"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ภูมิประเทศเบริงเจียในยุคน้ำแข็ง",
    "source": [
      "Wikipedia · Beringia",
      "https://en.wikipedia.org/wiki/Beringia"
    ]
  },
  "humanity-neolithic-revolution": {
    "title": "เริ่มเพาะปลูกธัญพืชป่า",
    "summary": "ชุมชนที่ดูแลธัญพืชป่าเริ่มเปลี่ยนโอกาสขยายพันธุ์ของพืชแต่ละต้น",
    "place": "ลุ่มยูเฟรทีสตอนกลาง ซีเรีย",
    "significance": [
      "เกษตรกรรมค่อย ๆ เกิดควบคู่กับการเก็บของป่าและล่าสัตว์"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเพาะปลูกธัญพืชยุคแรกในดินแดนพระจันทร์เสี้ยวอันอุดมสมบูรณ์",
    "source": [
      "Wikipedia · Neolithic Revolution",
      "https://en.wikipedia.org/wiki/Neolithic_Revolution"
    ]
  },
  "humanity-gobekli-tepe": {
    "title": "ชุมชนตั้งเสาหินสลัก",
    "summary": "ผู้คนตั้งแท่งหินรูปตัวทีขนาดมหึมาเป็นวง",
    "place": "เกอเบกลีเทเป ตุรกี",
    "significance": [
      "ผู้คนร่วมงานก่อสร้างขนาดใหญ่ขณะยังพึ่งอาหารจากธรรมชาติ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เสาหินแกะสลักที่เกอเบกลีเทเป",
    "source": [
      "Wikipedia · Göbekli Tepe",
      "https://en.wikipedia.org/wiki/G%C3%B6bekli_Tepe"
    ]
  },
  "humanity-jericho": {
    "title": "ชาวเจริโคสร้างหอหิน",
    "summary": "บันไดภายในขึ้นสู่ยอดหอหินริมกำแพงชุมชน",
    "place": "เทลล์เอสสุลต่าน เจริโค",
    "significance": [
      "หอสะท้อนการระดมแรงงานแม้ยังไม่รู้หน้าที่แน่ชัด"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · หอคอยหินในชุมชนโบราณที่เจริโค",
    "source": [
      "Wikipedia · Jericho",
      "https://en.wikipedia.org/wiki/Jericho"
    ]
  },
  "humanity-neolithic": {
    "title": "ชาวบ้านเริ่มจัดการฝูงแกะ",
    "summary": "มูลสัตว์และแบบแผนการชำแหละบ่งชี้ว่าชาวบ้านเก็บสัตว์ไว้ใกล้บ้าน",
    "place": "อาชึคลึเฮอยึก ตุรกี",
    "significance": [
      "การเลี้ยงฝูงสัตว์เปลี่ยนวิธีจัดหาเนื้อข้ามฤดูกาล"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การดูแลฝูงแกะในชุมชนยุคแรก",
    "source": [
      "Wikipedia · Neolithic",
      "https://en.wikipedia.org/wiki/Neolithic"
    ]
  },
  "humanity-catalhoyuk": {
    "title": "ชุมชนที่เข้าบ้านทางหลังคา",
    "summary": "ผู้คนสร้างบ้านอิฐดินชิดกันและปีนผ่านช่องหลังคาลงมา",
    "place": "ชาทัลเฮอยึค ตุรกี",
    "significance": [
      "หลังคาทำหน้าที่แทนถนนในชุมชนหนาแน่น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ทางเข้าบ้านจากหลังคาที่ชาตาลเฮอยึก",
    "source": [
      "Wikipedia · Çatalhöyük",
      "https://en.wikipedia.org/wiki/%C3%87atalh%C3%B6y%C3%BCk"
    ]
  },
  "humanity-rice": {
    "title": "การปลูกข้าวขยายในลุ่มแยงซี",
    "summary": "ซากข้าวบันทึกการเปลี่ยนจากเก็บเกี่ยวตามธรรมชาติสู่เพาะปลูกในพื้นที่ชุ่มน้ำ",
    "place": "ลุ่มแยงซีตอนล่าง จีน",
    "significance": [
      "ชาวนาค่อย ๆ คัดต้นที่เมล็ดสุกแล้วร่วงยาก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การปลูกข้าวในลุ่มแม่น้ำแยงซี",
    "source": [
      "Wikipedia · Rice",
      "https://en.wikipedia.org/wiki/Rice"
    ]
  },
  "humanity-maize": {
    "title": "จุดเริ่มต้นข้าวโพดในเม็กซิโก",
    "summary": "แป้งติดเครื่องบดเป็นหลักฐานการแปรรูปข้าวโพดยุคต้นในหุบเขาบัลซัส",
    "place": "ลุ่มน้ำบัลซัส เม็กซิโก",
    "significance": [
      "การคัดพันธุ์เปลี่ยนหญ้าเทโอซินเตเป็นพืชอาหารที่แพร่ทั่วอเมริกา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเพาะปลูกข้าวโพดยุคแรกในเม็กซิโก",
    "source": [
      "Wikipedia · Maize",
      "https://en.wikipedia.org/wiki/Maize"
    ]
  },
  "humanity-history-of-agriculture": {
    "title": "เกษตรกรบนที่สูงปรับพื้นที่ชุ่มน้ำ",
    "summary": "ชาวกุกพูนดินเป็นโคกเพื่อปลูกพืชในดินชื้นบนที่สูง",
    "place": "บึงกุก ปาปัวนิวกินี",
    "significance": [
      "นิวกินีเป็นหลักฐานการเกิดเกษตรกรรมอย่างเป็นอิสระอีกแห่ง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเพาะปลูกในพื้นที่ชุ่มน้ำบนที่สูงของนิวกินี",
    "source": [
      "Wikipedia · History of agriculture",
      "https://en.wikipedia.org/wiki/History_of_agriculture"
    ]
  },
  "humanity-sumer": {
    "title": "อูรุกขยายรอบกลุ่มอาคารใหญ่",
    "summary": "ช่างใช้อิฐขนาดมาตรฐานและประดับผนังด้วยกรวยดินเผาหลากสี",
    "place": "อูรุก อิรัก",
    "significance": [
      "แบบที่ใช้ซ้ำเผยการประสานงานในโครงการก่อสร้างใหญ่"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ทิวทัศน์เมืองอูรุก",
    "source": [
      "Wikipedia · Sumer",
      "https://en.wikipedia.org/wiki/Sumer"
    ]
  },
  "humanity-egyptian-hieroglyphs": {
    "title": "ป้ายจารึกที่อบีดอส",
    "summary": "ป้ายเล็กเจาะรูในสุสานยูเจมีสัญลักษณ์เกี่ยวกับสินค้าและสถานที่",
    "place": "อบีดอส อียิปต์",
    "significance": [
      "อักษรอียิปต์ยุคต้นช่วยจัดการสิ่งของส่งเข้าสุสานชนชั้นนำ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ป้ายจารึกที่อไบดอสในอียิปต์โบราณ",
    "source": [
      "Wikipedia · Egyptian hieroglyphs",
      "https://en.wikipedia.org/wiki/Egyptian_hieroglyphs"
    ]
  },
  "humanity-cuneiform": {
    "title": "เสมียนคัดรายการคำศัพท์",
    "summary": "แผ่นดินเหนียวจากฟาราจัดอาชีพ สิ่งของ และคำอื่นเป็นรายการ",
    "place": "ชูรุปปัก อิรัก",
    "significance": [
      "การคัดรายการช่วยถ่ายทอดอักษรลิ่มสู่เสมียนรุ่นใหม่"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · อาลักษณ์จารลงบนแผ่นดินเหนียว",
    "source": [
      "Wikipedia · Cuneiform",
      "https://en.wikipedia.org/wiki/Cuneiform"
    ]
  },
  "humanity-ancient-egypt": {
    "title": "กลุ่มพีระมิดเมนคาอูเร",
    "summary": "ช่างกรุฐานพีระมิดหลักที่เล็กที่สุดในกิซาด้วยแกรนิต",
    "place": "กิซา อียิปต์",
    "significance": [
      "การขนหินจากอัสวานเชื่อมเหมืองห่างไกลกับงานก่อสร้างหลวง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · กลุ่มพีระมิดเมนคาอูเรที่กีซา",
    "source": [
      "Wikipedia · Ancient Egypt",
      "https://en.wikipedia.org/wiki/Ancient_Egypt"
    ]
  },
  "humanity-indus-valley-civilisation": {
    "title": "สระใหญ่โมเฮนโจดาโร",
    "summary": "ช่างใช้ยางมะตอยกันน้ำซึมในสระอิฐและทำบันไดทั้งสองด้าน",
    "place": "โมเฮนโจดาโร ปากีสถาน",
    "significance": [
      "สระแสดงวิศวกรรมน้ำของชุมชนแม้ยังถกเถียงกันเรื่องการใช้งาน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · สระน้ำใหญ่แห่งโมเฮนโจดาโร",
    "source": [
      "Wikipedia · Indus Valley Civilisation",
      "https://en.wikipedia.org/wiki/Indus_Valley_Civilisation"
    ]
  },
  "humanity-shang-dynasty": {
    "title": "สุสานฟู่ห่าวกับอาวุธสำริด",
    "summary": "ขวานและภาชนะจารึกถูกฝังร่วมกับฟู่ห่าว สตรีในราชสำนักซาง",
    "place": "อันหยาง จีน",
    "significance": [
      "ข้อความบนกระดูกเสี่ยงทายเชื่อมเครื่องฝังศพกับสตรีผู้บัญชาทัพ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เครื่องสำริดที่เกี่ยวข้องกับฟู่ห่าว",
    "source": [
      "Wikipedia · Shang dynasty",
      "https://en.wikipedia.org/wiki/Shang_dynasty"
    ]
  },
  "humanity-late-bronze-age-collapse": {
    "title": "จดหมายเหตุอูการิตสิ้นสุดลง",
    "summary": "ไฟทำลายเมืองท่าซึ่งมีจดหมายเล่าถึงภัยและการขอความช่วยเหลือ",
    "place": "อูการิต ซีเรีย",
    "significance": [
      "ความสูญเสียนี้เป็นส่วนหนึ่งของการพังทลายของเครือข่ายค้ายุคสำริด"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · คลังเอกสารในพระราชวังอูการิต",
    "source": [
      "Wikipedia · Late Bronze Age collapse",
      "https://en.wikipedia.org/wiki/Late_Bronze_Age_collapse"
    ]
  },
  "humanity-iron-age": {
    "title": "เครื่องเหล็กในหลุมศพแถบแอลป์",
    "summary": "หลุมศพใกล้เหมืองเกลือพบอาวุธเหล็กร่วมกับของสำริด",
    "place": "ฮัลล์ชตัทท์ ออสเตรีย",
    "significance": [
      "โลหะทั้งสองใช้ร่วมกันขณะเทคนิคใหม่แพร่ในยุโรปกลาง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · วัตถุเหล็กที่แหล่งฝังศพฮัลล์ชตัทท์",
    "source": [
      "Wikipedia · Iron Age",
      "https://en.wikipedia.org/wiki/Iron_Age"
    ]
  },
  "humanity-mesopotamia": {
    "title": "อิฐเคลือบประดับประตูบาบิโลน",
    "summary": "อิฐสีน้ำเงินรูปวัวและมังกรเรียงตามประตูอิชตาร์",
    "place": "บาบิโลน อิรัก",
    "significance": [
      "ผู้ผ่านเส้นทางพิธีพบสัญลักษณ์การคุ้มครองของเทพเจ้า"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ประตูอิฐเคลือบแห่งบาบิโลน",
    "source": [
      "Wikipedia · Mesopotamia",
      "https://en.wikipedia.org/wiki/Mesopotamia"
    ]
  },
  "humanity-achaemenid-empire": {
    "title": "ดาริอัสจารึกสิทธิครองอำนาจหลายภาษา",
    "summary": "กษัตริย์เล่าการขึ้นสู่อำนาจเป็นภาษาเปอร์เซียโบราณ เอลาไมต์ และบาบิโลนบนหน้าผา",
    "place": "เบฮิสตุน อิหร่าน",
    "significance": [
      "ข้อความคู่ขนานช่วยนักวิชาการรุ่นหลังถอดอักษรลิ่ม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ภาพสลักผาหินของกษัตริย์ที่เบฮิสตุน",
    "source": [
      "Wikipedia · Achaemenid Empire",
      "https://en.wikipedia.org/wiki/Achaemenid_Empire"
    ]
  },
  "humanity-peloponnesian-war": {
    "title": "เอเธนส์ส่งทัพบุกซิซิลี",
    "summary": "กองเรือเอเธนส์ข้ามทะเลไปท้าทายซีราคิวส์",
    "place": "ซีราคิวส์ ซิซิลี",
    "significance": [
      "การสูญเสียเรือและลูกเรือสองปีต่อมาบั่นทอนกำลังเอเธนส์ในการสู้กับสปาร์ตา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · กองเรือเอเธนส์มุ่งหน้าสู่ซิซิลี",
    "source": [
      "Wikipedia · Peloponnesian War",
      "https://en.wikipedia.org/wiki/Peloponnesian_War"
    ]
  },
  "humanity-maurya-empire": {
    "title": "อโศกส่งสารถึงข้าราชการแคว้นกลิงคะ",
    "summary": "ศิลาจารึกกำชับผู้ปกครองให้ยับยั้งชั่งใจในการลงโทษ",
    "place": "เธาลี อินเดีย",
    "significance": [
      "จารึกแสดงการส่งต่อหลักปกครองเมารยะสู่ดินแดนที่พิชิต"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · พระราชโองการของพระเจ้าอโศกในแคว้นกลิงคะ",
    "source": [
      "Wikipedia · Maurya Empire",
      "https://en.wikipedia.org/wiki/Maurya_Empire"
    ]
  },
  "humanity-qin-dynasty": {
    "title": "ช่างฉินเชื่อมสองลุ่มน้ำ",
    "summary": "คลองหลิงฉวีเชื่อมลำน้ำสาขาของแยงซีและแม่น้ำจูเจียง",
    "place": "คลองหลิงฉวี จีน",
    "significance": [
      "กองทัพฉินที่รบทางใต้รับเสบียงทางน้ำได้"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · คลองหลิงฉวีเชื่อมลุ่มแม่น้ำในสมัยฉิน",
    "source": [
      "Wikipedia · Qin dynasty",
      "https://en.wikipedia.org/wiki/Qin_dynasty"
    ]
  },
  "humanity-han-dynasty": {
    "title": "จางเชียนออกเดินทางไปตะวันตก",
    "summary": "ทูตฮั่นไปขอพันธมิตรกับเยว่จือเพื่อต้านซยงหนู",
    "place": "ฉางอาน จีน",
    "significance": [
      "รายงานเพิ่มความรู้ของราชสำนักเรื่องตลาดและรัฐในเอเชียกลาง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเดินทางไปตะวันตกของจางเชียน",
    "source": [
      "Wikipedia · Han dynasty",
      "https://en.wikipedia.org/wiki/Han_dynasty"
    ]
  },
  "humanity-silk-road": {
    "title": "พ่อค้าซอกเดียส่งจดหมายกลับบ้าน",
    "summary": "จดหมายใกล้หอคอยเล่าเรื่องค้าและความวุ่นวายในเมืองจีน",
    "place": "ตุนหวง จีน",
    "significance": [
      "จดหมายครอบครัวเผยชีวิตคนในเครือข่ายการค้าเส้นทางสายไหม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · พ่อค้าชาวซอกเดียบนเส้นทางสายไหม",
    "source": [
      "Wikipedia · Silk Road",
      "https://en.wikipedia.org/wiki/Silk_Road"
    ]
  },
  "humanity-roman-republic": {
    "title": "พันธมิตรอิตาลีลุกฮือต่อโรม",
    "summary": "ข้อขัดแย้งเรื่องสิทธิพลเมืองปะทุเป็นสงครามพันธมิตร",
    "place": "อัสกูลุม อิตาลี",
    "significance": [
      "โรมขยายสิทธิพลเมืองไปทั่วอิตาลีส่วนใหญ่ระหว่างสงคราม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · สงครามระหว่างโรมกับพันธมิตรในอิตาลี",
    "source": [
      "Wikipedia · Roman Republic",
      "https://en.wikipedia.org/wiki/Roman_Republic"
    ]
  },
  "humanity-punic-wars": {
    "title": "สคิปิโอชนะฮันนิบาลที่ซามา",
    "summary": "ทหารโรมันกับทหารม้านูมิเดียตีทัพคาร์เธจแตก",
    "place": "บริเวณซามา ตูนิเซีย",
    "significance": [
      "ข้อตกลงยุติสงครามพิวนิกครั้งที่สองและจำกัดกองเรือคาร์เธจ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · กองทัพโรมันและคาร์เธจที่ซามา",
    "source": [
      "Wikipedia · Punic Wars",
      "https://en.wikipedia.org/wiki/Punic_Wars"
    ]
  },
  "humanity-christianity": {
    "title": "กฤษฎีกาเทสซาโลนิกา",
    "summary": "กฎหมายจักรวรรดิรับรองคริสต์ศาสนาตามหลักไนเซีย",
    "place": "เทสซาโลนิกา กรีซ",
    "significance": [
      "ราชสำนักมอบอำนาจทางกฎหมายให้ฝ่ายหนึ่งในข้อพิพาทเทววิทยา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · อำนาจจักรพรรดิกับคริสต์ศาสนาในจักรวรรดิโรมันยุคปลาย",
    "source": [
      "Wikipedia · Christianity",
      "https://en.wikipedia.org/wiki/Christianity"
    ]
  },
  "humanity-gupta-empire": {
    "title": "ผู้อุปถัมภ์คุปตะสร้างศาสนสถานอุทัยคีรี",
    "summary": "ช่างสกัดหินเป็นเทวสถานและภาพนูนใหญ่ของพระวิษณุช่วยโลก",
    "place": "อุทัยคีรี อินเดีย",
    "significance": [
      "จารึกเชื่อมการอุปถัมภ์ศาสนาเข้ากับราชสำนักคุปตะ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · งานแกะสลักหินที่อุทัยคีรีในสมัยคุปตะ",
    "source": [
      "Wikipedia · Gupta Empire",
      "https://en.wikipedia.org/wiki/Gupta_Empire"
    ]
  },
  "humanity-roman-empire": {
    "title": "คาราคัลลาขยายสิทธิพลเมืองโรมัน",
    "summary": "กฤษฎีกาให้สถานะพลเมืองแก่เสรีชนเกือบทุกคนในจักรวรรดิ",
    "place": "โรม อิตาลี",
    "significance": [
      "เสรีชนต่างมณฑลมีสถานะทางกฎหมายร่วมกันแต่ระบบทาสยังคงอยู่"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · สถานะพลเมืองโรมันในรัชสมัยคาราคัลลา",
    "source": [
      "Wikipedia · Roman Empire",
      "https://en.wikipedia.org/wiki/Roman_Empire"
    ]
  },
  "humanity-maya-civilization": {
    "title": "ปากัลครองบัลลังก์ปาเลงเก",
    "summary": "กษัตริย์มายาวัยเยาว์เริ่มรัชกาลที่ยาวนานเกือบเจ็ดทศวรรษ",
    "place": "ปาเลงเก เม็กซิโก",
    "significance": [
      "ช่างหลวงเปลี่ยนโฉมพระราชวังและสถาปัตยกรรมสุสานของเมือง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การขึ้นครองราชย์ของปากัลที่ปาเลงเก",
    "source": [
      "Wikipedia · Maya civilization",
      "https://en.wikipedia.org/wiki/Maya_civilization"
    ]
  },
  "humanity-byzantine-empire": {
    "title": "กบฏนิกาสั่นคลอนจัสติเนียน",
    "summary": "กลุ่มผู้เชียร์แข่งรถม้าคู่แข่งรวมตัวต่อต้านรัฐบาลในสนามแข่ง",
    "place": "คอนสแตนติโนเปิล",
    "significance": [
      "ราชสำนักรอดจากการปราบปรามนองเลือดและสร้างเมืองหลวงขึ้นใหม่หลายส่วน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · คอนสแตนติโนเปิลช่วงกบฏนิกา",
    "source": [
      "Wikipedia · Byzantine Empire",
      "https://en.wikipedia.org/wiki/Byzantine_Empire"
    ]
  },
  "humanity-islam": {
    "title": "อบูบักร์รับตำแหน่งผู้นำต่อจากมุฮัมมัด",
    "summary": "สมาชิกชุมชนให้สัตยาบันต่ออบูบักร์หลังมุฮัมมัดเสียชีวิต",
    "place": "เมดินา อาระเบีย",
    "significance": [
      "การเลือกครั้งนี้เปิดข้อถกเถียงยาวนานเรื่องความชอบธรรมของผู้นำ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ผู้เดินทางมาถึงเมืองเมดินาในคริสต์ศตวรรษที่ 7",
    "source": [
      "Wikipedia · Islam",
      "https://en.wikipedia.org/wiki/Islam"
    ]
  },
  "humanity-umayyad-caliphate": {
    "title": "ฏอริกข้ามสู่ไอบีเรีย",
    "summary": "ทัพฏอริก อิบน์ ซิยาดข้ามช่องแคบจากแอฟริกาเหนือ",
    "place": "ยิบรอลตาร์",
    "significance": [
      "การรบครั้งนี้วางรากฐานของอัลอันดะลุส"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การข้ามช่องแคบสู่คาบสมุทรไอบีเรียของฏอริก",
    "source": [
      "Wikipedia · Umayyad Caliphate",
      "https://en.wikipedia.org/wiki/Umayyad_Caliphate"
    ]
  },
  "humanity-abbasid-caliphate": {
    "title": "อัลมันศูรวางผังแบกแดด",
    "summary": "เคาะลีฟะฮ์อับบาซียะฮ์เลือกพื้นที่ริมไทกริสสร้างเมืองหลวงทรงกลม",
    "place": "แบกแดด อิรัก",
    "significance": [
      "เส้นทางน้ำและทางบกดึงดูดพ่อค้าและนักปราชญ์"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การสร้างกรุงแบกแดดในสมัยอัลมันศูร",
    "source": [
      "Wikipedia · Abbasid Caliphate",
      "https://en.wikipedia.org/wiki/Abbasid_Caliphate"
    ]
  },
  "humanity-islamic-golden-age": {
    "title": "คณะหุนัยน์แปลตำราแพทย์กรีก",
    "summary": "หุนัยน์ อิบน์ อิสหากและคณะเทียบต้นฉบับกาเลนเพื่อแปลเป็นภาษาซีเรียกและอาหรับ",
    "place": "แบกแดด อิรัก",
    "significance": [
      "ศัพท์ที่สร้างขึ้นช่วยผู้อ่านรุ่นหลังเปรียบเทียบและวิจารณ์ความรู้เดิม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · นักปราชญ์แปลตำราแพทย์ในกรุงแบกแดด",
    "source": [
      "Wikipedia · Islamic Golden Age",
      "https://en.wikipedia.org/wiki/Islamic_Golden_Age"
    ]
  },
  "humanity-tang-dynasty": {
    "title": "ทัพถังและอับบาซียะฮ์ปะทะที่ทาลัส",
    "summary": "พันธมิตรอับบาซียะฮ์ชนะทัพถังในเอเชียกลาง",
    "place": "หุบเขาทาลัส",
    "significance": [
      "ศึกแสดงบทบาทพันธมิตรท้องถิ่นในการแข่งขันระหว่างราชสำนักที่อยู่ไกลกัน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเผชิญหน้าของทัพถังและอับบาซียะฮ์ที่ทาลัส",
    "source": [
      "Wikipedia · Tang dynasty",
      "https://en.wikipedia.org/wiki/Tang_dynasty"
    ]
  },
  "humanity-viking-age": {
    "title": "นักรบทางเรือโจมตีลินดิสฟาร์น",
    "summary": "ผู้โจมตีทางเรือปล้นอารามนอกชายฝั่งนอร์ทัมเบรีย",
    "place": "ลินดิสฟาร์น อังกฤษ",
    "significance": [
      "จดหมายร่วมสมัยเผยผลสะเทือนต่อเครือข่ายคริสต์ศาสนาทั่วยุโรป"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เหตุการณ์บุกเกาะลินดิสฟาร์น",
    "source": [
      "Wikipedia · Viking Age",
      "https://en.wikipedia.org/wiki/Viking_Age"
    ]
  },
  "humanity-song-dynasty": {
    "title": "รัฐบาลซ่งเข้าควบคุมเงินกระดาษ",
    "summary": "ทางการตั้งหน่วยงานดูแลธนบัตรเจียวจื่อที่เดิมพ่อค้าออกเอง",
    "place": "เฉิงตู จีน",
    "significance": [
      "เอกสารแทนเงินช่วยลดการขนเหรียญเหล็กหนัก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การใช้เงินกระดาษในจีนสมัยซ่ง",
    "source": [
      "Wikipedia · Song dynasty",
      "https://en.wikipedia.org/wiki/Song_dynasty"
    ]
  },
  "humanity-gunpowder": {
    "title": "ตำราซ่งบันทึกเรื่องดินปืน",
    "summary": "ราชสำนักสนับสนุนสารานุกรมการทหารที่กล่าวถึงอาวุธดินปืนยุคต้น",
    "place": "ไคเฟิง จีน",
    "significance": [
      "ตำราให้หลักฐานระบุเวลาของเทคโนโลยีที่ใช้อยู่แล้ว"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ตำราการทหารที่กล่าวถึงดินปืนในสมัยซ่ง",
    "source": [
      "Wikipedia · Gunpowder",
      "https://en.wikipedia.org/wiki/Gunpowder"
    ]
  },
  "humanity-compass": {
    "title": "เข็มทิศนำทางเรือยามฟ้าปิด",
    "summary": "จูอวี้บรรยายการใช้เข็มแม่เหล็กเมื่อมองไม่เห็นดาวและดวงอาทิตย์",
    "place": "กว่างโจว จีน",
    "significance": [
      "นักเดินเรือมีวิธีตรวจทิศในทะเลเพิ่มอีกทาง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การใช้เข็มทิศนำทางกลางทะเล",
    "source": [
      "Wikipedia · Compass",
      "https://en.wikipedia.org/wiki/Compass"
    ]
  },
  "humanity-khmer-empire": {
    "title": "พิธีอุทิศปราสาทบันทายศรี",
    "summary": "พราหมณ์ผู้อุปถัมภ์อุทิศเทวสถานหินทรายแด่พระศิวะทางเหนือของพระนคร",
    "place": "บันทายศรี กัมพูชา",
    "significance": [
      "ทับหลังแกะสลักแสดงศักยภาพของผู้อุปถัมภ์นอกพระราชวงศ์"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ปราสาทบันทายศรี",
    "source": [
      "Wikipedia · Khmer Empire",
      "https://en.wikipedia.org/wiki/Khmer_Empire"
    ]
  },
  "humanity-crusades": {
    "title": "สงครามครูเสดครั้งที่สองหยุดชะงักที่ดามัสกัส",
    "summary": "ทัพครูเสดยกเลิกการล้อมหลังผ่านไปเพียงไม่กี่วัน",
    "place": "ดามัสกัส ซีเรีย",
    "significance": [
      "การโจมตีทำลายความสัมพันธ์กับเมืองที่อาจเป็นพันธมิตรต้านคู่แข่ง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การล้อมดามัสกัสในสงครามครูเสดครั้งที่สอง",
    "source": [
      "Wikipedia · Crusades",
      "https://en.wikipedia.org/wiki/Crusades"
    ]
  },
  "humanity-mongol-empire": {
    "title": "เออเกอเดขยายคาราโครัม",
    "summary": "มหาข่านสั่งสร้างอาคารถาวรที่ศูนย์กลางของราชสำนักเคลื่อนที่",
    "place": "คาราโครัม มองโกเลีย",
    "significance": [
      "ช่างและทูตจากแดนไกลมาพบกันในเมืองหลวงมองโกล"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เมืองคาราโครัมในสมัยเออเกอไดข่าน",
    "source": [
      "Wikipedia · Mongol Empire",
      "https://en.wikipedia.org/wiki/Mongol_Empire"
    ]
  },
  "humanity-yuan-dynasty": {
    "title": "กุบไลออกเงินกระดาษชุดใหม่",
    "summary": "รัฐบาลกุบไลออกธนบัตรจงถ่งในจีนเหนือ",
    "place": "ซ่างตู จีน",
    "significance": [
      "เงินร่วมเชื่อมการเก็บภาษีกับการค้าในดินแดนมองโกลในจีน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เงินกระดาษในรัชสมัยกุบไลข่าน",
    "source": [
      "Wikipedia · Yuan dynasty",
      "https://en.wikipedia.org/wiki/Yuan_dynasty"
    ]
  },
  "humanity-hundred-years-war": {
    "title": "พลธนูอังกฤษที่อาแซ็งกูร์",
    "summary": "ทัพเฮนรีที่ 5 ชนะทัพฝรั่งเศสบนสนามแคบเต็มไปด้วยโคลน",
    "place": "อาแซ็งกูร์ ฝรั่งเศส",
    "significance": [
      "ชัยชนะเพิ่มน้ำหนักข้อเรียกร้องของอังกฤษในการเจรจาเรื่องฝรั่งเศส"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · พลธนูอังกฤษที่อาแซ็งกูร์",
    "source": [
      "Wikipedia · Hundred Years' War",
      "https://en.wikipedia.org/wiki/Hundred_Years%27_War"
    ]
  },
  "humanity-black-death": {
    "title": "กาฬมรณะถึงซิซิลี",
    "summary": "ผู้บันทึกเหตุการณ์เชื่อมเรือที่เข้าเมสซีนากับโรคระบาดร้ายแรง",
    "place": "เมสซีนา ซิซิลี",
    "significance": [
      "เมืองท่าทะเลเมดิเตอร์เรเนียนเป็นทางผ่านของโรคระบาดที่เปลี่ยนตลาดแรงงาน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ซิซิลีในช่วงการระบาดของกาฬโรค",
    "source": [
      "Wikipedia · Black Death",
      "https://en.wikipedia.org/wiki/Black_Death"
    ]
  },
  "humanity-renaissance": {
    "title": "เลโอนาร์โดศึกษาสัดส่วนมนุษย์",
    "summary": "เลโอนาร์โดทดสอบคำอธิบายของวิทรูเวียสด้วยภาพร่างกายในสี่เหลี่ยมและวงกลม",
    "place": "มิลาน อิตาลี",
    "significance": [
      "การวัดและวาดกลายเป็นวิธีตรวจสอบตำราโบราณ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เลโอนาร์โด ดา วินชี ใช้วงเวียนศึกษารูปทรงเรขาคณิต",
    "source": [
      "Wikipedia · Renaissance",
      "https://en.wikipedia.org/wiki/Renaissance"
    ]
  },
  "humanity-columbian-exchange": {
    "title": "ปศุสัตว์โลกเก่าเข้าสู่ชุมชนใหม่",
    "summary": "ชาวอาณานิคมเลี้ยงหมูและวัวที่นำเข้ามายังฮิสปันโยลา",
    "place": "ลาอิซาเบลา ฮิสปันโยลา",
    "significance": [
      "สัตว์ที่ออกหากินเปลี่ยนการใช้ที่ดินและคุกคามแปลงปลูกของคนพื้นเมืองในการแลกเปลี่ยนโคลัมเบียน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · สัตว์เลี้ยงที่ถูกนำข้ามมหาสมุทรแอตแลนติก",
    "source": [
      "Wikipedia · Columbian exchange",
      "https://en.wikipedia.org/wiki/Columbian_exchange"
    ]
  },
  "humanity-reformation": {
    "title": "ลูเทอแรนเสนอคำสารภาพความเชื่อเอาก์สบวร์ก",
    "summary": "เจ้าผู้ครองรัฐและตัวแทนเมืองยื่นคำประกาศความเชื่อแก่ชาร์ลส์ที่ 5",
    "place": "เอาก์สบวร์ก เยอรมนี",
    "significance": [
      "เอกสารเป็นหลักอ้างอิงร่วมของนักปฏิรูปหลายพื้นที่"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเสนอคำสารภาพความเชื่อเอาก์สบวร์ก",
    "source": [
      "Wikipedia · Reformation",
      "https://en.wikipedia.org/wiki/Reformation"
    ]
  },
  "humanity-scientific-revolution": {
    "title": "กาลิเลโอตีพิมพ์บทสนทนา",
    "summary": "ตัวละครสามคนชั่งน้ำหนักทฤษฎีต่างกันเรื่องการเคลื่อนที่ของโลก",
    "place": "ฟลอเรนซ์ อิตาลี",
    "significance": [
      "หนังสือนำข้อโต้แย้งดาราศาสตร์สู่สาธารณะและศาลศาสนา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · กาลิเลโอในช่วงตีพิมพ์หนังสือบทสนทนา",
    "source": [
      "Wikipedia · Scientific Revolution",
      "https://en.wikipedia.org/wiki/Scientific_Revolution"
    ]
  },
  "humanity-atlantic-slave-trade": {
    "title": "กองกำลังดัตช์ยึดปราสาทเอลมินา",
    "summary": "บริษัทอินเดียตะวันตกของดัตช์ยึดป้อมการค้าโปรตุเกสบนโกลด์โคสต์",
    "place": "เอลมินา กานา",
    "significance": [
      "ป้อมกลายเป็นที่คุมขังสำคัญก่อนบังคับชาวแอฟริกันที่ถูกทำให้เป็นทาสข้ามแอตแลนติก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ปราสาทเอลมินาบนชายฝั่งแอฟริกาตะวันตก",
    "source": [
      "Wikipedia · Atlantic slave trade",
      "https://en.wikipedia.org/wiki/Atlantic_slave_trade"
    ]
  },
  "humanity-dutch-east-india-company": {
    "title": "บริษัทวีโอซีสร้างบาตาเวีย",
    "summary": "กองทัพบริษัทดัตช์ทำลายจายาการ์ตาและตั้งสำนักงานใหญ่ที่มีป้อมป้องกัน",
    "place": "บาตาเวีย อินโดนีเซีย",
    "significance": [
      "เมืองท่ารวมอำนาจทหารและการจัดการค้าในเอเชียตะวันออกเฉียงใต้"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การค้าของชาวดัตช์ที่เมืองปัตตาเวีย",
    "source": [
      "Wikipedia · Dutch East India Company",
      "https://en.wikipedia.org/wiki/Dutch_East_India_Company"
    ]
  },
  "humanity-thirty-years-war": {
    "title": "เหตุโยนคนออกหน้าต่างที่ปราก",
    "summary": "ขุนนางโปรเตสแตนต์โยนเจ้าหน้าที่กษัตริย์ออกจากหน้าต่างปราสาท",
    "place": "ปราก เช็กเกีย",
    "significance": [
      "กบฏโบฮีเมียขยายเป็นสงครามสามสิบปี"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เหตุการณ์ที่ปราสาทปรากในปี ค.ศ. 1618",
    "source": [
      "Wikipedia · Thirty Years' War",
      "https://en.wikipedia.org/wiki/Thirty_Years%27_War"
    ]
  },
  "humanity-english-civil-war": {
    "title": "ฝ่ายรัฐสภาชนะที่เนสบี",
    "summary": "กองทัพแบบใหม่ของรัฐสภาตีทัพหลักของกษัตริย์แตก",
    "place": "เนสบี อังกฤษ",
    "significance": [
      "จดหมายกษัตริย์ที่ยึดได้กลายเป็นเครื่องมือรณรงค์ต่อสาธารณะ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · สนามรบที่เนสบี",
    "source": [
      "Wikipedia · English Civil War",
      "https://en.wikipedia.org/wiki/English_Civil_War"
    ]
  },
  "humanity-glorious-revolution": {
    "title": "วิลเลียมแห่งออเรนจ์ขึ้นฝั่งที่ทอร์เบย์",
    "summary": "กองเรือดัตช์ส่งทหารขึ้นฝั่งตะวันตกเฉียงใต้ของอังกฤษ",
    "place": "บริกซัม อังกฤษ",
    "significance": [
      "การแปรพักตร์ทำให้เจมส์ที่ 2 รักษาอำนาจไว้ไม่ได้"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การมาถึงอ่าวทอร์เบย์ของวิลเลียมแห่งออเรนจ์",
    "source": [
      "Wikipedia · Glorious Revolution",
      "https://en.wikipedia.org/wiki/Glorious_Revolution"
    ]
  },
  "humanity-american-revolution": {
    "title": "วอชิงตันจู่โจมกองทหารเทรนตัน",
    "summary": "ทหารฝ่ายอาณานิคมข้ามแม่น้ำเดลาแวร์จับทหารเฮสเซิน",
    "place": "เทรนตัน สหรัฐอเมริกา",
    "significance": [
      "ชัยชนะฟื้นขวัญฝ่ายปฏิวัติในฤดูหนาวที่ยากลำบาก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ปฏิบัติการของวอชิงตันที่เทรนตัน",
    "source": [
      "Wikipedia · American Revolution",
      "https://en.wikipedia.org/wiki/American_Revolution"
    ]
  },
  "humanity-french-revolution": {
    "title": "ชาวปารีสบุกคุกบัสตีย์",
    "summary": "ฝูงชนที่ตามหาดินปืนยึดป้อมหลวงเมื่อวันที่ 14 กรกฎาคม",
    "place": "ปารีส ฝรั่งเศส",
    "significance": [
      "การลงมือของประชาชนเปลี่ยนดุลอำนาจระหว่างกษัตริย์กับสมัชชาแห่งชาติ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การบุกคุกบัสตีย์ในปารีส",
    "source": [
      "Wikipedia · French Revolution",
      "https://en.wikipedia.org/wiki/French_Revolution"
    ]
  },
  "humanity-industrial-revolution": {
    "title": "อาร์กไรต์สร้างโรงปั่นฝ้ายพลังน้ำ",
    "summary": "กังหันน้ำขับเครื่องปั่นด้ายหลายชุดในอาคารเดียว",
    "place": "ครอมฟอร์ด อังกฤษ",
    "significance": [
      "ความเร็วเครื่องและตารางกะเปลี่ยนแบบแผนวันทำงาน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การปั่นฝ้ายด้วยพลังน้ำที่ครอมฟอร์ด",
    "source": [
      "Wikipedia · Industrial Revolution",
      "https://en.wikipedia.org/wiki/Industrial_Revolution"
    ]
  },
  "humanity-steam-engine": {
    "title": "นิวโคเมนสูบน้ำจากเหมือง",
    "summary": "เครื่องจักรไอน้ำแบบใช้ความดันบรรยากาศขับปั๊มใกล้ดัดลีย์",
    "place": "ดัดลีย์ อังกฤษ",
    "significance": [
      "การระบายน้ำช่วยให้คนงานขุดชั้นถ่านหินที่ลึกขึ้น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เครื่องจักรไอน้ำของนิวโคเมนที่เหมือง",
    "source": [
      "Wikipedia · Steam engine",
      "https://en.wikipedia.org/wiki/Steam_engine"
    ]
  },
  "humanity-railway-transport": {
    "title": "เปิดทางรถไฟลิเวอร์พูล–แมนเชสเตอร์",
    "summary": "รถจักรไอน้ำเชื่อมเมืองท่าใหญ่กับเมืองอุตสาหกรรม",
    "place": "ลิเวอร์พูล อังกฤษ",
    "significance": [
      "รถโดยสารและขนสินค้าตามตารางกลายเป็นต้นแบบรถไฟสายอื่น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ทางรถไฟสายลิเวอร์พูล–แมนเชสเตอร์",
    "source": [
      "Wikipedia · Railway transport",
      "https://en.wikipedia.org/wiki/Railway_transport"
    ]
  },
  "humanity-napoleonic-wars": {
    "title": "นโปเลียนพ่ายที่วอเตอร์ลู",
    "summary": "กองทัพพันธมิตรของเวลลิงตันและทัพปรัสเซียของบลือเชอร์ชนะนโปเลียนใกล้บรัสเซลส์",
    "place": "วอเตอร์ลู เบลเยียม",
    "significance": [
      "ความพ่ายแพ้ยุติการคืนอำนาจของนโปเลียนและนำสู่การเนรเทศไปเซนต์เฮเลนา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ยุทธการวอเตอร์ลู",
    "source": [
      "Wikipedia · Napoleonic Wars",
      "https://en.wikipedia.org/wiki/Napoleonic_Wars"
    ]
  },
  "humanity-american-civil-war": {
    "title": "ฝ่ายสหภาพรักษาเกตตีสเบิร์ก",
    "summary": "การรบสามวันบีบให้โรเบิร์ต อี ลีถอนทัพจากเพนซิลเวเนีย",
    "place": "เกตตีสเบิร์ก สหรัฐอเมริกา",
    "significance": [
      "ฝ่ายสมาพันธรัฐเสียโอกาสคว้าชัยครั้งใหญ่ในดินแดนเหนือช่วงฤดูร้อนนั้น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ทหารฝ่ายสหภาพที่เกตตีสเบิร์ก",
    "source": [
      "Wikipedia · American Civil War",
      "https://en.wikipedia.org/wiki/American_Civil_War"
    ]
  },
  "humanity-world-war-i": {
    "title": "เริ่มยุทธการแวร์เดิง",
    "summary": "ปืนใหญ่เยอรมันเปิดการรุกยืดเยื้อต่อเขตป้อมฝรั่งเศส",
    "place": "แวร์เดิง ฝรั่งเศส",
    "significance": [
      "ศึกเผยต้นทุนชีวิตของสงครามบั่นทอนกำลังในยุคอุตสาหกรรม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · แนวรบด้านตะวันตกที่แวร์เดิง",
    "source": [
      "Wikipedia · World War I",
      "https://en.wikipedia.org/wiki/World_War_I"
    ]
  },
  "humanity-russian-revolution": {
    "title": "บอลเชวิคยึดพระราชวังฤดูหนาว",
    "summary": "นักปฏิวัติจับกุมรัฐมนตรีของรัฐบาลเฉพาะกาล",
    "place": "เปโตรกราด รัสเซีย",
    "significance": [
      "อำนาจเปลี่ยนสู่รัฐบาลใหม่ที่สัญญาจะสร้างสันติภาพและปฏิรูปที่ดิน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · พระราชวังฤดูหนาวในช่วงปฏิวัติรัสเซีย",
    "source": [
      "Wikipedia · Russian Revolution",
      "https://en.wikipedia.org/wiki/Russian_Revolution"
    ]
  },
  "humanity-treaty-of-versailles": {
    "title": "ลงนามสนธิสัญญาแวร์ซาย",
    "summary": "เยอรมนีกับฝ่ายสัมพันธมิตรลงนามเงื่อนไขสันติภาพในห้องกระจก",
    "place": "แวร์ซาย ฝรั่งเศส",
    "significance": [
      "พรมแดน ค่าปฏิกรรมสงคราม และข้อจำกัดทางทหารกำหนดการเมืองหลังสงคราม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การลงนามในสนธิสัญญาแวร์ซาย",
    "source": [
      "Wikipedia · Treaty of Versailles",
      "https://en.wikipedia.org/wiki/Treaty_of_Versailles"
    ]
  },
  "humanity-great-depression": {
    "title": "ตลาดหุ้นวอลล์สตรีตพังทลาย",
    "summary": "การเทขายด้วยความตื่นตระหนกเร่งตัวปลายเดือนตุลาคม",
    "place": "วอลล์สตรีต นิวยอร์ก",
    "significance": [
      "ตลาดที่ดิ่งลงบั่นทอนความเชื่อมั่นขณะเศรษฐกิจโลกเข้าสู่ภาวะตกต่ำรุนแรง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · วอลล์สตรีทช่วงตลาดหุ้นตกในปี ค.ศ. 1929",
    "source": [
      "Wikipedia · Great Depression",
      "https://en.wikipedia.org/wiki/Great_Depression"
    ]
  },
  "humanity-world-war-ii": {
    "title": "เยอรมนีบุกโปแลนด์",
    "summary": "กำลังเยอรมันโจมตีทั้งทางบก ทะเล และอากาศในวันที่ 1 กันยายน",
    "place": "เวสเทอร์พลัทเทอ โปแลนด์",
    "significance": [
      "อังกฤษและฝรั่งเศสประกาศสงครามสองวันต่อมาทำให้ศึกในยุโรปขยายวง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การบุกโปแลนด์ในเดือนกันยายน ค.ศ. 1939",
    "source": [
      "Wikipedia · World War II",
      "https://en.wikipedia.org/wiki/World_War_II"
    ]
  },
  "humanity-the-holocaust": {
    "title": "การปลดปล่อยเอาชวิทซ์",
    "summary": "ทหารโซเวียตพบผู้ต้องขังที่รอดชีวิตหลายพันคนในกลุ่มค่ายนาซี",
    "place": "เอาชวิทซ์ โปแลนด์",
    "significance": [
      "คำให้การผู้รอดชีวิตและหลักฐานในพื้นที่บันทึกการสังหารหมู่ในฮอโลคอสต์"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เอาช์วิทซ์-เบียร์เคเนาในฤดูหนาวที่ค่ายได้รับการปลดปล่อย",
    "source": [
      "Wikipedia · The Holocaust",
      "https://en.wikipedia.org/wiki/The_Holocaust"
    ]
  },
  "humanity-united-nations": {
    "title": "ผู้แทนลงนามกฎบัตรสหประชาชาติ",
    "summary": "ผู้แทนห้าสิบประเทศลงนามกฎบัตรเมื่อวันที่ 26 มิถุนายน",
    "place": "ซานฟรานซิสโก สหรัฐอเมริกา",
    "significance": [
      "กฎบัตรวางกรอบความมั่นคงร่วมและความร่วมมือระหว่างประเทศ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ผู้แทนในการลงนามกฎบัตรสหประชาชาติ",
    "source": [
      "Wikipedia · United Nations",
      "https://en.wikipedia.org/wiki/United_Nations"
    ]
  },
  "humanity-atomic-bombings-of-hiroshima-and-nagasaki": {
    "title": "ระเบิดปรมาณูทำลายใจกลางฮิโรชิมะ",
    "summary": "สหรัฐฯ ทิ้งระเบิดปรมาณูที่ฮิโรชิมะวันที่ 6 สิงหาคม",
    "place": "ฮิโรชิมะ ญี่ปุ่น",
    "significance": [
      "ผู้รอดชีวิตเผชิญผลระยะยาวจากรังสีขณะโลกเข้าสู่ยุคนิวเคลียร์"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ฮิโรชิมาหลังการทิ้งระเบิดปรมาณู",
    "source": [
      "Wikipedia · Atomic bombings of Hiroshima and Nagasaki",
      "https://en.wikipedia.org/wiki/Atomic_bombings_of_Hiroshima_and_Nagasaki"
    ]
  },
  "humanity-cold-war": {
    "title": "มาร์แชลเสนอแผนฟื้นฟูยุโรป",
    "summary": "จอร์จ มาร์แชลเสนอให้ร่วมกันฟื้นฟูเศรษฐกิจในการปราศรัยที่ฮาร์วาร์ด",
    "place": "เคมบริดจ์ แมสซาชูเซตส์",
    "significance": [
      "ความช่วยเหลือสหรัฐฯ เชื่อมเศรษฐกิจตะวันตกขณะการแบ่งขั้วสงครามเย็นชัดขึ้น"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · จอร์จ มาร์แชลล์ กล่าวถึงการฟื้นฟูยุโรป",
    "source": [
      "Wikipedia · Cold War",
      "https://en.wikipedia.org/wiki/Cold_War"
    ]
  },
  "humanity-berlin-wall": {
    "title": "เปิดด่านกำแพงเบอร์ลิน",
    "summary": "ฝูงชนรวมตัวตามด่านหลังการประกาศกฎเดินทางที่สับสน",
    "place": "เบอร์ลิน เยอรมนี",
    "significance": [
      "การเปิดด่านทำให้ครอบครัวพบกันและเร่งการรวมชาติเยอรมนี"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเปิดจุดผ่านกำแพงเบอร์ลิน",
    "source": [
      "Wikipedia · Berlin Wall",
      "https://en.wikipedia.org/wiki/Berlin_Wall"
    ]
  },
  "humanity-korean-war": {
    "title": "ลงนามสงบศึกเกาหลี",
    "summary": "ตัวแทนทหารตกลงหยุดยิงและแยกกำลังคู่สงคราม",
    "place": "ปันมุนจอม เกาหลี",
    "significance": [
      "เขตปลอดทหารแบ่งคาบสมุทรโดยยังไม่มีสนธิสัญญาสันติภาพถาวร"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การลงนามในข้อตกลงสงบศึกเกาหลี",
    "source": [
      "Wikipedia · Korean War",
      "https://en.wikipedia.org/wiki/Korean_War"
    ]
  },
  "humanity-vietnam-war": {
    "title": "ไซ่ง่อนแตก",
    "summary": "กองกำลังเวียดนามเหนือเข้าทำเนียบประธานาธิบดีวันที่ 30 เมษายน",
    "place": "ไซ่ง่อน เวียดนาม",
    "significance": [
      "สงครามยุติและเวียดนามรวมประเทศอย่างเป็นทางการปีต่อมา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ไซ่ง่อนในเดือนเมษายน ค.ศ. 1975",
    "source": [
      "Wikipedia · Vietnam War",
      "https://en.wikipedia.org/wiki/Vietnam_War"
    ]
  },
  "humanity-cuban-missile-crisis": {
    "title": "วิกฤตการณ์ขีปนาวุธคิวบา",
    "summary": "ภาพถ่ายทางอากาศเผยฐานขีปนาวุธโซเวียตในคิวบา",
    "place": "ซานคริสโตบัล คิวบา",
    "significance": [
      "การเจรจาหลีกเลี่ยงการเผชิญหน้านิวเคลียร์และส่งเสริมการสื่อสารโดยตรงยามวิกฤต"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การเผชิญหน้าในวิกฤตขีปนาวุธคิวบา",
    "source": [
      "Wikipedia · Cuban Missile Crisis",
      "https://en.wikipedia.org/wiki/Cuban_Missile_Crisis"
    ]
  },
  "humanity-space-race": {
    "title": "อะพอลโลและโซยุซเชื่อมต่อในวงโคจร",
    "summary": "ลูกเรือสหรัฐฯ และโซเวียตเปิดทางเชื่อมยานที่ปล่อยจากคนละทวีป",
    "place": "ศูนย์อวกาศเคนเนดี สหรัฐอเมริกา",
    "significance": [
      "ภารกิจร่วมทดสอบการเชื่อมยานและช่วยเหลือข้ามชาติหลังแข่งขันกันหลายปี"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ยานอะพอลโลและโซยุซพบกันในวงโคจรโลก",
    "source": [
      "Wikipedia · Space Race",
      "https://en.wikipedia.org/wiki/Space_Race"
    ],
    "note": "หมุดระบุฐานปล่อยยานฝั่งสหรัฐฯ การเชื่อมยานเกิดในวงโคจรรอบโลก"
  },
  "humanity-apollo-11": {
    "title": "อะพอลโล 11 กลับจากดวงจันทร์",
    "summary": "ยานโคลัมเบียลงทะเลวันที่ 24 กรกฎาคมพร้อมนักบินสามคนและตัวอย่างดวงจันทร์",
    "place": "จุดลงทะเลแปซิฟิกเหนือ",
    "significance": [
      "การลงดวงจันทร์ครั้งแรกของมนุษย์นำหินกลับมาให้ห้องทดลองบนโลกศึกษา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ยานอะพอลโล 11 กลับลงสู่มหาสมุทรแปซิฟิก",
    "source": [
      "Wikipedia · Apollo 11",
      "https://en.wikipedia.org/wiki/Apollo_11"
    ],
    "note": "หมุดแสดงบริเวณกู้ยานในมหาสมุทรแปซิฟิกเหนือ"
  },
  "humanity-international-space-station": {
    "title": "ซาร์ยาเริ่มการประกอบสถานีอวกาศ",
    "summary": "จรวดโปรตอนส่งโมดูลแรกของสถานีอวกาศนานาชาติสู่วงโคจร",
    "place": "ไบโคนูร์ คาซัคสถาน",
    "significance": [
      "ซาร์ยาให้พลังงานและควบคุมสถานีระหว่างที่ลูกเรือติดตั้งส่วนใหม่"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การส่งซาร์ยา โมดูลแรกของสถานีอวกาศนานาชาติ ขึ้นสู่อวกาศ",
    "source": [
      "Wikipedia · International Space Station",
      "https://en.wikipedia.org/wiki/International_Space_Station"
    ]
  },
  "humanity-internet": {
    "title": "เมอริตรับงานขยายเอ็นเอสเอฟเน็ต",
    "summary": "มูลนิธิวิทยาศาสตร์แห่งชาติสหรัฐฯ เลือกเครือข่ายเมอริตในมิชิแกนให้เพิ่มความจุโครงข่ายหลักด้านวิชาการ",
    "place": "แอนอาร์เบอร์ สหรัฐอเมริกา",
    "significance": [
      "เครือข่ายภูมิภาคใช้โครงข่ายหลักระดับประเทศร่วมกันได้"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ระบบเครือข่ายคอมพิวเตอร์ช่วงขยาย NSFNET",
    "source": [
      "Wikipedia · Internet",
      "https://en.wikipedia.org/wiki/Internet"
    ]
  },
  "humanity-world-wide-web": {
    "title": "เว็บเซิร์ฟเวอร์แรกเริ่มทำงาน",
    "summary": "ทิม เบอร์เนิร์สลีใช้คอมพิวเตอร์เน็กซ์ทีที่เซิร์นเปิดเบราว์เซอร์และเซิร์ฟเวอร์",
    "place": "เซิร์น สวิตเซอร์แลนด์",
    "significance": [
      "ซอฟต์แวร์ที่ใช้งานได้จริงเปิดทางให้อ่านเอกสารเชื่อมโยงผ่านเครือข่าย"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เว็บเซิร์ฟเวอร์เครื่องแรกที่เซิร์น",
    "source": [
      "Wikipedia · World Wide Web",
      "https://en.wikipedia.org/wiki/World_Wide_Web"
    ]
  },
  "humanity-personal-computer": {
    "title": "คอมโมดอร์เปิดตัวเพ็ต",
    "summary": "ต้นแบบรวมแป้นพิมพ์ จอภาพ และเครื่องบันทึกเทปไว้ในคอมพิวเตอร์เดียว",
    "place": "ลาสเวกัส สหรัฐอเมริกา",
    "significance": [
      "ผู้ซื้อใช้เครื่องสำเร็จรูปได้โดยไม่ต้องประกอบชุดอุปกรณ์เอง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · คอมพิวเตอร์ส่วนบุคคลคอมโมดอร์ PET",
    "source": [
      "Wikipedia · Personal computer",
      "https://en.wikipedia.org/wiki/Personal_computer"
    ]
  },
  "humanity-smartphone": {
    "title": "เปิดตัวโทรศัพท์แอนดรอยด์รุ่นแรก",
    "summary": "ทีโมบายล์เปิดตัวจีวันพร้อมจอสัมผัสและแป้นพิมพ์แบบเลื่อน",
    "place": "นิวยอร์ก สหรัฐอเมริกา",
    "significance": [
      "แอนดรอยด์เปิดทางให้ผู้ผลิตมือถือหลายรายใช้แพลตฟอร์มซอฟต์แวร์ร่วมกัน"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · สมาร์ตโฟนแอนดรอยด์รุ่นแรกที่วางจำหน่าย",
    "source": [
      "Wikipedia · Smartphone",
      "https://en.wikipedia.org/wiki/Smartphone"
    ]
  },
  "humanity-artificial-intelligence": {
    "title": "เอลิซาจำลองบทสนทนา",
    "summary": "โจเซฟ ไวเซนเบาม์อธิบายโปรแกรมที่แปลงวลีที่คนพิมพ์เป็นคำตอบ",
    "place": "เอ็มไอที เคมบริดจ์ สหรัฐอเมริกา",
    "significance": [
      "ปฏิกิริยาผู้ใช้ชวนถามว่าทำไมคนจึงคิดว่าเครื่องจักรเข้าใจภาษา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · การสนทนากับโปรแกรม ELIZA ผ่านเครื่องปลายทาง",
    "source": [
      "Wikipedia · Artificial intelligence",
      "https://en.wikipedia.org/wiki/Artificial_intelligence"
    ]
  },
  "humanity-human-genome-project": {
    "title": "นักวิจัยเผยแพร่ร่างจีโนมมนุษย์",
    "summary": "เครือข่ายนานาชาติตีพิมพ์การวิเคราะห์ลำดับดีเอ็นเอมนุษย์เบื้องต้น",
    "place": "ฮิงซ์ตัน อังกฤษ",
    "significance": [
      "ข้อมูลอ้างอิงสาธารณะช่วยให้นักวิจัยเทียบผลข้ามห้องทดลอง"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · นักวิจัยศึกษาจีโนมมนุษย์",
    "source": [
      "Wikipedia · Human Genome Project",
      "https://en.wikipedia.org/wiki/Human_Genome_Project"
    ]
  },
  "humanity-dolly-sheep": {
    "title": "กำเนิดแกะดอลลี",
    "summary": "ดอลลีเป็นสัตว์เลี้ยงลูกด้วยนมตัวแรกที่โคลนจากเซลล์ร่างกายของสัตว์โตเต็มวัย",
    "place": "รอสลิน สกอตแลนด์",
    "significance": [
      "การเกิดของดอลลีเปลี่ยนความเข้าใจเรื่องเซลล์ที่พัฒนาไปทำหน้าที่เฉพาะ"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · แกะดอลลี่ที่สถาบันรอสลิน",
    "source": [
      "Wikipedia · Dolly (sheep)",
      "https://en.wikipedia.org/wiki/Dolly_(sheep)"
    ]
  },
  "humanity-world-population": {
    "title": "ประชากรโลกแตะแปดพันล้านคน",
    "summary": "สหประชาชาติกำหนดวันที่ 15 พฤศจิกายนเป็นวันโดยประมาณที่ประชากรโลกถึงระดับนี้",
    "place": "สำนักงานใหญ่สหประชาชาติ นิวยอร์ก",
    "significance": [
      "ค่าประมาณสะท้อนอายุที่ยืนขึ้นและอัตราเติบโตที่แตกต่างมากในแต่ละภูมิภาค"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ผู้คนในเมืองเมื่อประชากรโลกถึงแปดพันล้านคน",
    "source": [
      "United Nations · Day of Eight Billion",
      "https://www.un.org/en/dayof8billion"
    ],
    "note": "หมุดแสดงที่ตั้งสำนักงานใหญ่สหประชาชาติ ตัวเลขนี้เป็นค่าประมาณของประชากรทั่วโลก"
  },
  "humanity-confucianism": {
    "title": "ตั้งศาลขงจื๊อที่ชวีฟู่",
    "summary": "ตามประเพณีเล่ากันว่าบ้านขงจื๊อเป็นศาลรำลึกในปีถัดจากที่เขาเสียชีวิต",
    "place": "ชวีฟู่ จีน",
    "significance": [
      "พิธีในบ้านเกิดช่วยสืบทอดชุมชนที่ยึดคำสอนของเขา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ศาลขงจื๊อที่เมืองชวีฟู่",
    "source": [
      "Wikipedia · Confucianism",
      "https://en.wikipedia.org/wiki/Confucianism"
    ]
  },
  "humanity-buddhism": {
    "title": "สงฆ์ถกพระวินัยที่ไวศาลี",
    "summary": "คัมภีร์พุทธเล่าถึงสังคายนาครั้งที่สองว่าด้วยข้อปฏิบัติที่เห็นต่างกัน รวมถึงการรับเงิน",
    "place": "ไวศาลี อินเดีย",
    "significance": [
      "บันทึกหลายสายเก็บข้อถกเถียงว่าชุมชนควรตีความกฎร่วมกันอย่างไร"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · พระสงฆ์หารือเรื่องพระวินัยที่เมืองเวสาลี",
    "source": [
      "Wikipedia · Buddhism",
      "https://en.wikipedia.org/wiki/Buddhism"
    ],
    "note": "ปีสังคายนาขึ้นอยู่กับลำดับเวลาที่ใช้กำหนดปีปรินิพพาน"
  },
  "humanity-plato": {
    "title": "เพลโตสำรวจความยุติธรรมในอุตมรัฐ",
    "summary": "บทสนทนาเรื่องความยุติธรรมเชื่อมอุปนิสัยบุคคลกับการจัดระเบียบนคร",
    "place": "เอเธนส์ กรีซ",
    "significance": [
      "นครในจินตนาการทำให้การศึกษาและอำนาจทางการเมืองเป็นโจทย์ทางปรัชญา"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · เพลโตกับคำถามเรื่องความยุติธรรม",
    "source": [
      "Wikipedia · Plato",
      "https://en.wikipedia.org/wiki/Plato"
    ]
  },
  "humanity-assassination-of-archduke-franz-ferdinand": {
    "title": "การลอบปลงพระชนม์ที่ซาราเยโว",
    "summary": "กัฟรีโล ปรินซีปยิงอาร์ชดยุกฟรันซ์ แฟร์ดีนันด์และโซฟีเมื่อวันที่ 28 มิถุนายน",
    "place": "ซาราเยโว บอสเนียและเฮอร์เซโกวีนา",
    "significance": [
      "การตัดสินใจของรัฐบาลยุโรประหว่างวิกฤตเดือนกรกฎาคมขยายเหตุลอบสังหารเป็นสงคราม"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ถนนในซาราเยโวก่อนเหตุลอบปลงพระชนม์ในปี ค.ศ. 1914",
    "source": [
      "Wikipedia · Assassination of Archduke Franz Ferdinand",
      "https://en.wikipedia.org/wiki/Assassination_of_Archduke_Franz_Ferdinand"
    ]
  },
  "humanity-normandy-landings": {
    "title": "ฝ่ายสัมพันธมิตรยกพลขึ้นบกที่นอร์ม็องดี",
    "summary": "ทหารพลร่มและกองกำลังทางทะเลโจมตีแนวป้องกันเยอรมันในวันที่ 6 มิถุนายน",
    "place": "นอร์ม็องดี ฝรั่งเศส",
    "significance": [
      "หัวหาดรองรับการปลดปล่อยฝรั่งเศสและการรุกต่อเนื่องในยุโรปตะวันตก"
    ],
    "imageCaption": "ภาพจำลองด้วย AI · ทหารฝ่ายสัมพันธมิตรขึ้นฝั่งที่นอร์ม็องดี",
    "source": [
      "Wikipedia · Normandy landings",
      "https://en.wikipedia.org/wiki/Normandy_landings"
    ]
  }
};

export const humanityLocations = {
  ...additionalHumanityLocations,
  ...ancientLifeLocations,
  ...dinosaurLocations,
  "humanity-sahelanthropus": [
    16.25,
    17.48,
    "africa",
    "Toros-Menalla, Chad",
    true,
    {
      "th": "ทอรอสเมนัลลา ชาด"
    }
  ],
  "humanity-ardipithecus": [
    10.5,
    40.5,
    "africa",
    "Aramis, Ethiopia",
    true,
    {
      "th": "อารามิส เอธิโอเปีย"
    }
  ],
  "humanity-australopithecus-afarensis": [
    11.14,
    40.61,
    "africa",
    "Hadar, Ethiopia",
    true,
    {
      "th": "ฮาดาร์ เอธิโอเปีย"
    }
  ],
  "humanity-lomekwi": [
    3.91,
    35.85,
    "africa",
    "Lomekwi, Kenya",
    true,
    {
      "th": "โลเมกวี เคนยา"
    }
  ],
  "humanity-homo-habilis": [
    -2.99,
    35.35,
    "africa",
    "Olduvai Gorge, Tanzania",
    true,
    {
      "th": "โอลดูไว แทนซาเนีย"
    }
  ],
  "humanity-homo-erectus": [
    41.33,
    44.34,
    "asia",
    "Dmanisi, Georgia",
    true,
    {
      "th": "ดมานิซี จอร์เจีย"
    }
  ],
  "humanity-control-of-fire-by-early-humans": [
    -27.85,
    23.55,
    "africa",
    "Wonderwerk Cave, South Africa",
    true,
    {
      "th": "ถ้ำวันเดอร์เวิร์ก แอฟริกาใต้"
    }
  ],
  "humanity-neanderthal": [
    45.55,
    15.88,
    "europe",
    "Krapina, Croatia",
    true,
    {
      "th": "คราปินา โครเอเชีย"
    }
  ],
  "humanity-denisovan": [
    35.45,
    102.57,
    "asia",
    "Baishiya Cave, China",
    true,
    {
      "th": "ถ้ำไป๋สือหยา จีน"
    }
  ],
  "humanity-early-modern-human": [
    31.85,
    -8.87,
    "africa",
    "Jebel Irhoud, Morocco",
    true,
    {
      "th": "เจเบลอีร์ฮูด โมร็อกโก"
    }
  ],
  "humanity-recent-african-origin-of-modern-humans": [
    15.6,
    39.5,
    "africa",
    "Red Sea region",
    true,
    {
      "th": "ภูมิภาคทะเลแดง"
    }
  ],
  "humanity-early-human-migrations": [
    -12.5,
    132.89,
    "oceania",
    "Arnhem Land, Australia",
    true,
    {
      "th": "อาร์เนมแลนด์ ออสเตรเลีย"
    }
  ],
  "humanity-paleolithic": [
    1.55,
    117.27,
    "asia",
    "East Kalimantan, Indonesia",
    true,
    {
      "th": "กาลีมันตันตะวันออก อินโดนีเซีย"
    }
  ],
  "humanity-upper-paleolithic": [
    48.55,
    10.17,
    "europe",
    "Hohlenstein-Stadel, Germany",
    true,
    {
      "th": "โฮเลินชไตน์ชตาเดิล เยอรมนี"
    }
  ],
  "humanity-cave-painting": [
    44.39,
    4.42,
    "europe",
    "Chauvet Cave, France",
    true,
    {
      "th": "ถ้ำโชเว ฝรั่งเศส"
    }
  ],
  "humanity-peopling-of-the-americas": [
    32.78,
    -106.17,
    "north-america",
    "White Sands, New Mexico",
    true,
    {
      "th": "ไวต์แซนส์ นิวเม็กซิโก"
    }
  ],
  "humanity-beringia": [
    65.6,
    -168.0,
    "north-america",
    "Bering Strait",
    true,
    {
      "th": "ช่องแคบเบริง"
    }
  ],
  "humanity-neolithic-revolution": [
    35.87,
    38.4,
    "asia",
    "Middle Euphrates, Syria",
    true,
    {
      "th": "ลุ่มยูเฟรทีสตอนกลาง ซีเรีย"
    }
  ],
  "humanity-gobekli-tepe": [
    37.22,
    38.92,
    "asia",
    "Göbekli Tepe, Türkiye",
    true,
    {
      "th": "เกอเบกลีเทเป ตุรกี"
    }
  ],
  "humanity-jericho": [
    31.87,
    35.44,
    "asia",
    "Tell es-Sultan, Jericho",
    true,
    {
      "th": "เทลล์เอสสุลต่าน เจริโค"
    }
  ],
  "humanity-neolithic": [
    38.35,
    34.23,
    "asia",
    "Aşıklı Höyük, Türkiye",
    true,
    {
      "th": "อาชึคลึเฮอยึก ตุรกี"
    }
  ],
  "humanity-catalhoyuk": [
    37.67,
    32.83,
    "asia",
    "Çatalhöyük, Türkiye",
    true,
    {
      "th": "ชาทัลเฮอยึค ตุรกี"
    }
  ],
  "humanity-rice": [
    30.98,
    119.96,
    "asia",
    "Lower Yangtze, China",
    true,
    {
      "th": "ลุ่มแยงซีตอนล่าง จีน"
    }
  ],
  "humanity-maize": [
    18.4,
    -99.75,
    "north-america",
    "Balsas basin, Mexico",
    true,
    {
      "th": "ลุ่มน้ำบัลซัส เม็กซิโก"
    }
  ],
  "humanity-history-of-agriculture": [
    -5.78,
    144.33,
    "oceania",
    "Kuk Swamp, Papua New Guinea",
    true,
    {
      "th": "บึงกุก ปาปัวนิวกินี"
    }
  ],
  "humanity-sumer": [
    31.32,
    45.64,
    "asia",
    "Uruk, Iraq",
    true,
    {
      "th": "อูรุก อิรัก"
    }
  ],
  "humanity-egyptian-hieroglyphs": [
    26.18,
    31.91,
    "africa",
    "Abydos, Egypt",
    true,
    {
      "th": "อบีดอส อียิปต์"
    }
  ],
  "humanity-cuneiform": [
    31.78,
    45.48,
    "asia",
    "Shuruppak, Iraq",
    true,
    {
      "th": "ชูรุปปัก อิรัก"
    }
  ],
  "humanity-ancient-egypt": [
    29.98,
    31.13,
    "africa",
    "Giza, Egypt",
    true,
    {
      "th": "กิซา อียิปต์"
    }
  ],
  "humanity-indus-valley-civilisation": [
    27.33,
    68.14,
    "asia",
    "Mohenjo-daro, Pakistan",
    true,
    {
      "th": "โมเฮนโจดาโร ปากีสถาน"
    }
  ],
  "humanity-shang-dynasty": [
    36.12,
    114.32,
    "asia",
    "Anyang, China",
    true,
    {
      "th": "อันหยาง จีน"
    }
  ],
  "humanity-late-bronze-age-collapse": [
    35.6,
    35.78,
    "asia",
    "Ugarit, Syria",
    true,
    {
      "th": "อูการิต ซีเรีย"
    }
  ],
  "humanity-iron-age": [
    47.56,
    13.65,
    "europe",
    "Hallstatt, Austria",
    true,
    {
      "th": "ฮัลล์ชตัทท์ ออสเตรีย"
    }
  ],
  "humanity-mesopotamia": [
    32.54,
    44.42,
    "asia",
    "Babylon, Iraq",
    true,
    {
      "th": "บาบิโลน อิรัก"
    }
  ],
  "humanity-achaemenid-empire": [
    34.39,
    47.44,
    "asia",
    "Behistun, Iran",
    true,
    {
      "th": "เบฮิสตุน อิหร่าน"
    }
  ],
  "humanity-peloponnesian-war": [
    37.07,
    15.29,
    "europe",
    "Syracuse, Sicily",
    true,
    {
      "th": "ซีราคิวส์ ซิซิลี"
    }
  ],
  "humanity-maurya-empire": [
    20.19,
    85.84,
    "asia",
    "Dhauli, India",
    true,
    {
      "th": "เธาลี อินเดีย"
    }
  ],
  "humanity-qin-dynasty": [
    25.61,
    110.67,
    "asia",
    "Lingqu Canal, China",
    true,
    {
      "th": "คลองหลิงฉวี จีน"
    }
  ],
  "humanity-han-dynasty": [
    34.26,
    108.94,
    "asia",
    "Chang’an, China",
    true,
    {
      "th": "ฉางอาน จีน"
    }
  ],
  "humanity-silk-road": [
    40.15,
    94.68,
    "asia",
    "Dunhuang, China",
    true,
    {
      "th": "ตุนหวง จีน"
    }
  ],
  "humanity-roman-republic": [
    42.85,
    13.58,
    "europe",
    "Asculum, Italy",
    true,
    {
      "th": "อัสกูลุม อิตาลี"
    }
  ],
  "humanity-punic-wars": [
    36.1,
    9.3,
    "africa",
    "Zama region, Tunisia",
    true,
    {
      "th": "บริเวณซามา ตูนิเซีย"
    }
  ],
  "humanity-christianity": [
    40.64,
    22.94,
    "europe",
    "Thessalonica, Greece",
    true,
    {
      "th": "เทสซาโลนิกา กรีซ"
    }
  ],
  "humanity-gupta-empire": [
    23.54,
    77.77,
    "asia",
    "Udayagiri, India",
    true,
    {
      "th": "อุทัยคีรี อินเดีย"
    }
  ],
  "humanity-roman-empire": [
    41.89,
    12.48,
    "europe",
    "Rome, Italy",
    true,
    {
      "th": "โรม อิตาลี"
    }
  ],
  "humanity-maya-civilization": [
    17.48,
    -92.05,
    "north-america",
    "Palenque, Mexico",
    true,
    {
      "th": "ปาเลงเก เม็กซิโก"
    }
  ],
  "humanity-byzantine-empire": [
    41.006,
    28.975,
    "europe",
    "Constantinople",
    true,
    {
      "th": "คอนสแตนติโนเปิล"
    }
  ],
  "humanity-islam": [
    24.47,
    39.61,
    "asia",
    "Medina, Arabia",
    true,
    {
      "th": "เมดินา อาระเบีย"
    }
  ],
  "humanity-umayyad-caliphate": [
    36.14,
    -5.35,
    "europe",
    "Gibraltar",
    true,
    {
      "th": "ยิบรอลตาร์"
    }
  ],
  "humanity-abbasid-caliphate": [
    33.34,
    44.38,
    "asia",
    "Baghdad, Iraq",
    true,
    {
      "th": "แบกแดด อิรัก"
    }
  ],
  "humanity-islamic-golden-age": [
    33.34,
    44.38,
    "asia",
    "Baghdad, Iraq",
    true,
    {
      "th": "แบกแดด อิรัก"
    }
  ],
  "humanity-tang-dynasty": [
    42.9,
    71.37,
    "asia",
    "Talas Valley",
    true,
    {
      "th": "หุบเขาทาลัส"
    }
  ],
  "humanity-viking-age": [
    55.68,
    -1.8,
    "europe",
    "Lindisfarne, England",
    true,
    {
      "th": "ลินดิสฟาร์น อังกฤษ"
    }
  ],
  "humanity-song-dynasty": [
    30.66,
    104.06,
    "asia",
    "Chengdu, China",
    true,
    {
      "th": "เฉิงตู จีน"
    }
  ],
  "humanity-gunpowder": [
    34.8,
    114.3,
    "asia",
    "Kaifeng, China",
    true,
    {
      "th": "ไคเฟิง จีน"
    }
  ],
  "humanity-compass": [
    23.13,
    113.26,
    "asia",
    "Guangzhou, China",
    true,
    {
      "th": "กว่างโจว จีน"
    }
  ],
  "humanity-khmer-empire": [
    13.6,
    103.96,
    "asia",
    "Banteay Srei, Cambodia",
    true,
    {
      "th": "บันทายศรี กัมพูชา"
    }
  ],
  "humanity-crusades": [
    33.51,
    36.29,
    "asia",
    "Damascus, Syria",
    true,
    {
      "th": "ดามัสกัส ซีเรีย"
    }
  ],
  "humanity-mongol-empire": [
    47.2,
    102.83,
    "asia",
    "Karakorum, Mongolia",
    true,
    {
      "th": "คาราโครัม มองโกเลีย"
    }
  ],
  "humanity-yuan-dynasty": [
    42.36,
    116.18,
    "asia",
    "Shangdu, China",
    true,
    {
      "th": "ซ่างตู จีน"
    }
  ],
  "humanity-hundred-years-war": [
    50.46,
    2.14,
    "europe",
    "Azincourt, France",
    true,
    {
      "th": "อาแซ็งกูร์ ฝรั่งเศส"
    }
  ],
  "humanity-black-death": [
    38.19,
    15.56,
    "europe",
    "Messina, Sicily",
    true,
    {
      "th": "เมสซีนา ซิซิลี"
    }
  ],
  "humanity-renaissance": [
    45.46,
    9.19,
    "europe",
    "Milan, Italy",
    true,
    {
      "th": "มิลาน อิตาลี"
    }
  ],
  "humanity-columbian-exchange": [
    19.89,
    -71.06,
    "north-america",
    "La Isabela, Hispaniola",
    true,
    {
      "th": "ลาอิซาเบลา ฮิสปันโยลา"
    }
  ],
  "humanity-reformation": [
    48.37,
    10.9,
    "europe",
    "Augsburg, Germany",
    true,
    {
      "th": "เอาก์สบวร์ก เยอรมนี"
    }
  ],
  "humanity-scientific-revolution": [
    43.77,
    11.25,
    "europe",
    "Florence, Italy",
    true,
    {
      "th": "ฟลอเรนซ์ อิตาลี"
    }
  ],
  "humanity-atlantic-slave-trade": [
    5.08,
    -1.35,
    "africa",
    "Elmina, Ghana",
    true,
    {
      "th": "เอลมินา กานา"
    }
  ],
  "humanity-dutch-east-india-company": [
    -6.13,
    106.81,
    "asia",
    "Batavia, Indonesia",
    true,
    {
      "th": "บาตาเวีย อินโดนีเซีย"
    }
  ],
  "humanity-thirty-years-war": [
    50.09,
    14.4,
    "europe",
    "Prague, Czechia",
    true,
    {
      "th": "ปราก เช็กเกีย"
    }
  ],
  "humanity-english-civil-war": [
    52.42,
    -0.99,
    "europe",
    "Naseby, England",
    true,
    {
      "th": "เนสบี อังกฤษ"
    }
  ],
  "humanity-glorious-revolution": [
    50.39,
    -3.52,
    "europe",
    "Brixham, England",
    true,
    {
      "th": "บริกซัม อังกฤษ"
    }
  ],
  "humanity-american-revolution": [
    40.22,
    -74.76,
    "north-america",
    "Trenton, USA",
    true,
    {
      "th": "เทรนตัน สหรัฐอเมริกา"
    }
  ],
  "humanity-french-revolution": [
    48.85,
    2.37,
    "europe",
    "Paris, France",
    true,
    {
      "th": "ปารีส ฝรั่งเศส"
    }
  ],
  "humanity-industrial-revolution": [
    53.11,
    -1.56,
    "europe",
    "Cromford, England",
    true,
    {
      "th": "ครอมฟอร์ด อังกฤษ"
    }
  ],
  "humanity-steam-engine": [
    52.52,
    -2.08,
    "europe",
    "Dudley, England",
    true,
    {
      "th": "ดัดลีย์ อังกฤษ"
    }
  ],
  "humanity-railway-transport": [
    53.4,
    -2.98,
    "europe",
    "Liverpool, England",
    true,
    {
      "th": "ลิเวอร์พูล อังกฤษ"
    }
  ],
  "humanity-napoleonic-wars": [
    50.68,
    4.41,
    "europe",
    "Waterloo, Belgium",
    true,
    {
      "th": "วอเตอร์ลู เบลเยียม"
    }
  ],
  "humanity-american-civil-war": [
    39.81,
    -77.23,
    "north-america",
    "Gettysburg, USA",
    true,
    {
      "th": "เกตตีสเบิร์ก สหรัฐอเมริกา"
    }
  ],
  "humanity-world-war-i": [
    49.16,
    5.38,
    "europe",
    "Verdun, France",
    true,
    {
      "th": "แวร์เดิง ฝรั่งเศส"
    }
  ],
  "humanity-russian-revolution": [
    59.94,
    30.31,
    "europe",
    "Petrograd, Russia",
    true,
    {
      "th": "เปโตรกราด รัสเซีย"
    }
  ],
  "humanity-treaty-of-versailles": [
    48.8,
    2.12,
    "europe",
    "Versailles, France",
    true,
    {
      "th": "แวร์ซาย ฝรั่งเศส"
    }
  ],
  "humanity-great-depression": [
    40.71,
    -74.01,
    "north-america",
    "Wall Street, New York",
    true,
    {
      "th": "วอลล์สตรีต นิวยอร์ก"
    }
  ],
  "humanity-world-war-ii": [
    54.41,
    18.67,
    "europe",
    "Westerplatte, Poland",
    true,
    {
      "th": "เวสเทอร์พลัทเทอ โปแลนด์"
    }
  ],
  "humanity-the-holocaust": [
    50.03,
    19.2,
    "europe",
    "Auschwitz, Poland",
    true,
    {
      "th": "เอาชวิทซ์ โปแลนด์"
    }
  ],
  "humanity-united-nations": [
    37.78,
    -122.42,
    "north-america",
    "San Francisco, USA",
    true,
    {
      "th": "ซานฟรานซิสโก สหรัฐอเมริกา"
    }
  ],
  "humanity-atomic-bombings-of-hiroshima-and-nagasaki": [
    34.39,
    132.45,
    "asia",
    "Hiroshima, Japan",
    true,
    {
      "th": "ฮิโรชิมะ ญี่ปุ่น"
    }
  ],
  "humanity-cold-war": [
    42.37,
    -71.12,
    "north-america",
    "Cambridge, Massachusetts",
    true,
    {
      "th": "เคมบริดจ์ แมสซาชูเซตส์"
    }
  ],
  "humanity-berlin-wall": [
    52.55,
    13.4,
    "europe",
    "Berlin, Germany",
    true,
    {
      "th": "เบอร์ลิน เยอรมนี"
    }
  ],
  "humanity-korean-war": [
    37.96,
    126.67,
    "asia",
    "Panmunjom, Korea",
    true,
    {
      "th": "ปันมุนจอม เกาหลี"
    }
  ],
  "humanity-vietnam-war": [
    10.78,
    106.69,
    "asia",
    "Saigon, Vietnam",
    true,
    {
      "th": "ไซ่ง่อน เวียดนาม"
    }
  ],
  "humanity-cuban-missile-crisis": [
    22.66,
    -83.38,
    "north-america",
    "San Cristóbal, Cuba",
    true,
    {
      "th": "ซานคริสโตบัล คิวบา"
    }
  ],
  "humanity-space-race": [
    28.57,
    -80.65,
    "north-america",
    "Kennedy Space Center, USA",
    true,
    {
      "th": "ศูนย์อวกาศเคนเนดี สหรัฐอเมริกา"
    }
  ],
  "humanity-apollo-11": [
    13.32,
    -169.15,
    "north-america",
    "North Pacific splashdown",
    true,
    {
      "th": "จุดลงทะเลแปซิฟิกเหนือ"
    }
  ],
  "humanity-international-space-station": [
    45.96,
    63.31,
    "asia",
    "Baikonur, Kazakhstan",
    true,
    {
      "th": "ไบโคนูร์ คาซัคสถาน"
    }
  ],
  "humanity-internet": [
    42.28,
    -83.74,
    "north-america",
    "Ann Arbor, USA",
    true,
    {
      "th": "แอนอาร์เบอร์ สหรัฐอเมริกา"
    }
  ],
  "humanity-world-wide-web": [
    46.23,
    6.05,
    "europe",
    "CERN, Switzerland",
    true,
    {
      "th": "เซิร์น สวิตเซอร์แลนด์"
    }
  ],
  "humanity-personal-computer": [
    36.17,
    -115.14,
    "north-america",
    "Las Vegas, USA",
    true,
    {
      "th": "ลาสเวกัส สหรัฐอเมริกา"
    }
  ],
  "humanity-smartphone": [
    40.75,
    -73.99,
    "north-america",
    "New York, USA",
    true,
    {
      "th": "นิวยอร์ก สหรัฐอเมริกา"
    }
  ],
  "humanity-artificial-intelligence": [
    42.36,
    -71.09,
    "north-america",
    "MIT, Cambridge, USA",
    true,
    {
      "th": "เอ็มไอที เคมบริดจ์ สหรัฐอเมริกา"
    }
  ],
  "humanity-human-genome-project": [
    52.08,
    0.19,
    "europe",
    "Hinxton, England",
    true,
    {
      "th": "ฮิงซ์ตัน อังกฤษ"
    }
  ],
  "humanity-dolly-sheep": [
    55.86,
    -3.2,
    "europe",
    "Roslin, Scotland",
    true,
    {
      "th": "รอสลิน สกอตแลนด์"
    }
  ],
  "humanity-world-population": [
    40.75,
    -73.97,
    "north-america",
    "UN Headquarters, New York",
    true,
    {
      "th": "สำนักงานใหญ่สหประชาชาติ นิวยอร์ก"
    }
  ],
  "humanity-confucianism": [
    35.6,
    116.99,
    "asia",
    "Qufu, China",
    true,
    {
      "th": "ชวีฟู่ จีน"
    }
  ],
  "humanity-buddhism": [
    25.99,
    85.13,
    "asia",
    "Vaishali, India",
    true,
    {
      "th": "ไวศาลี อินเดีย"
    }
  ],
  "humanity-plato": [
    37.98,
    23.72,
    "europe",
    "Athens, Greece",
    true,
    {
      "th": "เอเธนส์ กรีซ"
    }
  ],
  "humanity-assassination-of-archduke-franz-ferdinand": [
    43.86,
    18.43,
    "europe",
    "Sarajevo, Bosnia and Herzegovina",
    true,
    {
      "th": "ซาราเยโว บอสเนียและเฮอร์เซโกวีนา"
    }
  ],
  "humanity-normandy-landings": [
    49.37,
    -0.88,
    "europe",
    "Normandy, France",
    true,
    {
      "th": "นอร์ม็องดี ฝรั่งเศส"
    }
  ]
};
