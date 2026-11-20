export const roles = [
  {
    "id": "young-man",
    "name": "男學生",
    "label": "學生導覽員",
    "tone": "跟著同學，一起認識校園",
    "color": "#d9e6d9"
  },
  {
    "id": "young-woman",
    "name": "女學生",
    "label": "學生導覽員",
    "tone": "跟著同學，一起聆聽故事",
    "color": "#f0dfc7"
  },
  {
    "id": "senior-man",
    "name": "男老師",
    "label": "教師導覽員",
    "tone": "跟著老師，走進校園歷史",
    "color": "#d9e1e7"
  },
  {
    "id": "senior-woman",
    "name": "女老師",
    "label": "教師導覽員",
    "tone": "跟著老師，探索人文記憶",
    "color": "#eadbd6"
  }
];
export const stations = [
  {
    "id": "01",
    "title": "導覽與創校歷史",
    "eyebrow": "校史導覽 · 第 1 站",
    "audio": {
      "young-man": "assets/audio/official/01-young-man.mp3",
      "young-woman": "assets/audio/official/01-young-woman.mp3",
      "senior-man": "assets/audio/official/01-senior-man.mp3",
      "senior-woman": "assets/audio/official/01-senior-woman.mp3"
    }
  },
  {
    "id": "02",
    "title": "無語良師",
    "eyebrow": "校史導覽 · 第 2 站",
    "audio": {
      "young-man": "assets/audio/official/02-young-man.mp3",
      "young-woman": "assets/audio/official/02-young-woman.mp3",
      "senior-man": "assets/audio/official/02-senior-man.mp3",
      "senior-woman": "assets/audio/official/02-senior-woman.mp3"
    }
  },
  {
    "id": "03",
    "title": "慈誠懿德會",
    "eyebrow": "校史導覽 · 第 3 站",
    "audio": {
      "young-man": "assets/audio/official/03-young-man.mp3",
      "young-woman": "assets/audio/official/03-young-woman.mp3",
      "senior-man": "assets/audio/official/03-senior-man.mp3",
      "senior-woman": "assets/audio/official/03-senior-woman.mp3"
    }
  },
  {
    "id": "04",
    "title": "服務教育",
    "eyebrow": "校史導覽 · 第 4 站",
    "audio": {
      "young-man": "assets/audio/official/04-young-man.mp3",
      "young-woman": "assets/audio/official/04-young-woman.mp3",
      "senior-man": "assets/audio/official/04-senior-man.mp3",
      "senior-woman": "assets/audio/official/04-senior-woman.mp3"
    }
  },
  {
    "id": "05",
    "title": "校歌校徽",
    "eyebrow": "四種角色共用此段音檔",
    "audio": {
      "young-man": "assets/audio/official/05-shared.mp3",
      "young-woman": "assets/audio/official/05-shared.mp3",
      "senior-man": "assets/audio/official/05-shared.mp3",
      "senior-woman": "assets/audio/official/05-shared.mp3"
    }
  },
  {
    "id": "06",
    "title": "人文與日誌",
    "eyebrow": "校史導覽 · 第 6 站",
    "audio": {
      "young-man": "assets/audio/official/06-young-man.mp3",
      "young-woman": "assets/audio/official/06-young-woman.mp3",
      "senior-man": "assets/audio/official/06-senior-man.mp3",
      "senior-woman": "assets/audio/official/06-senior-woman.mp3"
    }
  }
];
export function audioForStation(station, roleId) { return station.audio[roleId]; }
export function stationFromCode(raw, base) {
 try {const u=new URL(raw,base), b=new URL(base); if(u.origin!==b.origin||u.pathname!==b.pathname)return null; const m=/^#station=(\d{2})$/.exec(u.hash);return stations.find(s=>s.id===m?.[1])||null;}catch{return null;}
}
