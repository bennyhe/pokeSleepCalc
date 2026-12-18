export const SLEEP_CALC_POKEMONS = {
  list: [243, 244, 245, 488, 380, 381, 150], // 特殊宝可梦列表，只能一个
  noLastList: [243, 244, 245, 35, 36, 173, 488, 380, 381,
    27, 28,
    696, 697,
    780,
    387, 388, 389, 390, 391, 392, 393, 394, 395,
    701,
    9007, 957, 958, 959,
    150,
    590, 591,
    200, 429,
    546, 547,
    7045, 7046,
    872, 873, 9009
  ], // 不进保底
  probabilityLastList: [] //概率进保底
}

export const IN_LAST_TIME_DAYS = 100
export const IN_LAST_TIME_POKEMONS = [
  {
    ids: [27, 28],
    starttime: '2026/04/27 04:00'
  },
  {
    ids: [696, 697],
    starttime: '2026/05/11 04:00'
  },
  {
    ids: [780],
    starttime: '2026/05/25 04:00'
  },
  {
    ids: [387, 388, 389, 390, 391, 392, 393, 394, 395],
    starttime: '2026/07/13 04:00'
  },
  {
    ids: [701],
    starttime: '2026/08/10 04:00'
  },
  {
    ids: [9007, 957, 958, 959],
    starttime: '2026/08/17 04:00'
  },
  {
    ids: [590, 591],
    starttime: '2026/10/05 04:00'
  },
  {
    ids: [200, 429],
    starttime: '2026/10/26 04:00'
  },
  {
    ids: [546, 547],
    starttime: '2026/11/16 04:00'
  },
  {
    ids: [7045, 7046],
    starttime: '2026/12/07 04:00'
  },
  {
    ids: [872, 873, 9009],
    starttime: '2026/12/21 04:00'
  }
]
// export const SLEEP_TIMELIMIT_POKEMONS = {

// }
export const SLEEP_CALC_UP = [
  { upType: 'small', type: 'smallUp', label: '小', coefficient: 4 },
  { upType: 'mid', type: 'midUp', label: '中', coefficient: 6 },
  { upType: 'large', type: 'largeUp', label: '大', coefficient: 9 }
]
export const SLEEP_CALC_CONFIG = (() => {
  const config = {
    onOffBan: true,
    showBan: true,
    banPokes: [872, 873, 9009], // ban 宝可梦id
    showBanArea: [0, 3, 7], // 展示区域
    endTime: '2026/12/20 21:59'
  }
  // 过了 endTime 自动停用 ban：不再计算 ban 且不展示 ban 开关，活动过期后无需改配置
  if (config.endTime && Date.now() >= new Date(config.endTime).getTime()) {
    config.onOffBan = false
    config.showBan = false
  }
  return config
})()
export const LAB_CONFIG = {
  upIdsSmallIds: [7006, 7007, 363, 364, 365, 459, 460, 471, 777, 974, 975],
  upIdsMidIds: [9002, 9004, 9006],
  upIdsLargeIds: [9009, 872, 873],
  noLastList: []
}
const fnGetMoonDays = (startTime, multiTimes) => {
  startTime = new Date(startTime).getTime()
  // 活动固定三天，每天为标准 24 小时
  const dayMs = 24 * 60 * 60 * 1000
  const upIds = [35, 36, 173]
  const makeDay = (offset, name, namejp, times, upKey) => {
    const s = startTime + offset * dayMs
    return {
      name,
      namejp,
      startTime: s,
      endTime: s + dayMs - 1000,
      [upKey]: upIds,
      times
    }
  }
  return [
    makeDay(0, '好眠日', '満月の前後の日', 1.5, 'midUp'),
    makeDay(1, '满月日', '満月の日', multiTimes, 'largeUp'),
    makeDay(2, '好眠日', '満月の前後の日', 1.5, 'midUp')
  ]
}
export const ACT_LIST = [
  // notArea 为可选字段：仅当活动加成对象全岛存在、但运营需排除部分岛屿时才填写；
  // 平时可省略，计算页会按岛屿实际拥有的 UP 宝可梦自动推导是否生效
  //  {
  //    startTime: '2025/01/05 20:00',
  //    endTime: '2025/01/12 03:59:59',
  //    smallUp: [],
  //    midUp: [],
  //    largeUp: [],
  //    timelimitPokemons: {
  //      'green': [304, 403, 736]
  //    },
  //    actRandomNum: 0.3,  // 默认0.3 [0.3, 0.4]
  //    times: 2.5,
  //    isActRandom: true
  //  }
  // {
  //   name: '好眠日',
  //   namejp: '満月の前後の日',
  //   startTime: '2026/06/29 04:00',
  //   endTime: '2026/06/30 03:59:59',
  //   midUp: [35, 36, 173],
  //   times: 1.5
  // },
  // {
  //   name: '满月日',
  //   namejp: '満月の日',
  //   startTime: '2026/06/30 04:00',
  //   endTime: '2026/07/01 03:59:59',
  //   largeUp: [35, 36, 173],
  //   times: 3
  // },
  // {
  //   name: '好眠日',
  //   namejp: '満月の前後の日',
  //   startTime: '2026/07/01 04:00',
  //   endTime: '2026/07/02 03:59:59',
  //   midUp: [35, 36, 173],
  //   times: 1.5
  // }
  {
    name: '佳節2026：夢之碎片倍增研究',
    namejp: 'ホリデー2026：ダブルゆめのかけらリサーチ',
    startTime: '2026/12/20 22:00:00',
    endTime: '2026/12/28 03:59:59',
    largeUp: [9009, 872, 873],
    midUp: [9002, 9004, 9006],
    smallUp: [7006, 7007, 363, 364, 365, 459, 460, 471, 777, 974, 975],
    actRandomNum: 0.3,  // 默认0.3 [0.3, 0.4]
    notArea: [],
    isActRandom: true,
    timelimitPokemons: {
      'green': [9002, 7006, 7007, 9004, 9006, 364, 365, 9009, 459, 460, 975],
      'greenex': [9002, 9004, 9006, 9009]
    }
  },
  ...fnGetMoonDays('2026/12/23 04:00', 2),
  {
    name: '新年2027(第1週)',
    namejp: 'ニューイヤー2027(1週目)',
    startTime: '2026/12/28 04:00:00',
    endTime: '2026/12/31 03:59:59',
    actRandomNum: 0.3,  // 默认0.3 [0.3, 0.4]
    notArea: [],
    smallUp: [27, 28, 213, 387, 388, 389, 390, 391, 392, 393, 394, 395, 696, 697, 714, 715, 742, 743, 780],
    isActRandom: true
  },
  {
    name: '新年2027(第2週)',
    namejp: 'ニューイヤー2027(2週目)',
    startTime: '2027/01/04 04:00:00',
    endTime: '2027/01/11 03:59:59',
    actRandomNum: 0.3,  // 默认0.3 [0.3, 0.4]
    notArea: [],
    smallUp: [7045, 7046, 200, 387, 388, 389, 390, 391, 392, 393, 394, 395, 429, 546, 547, 590, 591, 701, 957, 958, 959],
    isActRandom: true
  }
]