# taipei-newyear-exit｜跨年散場決策小工具

**中文**：台北跨年倒數完，市政府站擠爆——該原地排板南線，還是多走約20分鐘（估計）去南京三民／臺北小巨蛋，1/1 00:00–06:00 進站當趟免費？輸入方向、離開時間、願意走幾分鐘、是否下雨，工具給建議站別、車資與理由，並提醒出口關閉時間。

**English**: After Taipei's New Year's Eve countdown, should you queue at City Hall station or walk ~20 minutes (estimate) to Nanjing Sanmin / Taipei Arena, where entry is free 00:00–06:00 on Jan 1? Enter direction, departure time, walking tolerance and rain; get a recommended station, fare and reasons, plus exit-closure warnings.

## Facts / 事實依據

Taipei City / Taipei Metro announcement (2026-12-18): metro runs continuously 12/31 06:00–1/1 24:00 (42 hours, except Xiaobitan and Xinbeitou branches); free entry at Nanjing Sanmin and Taipei Arena 1/1 00:00–06:00; several exits close between 21:30 and 00:00. Walking times are planning estimates, not official data. No live crowd or headway data.

臺北市政府／北捷 2026-12-18 公告：12/31 06:00–1/1 24:00 連續42小時不收班（小碧潭、新北投支線除外）；1/1 00:00–06:00 南京三民、臺北小巨蛋進站當趟免費；多個出口21:30–00:00間關閉。步行時間為估計、非官方數據；無即時人潮或班距數據。

## Usage / 使用方式

```bash
npm test        # run tests / 跑測試
npm run demo    # three example cases / 三個範例情境
```

Open `index.html` in a browser for the interactive demo. / 用瀏覽器開 `index.html` 互動試玩。

```js
import { recommend, summaryText } from "./src/exit.js";
console.log(summaryText(recommend({ direction: "east", time: "00:30", rain: false, walkToleranceMin: 25 })));
// 建議走南京三民（松山新店線（綠線））：步行估計約20分鐘，車資0元（免費時段進站）。…
```

## Tutorial / 教學

See [docs/tutorial-zh-TW.md](docs/tutorial-zh-TW.md)（中文教學：散場三步驟＋出口關閉時間表）。

By 胡安格 HUNAG（做音樂的人，做城市的人）× 布丁. MIT License.
