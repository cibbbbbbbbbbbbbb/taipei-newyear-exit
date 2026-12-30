import { recommend, summaryText } from "../src/exit.js";

const cases = [
  { label: "往東（松山／南港）、00:30、願意走25分鐘", input: { direction: "east", time: "00:30", rain: false, walkToleranceMin: 25 } },
  { label: "往西（板橋／土城）、00:30、下雨、只走10分鐘", input: { direction: "west", time: "00:30", rain: true, walkToleranceMin: 10 } },
  { label: "往北（淡水）、01:00、願意走25分鐘", input: { direction: "north", time: "01:00", rain: false, walkToleranceMin: 25 } },
];
for (const c of cases) {
  console.log(`\n【${c.label}】`);
  console.log(summaryText(recommend(c.input)));
}
