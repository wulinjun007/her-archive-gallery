export type ScenarioKey =
  | '全部四季'
  | '日常与烟火'
  | '高光与舞台'
  | '旅途与城市'
  | '静谧与情绪'
  | '纪念与信笺';

export type MoodTone =
  | '全部色调'
  | '暖金 Amber'
  | '雾白 Mist'
  | '午夜蓝 Midnight'
  | '丝绒红 Velvet'
  | '松林绿 Evergreen';

export type WallMode = 'editorial' | 'contact' | 'filmstrip' | 'timeline';

export interface ArchivePhoto {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  note: string;
  scenario: Exclude<ScenarioKey, '全部四季'>;
  mood: Exclude<MoodTone, '全部色调'>;
  date: string;
  location: string;
  exif: string;
  era: string;
  width: number;
  height: number;
  aspectRatio: number;
  dominantHex: string;
  src1280: string;
  src640: string;
  liveVideo: string | null;
  license: string;
  sourceUrl: string;
  commonsFile: string;
}

export interface MotionReel {
  id: string;
  title: string;
  subtitle: string;
  caption: string;
  duration: string;
  location: string;
  videoSrc: string;
  posterSrc: string;
  aspectRatio: string;
  attribution: string;
}

export const SCENARIOS: ScenarioKey[] = [
  '全部四季',
  '日常与烟火',
  '高光与舞台',
  '旅途与城市',
  '静谧与情绪',
  '纪念与信笺',
];

export const MOODS: MoodTone[] = [
  '全部色调',
  '暖金 Amber',
  '雾白 Mist',
  '午夜蓝 Midnight',
  '丝绒红 Velvet',
  '松林绿 Evergreen',
];

export const MOOD_SWATCH: Record<Exclude<MoodTone, '全部色调'>, string> = {
  '暖金 Amber': '#C98A4B',
  '雾白 Mist': '#C9C6BE',
  '午夜蓝 Midnight': '#2B3E5E',
  '丝绒红 Velvet': '#8C3B2B',
  '松林绿 Evergreen': '#466153',
};

