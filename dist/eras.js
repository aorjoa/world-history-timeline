import { periods, lanes, present } from "./timeline-metadata.js";
import { toAxis, toYear, yearLabel } from "./dates.js?v=stable-grid";

const met = (path) => ["The Metropolitan Museum of Art", "https://www.metmuseum.org/" + path];
const iranica = (path) => ["Encyclopaedia Iranica", "https://www.iranicaonline.org/articles/" + path + "/"];
const columbia = (path) => ["Columbia University · Asia for Educators", "https://afe.easia.columbia.edu/" + path];

const content = {
  "Indus cities": {
    image: "harappan-cities", source: met("toah/ht/02/ssa.html"),
    en: {
      summary: "Harappa, Mohenjo-daro, and other Indus settlements formed a network of cities across present-day Pakistan and northwestern India. Planned streets, drainage, and shared craft traditions reveal a highly organized urban society.",
      significance: ["Cities were connected through trade and standardized weights.", "Seals and inscriptions preserve a writing system that remains undeciphered."],
      note: "The bar covers the Mature Harappan urban phase. Earlier settlements and later regional cultures extend beyond these dates.",
    },
    th: {
      summary: "ฮารัปปา โมเฮนโจดาโร และชุมชนอื่นในลุ่มแม่น้ำสินธุเชื่อมโยงกันเป็นเครือข่ายเมืองในพื้นที่ปากีสถานและอินเดียตะวันตกเฉียงเหนือในปัจจุบัน ผังถนน ระบบระบายน้ำ และงานช่างที่มีรูปแบบร่วมกันสะท้อนสังคมเมืองที่จัดระบบอย่างซับซ้อน",
      significance: ["การค้าและระบบมาตราชั่งน้ำหนักร่วมกันเชื่อมเมืองต่าง ๆ เข้าด้วยกัน", "ตราประทับและจารึกแสดงระบบอักษรที่ยังถอดความไม่ได้"],
      note: "แถบนี้แสดงช่วงสังคมเมืองฮารัปปาที่เจริญเต็มที่ ชุมชนยุคก่อนหน้าและวัฒนธรรมท้องถิ่นยุคหลังมีช่วงเวลากว้างกว่านี้",
    },
  },
  "Maurya Empire": {
    image: "ashoka-lumbini-pillar", source: met("essays/mauryan-empire-ca-323-185-b-c"),
    en: {
      summary: "The Mauryan dynasty united much of the Indian subcontinent from its capital at Pataliputra. Under Ashoka, imperial inscriptions promoted ethical conduct and concern for the welfare of people and animals.",
      significance: ["A large administration linked distant regions of South Asia.", "Ashoka's patronage helped Buddhist communities and monuments develop."],
      note: "The beginning of Mauryan rule is variously dated around 324–321 BCE. The timeline uses approximately 322 BCE.",
    },
    th: {
      summary: "ราชวงศ์เมารยะรวบรวมพื้นที่ส่วนใหญ่ของอนุทวีปอินเดีย โดยมีศูนย์กลางที่ปาฏลีบุตร ในรัชสมัยพระเจ้าอโศก จารึกของจักรวรรดิส่งเสริมการประพฤติธรรมและความเอาใจใส่ต่อสวัสดิภาพของมนุษย์และสัตว์",
      significance: ["ระบบบริหารขนาดใหญ่เชื่อมพื้นที่ห่างไกลในเอเชียใต้", "การอุปถัมภ์ของพระเจ้าอโศกสนับสนุนชุมชนสงฆ์และพุทธสถาน"],
      note: "นักประวัติศาสตร์กำหนดจุดเริ่มต้นราชวงศ์เมารยะต่างกันในช่วงราว 324–321 ปีก่อน ค.ศ. เส้นเวลานี้ใช้ราว 322 ปีก่อน ค.ศ.",
    },
  },
  "Gupta period": {
    image: "ajanta-caves-expanded", source: met("essays/buddhism-and-buddhist-art"),
    en: {
      summary: "Gupta rulers and regional patrons supported a flourishing of religious art in northern India. Sculptors developed influential images of the Buddha, combining earlier traditions into forms that traveled widely across Asia.",
      significance: ["Sarnath and Mathura became important centers of Buddhist sculpture.", "Gupta images helped shape later artistic traditions beyond India."],
      note: "These dates are approximate. Artistic traditions continued across changing political boundaries.",
    },
    th: {
      summary: "ผู้ปกครองคุปตะและผู้อุปถัมภ์ท้องถิ่นสนับสนุนความรุ่งเรืองของศิลปะศาสนาในอินเดียเหนือ ประติมากรผสานแนวทางจากยุคก่อนเพื่อสร้างพระพุทธรูปที่มีอิทธิพลและแพร่หลายไปทั่วเอเชีย",
      significance: ["สารนาถและมถุราเป็นศูนย์กลางสำคัญของประติมากรรมพุทธศาสนา", "พระพุทธรูปแบบคุปตะส่งอิทธิพลต่อศิลปะในดินแดนนอกอินเดีย"],
      note: "ช่วงเวลาเป็นค่าประมาณ ประเพณีศิลปะดำเนินต่อเนื่องข้ามการเปลี่ยนแปลงเขตอำนาจทางการเมือง",
    },
  },
  "Aegean Bronze Age": {
    image: "minoan-palaces", source: met("met-publications/greek-art-of-the-aegean-islands"),
    en: {
      summary: "Island communities, Minoan centers on Crete, and Mycenaean kingdoms on the Greek mainland developed through seaborne exchange. Palaces, painted pottery, and metalwork reveal a diverse world connected across the Aegean.",
      significance: ["Maritime trade carried materials and artistic ideas between communities.", "Minoan and Mycenaean cultures laid foundations for later Greek traditions."],
      note: "This broad era combines several cultures and regional chronologies. It does not represent a single state.",
    },
    th: {
      summary: "ชุมชนบนเกาะ ศูนย์กลางมิโนอันบนเกาะครีต และอาณาจักรไมซีเนียนบนแผ่นดินใหญ่กรีซเติบโตผ่านการแลกเปลี่ยนทางทะเล พระราชวัง เครื่องปั้นดินเผาเขียนสี และงานโลหะเผยให้เห็นโลกอีเจียนที่หลากหลายและเชื่อมถึงกัน",
      significance: ["การค้าทางทะเลนำวัตถุดิบและแนวคิดศิลปะไปสู่ชุมชนต่าง ๆ", "วัฒนธรรมมิโนอันและไมซีเนียนเป็นพื้นฐานส่วนหนึ่งของประเพณีกรีกยุคหลัง"],
      note: "ยุคกว้างนี้ครอบคลุมหลายวัฒนธรรมที่มีลำดับเวลาต่างกัน และไม่ได้หมายถึงรัฐเดียว",
    },
  },
  "Archaic Period": {
    image: "solons-reforms", source: met("essays/greek-art-in-the-archaic-period"),
    en: {
      summary: "Greek city-states grew as settlements and trade expanded around the Mediterranean and Black Sea. Contact with neighboring societies encouraged new artistic forms and helped shape the distinctive culture of the polis.",
      significance: ["Independent city-states developed different forms of government.", "Temples, figure sculpture, and painted pottery became major forms of public expression."],
    },
    th: {
      summary: "นครรัฐกรีกเติบโตพร้อมการตั้งถิ่นฐานและการค้ารอบทะเลเมดิเตอร์เรเนียนและทะเลดำ การติดต่อกับสังคมเพื่อนบ้านนำมาสู่รูปแบบศิลปะใหม่ และช่วยก่อรูปวัฒนธรรมเฉพาะของนครรัฐหรือโปลิส",
      significance: ["นครรัฐอิสระพัฒนาระบบการปกครองที่แตกต่างกัน", "วิหาร ประติมากรรมบุคคล และเครื่องปั้นดินเผาเขียนสีเป็นสื่อสำคัญในสังคม"],
    },
  },
  "Classical Period": {
    image: "aristotle-lyceum", source: met("essays/the-art-of-classical-greece-ca-480-323-b-c"),
    en: {
      summary: "After the Persian Wars, Athens became a powerful center of Greek politics and culture. Rivalry among city-states accompanied remarkable achievements in architecture, sculpture, drama, and philosophical inquiry.",
      significance: ["Athenian power supported major building projects on the Acropolis.", "Artists explored balanced proportions and convincing representations of the human figure."],
      note: "The death of Alexander in 323 BCE conventionally marks the transition to the Hellenistic period.",
    },
    th: {
      summary: "หลังสงครามกับเปอร์เซีย เอเธนส์ก้าวขึ้นเป็นศูนย์กลางอำนาจและวัฒนธรรมกรีก ความขัดแย้งระหว่างนครรัฐเกิดขึ้นควบคู่กับความสำเร็จด้านสถาปัตยกรรม ประติมากรรม ละคร และการศึกษาปรัชญา",
      significance: ["อำนาจของเอเธนส์สนับสนุนโครงการก่อสร้างสำคัญบนอะโครโพลิส", "ศิลปินศึกษาสัดส่วนที่สมดุลและการแสดงรูปร่างมนุษย์อย่างมีชีวิตชีวา"],
      note: "โดยทั่วไปใช้การสิ้นพระชนม์ของอเล็กซานเดอร์ใน 323 ปีก่อน ค.ศ. เป็นจุดเปลี่ยนสู่ยุคเฮลเลนิสติก",
    },
  },
  "Hellenistic Period": {
    image: "rome-sacks-corinth", source: met("essays/art-of-the-hellenistic-age-and-the-hellenistic-tradition"),
    en: {
      summary: "After Alexander's empire fragmented, successor kingdoms connected Greek-speaking communities with Egypt and western Asia. Royal courts and prosperous cities supported libraries, scholarship, and art for an increasingly international public.",
      significance: ["Alexandria and Pergamon became important centers of learning and royal patronage.", "Sculpture explored emotion, movement, and a wider range of human subjects."],
    },
    th: {
      summary: "หลังจักรวรรดิของอเล็กซานเดอร์แตกออก อาณาจักรผู้สืบทอดเชื่อมชุมชนที่ใช้ภาษากรีกกับอียิปต์และเอเชียตะวันตก ราชสำนักและเมืองมั่งคั่งสนับสนุนห้องสมุด วิชาการ และศิลปะสำหรับสังคมที่หลากหลายขึ้น",
      significance: ["อเล็กซานเดรียและเปอร์กามอนเป็นศูนย์กลางการเรียนรู้และการอุปถัมภ์จากราชสำนัก", "ประติมากรรมแสดงอารมณ์ การเคลื่อนไหว และผู้คนหลายกลุ่มมากขึ้น"],
    },
  },
  "Byzantine Empire": {
    image: "fourth-crusade-constantinople", source: met("essays/byzantium-ca-330-1453"),
    en: {
      summary: "The eastern Roman Empire continued around Constantinople for more than a thousand years. Roman institutions, Greek learning, and Christianity shaped a society whose art and religious traditions influenced neighboring regions.",
      significance: ["Churches, mosaics, and icons expressed imperial and religious authority.", "Constantinople connected Mediterranean trade and diplomacy with the Black Sea and Asia."],
      note: "The Fourth Crusade disrupted imperial rule in 1204. Constantinople was recovered in 1261 and captured by the Ottomans in 1453.",
    },
    th: {
      summary: "จักรวรรดิโรมันตะวันออกดำรงต่อโดยมีศูนย์กลางที่คอนสแตนติโนเปิลยาวนานกว่าพันปี สถาบันแบบโรมัน วิชาการกรีก และคริสต์ศาสนาหล่อหลอมสังคมที่ส่งอิทธิพลทางศิลปะและศาสนาไปยังดินแดนใกล้เคียง",
      significance: ["โบสถ์ โมเสก และภาพไอคอนแสดงอำนาจของจักรวรรดิและศาสนา", "คอนสแตนติโนเปิลเชื่อมการค้าและการทูตในเมดิเตอร์เรเนียนกับทะเลดำและเอเชีย"],
      note: "สงครามครูเสดครั้งที่สี่ทำให้อำนาจจักรวรรดิสะดุดใน ค.ศ. 1204 เมืองหลวงได้รับการกู้คืนใน ค.ศ. 1261 และถูกออตโตมันยึดใน ค.ศ. 1453",
    },
  },
  "Ottoman rule": {
    image: "fall-of-constantinople", source: ["Hellenic Ministry of Foreign Affairs", "https://www.mfa.gr/cyprus/en/about-greece/history-and-culture/history/"],
    en: {
      summary: "Much of the Greek-speaking world became part of the Ottoman Empire after the end of Byzantine rule. Religious communities and local traditions continued within a changing imperial setting, before the independence struggle that began in 1821.",
      significance: ["Greek identity and cultural traditions continued under Ottoman administration.", "The independence movement led to the recognition of a modern Greek state."],
      note: "Ottoman control began and ended at different times across Greek regions. The bar uses 1453 and 1821 as broad landmarks.",
    },
    th: {
      summary: "พื้นที่ส่วนใหญ่ของโลกที่ใช้ภาษากรีกเข้าเป็นส่วนหนึ่งของจักรวรรดิออตโตมันหลังการสิ้นสุดอำนาจไบแซนไทน์ ชุมชนศาสนาและประเพณีท้องถิ่นดำเนินต่อภายใต้จักรวรรดิ ก่อนการต่อสู้เพื่อเอกราชที่เริ่มใน ค.ศ. 1821",
      significance: ["อัตลักษณ์และประเพณีกรีกดำรงต่อภายใต้การบริหารของออตโตมัน", "ขบวนการเอกราชนำไปสู่การรับรองรัฐกรีซสมัยใหม่"],
      note: "อำนาจออตโตมันเริ่มและสิ้นสุดต่างเวลากันในแต่ละพื้นที่ แถบนี้ใช้ ค.ศ. 1453 และ 1821 เป็นหมุดหมายโดยรวม",
    },
  },
  "Independent Greece": {
    image: "first-modern-olympics", source: ["Hellenic Ministry of Foreign Affairs", "https://200years.mfa.gr/en/international-treaties-en/"],
    en: {
      summary: "International agreements recognized an independent Greek state in 1830 after the war of independence. The settlement established the basis for a new state's institutions, borders, and relations with other powers.",
      significance: ["The London Protocol of 1830 was a landmark in recognition of independence.", "Further negotiations in 1832 helped settle the monarchy and the state's early boundaries."],
      note: "The bar extends to the present. Its starting date marks international recognition rather than the start of the 1821 uprising.",
    },
    th: {
      summary: "ข้อตกลงระหว่างประเทศรับรองรัฐกรีซเอกราชใน ค.ศ. 1830 หลังสงครามกู้เอกราช ข้อตกลงเหล่านี้วางรากฐานให้สถาบัน เขตแดน และความสัมพันธ์กับมหาอำนาจของรัฐใหม่",
      significance: ["พิธีสารลอนดอน ค.ศ. 1830 เป็นหมุดหมายสำคัญของการรับรองเอกราช", "การเจรจาใน ค.ศ. 1832 ช่วยกำหนดระบอบกษัตริย์และเขตแดนระยะแรก"],
      note: "แถบนี้ต่อเนื่องถึงปัจจุบัน ปีเริ่มต้นหมายถึงการรับรองเอกราชระหว่างประเทศ ซึ่งเกิดหลังการลุกฮือใน ค.ศ. 1821",
    },
  },
  "Etruscan cities": {
    image: "villanovan-communities", source: met("essays/etruscan-art"),
    en: {
      summary: "Etruscan culture developed from Villanovan communities in central Italy. Wealth from metalworking and Mediterranean exchange supported distinctive cities, sanctuaries, tomb paintings, and bronze craftsmanship.",
      significance: ["Contacts with Greek settlements encouraged artistic exchange.", "Etruscan practices influenced the religion, engineering, and public life of early Rome."],
      note: "The bar emphasizes early urban development. Etruscan communities and traditions continued well after 500 BCE.",
    },
    th: {
      summary: "วัฒนธรรมอิทรัสกันพัฒนาจากชุมชนวิลลาโนวาในอิตาลีตอนกลาง ความมั่งคั่งจากโลหกรรมและการแลกเปลี่ยนในเมดิเตอร์เรเนียนสนับสนุนเมือง ศาสนสถาน ภาพเขียนในสุสาน และงานสำริดที่มีเอกลักษณ์",
      significance: ["การติดต่อกับชุมชนกรีกส่งเสริมการแลกเปลี่ยนด้านศิลปะ", "แนวปฏิบัติอิทรัสกันส่งอิทธิพลต่อศาสนา วิศวกรรม และชีวิตสาธารณะของโรมยุคแรก"],
      note: "แถบนี้เน้นช่วงพัฒนาเมืองระยะแรก ชุมชนและประเพณีอิทรัสกันยังดำรงต่อหลัง 500 ปีก่อน ค.ศ. อีกนาน",
    },
  },
  "Roman Kingdom": {
    image: "founding-of-the-roman-republic", source: met("toah/ht/04/eust.html"),
    en: {
      summary: "Rome emerged among Latin and Etruscan communities in central Italy. Later Roman traditions described an early monarchy, while archaeology reveals the growth of settlements and shared civic spaces around the Tiber.",
      significance: ["Rome's position connected inland communities with Mediterranean exchange.", "The transition to a republic became a defining story of Roman political identity."],
      note: "753–509 BCE are traditional dates from later Roman accounts. The earliest rulers and the precise sequence of events remain debated.",
    },
    th: {
      summary: "โรมเติบโตท่ามกลางชุมชนละตินและอิทรัสกันในอิตาลีตอนกลาง เรื่องเล่าที่ชาวโรมันบันทึกภายหลังกล่าวถึงระบอบกษัตริย์ยุคแรก ขณะที่หลักฐานโบราณคดีแสดงการขยายชุมชนและพื้นที่สาธารณะร่วมกันบริเวณแม่น้ำไทเบอร์",
      significance: ["ที่ตั้งของโรมเชื่อมชุมชนภายในแผ่นดินกับการแลกเปลี่ยนในเมดิเตอร์เรเนียน", "การเปลี่ยนสู่สาธารณรัฐกลายเป็นเรื่องเล่าสำคัญของอัตลักษณ์ทางการเมืองโรมัน"],
      note: "753–509 ปีก่อน ค.ศ. เป็นปีตามประเพณีที่บันทึกในภายหลัง ผู้ปกครองยุคแรกและลำดับเหตุการณ์ที่แน่นอนยังเป็นประเด็นถกเถียง",
    },
  },
  "Roman Republic": {
    image: "founding-of-the-roman-republic", source: met("essays/the-roman-republic"),
    en: {
      summary: "Roman government centered on elected magistrates, assemblies, and the Senate as its power expanded across Italy and the Mediterranean. Military success brought wealth and cultural exchange, alongside inequality and political conflict.",
      significance: ["Conquest transformed Rome into a Mediterranean power.", "Civil wars and concentrated military authority contributed to the emergence of Augustus' imperial rule."],
    },
    th: {
      summary: "การปกครองโรมันอาศัยเจ้าหน้าที่ที่มาจากการเลือกตั้ง สภาประชาชน และวุฒิสภา ขณะขยายอำนาจทั่วอิตาลีและเมดิเตอร์เรเนียน ชัยชนะทางทหารนำความมั่งคั่งและการแลกเปลี่ยนวัฒนธรรมมาพร้อมความเหลื่อมล้ำและความขัดแย้งทางการเมือง",
      significance: ["การพิชิตทำให้โรมกลายเป็นมหาอำนาจในเมดิเตอร์เรเนียน", "สงครามกลางเมืองและการรวมอำนาจทางทหารนำไปสู่ระบอบจักรพรรดิของออกัสตัส"],
    },
  },
  "Roman Empire in the West": {
    image: "octavian-becomes-augustus", source: met("essays/the-roman-empire-27-b-c-393-a-d"),
    en: {
      summary: "Augustus established a new imperial order after the republic's civil wars. Rome governed an extensive Mediterranean world through emperors, armies, cities, and provincial administrations, bringing diverse communities into shared political networks.",
      significance: ["Roads, cities, and commerce connected the imperial provinces.", "Imperial art and public buildings communicated authority across a diverse population."],
      note: "The bar follows western imperial rule to 476 CE. The Roman state continued in the east as the Byzantine Empire.",
    },
    th: {
      summary: "ออกัสตัสสถาปนาระเบียบจักรวรรดิหลังสงครามกลางเมืองของสาธารณรัฐ โรมปกครองโลกเมดิเตอร์เรเนียนอันกว้างใหญ่ผ่านจักรพรรดิ กองทัพ เมือง และการบริหารมณฑล ทำให้ชุมชนหลากหลายเชื่อมโยงอยู่ในเครือข่ายการเมืองร่วมกัน",
      significance: ["ถนน เมือง และการค้าเชื่อมมณฑลต่าง ๆ ของจักรวรรดิ", "ศิลปะและอาคารสาธารณะสื่ออำนาจของจักรพรรดิไปยังประชากรที่หลากหลาย"],
      note: "แถบนี้ติดตามอำนาจจักรวรรดิฝั่งตะวันตกถึง ค.ศ. 476 ส่วนรัฐโรมันทางตะวันออกดำรงต่อในชื่อจักรวรรดิไบแซนไทน์",
    },
  },
  "Italian Renaissance": {
    image: "florence-cathedral-dome", source: met("toah/ht/08/eustc.html"),
    en: {
      summary: "Italian cities supported a renewed study of classical literature and ambitious experiments in painting, sculpture, and architecture. Florence became a major center where civic, religious, and private patrons shaped artistic production.",
      significance: ["Humanist scholarship gave renewed importance to ancient texts.", "Artists investigated perspective, anatomy, and the relationship between observation and design."],
      note: "The Renaissance developed unevenly across regions. The dates describe a broad cultural movement.",
    },
    th: {
      summary: "เมืองต่าง ๆ ในอิตาลีสนับสนุนการศึกษาวรรณกรรมคลาสสิกและการทดลองทางจิตรกรรม ประติมากรรม และสถาปัตยกรรม ฟลอเรนซ์เป็นศูนย์กลางสำคัญที่องค์กรเมือง ศาสนจักร และผู้อุปถัมภ์เอกชนมีบทบาทต่อการสร้างงานศิลปะ",
      significance: ["วิชาการมนุษยนิยมให้ความสำคัญกับการศึกษาตำราโบราณอีกครั้ง", "ศิลปินศึกษาทัศนียภาพ กายวิภาค และความสัมพันธ์ระหว่างการสังเกตกับการออกแบบ"],
      note: "เรอเนซองส์พัฒนาต่างจังหวะกันในแต่ละพื้นที่ ช่วงเวลานี้หมายถึงกระแสวัฒนธรรมโดยกว้าง",
    },
  },
  "Unified Italy": {
    image: "kingdom-of-italy-proclaimed", source: ["Presidency of the Italian Republic · Historical Archive", "https://archivio.quirinale.it/aspr/mostre-digitali/fare-lo-stato-fare-italiani"],
    en: {
      summary: "The proclamation of the Kingdom of Italy in 1861 brought most Italian states into a new national framework. Subsequent decades saw territorial consolidation, parliamentary government, fascist dictatorship, war, and the creation of a republic.",
      significance: ["Rome joined the kingdom in 1870, completing a major stage of unification.", "The referendum of 1946 replaced the monarchy with a republic."],
    },
    th: {
      summary: "การประกาศราชอาณาจักรอิตาลีใน ค.ศ. 1861 รวมรัฐอิตาลีส่วนใหญ่เข้าสู่โครงสร้างชาติใหม่ ทศวรรษต่อมามีทั้งการรวมดินแดน การปกครองแบบรัฐสภา เผด็จการฟาสซิสต์ สงคราม และการก่อตั้งสาธารณรัฐ",
      significance: ["โรมเข้ารวมกับราชอาณาจักรใน ค.ศ. 1870 เป็นขั้นตอนสำคัญของการรวมชาติ", "ประชามติ ค.ศ. 1946 เปลี่ยนระบอบกษัตริย์เป็นสาธารณรัฐ"],
    },
  },
  "Shang Dynasty": {
    image: "shang-dynasty-emerges", source: met("essays/shang-and-zhou-dynasties-the-bronze-age-of-china"),
    en: {
      summary: "Shang rulers developed powerful centers in the Yellow River region. Royal divination, bronze ritual vessels, and archaeological remains at Anyang provide evidence of a court organized around ancestors, warfare, and ceremony.",
      significance: ["Oracle-bone inscriptions preserve early evidence of Chinese writing.", "Sophisticated bronze casting linked ritual practice with political authority."],
    },
    th: {
      summary: "ผู้ปกครองซางสร้างศูนย์อำนาจในบริเวณแม่น้ำฮวงโห การเสี่ยงทายของราชสำนัก ภาชนะสำริดในพิธีกรรม และหลักฐานโบราณคดีที่อันหยางเผยให้เห็นราชสำนักที่ให้ความสำคัญกับบรรพบุรุษ สงคราม และพิธีการ",
      significance: ["จารึกกระดูกเสี่ยงทายเป็นหลักฐานยุคแรกของอักษรจีน", "การหล่อสำริดขั้นสูงเชื่อมพิธีกรรมกับอำนาจทางการเมือง"],
    },
  },
  "Western Zhou": {
    image: "western-zhou-begins", source: met("toah/ht/03/eac.html"),
    en: {
      summary: "The Zhou overthrew the Shang and established a new ruling house in the west. Royal relatives and allies governed regional territories, while bronze inscriptions recorded relationships, gifts, and obligations within the elite.",
      significance: ["Regional lineages helped extend Zhou authority over a large area.", "Ritual vessels preserved records of political and ancestral relationships."],
      note: "The transition to Eastern Zhou is conventionally placed around 771–770 BCE.",
    },
    th: {
      summary: "โจวโค่นราชวงศ์ซางและตั้งราชสำนักใหม่ทางตะวันตก พระญาติและพันธมิตรปกครองดินแดนระดับภูมิภาค ขณะที่จารึกสำริดบันทึกความสัมพันธ์ ของพระราชทาน และหน้าที่ของชนชั้นนำ",
      significance: ["เครือญาติระดับภูมิภาคช่วยขยายอำนาจโจวครอบคลุมพื้นที่กว้าง", "ภาชนะพิธีกรรมเก็บบันทึกความสัมพันธ์ทางการเมืองและบรรพบุรุษ"],
      note: "โดยทั่วไปกำหนดการเปลี่ยนสู่โจวตะวันออกไว้ราว 771–770 ปีก่อน ค.ศ.",
    },
  },
  "Eastern Zhou Dynasty": {
    image: "birth-of-confucius", source: met("toah/ht/04/eac.html"),
    en: {
      summary: "After the Zhou court moved east, regional rulers gained greater independence. Competition among states coincided with new approaches to government, ethics, warfare, and social organization.",
      significance: ["The era includes the Spring and Autumn and Warring States periods.", "Thinkers such as Confucius addressed how people and rulers should conduct themselves."],
    },
    th: {
      summary: "หลังราชสำนักโจวย้ายไปทางตะวันออก ผู้ปกครองแคว้นต่าง ๆ มีอิสระมากขึ้น การแข่งขันระหว่างรัฐเกิดควบคู่กับแนวคิดใหม่ด้านการปกครอง จริยธรรม การสงคราม และการจัดระเบียบสังคม",
      significance: ["ยุคนี้ครอบคลุมสมัยชุนชิวและสมัยจ้านกั๋ว", "นักคิดอย่างขงจื๊อเสนอแนวทางการประพฤติตนของผู้คนและผู้ปกครอง"],
    },
  },
  "Spring and Autumn Period": {
    image: "birth-of-confucius", source: columbia("tps/1000bce_cn.htm"),
    en: {
      summary: "Regional states competed for leadership while continuing to recognize the Zhou king's ritual position. Confucius lived amid this changing political world and reflected on learning, ethical rule, and social relationships.",
      significance: ["Alliances and powerful regional rulers reshaped the Zhou political order.", "Confucian teaching connected personal conduct with the responsibilities of government."],
      note: "Its boundaries vary by historical convention. This timeline uses approximately 770–476 BCE.",
    },
    th: {
      summary: "แคว้นต่าง ๆ แข่งขันกันเป็นผู้นำ ขณะยังยอมรับฐานะทางพิธีกรรมของกษัตริย์โจว ขงจื๊อมีชีวิตอยู่ท่ามกลางความเปลี่ยนแปลงนี้ และเสนอแนวคิดเรื่องการเรียนรู้ การปกครองอย่างมีคุณธรรม และความสัมพันธ์ในสังคม",
      significance: ["พันธมิตรและผู้นำแคว้นที่เข้มแข็งเปลี่ยนระเบียบการเมืองของโจว", "คำสอนขงจื๊อเชื่อมความประพฤติส่วนบุคคลกับหน้าที่ของผู้ปกครอง"],
      note: "จุดเริ่มและจุดสิ้นสุดต่างกันตามแนวทางแบ่งยุค เส้นเวลานี้ใช้ราว 770–476 ปีก่อน ค.ศ.",
    },
  },
  "Warring States Period": {
    image: "warring-states-period", source: met("essays/shang-and-zhou-dynasties-the-bronze-age-of-china"),
    en: {
      summary: "Powerful states fought for supremacy as the remaining Zhou royal authority declined. Larger armies and stronger regional governments accompanied a competitive political order that ended with Qin unification.",
      significance: ["Seven major states dominated the struggle for control.", "Qin's victories brought the era to an end in 221 BCE."],
    },
    th: {
      summary: "รัฐมหาอำนาจแข่งขันเพื่อความเป็นใหญ่ ขณะที่อำนาจราชวงศ์โจวที่เหลืออยู่ลดลง กองทัพขนาดใหญ่และการปกครองแคว้นที่เข้มแข็งขึ้นเป็นลักษณะของยุคที่สิ้นสุดด้วยการรวมแผ่นดินของฉิน",
      significance: ["รัฐใหญ่เจ็ดรัฐมีบทบาทหลักในการต่อสู้เพื่ออำนาจ", "ชัยชนะของฉินทำให้ยุคนี้สิ้นสุดใน 221 ปีก่อน ค.ศ."],
    },
  },
  "Qin Dynasty": {
    image: "qin-unifies-china", source: met("met-publications/age-of-empires-art-of-the-qin-and-han-dynasties"),
    en: {
      summary: "Qin conquered rival states and established a unified imperial government in 221 BCE. The dynasty's short rule introduced institutions and standards that later empires adapted.",
      significance: ["Central administration and common standards supported imperial integration.", "The First Emperor's tomb complex included the terracotta army."],
      note: "Qin rule was brief, but its institutional influence continued under the Han.",
    },
    th: {
      summary: "ฉินพิชิตรัฐคู่แข่งและสถาปนารัฐจักรวรรดิที่เป็นเอกภาพใน 221 ปีก่อน ค.ศ. แม้ปกครองเพียงช่วงสั้น ราชวงศ์นี้วางสถาบันและมาตรฐานที่จักรวรรดิยุคต่อมานำไปปรับใช้",
      significance: ["การบริหารส่วนกลางและมาตรฐานร่วมช่วยเชื่อมดินแดนของจักรวรรดิ", "สุสานจักรพรรดิองค์แรกมีหมู่ประติมากรรมทหารดินเผา"],
      note: "ราชวงศ์ฉินดำรงอยู่ไม่นาน แต่อิทธิพลด้านสถาบันยังดำเนินต่อภายใต้ราชวงศ์ฮั่น",
    },
  },
  "Han Dynasty": {
    image: "early-buddhist-carvings-china", source: met("essays/han-dynasty-206-b-c-220-a-d"),
    en: {
      summary: "Han rulers rebuilt imperial government after the Qin and expanded connections with neighboring regions. Court culture, Confucian learning, and exchange across Central Asia helped shape enduring institutions and identities.",
      significance: ["Imperial administration developed a lasting relationship with classical scholarship.", "Long-distance exchange carried goods and ideas across the routes later called the Silk Roads."],
      note: "The dynasty is divided into Western and Eastern Han, separated by Wang Mang's Xin regime.",
    },
    th: {
      summary: "ผู้ปกครองฮั่นฟื้นระบบจักรวรรดิหลังฉินและขยายความสัมพันธ์กับดินแดนใกล้เคียง วัฒนธรรมราชสำนัก การศึกษาขงจื๊อ และการแลกเปลี่ยนผ่านเอเชียกลางช่วยสร้างสถาบันและอัตลักษณ์ที่สืบต่อมายาวนาน",
      significance: ["การบริหารจักรวรรดิพัฒนาความสัมพันธ์ระยะยาวกับการศึกษาคัมภีร์คลาสสิก", "สินค้าและแนวคิดเดินทางผ่านเส้นทางที่ภายหลังเรียกว่าเส้นทางสายไหม"],
      note: "แบ่งเป็นฮั่นตะวันตกและฮั่นตะวันออก โดยมีราชวงศ์ซินของหวังหมั่งคั่นกลาง",
    },
  },
  "Tang Dynasty": {
    image: "tang-dynasty-founded", source: met("toah/ht/06/eac.html"),
    en: {
      summary: "Tang China became a major center of trade, diplomacy, and cultural exchange. Its capital Chang'an drew visitors from across Asia, while Buddhist institutions, poetry, painting, and ceramics flourished.",
      significance: ["Court connections and trade routes linked China with Central Asia and beyond.", "Tang culture had a substantial influence on neighboring East Asian societies."],
    },
    th: {
      summary: "จีนสมัยถังเป็นศูนย์กลางสำคัญของการค้า การทูต และการแลกเปลี่ยนวัฒนธรรม ฉางอันดึงดูดผู้คนจากทั่วเอเชีย ขณะที่สถาบันพุทธศาสนา กวีนิพนธ์ จิตรกรรม และเครื่องเคลือบเจริญรุ่งเรือง",
      significance: ["ความสัมพันธ์ของราชสำนักและเส้นทางค้าเชื่อมจีนกับเอเชียกลางและดินแดนอื่น", "วัฒนธรรมถังส่งอิทธิพลอย่างมากต่อสังคมเพื่อนบ้านในเอเชียตะวันออก"],
    },
  },
  "Song Dynasty": {
    image: "song-dynasty-founded", source: met("toah/ht/07/eac.html"),
    en: {
      summary: "The Song period combined prosperous cities and commercial networks with influential traditions of scholarship and art. Political pressure from northern neighbors eventually moved the court south, where Hangzhou became the imperial capital.",
      significance: ["Landscape painting and refined ceramics gained lasting prestige.", "The Northern and Southern Song governed different territories within a divided political landscape."],
    },
    th: {
      summary: "สมัยซ่งมีเมืองและเครือข่ายการค้าที่มั่งคั่งควบคู่กับประเพณีวิชาการและศิลปะอันทรงอิทธิพล แรงกดดันจากรัฐทางเหนือทำให้ราชสำนักย้ายลงใต้ และหางโจวกลายเป็นเมืองหลวง",
      significance: ["จิตรกรรมภูมิทัศน์และเครื่องเคลือบประณีตได้รับการยกย่องสืบมา", "ซ่งเหนือและซ่งใต้ปกครองพื้นที่ต่างกันในภูมิทัศน์การเมืองที่มีหลายรัฐ"],
    },
  },
  "Yuan Dynasty": {
    image: "yuan-dynasty-proclaimed", source: met("essays/yuan-dynasty-1271-1368"),
    en: {
      summary: "Khubilai Khan established the Yuan dynasty under Mongol rule. Connections across the wider Mongol world encouraged cultural exchange, while Chinese scholar-artists developed distinctive ways of expressing identity and political distance.",
      significance: ["The capital at Dadu developed into the center of imperial government.", "Literati painting emphasized personal brushwork, poetry, and engagement with earlier masters."],
    },
    th: {
      summary: "กุบไลข่านสถาปนาราชวงศ์หยวนภายใต้อำนาจมองโกล ความเชื่อมโยงกับโลกมองโกลส่งเสริมการแลกเปลี่ยนวัฒนธรรม ขณะที่ศิลปินปัญญาชนจีนพัฒนาวิธีแสดงอัตลักษณ์และระยะห่างจากอำนาจทางการเมือง",
      significance: ["ต้าตูพัฒนาเป็นศูนย์กลางการบริหารจักรวรรดิ", "จิตรกรรมปัญญาชนเน้นลายพู่กันเฉพาะตน บทกวี และการสนทนากับผลงานครูยุคก่อน"],
    },
  },
  "Ming Dynasty": {
    image: "zheng-he-first-voyage", source: met("essays/ming-dynasty-1368-1644"),
    en: {
      summary: "The Ming replaced Mongol rule and renewed Chinese imperial institutions. Court patrons, scholar-painters, and prosperous urban communities supported a rich artistic culture that drew on earlier traditions while developing new forms of expression.",
      significance: ["Painting joined poetry and calligraphy in the cultural life of the educated elite.", "Commercial workshops and collectors expanded the circulation of art and luxury goods."],
    },
    th: {
      summary: "ราชวงศ์หมิงขึ้นแทนอำนาจมองโกลและฟื้นสถาบันจักรวรรดิจีน ผู้อุปถัมภ์ในราชสำนัก จิตรกรปัญญาชน และชุมชนเมืองที่มั่งคั่งสนับสนุนศิลปะที่อาศัยประเพณียุคก่อนพร้อมพัฒนาวิธีแสดงออกใหม่",
      significance: ["จิตรกรรม กวีนิพนธ์ และอักษรวิจิตรเชื่อมโยงกันในชีวิตวัฒนธรรมของชนชั้นมีการศึกษา", "โรงงานช่างและนักสะสมขยายการหมุนเวียนของศิลปะและสินค้าหรูหรา"],
    },
  },
  "Qing Dynasty": {
    image: "qing-enters-beijing", source: met("toah/ht/09/eac.html"),
    en: {
      summary: "Manchu rulers established the Qing after the fall of the Ming. Imperial patronage, regional artistic traditions, and extensive trade in tea, silk, and porcelain shaped a large and diverse empire.",
      significance: ["Court workshops and commercial production supplied both domestic and overseas markets.", "Painters responded to earlier traditions through both orthodox and individual approaches."],
      note: "The 1911 revolution led to the last emperor's abdication in 1912. The timeline uses 1912 as the dynasty's endpoint.",
    },
    th: {
      summary: "ผู้ปกครองแมนจูตั้งราชวงศ์ชิงหลังการล่มสลายของหมิง การอุปถัมภ์ของราชสำนัก ประเพณีศิลปะท้องถิ่น และการค้าชา ไหม และเครื่องเคลือบหล่อหลอมจักรวรรดิขนาดใหญ่ที่มีความหลากหลาย",
      significance: ["โรงงานช่างราชสำนักและการผลิตเชิงพาณิชย์ส่งสินค้าให้ตลาดภายในและต่างประเทศ", "จิตรกรสืบต่อและตีความประเพณีเดิมทั้งแนวอนุรักษ์และแนวเฉพาะบุคคล"],
      note: "การปฏิวัติ ค.ศ. 1911 นำไปสู่การสละราชสมบัติของจักรพรรดิองค์สุดท้ายใน ค.ศ. 1912 เส้นเวลานี้ใช้ ค.ศ. 1912 เป็นจุดสิ้นสุดราชวงศ์",
    },
  },
  "People’s Republic of China": {
    image: "people-republic-of-china-founded", source: columbia("main_pop/kpct/kp_1950-2000.htm"),
    en: {
      summary: "The People's Republic of China was founded in 1949 after the Communist victory in the civil war. Socialist transformation, the upheavals of the Mao era, and economic reforms after 1978 profoundly changed everyday life and China's international connections.",
      significance: ["The Great Leap Forward and Cultural Revolution brought major disruption and suffering.", "Post-1978 reforms expanded the role of markets and international economic exchange."],
    },
    th: {
      summary: "สาธารณรัฐประชาชนจีนก่อตั้งใน ค.ศ. 1949 หลังฝ่ายคอมมิวนิสต์ชนะสงครามกลางเมือง การเปลี่ยนผ่านสู่สังคมนิยม ความปั่นป่วนในยุคเหมา และการปฏิรูปเศรษฐกิจหลัง ค.ศ. 1978 เปลี่ยนชีวิตผู้คนและความเชื่อมโยงระหว่างจีนกับโลกอย่างลึกซึ้ง",
      significance: ["การก้าวกระโดดครั้งใหญ่และการปฏิวัติวัฒนธรรมก่อความปั่นป่วนและความทุกข์ยากอย่างมาก", "การปฏิรูปหลัง ค.ศ. 1978 เพิ่มบทบาทของตลาดและการแลกเปลี่ยนทางเศรษฐกิจระหว่างประเทศ"],
    },
  },
  "Elam": {
    image: "proto-elamite-tablets", source: iranica("elam-i"),
    en: {
      summary: "Elam encompassed changing kingdoms and communities in southwestern Iran, with major centers around Susa and Anshan. Relations with Mesopotamia included exchange, political rivalry, and periods of conquest in both directions.",
      significance: ["Elamite political and cultural traditions developed over many centuries.", "Susa connected the Iranian plateau with the Mesopotamian lowlands."],
      note: "The long bar groups several distinct phases of Elamite history. Its boundaries and political unity changed substantially over time.",
    },
    th: {
      summary: "เอลามประกอบด้วยอาณาจักรและชุมชนที่เปลี่ยนแปลงตามยุคในอิหร่านตะวันตกเฉียงใต้ โดยมีศูนย์กลางสำคัญที่ซูซาและอันชาน ความสัมพันธ์กับเมโสโปเตเมียมีทั้งการแลกเปลี่ยน การแข่งขัน และการพิชิตระหว่างกัน",
      significance: ["ประเพณีทางการเมืองและวัฒนธรรมเอลามพัฒนาต่อเนื่องหลายศตวรรษ", "ซูซาเชื่อมที่ราบสูงอิหร่านกับที่ราบลุ่มเมโสโปเตเมีย"],
      note: "แถบยาวนี้รวมประวัติศาสตร์เอลามหลายระยะ เขตแดนและความเป็นเอกภาพทางการเมืองเปลี่ยนแปลงมากตามเวลา",
    },
  },
  "Median Empire": {
    image: "cyrus-founds-achaemenid-empire", source: iranica("media/media-ii-the-median-dynasty"),
    en: {
      summary: "Median rulers rose to prominence in western Iran as Assyrian power declined. Cyaxares joined Babylonian forces against Assyria, and Median power later gave way to Cyrus and the Achaemenids.",
      significance: ["The fall of Nineveh in 612 BCE transformed the regional balance of power.", "Media linked western Iranian communities with the emerging Persian imperial world."],
      note: "The extent and centralization of Median rule are debated. Approximately 678 BCE is a conventional starting point.",
    },
    th: {
      summary: "ผู้ปกครองมีเดียมีบทบาทมากขึ้นในอิหร่านตะวันตกเมื่ออำนาจอัสซีเรียลดลง ไซแอ็กซารีสร่วมกับบาบิโลนทำสงครามกับอัสซีเรีย ก่อนที่อำนาจมีเดียจะเปลี่ยนไปสู่ไซรัสและราชวงศ์อะคีเมนิด",
      significance: ["การล่มสลายของนิเนเวห์ใน 612 ปีก่อน ค.ศ. เปลี่ยนดุลอำนาจในภูมิภาค", "มีเดียเชื่อมชุมชนอิหร่านตะวันตกกับโลกจักรวรรดิเปอร์เซียที่กำลังก่อตัว"],
      note: "ขอบเขตและระดับการรวมศูนย์ของอำนาจมีเดียยังเป็นที่ถกเถียง ราว 678 ปีก่อน ค.ศ. เป็นจุดเริ่มต้นตามแนวแบ่งยุคที่ใช้กัน",
    },
  },
  "Achaemenid Empire": {
    image: "cyrus-founds-achaemenid-empire", source: met("essays/the-achaemenid-persian-empire-550-330-b-c"),
    en: {
      summary: "Cyrus and his successors built an empire extending from the eastern Mediterranean toward Central and South Asia. Provincial administration and royal centers such as Persepolis brought many languages and local traditions under one dynasty.",
      significance: ["Satrapies organized the administration of extensive and diverse territories.", "Royal monuments combined artistic traditions from across the empire."],
    },
    th: {
      summary: "ไซรัสและผู้สืบทอดสร้างจักรวรรดิที่แผ่จากเมดิเตอร์เรเนียนตะวันออกไปสู่เอเชียกลางและเอเชียใต้ การบริหารมณฑลและศูนย์ราชสำนักอย่างเปอร์เซโปลิสรวบรวมผู้คนหลายภาษาและประเพณีท้องถิ่นไว้ภายใต้ราชวงศ์เดียว",
      significance: ["ระบบมณฑลหรือแซแทรปีช่วยบริหารดินแดนที่กว้างใหญ่และหลากหลาย", "อนุสรณ์สถานราชสำนักผสานแนวศิลปะจากพื้นที่ต่าง ๆ ในจักรวรรดิ"],
    },
  },
  "Parthian Empire": {
    image: "parthian-dynasty-begins", source: met("essays/the-parthian-empire-247-b-c-224-a-d"),
    en: {
      summary: "The Arsacid dynasty built Parthian power from northeastern Iran and expanded into Mesopotamia. Royal authority worked through regional rulers, while trade and rivalry with Rome connected Parthia to a wider Eurasian world.",
      significance: ["Ctesiphon became a major royal center beside the Tigris.", "Parthian art combined Iranian and Hellenistic traditions in distinctive forms."],
    },
    th: {
      summary: "ราชวงศ์อาร์ซาซิดสร้างอำนาจพาร์เธียจากอิหร่านตะวันออกเฉียงเหนือและขยายสู่เมโสโปเตเมีย ราชสำนักใช้อำนาจผ่านผู้ปกครองภูมิภาค ขณะที่การค้าและการแข่งขันกับโรมเชื่อมพาร์เธียกับโลกยูเรเชีย",
      significance: ["ซีทีซิฟอนเป็นศูนย์ราชสำนักสำคัญริมแม่น้ำไทกริส", "ศิลปะพาร์เธียผสานประเพณีอิหร่านและเฮลเลนิสติกเป็นรูปแบบเฉพาะ"],
    },
  },
  "Sasanian Empire": {
    image: "sasanian-empire-begins", source: met("essays/the-sasanian-empire-224-651-a-d"),
    en: {
      summary: "The Sasanians replaced the Parthians and developed a powerful Iranian monarchy. Their court supported Zoroastrian institutions and elaborate royal art while competing with Rome and its eastern successor.",
      significance: ["Royal reliefs, silver vessels, and coinage communicated the authority of Sasanian kings.", "Sasanian artistic forms circulated widely through diplomacy and exchange."],
    },
    th: {
      summary: "ราชวงศ์ซาซาเนียนขึ้นแทนพาร์เธียและพัฒนาระบอบกษัตริย์อิหร่านที่เข้มแข็ง ราชสำนักสนับสนุนสถาบันศาสนาโซโรอัสเตอร์และศิลปะราชสำนักอันประณีต พร้อมแข่งขันกับโรมและจักรวรรดิโรมันตะวันออก",
      significance: ["ภาพสลักนูน ภาชนะเงิน และเหรียญสื่ออำนาจของกษัตริย์ซาซาเนียน", "รูปแบบศิลปะซาซาเนียนแพร่หลายผ่านการทูตและการแลกเปลี่ยน"],
    },
  },
  "Safavid Dynasty": {
    image: "safavid-dynasty-founded", source: iranica("safavids"),
    en: {
      summary: "The Safavids established a durable dynasty in Iran and made Twelver Shiism the state religion. Court administration, religious institutions, and the development of major cities helped reshape Iranian political and cultural life.",
      significance: ["Safavid rule gave Shiism an enduring institutional position in Iran.", "Royal patronage supported architecture, manuscript painting, and luxury crafts."],
      note: "The dynasty's effective rule weakened sharply after the capture of Isfahan in 1722, before its formal replacement in 1736.",
    },
    th: {
      summary: "ราชวงศ์ซาฟาวิดสร้างอำนาจที่ยืนยาวในอิหร่านและกำหนดให้ชีอะฮ์สายสิบสองอิหม่ามเป็นศาสนาประจำรัฐ การบริหารราชสำนัก สถาบันศาสนา และการพัฒนาเมืองสำคัญเปลี่ยนชีวิตทางการเมืองและวัฒนธรรมอิหร่าน",
      significance: ["อำนาจซาฟาวิดวางรากฐานทางสถาบันที่ยั่งยืนให้ศาสนาชีอะฮ์ในอิหร่าน", "การอุปถัมภ์ของราชสำนักสนับสนุนสถาปัตยกรรม จิตรกรรมต้นฉบับ และงานช่างหรูหรา"],
      note: "อำนาจปกครองจริงอ่อนแอลงมากหลังอิสฟาฮานถูกยึดใน ค.ศ. 1722 ก่อนราชวงศ์ถูกแทนที่อย่างเป็นทางการใน ค.ศ. 1736",
    },
  },
  "Qajar Dynasty": {
    image: "iran-constitutional-revolution", source: iranica("constitutional-revolution-iii"),
    en: {
      summary: "Qajar monarchs governed Iran during a period of growing pressure for political and legal reform. The Constitutional Revolution produced a parliament and constitutional laws that sought to define and limit royal authority.",
      significance: ["The 1906 constitution established a new framework for representative government.", "Debate over royal, parliamentary, and religious authority continued into the next dynasty."],
    },
    th: {
      summary: "กษัตริย์กาจาร์ปกครองอิหร่านในยุคที่แรงผลักดันให้ปฏิรูปการเมืองและกฎหมายเพิ่มขึ้น การปฏิวัติรัฐธรรมนูญนำไปสู่รัฐสภาและกฎหมายรัฐธรรมนูญที่พยายามกำหนดและจำกัดพระราชอำนาจ",
      significance: ["รัฐธรรมนูญ ค.ศ. 1906 วางกรอบใหม่ให้การปกครองผ่านผู้แทน", "ข้อถกเถียงเรื่องอำนาจกษัตริย์ รัฐสภา และศาสนาดำเนินต่อถึงราชวงศ์ถัดมา"],
    },
  },
  "Pahlavi Dynasty": {
    image: "iranian-revolution", source: iranica("administration-vii-pahlavi"),
    en: {
      summary: "The Pahlavi monarchy pursued centralized government and extensive administrative reform. Changes to state institutions and public life accompanied a concentration of royal power, while disputes over political participation remained unresolved.",
      significance: ["The government expanded its administrative reach across the country.", "Tensions between constitutional principles and concentrated authority persisted until the revolution of 1979."],
    },
    th: {
      summary: "ราชวงศ์ปาห์ลาวีมุ่งรวมศูนย์การปกครองและปฏิรูประบบบริหารอย่างกว้างขวาง การเปลี่ยนสถาบันรัฐและชีวิตสาธารณะเกิดควบคู่กับการรวมพระราชอำนาจ ขณะที่ข้อขัดแย้งเรื่องการมีส่วนร่วมทางการเมืองยังไม่ได้รับการคลี่คลาย",
      significance: ["รัฐบาลขยายการบริหารส่วนกลางครอบคลุมพื้นที่ทั่วประเทศ", "ความตึงเครียดระหว่างหลักรัฐธรรมนูญกับการรวมอำนาจดำเนินต่อจนถึงการปฏิวัติ ค.ศ. 1979"],
    },
  },
  "Islamic Republic of Iran": {
    image: "iranian-revolution", source: iranica("iran-ii2-islamic-period-page-6"),
    en: {
      summary: "The 1979 revolution ended the Pahlavi monarchy and led to the establishment of the Islamic Republic. New religious and political institutions, followed by the Iran–Iraq War, deeply reshaped the country's society and government.",
      significance: ["The revolutionary settlement transformed the relationship between religion and state authority.", "The Iran–Iraq War lasted from 1980 to 1988 and brought extensive loss and destruction."],
    },
    th: {
      summary: "การปฏิวัติ ค.ศ. 1979 ยุติระบอบกษัตริย์ปาห์ลาวีและนำไปสู่การสถาปนาสาธารณรัฐอิสลาม สถาบันศาสนาและการเมืองรูปแบบใหม่ รวมถึงสงครามอิหร่าน–อิรักที่ตามมา เปลี่ยนแปลงสังคมและการปกครองอย่างลึกซึ้ง",
      significance: ["ระเบียบหลังการปฏิวัติเปลี่ยนความสัมพันธ์ระหว่างศาสนากับอำนาจรัฐ", "สงครามอิหร่าน–อิรักระหว่าง ค.ศ. 1980–1988 ก่อความสูญเสียและความเสียหายอย่างกว้างขวาง"],
    },
  },
};

export function eraId(lane, name) {
  return lane + "-" + name.split(" (")[0].toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/-$/, "");
}

export const eras = Object.entries(periods).flatMap(([lane, entries]) => entries.map(([from, to, name, group]) => {
  const title = name.split(" (")[0];
  const date = yearLabel(from) + " – " + (to === present ? "present" : yearLabel(to));
  return {
    ...content[title],
    id: eraId(lane, name), kind: "era", title, name, lane, group, region: lanes[lane].region,
    from, to, year: toYear((toAxis(from) + toAxis(to)) / 2),
    date: date.replace(/(\d+) (BCE|CE) – (\d+) \2$/, "$1–$3 $2"),
  };
}));
