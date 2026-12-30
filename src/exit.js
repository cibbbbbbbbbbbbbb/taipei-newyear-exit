// Taipei New Year's Eve dispersal decision helper.
// Facts (Taipei City / Taipei Metro announcement, 2026-12-18):
// - Metro runs continuously 12/31 06:00 to 1/1 24:00 (42 hours), except
//   Xiaobitan and Xinbeitou branch lines.
// - 1/1 00:00-06:00: entering at Nanjing Sanmin or Taipei Arena is free
//   for that trip regardless of distance (e-ticket tap, or free ticket at
//   the designated counter for single-journey ticket users).
// - Exit closures: City Hall Sta. Exit 2 closes 21:30; Taipei 101/World
//   Trade Center Exit 4, City Hall Exit 3 and the connecting passage close
//   22:00; SYS Memorial Hall connecting passage closes 22:30, Exit 3
//   closes 1/1 00:00.
// Walking times below are ESTIMATES for planning only, not official data.
// This tool has NO live crowd or headway data.

export const FACTS = {
  continuousHours: 42,
  freeStations: ["南京三民", "臺北小巨蛋"],
  freeWindow: { start: "00:00", end: "06:00" },
  exitClosures: [
    { station: "市政府站", exit: "2號出口", closesAt: "21:30" },
    { station: "台北101/世貿站", exit: "4號出口", closesAt: "22:00" },
    { station: "市政府站", exit: "3號出口及連通道", closesAt: "22:00" },
    { station: "國父紀念館站", exit: "連通口", closesAt: "22:30" },
    { station: "國父紀念館站", exit: "3號出口", closesAt: "00:00" },
  ],
};

// Estimated walk from the Xinyi countdown area, minutes. Estimate only.
export const OPTIONS = [
  { id: "nanjing-sanmin", station: "南京三民", line: "松山新店線（綠線）", walkEstimateMin: 20, freeEntry: true, directions: ["east", "north", "west", "south"] },
  { id: "taipei-arena", station: "臺北小巨蛋", line: "松山新店線（綠線）", walkEstimateMin: 22, freeEntry: true, directions: ["east", "north", "west", "south"] },
  { id: "sys-memorial", station: "國父紀念館", line: "板南線（藍線）", walkEstimateMin: 8, freeEntry: false, directions: ["east", "west"] },
  { id: "city-hall", station: "市政府", line: "板南線（藍線）", walkEstimateMin: 5, freeEntry: false, directions: ["east", "west"] },
];

export function isFreeWindow(time) {
  // time "HH:MM" on 1/1; free entry window is 00:00-06:00.
  const m = /^(\d{2}):(\d{2})$/.exec(time ?? "");
  if (!m) throw new RangeError(`invalid time: ${time}`);
  const mins = Number(m[1]) * 60 + Number(m[2]);
  if (Number(m[1]) > 23 || Number(m[2]) > 59) throw new RangeError(`invalid time: ${time}`);
  return mins < 6 * 60;
}

export function recommend({ direction = "east", time = "00:30", rain = false, walkToleranceMin = 20 } = {}) {
  if (!["east", "north", "west", "south"].includes(direction)) throw new RangeError(`invalid direction: ${direction}`);
  if (typeof walkToleranceMin !== "number" || walkToleranceMin < 0) throw new RangeError("walkToleranceMin must be a non-negative number");
  const free = isFreeWindow(time);
  const scored = OPTIONS.map((o) => {
    let score = 0;
    const reasons = [];
    if (o.directions.includes(direction)) { score += 2; reasons.push("方向順路"); }
    if (free && o.freeEntry) { score += 5; reasons.push("1/1 00:00–06:00 進站當趟免費"); }
    if (o.walkEstimateMin <= walkToleranceMin) { score += 2; reasons.push(`步行估計約${o.walkEstimateMin}分鐘，在可接受範圍`); }
    else { score -= 3; reasons.push(`步行估計約${o.walkEstimateMin}分鐘，超過你的上限`); }
    if (rain && o.walkEstimateMin >= 15) { score -= 4; reasons.push("下雨時長距離步行成本高"); }
    if (o.id === "city-hall") { score -= 2; reasons.push("散場人潮最集中，出口有管制關閉時間"); }
    return { ...o, score, fareFree: Boolean(free && o.freeEntry), reasons };
  }).sort((a, b) => b.score - a.score || a.walkEstimateMin - b.walkEstimateMin);
  const best = scored[0];
  return {
    best,
    alternatives: scored.slice(1),
    freeWindow: free,
    warnings: [
      "步行時間為估計，實際依現場管制與人潮為準",
      "本工具沒有即時人潮或班距數據",
      ...FACTS.exitClosures.map((c) => `${c.station}${c.exit} ${c.closesAt} 關閉`),
    ],
  };
}

export function summaryText(result) {
  const b = result.best;
  return `建議走${b.station}（${b.line}）：步行估計約${b.walkEstimateMin}分鐘，車資${b.fareFree ? "0元（免費時段進站）" : "照常計費"}。理由：${b.reasons.join("、")}。`;
}