export const ARCHIVE_PHOTOS: ArchivePhoto[] = [
  {
    "id": "ts-01-tiff-candid",
    "index": 1,
    "title": "秋日午后的一次回眸",
    "subtitle": "Toronto Film Festival Candid",
    "note": "不需要刻意摆拍，笑意落进眼底的那一秒，整个秋天的风都变轻了。",
    "scenario": "日常与烟火",
    "mood": "暖金 Amber",
    "date": "2013.09.09",
    "location": "Toronto · 多伦多",
    "exif": "85mm · f/2.0 · 1/400s",
    "era": "2013 · Red",
    "width": 1280,
    "height": 957,
    "aspectRatio": 1.3375,
    "dominantHex": "#a46951",
    "src1280": "media/photos/ts-01-tiff-candid-1280.webp",
    "src640": "media/photos/ts-01-tiff-candid-640.webp",
    "liveVideo": null,
    "license": "CC BY-SA 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Wholesome_Taylor_Swift_at_TIFF_2013_-a.jpg",
    "commonsFile": "File:Wholesome Taylor Swift at TIFF 2013 -a.jpg"
  },
  {
    "id": "ts-02-may-portrait",
    "index": 2,
    "title": "浅灰窗边与安静的侧颜",
    "subtitle": "Studio Daylight Portrait",
    "note": "周末清晨十点的自然光刚好落在肩上，安静得能听见黑胶转动的声音。",
    "scenario": "日常与烟火",
    "mood": "雾白 Mist",
    "date": "2015.05.17",
    "location": "Los Angeles · 洛杉矶",
    "exif": "50mm · f/1.8 · 1/500s",
    "era": "2015 · 1989",
    "width": 1090,
    "height": 1323,
    "aspectRatio": 0.8239,
    "dominantHex": "#5b4c44",
    "src1280": "media/photos/ts-02-may-portrait-1280.webp",
    "src640": "media/photos/ts-02-may-portrait-640.webp",
    "liveVideo": null,
    "license": "CC BY-SA 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_May_2015_cropped_and_retouched.jpg",
    "commonsFile": "File:Taylor Swift May 2015 cropped and retouched.jpg"
  },
  {
    "id": "ts-03-glenn-2019",
    "index": 3,
    "title": "柔和金光里的从容微笑",
    "subtitle": "Golden Hour Portrait",
    "note": "所有温柔都不是刻意营造的滤镜，而是你在场时自带的温度。",
    "scenario": "日常与烟火",
    "mood": "暖金 Amber",
    "date": "2019.08.26",
    "location": "Newark · 纽瓦克",
    "exif": "70mm · f/2.8 · 1/320s",
    "era": "2019 · Lover",
    "width": 1280,
    "height": 1920,
    "aspectRatio": 0.6667,
    "dominantHex": "#83549b",
    "src1280": "media/photos/ts-03-glenn-2019-1280.webp",
    "src640": "media/photos/ts-03-glenn-2019-640.webp",
    "liveVideo": null,
    "license": "CC BY-SA 4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_2_-_2019_by_Glenn_Francis.jpg",
    "commonsFile": "File:Taylor Swift 2 - 2019 by Glenn Francis.jpg"
  },
  {
    "id": "ts-04-smile-close",
    "index": 4,
    "title": "近距离的明朗神采",
    "subtitle": "Close-up Expression Study",
    "note": "每次讲起喜欢的小事，你眼里都会亮起这样不设防的光。",
    "scenario": "日常与烟火",
    "mood": "暖金 Amber",
    "date": "2019.08.26",
    "location": "New York · 纽约",
    "exif": "105mm · f/2.8 · 1/320s",
    "era": "2019 · Lover",
    "width": 1280,
    "height": 1920,
    "aspectRatio": 0.6667,
    "dominantHex": "#91679b",
    "src1280": "media/photos/ts-04-smile-close-1280.webp",
    "src640": "media/photos/ts-04-smile-close-640.webp",
    "liveVideo": null,
    "license": "CC BY-SA 4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_2_-_2019_by_Glenn_Francis_(cropped)_3.jpg",
    "commonsFile": "File:Taylor Swift 2 - 2019 by Glenn Francis (cropped) 3.jpg"
  },
  {
    "id": "ts-05-eras-1989",
    "index": 5,
    "title": "蓝色舞台与盛大合唱",
    "subtitle": "Minneapolis 1989 Act",
    "note": "站在属于自己的聚光灯中央，整片蓝色灯光都在为你和鸣。",
    "scenario": "高光与舞台",
    "mood": "午夜蓝 Midnight",
    "date": "2023.06.24",
    "location": "Minneapolis · 明尼阿波利斯",
    "exif": "35mm · f/2.0 · 1/640s",
    "era": "2023 · Eras",
    "width": 1280,
    "height": 964,
    "aspectRatio": 1.3278,
    "dominantHex": "#1e1730",
    "src1280": "media/photos/ts-05-eras-1989-1280.webp",
    "src640": "media/photos/ts-05-eras-1989-640.webp",
    "liveVideo": "media/videos/live-1989.mp4",
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eras_Tour_-_Minneapolis,_MN_-_1989_act_11.jpg",
    "commonsFile": "File:Eras Tour - Minneapolis, MN - 1989 act 11.jpg"
  },
  {
    "id": "ts-06-eras-midnights",
    "index": 6,
    "title": "零点星光与落幕余韵",
    "subtitle": "Midnights Stage Finale",
    "note": "深夜散场之后，耳边还留着最后一首副歌和风声。",
    "scenario": "高光与舞台",
    "mood": "午夜蓝 Midnight",
    "date": "2023.06.24",
    "location": "Minneapolis · 明尼阿波利斯",
    "exif": "28mm · f/2.0 · 1/500s",
    "era": "2023 · Midnights",
    "width": 1280,
    "height": 964,
    "aspectRatio": 1.3278,
    "dominantHex": "#585e67",
    "src1280": "media/photos/ts-06-eras-midnights-1280.webp",
    "src640": "media/photos/ts-06-eras-midnights-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Eras_Tour_-_Minneapolis,_Minnesota_-_Midnights_act_16.jpg",
    "commonsFile": "File:Eras Tour - Minneapolis, Minnesota - Midnights act 16.jpg"
  },
  {
    "id": "ts-07-eras-red",
    "index": 7,
    "title": "热烈与赤诚的红",
    "subtitle": "The Red Era Stage",
    "note": "热烈从不吝啬表达，就像第一次毫无保留奔赴远方。",
    "scenario": "高光与舞台",
    "mood": "丝绒红 Velvet",
    "date": "2023.08.05",
    "location": "Inglewood · 洛杉矶",
    "exif": "135mm · f/2.8 · 1/800s",
    "era": "2023 · Red",
    "width": 1280,
    "height": 2113,
    "aspectRatio": 0.6058,
    "dominantHex": "#342125",
    "src1280": "media/photos/ts-07-eras-red-1280.webp",
    "src640": "media/photos/ts-07-eras-red-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_The_Red_Era_Set_(53110269248).jpg",
    "commonsFile": "File:Taylor Swift The Eras Tour The Red Era Set (53110269248).jpg"
  },
  {
    "id": "ts-08-eras-speaknow",
    "index": 8,
    "title": "童话裙摆与烟花夜",
    "subtitle": "Speak Now Enchanted Night",
    "note": "像一封在零点准时拆开的邀请函，把平凡夜晚变成纪念日。",
    "scenario": "高光与舞台",
    "mood": "雾白 Mist",
    "date": "2023.08.05",
    "location": "Inglewood · 洛杉矶",
    "exif": "105mm · f/2.8 · 1/640s",
    "era": "2023 · Speak Now",
    "width": 1242,
    "height": 1900,
    "aspectRatio": 0.6537,
    "dominantHex": "#3e2553",
    "src1280": "media/photos/ts-08-eras-speaknow-1280.webp",
    "src640": "media/photos/ts-08-eras-speaknow-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_Speak_Now_Set_Era_(53109676814).jpg",
    "commonsFile": "File:Taylor Swift The Eras Tour Speak Now Set Era (53109676814).jpg"
  },
  {
    "id": "ts-09-red-tour-2013",
    "index": 9,
    "title": "初登大舞台的炽热时刻",
    "subtitle": "Red Tour Archive 2013",
    "note": "十年前的胶片颗粒里，已经写满了笃定和热爱。",
    "scenario": "高光与舞台",
    "mood": "丝绒红 Velvet",
    "date": "2013.07.19",
    "location": "Philadelphia · 费城",
    "exif": "85mm · f/2.2 · 1/500s",
    "era": "2013 · Red",
    "width": 1230,
    "height": 1464,
    "aspectRatio": 0.8402,
    "dominantHex": "#6f6257",
    "src1280": "media/photos/ts-09-red-tour-2013-1280.webp",
    "src640": "media/photos/ts-09-red-tour-2013-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_Red_Tour_5,_2013.jpg",
    "commonsFile": "File:Taylor Swift Red Tour 5, 2013.jpg"
  },
  {
    "id": "ts-10-bc-place",
    "index": 10,
    "title": "温哥华夜风里的巡演终章",
    "subtitle": "Vancouver BC Place",
    "note": "跨越山海走到这一站，城市灯火和你的背影一样清晰。",
    "scenario": "旅途与城市",
    "mood": "午夜蓝 Midnight",
    "date": "2024.12.07",
    "location": "Vancouver · 温哥华",
    "exif": "50mm · f/1.8 · 1/400s",
    "era": "2024 · Vancouver",
    "width": 1280,
    "height": 1707,
    "aspectRatio": 0.7499,
    "dominantHex": "#7c7e77",
    "src1280": "media/photos/ts-10-bc-place-1280.webp",
    "src640": "media/photos/ts-10-bc-place-640.webp",
    "liveVideo": null,
    "license": "CC BY-SA 4.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_at_BC_Place,_Portrait.jpg",
    "commonsFile": "File:Taylor Swift The Eras Tour at BC Place, Portrait.jpg"
  },
  {
    "id": "ts-11-premiere-01",
    "index": 11,
    "title": "首映礼橱窗与城市街景",
    "subtitle": "The Grove Film Premiere",
    "note": "在陌生的城市走过同一条长街，连橱窗倒影都值得存档。",
    "scenario": "旅途与城市",
    "mood": "雾白 Mist",
    "date": "2023.10.11",
    "location": "Los Angeles · The Grove",
    "exif": "35mm · f/2.8 · 1/250s",
    "era": "2023 · Premiere",
    "width": 1280,
    "height": 1848,
    "aspectRatio": 0.6926,
    "dominantHex": "#3f4b5a",
    "src1280": "media/photos/ts-11-premiere-01-1280.webp",
    "src640": "media/photos/ts-11-premiere-01-640.webp",
    "liveVideo": null,
    "license": "CC0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_Songbook_Trail_Eras_Tour_film_premiere_01.jpg",
    "commonsFile": "File:Taylor Swift Songbook Trail Eras Tour film premiere 01.jpg"
  },
  {
    "id": "ts-12-haim-stage",
    "index": 12,
    "title": "伦敦夏夜的意外合拍",
    "subtitle": "London O2 Summer Night",
    "note": "七月的伦敦夜风还不算凉，和朋友一起唱完一整首老歌。",
    "scenario": "旅途与城市",
    "mood": "暖金 Amber",
    "date": "2022.07.21",
    "location": "London · 伦敦 O2",
    "exif": "135mm · f/2.8 · 1/500s",
    "era": "2022 · London",
    "width": 924,
    "height": 1155,
    "aspectRatio": 0.8,
    "dominantHex": "#697a89",
    "src1280": "media/photos/ts-12-haim-stage-1280.webp",
    "src640": "media/photos/ts-12-haim-stage-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_HAIMO2210722_(29_of_51)_(52232595558)_(cropped).jpg",
    "commonsFile": "File:Taylor Swift HAIMO2210722 (29 of 51) (52232595558) (cropped).jpg"
  },
  {
    "id": "ts-13-houston-night",
    "index": 13,
    "title": "休斯顿夜幕与暖白灯光",
    "subtitle": "Houston Saturday Night",
    "note": "落地后第一场夜色，城市霓虹在镜头后退成温柔虚化。",
    "scenario": "旅途与城市",
    "mood": "午夜蓝 Midnight",
    "date": "2017.02.04",
    "location": "Houston · 休斯顿",
    "exif": "50mm · f/2.0 · 1/640s",
    "era": "2017 · Houston",
    "width": 1280,
    "height": 720,
    "aspectRatio": 1.7778,
    "dominantHex": "#23426f",
    "src1280": "media/photos/ts-13-houston-night-1280.webp",
    "src640": "media/photos/ts-13-houston-night-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_NOW_Super_Saturday_Night_IMG_0956_edited_(32776582660).jpg",
    "commonsFile": "File:Taylor Swift NOW Super Saturday Night IMG 0956 edited (32776582660).jpg"
  },
  {
    "id": "ts-14-folklore",
    "index": 14,
    "title": "森林木屋与慢下来的诗",
    "subtitle": "Folklore Cabin Atmosphere",
    "note": "如果生活有时候太吵，我们就退回木屋、苔藓和一壶热茶里。",
    "scenario": "静谧与情绪",
    "mood": "松林绿 Evergreen",
    "date": "2023.08.04",
    "location": "Sofi Cabin · 松林章节",
    "exif": "120mm · f/2.8 · 1/400s",
    "era": "2020 · Folklore",
    "width": 1017,
    "height": 1486,
    "aspectRatio": 0.6844,
    "dominantHex": "#5c5b6c",
    "src1280": "media/photos/ts-14-folklore-1280.webp",
    "src640": "media/photos/ts-14-folklore-640.webp",
    "liveVideo": "media/videos/live-folklore.mp4",
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_The_Folklore_Set_Era_(53109912930)_(cropped).jpg",
    "commonsFile": "File:Taylor Swift The Eras Tour The Folklore Set Era (53109912930) (cropped).jpg"
  },
  {
    "id": "ts-15-evermore",
    "index": 15,
    "title": "深秋森林与烛火微光",
    "subtitle": "Evermore Autumn Glow",
    "note": "十一月的傍晚天黑得很早，但有烛光的地方就是归途。",
    "scenario": "静谧与情绪",
    "mood": "暖金 Amber",
    "date": "2023.08.04",
    "location": "Evermore Woods · 深秋篇章",
    "exif": "50mm · f/2.0 · 1/320s",
    "era": "2020 · Evermore",
    "width": 1280,
    "height": 637,
    "aspectRatio": 2.0094,
    "dominantHex": "#2a2629",
    "src1280": "media/photos/ts-15-evermore-1280.webp",
    "src640": "media/photos/ts-15-evermore-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_Evermore_Era_Set_(53109915048).jpg",
    "commonsFile": "File:Taylor Swift The Eras Tour Evermore Era Set (53109915048).jpg"
  },
  {
    "id": "ts-16-reputation",
    "index": 16,
    "title": "暗调夜色里的锋芒与清醒",
    "subtitle": "Reputation Noir Contrast",
    "note": "你不止有柔软和甜美，也有独自穿越风暴的锋芒。",
    "scenario": "静谧与情绪",
    "mood": "丝绒红 Velvet",
    "date": "2023.08.05",
    "location": "Night Stage · 暗夜章节",
    "exif": "35mm · f/2.0 · 1/640s",
    "era": "2017 · Reputation",
    "width": 1280,
    "height": 535,
    "aspectRatio": 2.3925,
    "dominantHex": "#140e0d",
    "src1280": "media/photos/ts-16-reputation-1280.webp",
    "src640": "media/photos/ts-16-reputation-640.webp",
    "liveVideo": null,
    "license": "CC BY 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_The_Eras_Tour_Reputation_Era_Set_(53109449211).jpg",
    "commonsFile": "File:Taylor Swift The Eras Tour Reputation Era Set (53109449211).jpg"
  },
  {
    "id": "ts-17-acoustic-early",
    "index": 17,
    "title": "木吉他、琴弦与低声哼唱",
    "subtitle": "Acoustic Guitar Frame",
    "note": "不需要伴奏和人群，一把木吉他就足够把心事讲完。",
    "scenario": "静谧与情绪",
    "mood": "暖金 Amber",
    "date": "2012.03.11",
    "location": "Sydney · 悉尼",
    "exif": "85mm · f/2.0 · 1/320s",
    "era": "2012 · Acoustic",
    "width": 1000,
    "height": 1500,
    "aspectRatio": 0.6667,
    "dominantHex": "#4f343a",
    "src1280": "media/photos/ts-17-acoustic-early-1280.webp",
    "src640": "media/photos/ts-17-acoustic-early-640.webp",
    "liveVideo": null,
    "license": "CC BY-SA 2.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_(6966832583).jpg",
    "commonsFile": "File:Taylor Swift (6966832583).jpg"
  },
  {
    "id": "ts-18-golden-globes-1",
    "index": 18,
    "title": "祖母绿礼服与新年之夜",
    "subtitle": "Golden Globes 2024",
    "note": "写给第N个春天的信：愿你永远轻盈，永远被偏爱，也永远忠于自己。",
    "scenario": "纪念与信笺",
    "mood": "松林绿 Evergreen",
    "date": "2024.01.07",
    "location": "Beverly Hills · 比弗利山庄",
    "exif": "85mm · f/2.0 · 1/500s",
    "era": "2024 · Gala",
    "width": 1280,
    "height": 1567,
    "aspectRatio": 0.8168,
    "dominantHex": "#c29e8f",
    "src1280": "media/photos/ts-18-golden-globes-1-1280.webp",
    "src640": "media/photos/ts-18-golden-globes-1-640.webp",
    "liveVideo": "media/videos/live-gala.mp4",
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_at_the_Golden_Globes_2024_(Enhanced,_cropped).jpg",
    "commonsFile": "File:Taylor Swift at the Golden Globes 2024 (Enhanced, cropped).jpg"
  },
  {
    "id": "ts-19-vma-2023",
    "index": 19,
    "title": "黑色高定与典藏定格",
    "subtitle": "MTV VMAs 2023",
    "note": "所有重要夜晚都值得留一张正式合照，以后老了翻出来慢慢看。",
    "scenario": "纪念与信笺",
    "mood": "午夜蓝 Midnight",
    "date": "2023.09.12",
    "location": "Newark · 盛典夜",
    "exif": "70mm · f/2.8 · 1/400s",
    "era": "2023 · Gala",
    "width": 1280,
    "height": 1805,
    "aspectRatio": 0.7091,
    "dominantHex": "#5e4745",
    "src1280": "media/photos/ts-19-vma-2023-1280.webp",
    "src640": "media/photos/ts-19-vma-2023-640.webp",
    "liveVideo": null,
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_at_the_2023_MTV_Video_Music_Awards_(1).png",
    "commonsFile": "File:Taylor Swift at the 2023 MTV Video Music Awards (1).png"
  },
  {
    "id": "ts-20-golden-globes-2",
    "index": 20,
    "title": "转身致意的温柔留白",
    "subtitle": "Golden Globes Frame II",
    "note": "今年所有的愿望里，排在第一行的永远是陪你走更多地方。",
    "scenario": "纪念与信笺",
    "mood": "松林绿 Evergreen",
    "date": "2024.01.07",
    "location": "Beverly Hills · 晚宴留影",
    "exif": "105mm · f/2.8 · 1/500s",
    "era": "2024 · Gala",
    "width": 1280,
    "height": 1637,
    "aspectRatio": 0.7819,
    "dominantHex": "#c29f8e",
    "src1280": "media/photos/ts-20-golden-globes-2-1280.webp",
    "src640": "media/photos/ts-20-golden-globes-2-640.webp",
    "liveVideo": null,
    "license": "CC BY 3.0",
    "sourceUrl": "https://commons.wikimedia.org/wiki/File:Taylor_Swift_at_the_Golden_Globes_2024_(Enhanced,_cropped)_1.jpg",
    "commonsFile": "File:Taylor Swift at the Golden Globes 2024 (Enhanced, cropped) 1.jpg"
  }
];

