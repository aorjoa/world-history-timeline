import { buddhaLifeEvents } from "./history-buddha-life.js?v=early-egypt";

const groups = [
  {
    id: "buddha-lifetime",
    title: { en: "Life of the Buddha", th: "ช่วงชีวิตพระพุทธเจ้า" },
    dates: { en: "c. 563–483 BCE", th: "ราว 563–483 ปีก่อน ค.ศ." },
    members: [
      "birth-of-siddhartha-gautama",
      "buddhas-renunciation",
      "buddhas-enlightenment",
      "buddha-first-sermon",
      "buddhas-parinirvana",
      ...buddhaLifeEvents.filter(({ id }) => id !== "buddha-cremation").map(({ id }) => id),
    ],
  },
  {
    id: "three-kingdoms",
    title: { en: "Three Kingdoms", th: "ยุคสามก๊ก" },
    dates: { en: "220–280 CE", th: "ค.ศ. 220–280" },
    members: [
      "cao-pi-founds-wei",
      "liu-bei-founds-shu-han",
      "sun-quan-wu-emperor",
      "shu-han-surrenders-to-wei",
      "western-jin-conquers-wu",
    ],
  },
];

const membership = new Map(groups.flatMap((group) => group.members.map((id) => [id, group])));

export function milestoneGroup(event) {
  return membership.get(event.id);
}
