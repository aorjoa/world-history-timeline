import { thaiEvents } from "./milestone-index.js";

const en = {
  done: "Done", filters: "Filters", filterTitle: "Filters and display", showTimeline: "View timeline",
  closeSearch: "Close search", backTimeline: "Back", display: "Display",
  chronological: "By date", chronologicalDetail: "Read all regions together in date order with optimized spacing.",
  mobilePerspective: "Timeline view", mobilePerspectiveIntro: "Read by date or compare columns side by side.",
  expandedReading: "The story in depth", readingReferences: "Sources and further reading",
  detailLoading: "Loading milestone…", detailUnavailable: "This milestone could not be loaded.",
  readingLoading: "Loading the full story…", readingUnavailable: "The full story could not be loaded. Please try again.", readingRetry: "Try again",
  expandContentWidth: "Expand content panel", restoreContentWidth: "Restore content panel width",
  moveColumnLeft: "Move {title} column left", moveColumnRight: "Move {title} column right", dragColumn: "Drag to reorder column",
  openMilestoneGroup: "View milestones in {title}",
  openThreeKingdomsMap: "Open the Three Kingdoms map", closeThreeKingdomsMap: "Close the map",
  threeKingdomsMapTitle: "Three Kingdoms Map",
  threeKingdomsReferenceView: "Show 262 CE reference map",
  threeKingdomsIllustratedAlt: "Illustrated map of the Three Kingdoms period, c. 220–280 CE, with cities, rivers, and color-coded kingdoms.",
  threeKingdomsIllustratedNote: "Illustrated overview of the Three Kingdoms period, c. 220–280 CE. Use the reference map for boundaries and locations in 262 CE.",
  threeKingdomsMapAlt: "Historical map showing Wei in the north, Shu Han in the southwest, and Eastern Wu in the southeast.",
  threeKingdomsMapNote: "The map shows approximate territories in 262 CE, one year before Wei conquered Shu Han. Pins mark the capitals at that date.",
  threeKingdomsMapCredit: "262 CE reference map by SY (Wikimedia Commons). Territory colors and capital pins added.",
  threeKingdomsHistory: "Historical reference · Rafe de Crespigny",
  caoWeiCapital: "Wei · Luoyang", shuHanCapital: "Shu Han · Chengdu", easternWuCapital: "Wu · Jianye",
  appTitle: "World History Timeline", tagline: "Compare civilizations, empires, and ideas across time and regions",
  pageTitle: "World History Timeline | Explore Civilizations and Historical Events", directory: "Browse articles",
  description: "Explore an interactive world history timeline from the earliest life to today. Compare civilizations, empires, discoveries and historical events in English and Thai.",
  skip: "Skip to timeline", language: "Language", search: "Search events, people, or places", searchPlaceholder: "Search events, people, or places…", searchCompact: "Search timeline…", searchResults: "Search results",
  fontSize: "Font size", fontSmaller: "Decrease font size", fontLarger: "Increase font size", fontReset: "Reset font size to 100 percent",
  zoom: "Timeline zoom", zoomOut: "Zoom out", zoomIn: "Zoom in", zoomReset: "Reset to 100 percent zoom", resetZoom: "Reset zoom", share: "Share",
  group: "Group", region: "Region", allRegions: "All Regions", timeRange: "Time Range", timeline: "Interactive world history timeline",
  regionTitle: "Choose a timeline region", regionIntro: "Explore the world or focus on one region.", regionClose: "Close region chooser", regionWorld: "Continents and broad regions", regionAsia: "Regions of Asia", regionEverywhere: "Explore without a geographic filter", regionItems: "{count} entries", regionCountHelp: "Counts follow your selected categories, across all dates.",
  perspectiveLabel: "View by", perspectiveAuto: "Automatic", perspectiveGeography: "Geography", perspectiveContinents: "All continents", perspectiveRegions: "Regions",
  perspectiveComparison: "Compare categories", perspectiveCategories: "Categories", perspectiveTopics: "All subcategories", perspectiveFocus: "Focus an active category",
  perspectiveTitle: "Arrange timeline columns", perspectiveIntro: "Choose what each column represents. Your filters stay in place.", perspectiveClose: "Close column chooser",
  perspectiveAutoDetail: "Show continents with several categories, or subcategories with just one.",
  perspectiveContinentsDetail: "Compare Asia, Europe, Africa, and the other continents.", perspectiveRegionsDetail: "See finer geographic divisions such as East Asia and South Asia.",
  perspectiveCategoriesDetail: "Give each selected category its own column.", perspectiveTopicsDetail: "Give every selected subcategory its own column.",
  perspectiveFocusDetail: "Put this category’s subcategories first, then show the other selected categories.",
  perspectiveInactive: "Turn on a category in the filter bar to focus it.",
  perspectiveFocusExamples: "{first}, {second}", perspectiveFocusMore: "{first}, {second}, and more",
  optimizeSpace: "Optimize space", optimizeSpaceHelp: "Skip empty periods and show each event separately.",
  topicFilter: "Filter {name} by subcategory", allTopics: "All {name}", onlyGroup: "Show only {name}",
  selectGuide: "Select an event or era for details. ", dragGuide: "Scroll up for earlier dates or down for later dates.", timelineScroll: "Scroll timeline", dateHeading: "Year", pan: "Move through time", earlier: "Earlier dates", later: "Later dates",
  readEra: "Read about {title}", eraDetails: "Era details", eraHighlights: "Key developments", eraIllustration: "Illustration associated with {title}",
  details: "Event details", selectEvent: "Select an event or era on the timeline.", closeDetails: "Close event details", significance: "Significance", source: "Source",
  presentDayBorders: "Present-day borders", pinSource: "Location source", antarcticMapName: "Antarctica", naturalEarthCredit: "Coastline: Natural Earth", lumbiniMapAlt: "Map of Asia with a pin at Lumbini in southern Nepal, near the border with India.",
  lumbiniMapPlace: "Lumbini, Nepal", openInMaps: "Open in Google Maps", openPlaceInMaps: "Open {place} in Google Maps (opens in a new tab)",
  minimapZoom: "Map zoom", minimapHelp: "Zoom in, then drag or use the arrow keys to move around.", journeyResetMap: "Reset map", journeyMapHelp: "Zoom in, then drag or use the arrow keys to move around. Select a pin to open Google Maps.",
  xuanzangRoute: "Xuanzang’s route", zhengHeRoute: "Zheng He’s first voyage", mansaMusaRoute: "Mansa Musa’s pilgrimage", journeyApproximateStop: "{place} (approximate)", journeyApproximatePin: "Open circles mark uncertain stops or approximate locations.", journeyOutbound: "Outbound", journeyReturn: "Return", journeyApproximate: "Selected documented stops. Lines show the approximate route.", journeyStops: "View stops in order", journeySource: "Route source",
  milestoneMapAlt: "{continent} map showing {place}", representativeLocation: "Representative location — {place}", sampleCollectionSite: "lunar sample collection site", lunarMapCredit: "Lunar imagery: NASA",
  closeRange: "Close time range", rangeHelp: "Choose dates from 3.5 billion years ago to today. Try 3.48 Ga, 66 Ma or 50 ka.", from: "From", to: "To", fromPlaceholder: "800 BCE", toPlaceholder: "400 BCE", opening: "Opening view", applyRange: "Apply range",
  eventsInView: "Events in this view", closeEventList: "Close event list", shareView: "Share this view", closeShare: "Close share dialog", shareHelp: "Copy this link to reopen the same dates, filters, column view, language, and selected event or era.", shareLink: "Link to this view",
  nearbyEvents: "Show {count} nearby events", selectedEvent: "Selected event: {title}", noEntries: "No entries in this view", widerRange: "Try a wider date range or change the filters.", showAll: "Show all groups and regions", eventCount: "{count} events",
  google: "Search Google for {title} (opens in a new tab)", noResults: "No events found. Try a name, place, or date.", rangeError: "Enter a start date before the end date, from 3.5 billion years ago to {year} CE.", copied: "Link to this view copied", cultureExample: " (e.g., Cultures)", illustration: "Illustration of {title}",
};
const th = {
  done: "เสร็จสิ้น", filters: "ตัวกรอง", filterTitle: "ตัวกรองและการแสดงผล", showTimeline: "ดูเส้นเวลา",
  closeSearch: "ปิดการค้นหา", backTimeline: "กลับ", display: "การแสดงผล",
  chronological: "เรียงตามปี", chronologicalDetail: "รวมทุกภูมิภาคไว้ในรายการเดียว เมื่อเปิดปรับระยะอัตโนมัติ",
  mobilePerspective: "มุมมองเส้นเวลา", mobilePerspectiveIntro: "อ่านเรียงตามปี หรือเปรียบเทียบหลายคอลัมน์",
  expandedReading: "เรื่องราวฉบับละเอียด", readingReferences: "แหล่งข้อมูลและอ่านเพิ่มเติม",
  detailLoading: "กำลังโหลดข้อมูล…", detailUnavailable: "โหลดข้อมูลเหตุการณ์ไม่สำเร็จ",
  readingLoading: "กำลังโหลดเรื่องราวฉบับละเอียด…", readingUnavailable: "โหลดเนื้อหาไม่สำเร็จ กรุณาลองอีกครั้ง", readingRetry: "ลองอีกครั้ง",
  openMilestoneGroup: "ดูเหตุการณ์ในกลุ่ม {title}",
  expandContentWidth: "ขยายพื้นที่เนื้อหา", restoreContentWidth: "คืนความกว้างพื้นที่เนื้อหา",
  moveColumnLeft: "ย้ายคอลัมน์ {title} ไปทางซ้าย", moveColumnRight: "ย้ายคอลัมน์ {title} ไปทางขวา", dragColumn: "ลากเพื่อสลับตำแหน่งคอลัมน์",
  openThreeKingdomsMap: "เปิดแผนที่ยุคสามก๊ก", closeThreeKingdomsMap: "ปิดแผนที่",
  threeKingdomsMapTitle: "แผนที่ยุคสามก๊ก",
  threeKingdomsReferenceView: "แสดงแผนที่อ้างอิง ค.ศ. 262",
  threeKingdomsIllustratedAlt: "ภาพแผนที่ยุคสามก๊ก ราว ค.ศ. 220–280 แสดงเมือง แม่น้ำ และอาณาเขตแต่ละก๊กด้วยสีต่างกัน",
  threeKingdomsIllustratedNote: "ภาพประกอบยุคสามก๊ก ราว ค.ศ. 220–280 ดูแนวเขตและตำแหน่งเมือง ณ ค.ศ. 262 จากแผนที่อ้างอิง",
  threeKingdomsMapAlt: "แผนที่อาณาเขตวุยก๊กทางเหนือ จ๊กก๊กทางตะวันตกเฉียงใต้ และง่อก๊กทางตะวันออกเฉียงใต้",
  threeKingdomsMapNote: "แผนที่แสดงอาณาเขตโดยประมาณใน ค.ศ. 262 หนึ่งปีก่อนวุยก๊กพิชิตจ๊กก๊ก หมุดระบุเมืองหลวงในปีนั้น",
  threeKingdomsMapCredit: "แผนที่อ้างอิง ค.ศ. 262 โดย SY (Wikimedia Commons) เพิ่มสีอาณาเขตและหมุดเมืองหลวง",
  threeKingdomsHistory: "อ้างอิงประวัติศาสตร์ · Rafe de Crespigny",
  caoWeiCapital: "วุยก๊ก · ลั่วหยาง", shuHanCapital: "จ๊กก๊ก · เฉิงตู", easternWuCapital: "ง่อก๊ก · เจี้ยนเย่",
  appTitle: "เส้นเวลาประวัติศาสตร์โลก", tagline: "เปรียบเทียบอารยธรรม จักรวรรดิ และแนวคิดข้ามยุคสมัยและภูมิภาค",
  pageTitle: "เส้นเวลาประวัติศาสตร์โลก | สำรวจอารยธรรมและเหตุการณ์สำคัญ", directory: "อ่านบทความ",
  description: "สำรวจเส้นเวลาประวัติศาสตร์โลกตั้งแต่สิ่งมีชีวิตยุคแรกจนถึงปัจจุบัน เปรียบเทียบอารยธรรม จักรวรรดิ และเหตุการณ์สำคัญ พร้อมภาพและบทความภาษาไทยและอังกฤษ",
  skip: "ข้ามไปยังเส้นเวลา", language: "ภาษา", search: "ค้นหาเหตุการณ์ บุคคล หรือสถานที่", searchPlaceholder: "ค้นหาเหตุการณ์ บุคคล หรือสถานที่…", searchCompact: "ค้นหาในเส้นเวลา…", searchResults: "ผลการค้นหา",
  fontSize: "ขนาดตัวอักษร", fontSmaller: "ลดขนาดตัวอักษร", fontLarger: "เพิ่มขนาดตัวอักษร", fontReset: "คืนขนาดตัวอักษรเป็น 100 เปอร์เซ็นต์",
  zoom: "การซูมเส้นเวลา", zoomOut: "ซูมออก", zoomIn: "ซูมเข้า", zoomReset: "กลับสู่การซูม 100 เปอร์เซ็นต์", resetZoom: "รีเซ็ตการซูม", share: "แชร์",
  group: "หมวด", region: "ภูมิภาค", allRegions: "ทุกภูมิภาค", timeRange: "ช่วงเวลา", timeline: "เส้นเวลาประวัติศาสตร์โลกแบบโต้ตอบ",
  regionTitle: "เลือกพื้นที่บนเส้นเวลา", regionIntro: "ดูทั่วโลก หรือเจาะจงภูมิภาคที่สนใจ", regionClose: "ปิดตัวเลือกภูมิภาค", regionWorld: "ทวีปและภูมิภาคกว้าง", regionAsia: "ภูมิภาคในเอเชีย", regionEverywhere: "ดูข้อมูลโดยไม่จำกัดพื้นที่", regionItems: "{count} รายการ", regionCountHelp: "จำนวนรายการตามหมวดที่เลือก ไม่จำกัดช่วงเวลา",
  perspectiveLabel: "จัดคอลัมน์ตาม", perspectiveAuto: "อัตโนมัติ", perspectiveGeography: "ภูมิศาสตร์", perspectiveContinents: "ทุกทวีป", perspectiveRegions: "ภูมิภาค",
  perspectiveComparison: "เปรียบเทียบหมวด", perspectiveCategories: "หมวดหลัก", perspectiveTopics: "ทุกหมวดย่อย", perspectiveFocus: "เน้นหมวดที่เลือกอยู่",
  perspectiveTitle: "จัดคอลัมน์เส้นเวลา", perspectiveIntro: "เลือกว่าจะแสดงอะไรในแต่ละคอลัมน์ ตัวกรองที่เลือกไว้ยังมีผล", perspectiveClose: "ปิดตัวเลือกการจัดคอลัมน์",
  perspectiveAutoDetail: "เลือกหลายหมวดจะแสดงตามทวีป เลือกหมวดเดียวจะแสดงตามหมวดย่อย",
  perspectiveContinentsDetail: "เปรียบเทียบเอเชีย ยุโรป แอฟริกา และทวีปอื่น ๆ", perspectiveRegionsDetail: "แบ่งตามพื้นที่ย่อย เช่น เอเชียตะวันออกและเอเชียใต้",
  perspectiveCategoriesDetail: "แต่ละหมวดที่เลือกมีคอลัมน์ของตัวเอง", perspectiveTopicsDetail: "แยกคอลัมน์ให้ทุกหมวดย่อยที่เลือก",
  perspectiveFocusDetail: "นำหมวดย่อยของหมวดนี้ขึ้นก่อน แล้วตามด้วยหมวดอื่นที่เลือก",
  perspectiveInactive: "เปิดหมวดในแถบตัวกรองเพื่อเลือกเป็นมุมมองหลัก",
  perspectiveFocusExamples: "{first} และ{second}", perspectiveFocusMore: "{first}, {second} และอื่น ๆ",
  optimizeSpace: "ปรับระยะอัตโนมัติ", optimizeSpaceHelp: "ข้ามช่วงที่ไม่มีข้อมูลและแสดงแต่ละเหตุการณ์แยกกัน",
  topicFilter: "เลือกหมวดย่อยของ{name}", allTopics: "{name}ทั้งหมด", onlyGroup: "แสดงเฉพาะ{name}",
  selectGuide: "เลือกเหตุการณ์หรือยุคเพื่ออ่านรายละเอียด ", dragGuide: "เลื่อนขึ้นเพื่อดูช่วงเวลาก่อนหน้า หรือลงเพื่อดูช่วงเวลาถัดไป", timelineScroll: "เลื่อนดูเส้นเวลา", dateHeading: "ปี", pan: "เลื่อนช่วงเวลา", earlier: "ช่วงเวลาก่อนหน้า", later: "ช่วงเวลาถัดไป",
  readEra: "อ่านเรื่อง{title}", eraDetails: "รายละเอียดของยุค", eraHighlights: "พัฒนาการสำคัญ", eraIllustration: "ภาพประกอบที่เกี่ยวข้องกับ{title}",
  details: "รายละเอียดเหตุการณ์", selectEvent: "เลือกเหตุการณ์หรือยุคบนเส้นเวลา", closeDetails: "ปิดรายละเอียดเหตุการณ์", significance: "ความสำคัญ", source: "แหล่งข้อมูล",
  presentDayBorders: "พรมแดนปัจจุบัน", pinSource: "แหล่งอ้างอิงสถานที่", antarcticMapName: "แอนตาร์กติกา", naturalEarthCredit: "แนวชายฝั่งจาก Natural Earth", lumbiniMapAlt: "แผนที่ทวีปเอเชียปักหมุดลุมพินีทางตอนใต้ของเนปาล ใกล้พรมแดนอินเดีย",
  lumbiniMapPlace: "ลุมพินี, เนปาล", openInMaps: "เปิดใน Google Maps", openPlaceInMaps: "เปิด {place} ใน Google Maps (เปิดในแท็บใหม่)",
  minimapZoom: "การซูมแผนที่", minimapHelp: "ซูมเข้าแล้วลากหรือใช้ปุ่มลูกศรเพื่อเลื่อนแผนที่", journeyResetMap: "คืนมุมมอง", journeyMapHelp: "ซูมเข้าแล้วลากหรือใช้ปุ่มลูกศรเพื่อเลื่อนแผนที่ เลือกหมุดเพื่อเปิด Google Maps",
  xuanzangRoute: "เส้นทางของพระเสวียนจั้ง", zhengHeRoute: "การเดินเรือครั้งแรกของเจิ้งเหอ", mansaMusaRoute: "การเดินทางไปประกอบพิธีฮัจญ์ของมานซา มูซา", journeyApproximateStop: "{place} (โดยประมาณ)", journeyApproximatePin: "วงกลมโปร่งหมายถึงจุดแวะที่ยังไม่แน่ชัดหรือตำแหน่งโดยประมาณ", journeyOutbound: "ขาไป", journeyReturn: "ขากลับ", journeyApproximate: "แสดงจุดแวะสำคัญตามหลักฐาน เส้นทางเป็นการประมาณ", journeyStops: "ดูจุดแวะตามลำดับ", journeySource: "แหล่งข้อมูลเส้นทาง",
  milestoneMapAlt: "แผนที่{continent}แสดงตำแหน่ง{place}", representativeLocation: "จุดอ้างอิง — {place}", sampleCollectionSite: "จุดเก็บตัวอย่างบนดวงจันทร์", lunarMapCredit: "ภาพพื้นผิวดวงจันทร์จาก NASA",
  closeRange: "ปิดช่วงเวลา", rangeHelp: "เลือกได้ตั้งแต่ 3.5 พันล้านปีก่อนถึงปัจจุบัน เช่น 3.48 พันล้านปีก่อน หรือ 5 หมื่นปีก่อน", from: "ตั้งแต่", to: "ถึง", fromPlaceholder: "800 ปีก่อน ค.ศ.", toPlaceholder: "400 ปีก่อน ค.ศ.", opening: "กลับสู่มุมมองเริ่มต้น", applyRange: "ใช้ช่วงเวลานี้",
  eventsInView: "เหตุการณ์ในมุมมองนี้", closeEventList: "ปิดรายการเหตุการณ์", shareView: "แชร์มุมมองนี้", closeShare: "ปิดหน้าต่างแชร์", shareHelp: "คัดลอกลิงก์เพื่อเปิดช่วงเวลา ตัวกรอง การจัดคอลัมน์ ภาษา และเหตุการณ์หรือยุคที่เลือกเดียวกันอีกครั้ง", shareLink: "ลิงก์ของมุมมองนี้",
  nearbyEvents: "แสดง {count} เหตุการณ์ใกล้เคียง", selectedEvent: "เหตุการณ์ที่เลือก: {title}", noEntries: "ไม่มีข้อมูลในมุมมองนี้", widerRange: "ลองขยายช่วงเวลาหรือเปลี่ยนตัวกรอง", showAll: "แสดงทุกหมวดและภูมิภาค", eventCount: "{count} เหตุการณ์",
  google: "ค้นหา {title} ด้วย Google (เปิดในแท็บใหม่)", noResults: "ไม่พบเหตุการณ์ ลองค้นหาชื่อ สถานที่ หรือปี", rangeError: "กรอกปีเริ่มต้นก่อนปีสิ้นสุด โดยอยู่ระหว่าง 3.5 พันล้านปีก่อน ถึง ค.ศ. {year}", copied: "คัดลอกลิงก์มุมมองนี้แล้ว", cultureExample: " (เช่น วัฒนธรรม)", illustration: "ภาพประกอบเหตุการณ์ {title}",
};
export const phrases = {
  "African societies": "สังคมแอฟริกา",
  "South American societies": "สังคมอเมริกาใต้",
  "North American societies": "สังคมอเมริกาเหนือ",
  "English overseas expansion": "การขยายอำนาจอังกฤษก่อนบริเตนใหญ่",
  "British Empire": "จักรวรรดิอังกฤษ",
  "French Empire": "จักรวรรดิฝรั่งเศส",
  "French colonial empire": "จักรวรรดิอาณานิคมฝรั่งเศส",
  "First French Empire": "จักรวรรดิฝรั่งเศสที่หนึ่ง",
  "Spanish Empire": "จักรวรรดิสเปน",
  "Portuguese Empire": "จักรวรรดิโปรตุเกส",

  "Gupta Empire": "จักรวรรดิคุปตะ",
  "Mughal Empire": "จักรวรรดิโมกุล",
  "Han dynasty": "ราชวงศ์ฮั่น",
  "Sui dynasty": "ราชวงศ์สุย",
  "Tang dynasty": "ราชวงศ์ถัง",
  "Wu Zhou": "ราชวงศ์โจวของบูเช็กเทียน",
  "Southern Song": "ซ่งใต้",
  "Ming dynasty": "ราชวงศ์หมิง",
  "Safavid dynasty": "ราชวงศ์ซาฟาวิด",
  "Ilkhanate": "รัฐอิลข่าน",
  "Yuan dynasty": "ราชวงศ์หยวน",

  "Dvaravati": "ทวารวดี", "Hariphunchai": "หริภุญไชย", "Srivijaya networks": "เครือข่ายศรีวิชัย", "Sukhothai": "สุโขทัย", "Lanna": "ล้านนา", "Ayutthaya": "อยุธยา", "Sukhothai and Ayutthaya": "สุโขทัยและอยุธยา", "Rise of Taksin": "พระเจ้าตากสินก่อนครองราชย์", "Thonburi": "ธนบุรี", "Rattanakosin": "รัตนโกสินทร์",
  "Egypt": "อียิปต์", "Archaic Greece": "กรีกยุคอาร์เคอิก", "Early Celtic Europe": "ยุโรปเคลต์ยุคต้น", "Etruscan Italy": "อิตาลีอีทรัสกัน", "Early Rome": "โรมยุคต้น",
  "Earth sciences": "ธรณีวิทยาและโลกศาสตร์",
  "Computing": "คอมพิวเตอร์", "Internet": "อินเทอร์เน็ต", "Artificial intelligence": "ปัญญาประดิษฐ์ (AI)",
  "Mathematics": "คณิตศาสตร์", "Astronomy": "ดาราศาสตร์", "Medicine": "การแพทย์", "Transport and navigation": "การขนส่งและการนำทาง",
  "Physics": "ฟิสิกส์", "Chemistry": "เคมี", "Life sciences": "วิทยาศาสตร์ชีวภาพ", "Printing": "การพิมพ์", "Industrial engineering": "วิศวกรรมอุตสาหกรรม", "Electronics and computing": "อิเล็กทรอนิกส์และคอมพิวเตอร์", "Robotic missions": "ภารกิจไร้คนขับ", "Human spaceflight": "การบินอวกาศของมนุษย์", "Space observatories": "หอดูดาวอวกาศ",
  "Science": "วิทยาศาสตร์", "Technology": "เทคโนโลยี", "Space Exploration": "การสำรวจอวกาศ", "Space mission": "ภารกิจอวกาศ",
  "Mongol Empire": "จักรวรรดิมองโกล", "Ottoman Empire": "จักรวรรดิออตโตมัน", "Greek philosophy": "ปรัชญากรีก", "Confucianism": "ลัทธิขงจื๊อ", "Daoist philosophy": "ปรัชญาเต๋า", "Stoicism": "ปรัชญาสโตอิก", "Mesopotamia": "เมโสโปเตเมีย", "Classical Athens": "เอเธนส์ยุคคลาสสิก", "Ancient China": "จีนโบราณ", "Ptolemaic Egypt": "อียิปต์สมัยปโตเลมี",
  "Empires": "จักรวรรดิ", "Empire": "จักรวรรดิ", "Religions": "ศาสนา", "Religion": "ศาสนา", "Philosophies": "ปรัชญา", "Philosophy": "ปรัชญา", "Civilizations": "อารยธรรม", "Civilization": "อารยธรรม", "Others": "อื่น ๆ", "Culture": "วัฒนธรรม",
  "Hinduism": "ศาสนาฮินดู", "Judaism": "ศาสนายิว", "Sikhism": "ศาสนาซิกข์",
  "Christianity": "คริสต์ศาสนา", "Islam": "ศาสนาอิสลาม",
  "Asia": "เอเชีย", "South Asia": "เอเชียใต้", "Europe": "ยุโรป", "East Asia": "เอเชียตะวันออก", "West Asia": "เอเชียตะวันตก", "Southeast Asia": "เอเชียตะวันออกเฉียงใต้", "Central Asia": "เอเชียกลาง", "Africa": "แอฟริกา", "Americas": "ทวีปอเมริกา", "North America": "อเมริกาเหนือ", "South America": "อเมริกาใต้", "Oceania": "โอเชียเนีย",
  "India": "อินเดีย", "Moon": "ดวงจันทร์",
  "Early South Asia": "เอเชียใต้ยุคแรก", "Indus Valley": "ลุ่มแม่น้ำสินธุ", "Buddhism": "พุทธศาสนา", "Buddhism in India": "พุทธศาสนาในอินเดีย", "Buddhism across Asia": "พุทธศาสนาทั่วเอเชีย", "Silk Roads": "เส้นทางสายไหม", "Buddhist Asia": "พุทธศาสนาในเอเชีย", "Across Asia": "ทั่วเอเชีย", "Buddhist Traditions": "ประเพณีพุทธศาสนา", "Modern Buddhism": "พุทธศาสนาสมัยใหม่",
  "Aegean World": "โลกอีเจียน", "Eastern Mediterranean": "เมดิเตอร์เรเนียนตะวันออก", "Greece": "กรีซ", "Classical World": "โลกยุคคลาสสิก", "Classical Greece": "กรีซยุคคลาสสิก", "Hellenistic World": "โลกเฮลเลนิสติก", "Roman Greece": "กรีซใต้การปกครองโรมัน", "Byzantine World": "โลกไบแซนไทน์", "Ottoman Greece": "กรีซยุคออตโตมัน", "Modern Greece": "กรีซสมัยใหม่",
  "Early Italy": "อิตาลียุคแรก", "Italian Peninsula": "คาบสมุทรอิตาลี", "Rome": "โรม", "Roman Empire": "จักรวรรดิโรมัน", "Mediterranean": "เมดิเตอร์เรเนียน", "Medieval Italy": "อิตาลียุคกลาง", "Renaissance Italy": "อิตาลียุคเรอเนซองส์", "Early Modern Italy": "อิตาลีสมัยใหม่ตอนต้น", "Modern Italy": "อิตาลีสมัยใหม่",
  "Early China": "จีนยุคแรก", "Shang China": "จีนสมัยซาง", "Zhou China": "จีนสมัยโจว", "China": "จีน", "Qin China": "จีนสมัยฉิน", "Han China": "จีนสมัยฮั่น", "Divided China": "จีนยุคแตกแยก", "Sui China": "จีนสมัยสุย", "Tang China": "จีนสมัยถัง", "Five Dynasties": "ยุคห้าราชวงศ์", "Song China": "จีนสมัยซ่ง", "Yuan China": "จีนสมัยหยวน", "Ming China": "จีนสมัยหมิง", "Qing China": "จีนสมัยชิง", "Modern China": "จีนสมัยใหม่",
  "Ancient West Asia": "เอเชียตะวันตกโบราณ", "Mesopotamia and Iran": "เมโสโปเตเมียและอิหร่าน", "Persia": "เปอร์เซีย", "Achaemenid Persia": "เปอร์เซียสมัยอะคีเมนิด", "Hellenistic Persia": "เปอร์เซียยุคเฮลเลนิสติก", "Parthian Empire": "จักรวรรดิพาร์เธีย", "Sasanian Persia": "เปอร์เซียสมัยซาซาเนียน", "Islamic Iran": "อิหร่านยุคอิสลาม", "Ilkhanid Persia": "เปอร์เซียสมัยอิลข่าน", "Safavid Persia": "เปอร์เซียสมัยซาฟาวิด", "Early Modern Iran": "อิหร่านสมัยใหม่ตอนต้น", "Modern Iran": "อิหร่านสมัยใหม่", "Across the World": "รอบโลก", "Related histories": "ประวัติศาสตร์ที่เชื่อมโยง",
  "Indus cities": "เมืองลุ่มแม่น้ำสินธุ", "Maurya Empire": "จักรวรรดิเมารยะ", "Gupta period": "สมัยคุปตะ", "Aegean Bronze Age": "ยุคสำริดอีเจียน", "Archaic Period": "ยุคอาร์เคอิก", "Classical Period": "ยุคคลาสสิก", "Hellenistic Period": "ยุคเฮลเลนิสติก", "Byzantine Empire": "จักรวรรดิไบแซนไทน์", "Ottoman rule": "การปกครองของออตโตมัน", "Independent Greece": "กรีซเอกราช",
  "Etruscan cities": "นครอิทรัสกัน", "Roman Kingdom": "ราชอาณาจักรโรมัน", "Roman Republic": "สาธารณรัฐโรมัน", "Roman Empire in the West": "จักรวรรดิโรมันตะวันตก", "Italian Renaissance": "เรอเนซองส์อิตาลี", "Unified Italy": "อิตาลีหลังรวมชาติ",
  "Shang Dynasty": "ราชวงศ์ซาง", "Western Zhou": "ราชวงศ์โจวตะวันตก", "Eastern Zhou Dynasty": "ราชวงศ์โจวตะวันออก", "Spring and Autumn Period": "ยุคชุนชิว", "Warring States Period": "ยุคจ้านกว๋อ", "Qin Dynasty": "ราชวงศ์ฉิน", "Han Dynasty": "ราชวงศ์ฮั่น", "Tang Dynasty": "ราชวงศ์ถัง", "Song Dynasty": "ราชวงศ์ซ่ง", "Yuan Dynasty": "ราชวงศ์หยวน", "Ming Dynasty": "ราชวงศ์หมิง", "Qing Dynasty": "ราชวงศ์ชิง", "People’s Republic of China": "สาธารณรัฐประชาชนจีน",
  "Elam": "เอลาม", "Median Empire": "จักรวรรดิมีเดีย", "Achaemenid Empire": "จักรวรรดิอะคีเมนิด", "Sasanian Empire": "จักรวรรดิซาซาเนียน", "Safavid Dynasty": "ราชวงศ์ซาฟาวิด", "Qajar Dynasty": "ราชวงศ์กอญัร", "Pahlavi Dynasty": "ราชวงศ์ปาห์ลาวี", "Islamic Republic of Iran": "สาธารณรัฐอิสลามอิหร่าน",
};
export function readLanguage(search = globalThis.location?.search ?? "") {
  const requested = new URLSearchParams(search).get("lang");
  if (["th", "en"].includes(requested)) return requested;
  try { return localStorage.getItem("history-language") === "th" ? "th" : "en"; } catch { return "en"; }
}
export function translate(key, language, values = {}) {
  return (language === "th" ? th[key] : en[key])?.replace(/\{(\w+)\}/g, (_, name) => values[name] ?? "") ?? key;
}
export function phrase(text, language) { return language === "th" ? phrases[text] ?? text : text; }
const thaiMonths = {
  January: "มกราคม", February: "กุมภาพันธ์", March: "มีนาคม", April: "เมษายน",
  May: "พฤษภาคม", June: "มิถุนายน", July: "กรกฎาคม", August: "สิงหาคม",
  September: "กันยายน", October: "ตุลาคม", November: "พฤศจิกายน", December: "ธันวาคม",
};
export function localizeDate(text, language) {
  if (language !== "th") return text;
  return text.replace(/^(\d{1,2}) ([A-Z][a-z]+) (\d{4})$/, (full, day, month, year) =>
    thaiMonths[month] ? day + " " + thaiMonths[month] + " ค.ศ. " + year : full)
    .replace(/([\d,.]+) billion years ago/g, "$1 พันล้านปีก่อน")
    .replace(/([\d,.]+) thousand years ago/g, "$1 พันปีก่อน")
    .replace(/([\d,.]+) million years ago/g, "$1 ล้านปีก่อน")
    .replace(/([\d,]+) years ago/g, "$1 ปีก่อน")
    .replace(/c\.\s*/g, "ราว ")
    .replace(/(\d+(?:[–-]\d+)?) BCE/g, "$1 ปีก่อน ค.ศ.")
    .replace(/(\d+(?:[–-]\d+)?) CE/g, "ค.ศ. $1")
    .replace(/traditional dates:/g, "ปีตามประเพณี:")
    .replace(/dates vary by region/g, "ช่วงเวลาแตกต่างตามพื้นที่")
    .replace(/present/g, "ปัจจุบัน");
}
export function localizePeriod(text, language) {
  if (language !== "th") return text;
  const split = text.indexOf(" (");
  return split < 0 ? phrase(text, language) : phrase(text.slice(0, split), language) + localizeDate(text.slice(split), language);
}
export function eventHeadline(event, language) {
  const translated = language === "th" ? thaiEvents[event.id] : undefined;
  return translated ? translated.shortTitle ?? translated.title ?? event.title : event.shortTitle ?? event.title;
}
export function localizeEvent(event, language) {
  if (language !== "th") return event;
  const translated = thaiEvents[event.id];
  return { ...event, ...translated, shortTitle: translated?.shortTitle ?? translated?.title ?? event.title,
    date: translated?.date ?? (event.date ? localizeDate(event.date, language) : undefined) };
}