export const MOTION_REELS: MotionReel[] = [
  {
    id: 'reel-watch-hill',
    title: '海岸线与假日风声',
    subtitle: 'Watch Hill Coast · 4K Drone Slice',
    caption: '站在风很大的海边看日落，长裙和海浪一起被吹进记忆里。',
    duration: '00:05',
    location: 'Westerly, Rhode Island',
    videoSrc: 'media/videos/watch-hill-coast.mp4',
    posterSrc: 'media/photos/ts-13-houston-night-1280.webp',
    aspectRatio: '16 / 9',
    attribution: 'Wikimedia Commons · CC BY 4.0 Drone Aerial Clip',
  },
  {
    id: 'reel-live-1989',
    title: '实况照片 · 蓝色合唱现场',
    subtitle: 'Apple Live Photo · 1989 Era',
    caption: '悬停或轻点播放按下快门前后那四秒钟的灯光呼吸。',
    duration: '00:04',
    location: 'Minneapolis · 舞台章节',
    videoSrc: 'media/videos/live-1989.mp4',
    posterSrc: 'media/photos/ts-05-eras-1989-1280.webp',
    aspectRatio: '4 / 5',
    attribution: 'Wikimedia Commons · CC BY 2.0',
  },
  {
    id: 'reel-live-folklore',
    title: '实况照片 · 松林木屋微风',
    subtitle: 'Apple Live Photo · Folklore',
    caption: '安静章节里慢半拍的呼吸感，适合在雨天翻出来重看。',
    duration: '00:04',
    location: 'Folklore Cabin · 松林章节',
    videoSrc: 'media/videos/live-folklore.mp4',
    posterSrc: 'media/photos/ts-14-folklore-1280.webp',
    aspectRatio: '4 / 5',
    attribution: 'Wikimedia Commons · CC BY 2.0',
  },
  {
    id: 'reel-live-gala',
    title: '实况照片 · 盛典夜的转眸',
    subtitle: 'Apple Live Photo · Gala Night',
    caption: '聚光灯和人群之外，只保留这一秒看向镜头的笃定。',
    duration: '00:04',
    location: 'Beverly Hills · 纪念日',
    videoSrc: 'media/videos/live-gala.mp4',
    posterSrc: 'media/photos/ts-18-golden-globes-1-1280.webp',
    aspectRatio: '4 / 5',
    attribution: 'Wikimedia Commons · CC BY 3.0',
  },
];

