export const earliestYear = -3500000000;
export const present = new Date().getFullYear();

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