export const OFFICIAL_STAGE_FILMS = [
  {
    id: 'yt-eras-trailer',
    youtubeId: 'xoWp0g7gM60',
    title: 'The Eras Tour · 电影版官方预告片',
    subtitle: 'Official Concert Film Preview (Click to Load)',
    posterSrc: 'media/photos/ts-06-eras-midnights-1280.webp',
  },
  {
    id: 'yt-lover-mv',
    youtubeId: '-BjZmE2gtdo',
    title: 'Lover · 官方音乐影像',
    subtitle: 'Official Music Video (Click to Load)',
    posterSrc: 'media/photos/ts-03-glenn-2019-1280.webp',
  },
];

export const CHAPTER_LETTERS: Record<string, { year: string; heading: string; body: string }> = {
  '2012–2015': {
    year: '2012 – 2015',
    heading: '初见与日光胶片',
    body: '很多年以后再看最早那几张照片，像素也许不如现在锐利，但眼神里的明亮和笨拙的坦诚，从第一天起就没有变过。',
  },
  '2017–2022': {
    year: '2017 – 2022',
    heading: '穿过城市与季节',
    body: '一起走过深夜落地的航站楼、陌生城市的雨天橱窗，也在安静的木屋周末里学会把生活放慢。',
  },
  '2023–2024': {
    year: '2023 – 2024',
    heading: '盛大现场与日常并行',
    body: '你站在自己热爱的舞台中央发光，也在回到家里后保留着细碎温柔。这座照片墙只为了记住一件事：你的每一种样子，都值得被认真收藏。',
  },
};
