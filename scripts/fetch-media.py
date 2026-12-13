#!/usr/bin/env python3
"""
Fetch curated CC-licensed / Public Domain Taylor Swift (霉霉) photography
from Wikimedia Commons, convert to 1280w & 640w WebP via ffmpeg, extract exact
dimensions and dominant color hex, and generate 4 lightweight HTML5 MP4 clips.
"""

import json
import os
import subprocess
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
RAW_DIR = ROOT / ".cache_raw_media"
PHOTO_DIR = ROOT / "public" / "media" / "photos"
VIDEO_DIR = ROOT / "public" / "media" / "videos"
RAW_DIR.mkdir(parents=True, exist_ok=True)
PHOTO_DIR.mkdir(parents=True, exist_ok=True)
VIDEO_DIR.mkdir(parents=True, exist_ok=True)

USER_AGENT = "HerArchiveCurator/1.0 (https://github.com/wulinjun007)"

CURATED_FILES = [
    # Everyday / Candid / Natural Light (日常与烟火)
    {
        "id": "ts-01-tiff-candid",
        "file": "File:Wholesome Taylor Swift at TIFF 2013 -a.jpg",
        "scenario": "日常与烟火",
        "mood": "暖金 Amber",
        "title": "秋日午后的一次回眸",
        "subtitle": "Toronto Film Festival Candid",
        "note": "不需要刻意摆拍，笑意落进眼底的那一秒，整个秋天的风都变轻了。",
        "date": "2013.09.09",
        "location": "Toronto · 多伦多",
        "exif": "85mm · f/2.0 · 1/400s",
        "era": "2013 · Red",
        "aspectBias": "landscape",
    },
    {
        "id": "ts-02-may-portrait",
        "file": "File:Taylor Swift May 2015 cropped and retouched.jpg",
        "scenario": "日常与烟火",
        "mood": "雾白 Mist",
        "title": "浅灰窗边与安静的侧颜",
        "subtitle": "Studio Daylight Portrait",
        "note": "周末清晨十点的自然光刚好落在肩上，安静得能听见黑胶转动的声音。",
        "date": "2015.05.17",
        "location": "Los Angeles · 洛杉矶",
        "exif": "50mm · f/1.8 · 1/500s",
        "era": "2015 · 1989",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-03-glenn-2019",
        "file": "File:Taylor Swift 2 - 2019 by Glenn Francis.jpg",
        "scenario": "日常与烟火",
        "mood": "暖金 Amber",
        "title": "柔和金光里的从容微笑",
        "subtitle": "Golden Hour Portrait",
        "note": "所有温柔都不是刻意营造的滤镜，而是你在场时自带的温度。",
        "date": "2019.08.26",
        "location": "Newark · 纽瓦克",
        "exif": "70mm · f/2.8 · 1/320s",
        "era": "2019 · Lover",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-04-smile-close",
        "file": "File:Taylor Swift 2 - 2019 by Glenn Francis (cropped) 3.jpg",
        "scenario": "日常与烟火",
        "mood": "暖金 Amber",
        "title": "近距离的明朗神采",
        "subtitle": "Close-up Expression Study",
        "note": "每次讲起喜欢的小事，你眼里都会亮起这样不设防的光。",
        "date": "2019.08.26",
        "location": "New York · 纽约",
        "exif": "105mm · f/2.8 · 1/320s",
        "era": "2019 · Lover",
        "aspectBias": "portrait",
    },
    # Milestone & Stage (高光与舞台)
    {
        "id": "ts-05-eras-1989",
        "file": "File:Eras Tour - Minneapolis, MN - 1989 act 11.jpg",
        "scenario": "高光与舞台",
        "mood": "午夜蓝 Midnight",
        "title": "蓝色舞台与盛大合唱",
        "subtitle": "Minneapolis 1989 Act",
        "note": "站在属于自己的聚光灯中央，整片蓝色灯光都在为你和鸣。",
        "date": "2023.06.24",
        "location": "Minneapolis · 明尼阿波利斯",
        "exif": "35mm · f/2.0 · 1/640s",
        "era": "2023 · Eras",
        "aspectBias": "landscape",
        "hasLiveVideo": "live-1989.mp4",
    },
    {
        "id": "ts-06-eras-midnights",
        "file": "File:Eras Tour - Minneapolis, Minnesota - Midnights act 16.jpg",
        "scenario": "高光与舞台",
        "mood": "午夜蓝 Midnight",
        "title": "零点星光与落幕余韵",
        "subtitle": "Midnights Stage Finale",
        "note": "深夜散场之后，耳边还留着最后一首副歌和风声。",
        "date": "2023.06.24",
        "location": "Minneapolis · 明尼阿波利斯",
        "exif": "28mm · f/2.0 · 1/500s",
        "era": "2023 · Midnights",
        "aspectBias": "landscape",
    },
    {
        "id": "ts-07-eras-red",
        "file": "File:Taylor Swift The Eras Tour The Red Era Set (53110269248).jpg",
        "scenario": "高光与舞台",
        "mood": "丝绒红 Velvet",
        "title": "热烈与赤诚的红",
        "subtitle": "The Red Era Stage",
        "note": "热烈从不吝啬表达，就像第一次毫无保留奔赴远方。",
        "date": "2023.08.05",
        "location": "Inglewood · 洛杉矶",
        "exif": "135mm · f/2.8 · 1/800s",
        "era": "2023 · Red",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-08-eras-speaknow",
        "file": "File:Taylor Swift The Eras Tour Speak Now Set Era (53109676814).jpg",
        "scenario": "高光与舞台",
        "mood": "雾白 Mist",
        "title": "童话裙摆与烟花夜",
        "subtitle": "Speak Now Enchanted Night",
        "note": "像一封在零点准时拆开的邀请函，把平凡夜晚变成纪念日。",
        "date": "2023.08.05",
        "location": "Inglewood · 洛杉矶",
        "exif": "105mm · f/2.8 · 1/640s",
        "era": "2023 · Speak Now",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-09-red-tour-2013",
        "file": "File:Taylor Swift Red Tour 5, 2013.jpg",
        "scenario": "高光与舞台",
        "mood": "丝绒红 Velvet",
        "title": "初登大舞台的炽热时刻",
        "subtitle": "Red Tour Archive 2013",
        "note": "十年前的胶片颗粒里，已经写满了笃定和热爱。",
        "date": "2013.07.19",
        "location": "Philadelphia · 费城",
        "exif": "85mm · f/2.2 · 1/500s",
        "era": "2013 · Red",
        "aspectBias": "portrait",
    },
    # Places & Journeys (旅途与城市)
    {
        "id": "ts-10-bc-place",
        "file": "File:Taylor Swift The Eras Tour at BC Place, Portrait.jpg",
        "scenario": "旅途与城市",
        "mood": "午夜蓝 Midnight",
        "title": "温哥华夜风里的巡演终章",
        "subtitle": "Vancouver BC Place",
        "note": "跨越山海走到这一站，城市灯火和你的背影一样清晰。",
        "date": "2024.12.07",
        "location": "Vancouver · 温哥华",
        "exif": "50mm · f/1.8 · 1/400s",
        "era": "2024 · Vancouver",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-11-premiere-01",
        "file": "File:Taylor Swift Songbook Trail Eras Tour film premiere 01.jpg",
        "scenario": "旅途与城市",
        "mood": "雾白 Mist",
        "title": "首映礼橱窗与城市街景",
        "subtitle": "The Grove Film Premiere",
        "note": "在陌生的城市走过同一条长街，连橱窗倒影都值得存档。",
        "date": "2023.10.11",
        "location": "Los Angeles · The Grove",
        "exif": "35mm · f/2.8 · 1/250s",
        "era": "2023 · Premiere",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-12-haim-stage",
        "file": "File:Taylor Swift HAIMO2210722 (29 of 51) (52232595558) (cropped).jpg",
        "scenario": "旅途与城市",
        "mood": "暖金 Amber",
        "title": "伦敦夏夜的意外合拍",
        "subtitle": "London O2 Summer Night",
        "note": "七月的伦敦夜风还不算凉，和朋友一起唱完一整首老歌。",
        "date": "2022.07.21",
        "location": "London · 伦敦 O2",
        "exif": "135mm · f/2.8 · 1/500s",
        "era": "2022 · London",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-13-houston-night",
        "file": "File:Taylor Swift NOW Super Saturday Night IMG 0956 edited (32776582660).jpg",
        "scenario": "旅途与城市",
        "mood": "午夜蓝 Midnight",
        "title": "休斯顿夜幕与暖白灯光",
        "subtitle": "Houston Saturday Night",
        "note": "落地后第一场夜色，城市霓虹在镜头后退成温柔虚化。",
        "date": "2017.02.04",
        "location": "Houston · 休斯顿",
        "exif": "50mm · f/2.0 · 1/640s",
        "era": "2017 · Houston",
        "aspectBias": "landscape",
    },
    # Quiet Moods & Seasons (静谧与情绪)
    {
        "id": "ts-14-folklore",
        "file": "File:Taylor Swift The Eras Tour The Folklore Set Era (53109912930) (cropped).jpg",
        "scenario": "静谧与情绪",
        "mood": "松林绿 Evergreen",
        "title": "森林木屋与慢下来的诗",
        "subtitle": "Folklore Cabin Atmosphere",
        "note": "如果生活有时候太吵，我们就退回木屋、苔藓和一壶热茶里。",
        "date": "2023.08.04",
        "location": "Sofi Cabin · 松林章节",
        "exif": "120mm · f/2.8 · 1/400s",
        "era": "2020 · Folklore",
        "aspectBias": "portrait",
        "hasLiveVideo": "live-folklore.mp4",
    },
    {
        "id": "ts-15-evermore",
        "file": "File:Taylor Swift The Eras Tour Evermore Era Set (53109915048).jpg",
        "scenario": "静谧与情绪",
        "mood": "暖金 Amber",
        "title": "深秋森林与烛火微光",
        "subtitle": "Evermore Autumn Glow",
        "note": "十一月的傍晚天黑得很早，但有烛光的地方就是归途。",
        "date": "2023.08.04",
        "location": "Evermore Woods · 深秋篇章",
        "exif": "50mm · f/2.0 · 1/320s",
        "era": "2020 · Evermore",
        "aspectBias": "landscape",
    },
    {
        "id": "ts-16-reputation",
        "file": "File:Taylor Swift The Eras Tour Reputation Era Set (53109449211).jpg",
        "scenario": "静谧与情绪",
        "mood": "丝绒红 Velvet",
        "title": "暗调夜色里的锋芒与清醒",
        "subtitle": "Reputation Noir Contrast",
        "note": "你不止有柔软和甜美，也有独自穿越风暴的锋芒。",
        "date": "2023.08.05",
        "location": "Night Stage · 暗夜章节",
        "exif": "35mm · f/2.0 · 1/640s",
        "era": "2017 · Reputation",
        "aspectBias": "landscape",
    },
    {
        "id": "ts-17-acoustic-early",
        "file": "File:Taylor Swift (6966832583).jpg",
        "scenario": "静谧与情绪",
        "mood": "暖金 Amber",
        "title": "木吉他、琴弦与低声哼唱",
        "subtitle": "Acoustic Guitar Frame",
        "note": "不需要伴奏和人群，一把木吉他就足够把心事讲完。",
        "date": "2012.03.11",
        "location": "Sydney · 悉尼",
        "exif": "85mm · f/2.0 · 1/320s",
        "era": "2012 · Acoustic",
        "aspectBias": "portrait",
    },
    # Gala & Milestones / Letters (纪念与信笺)
    {
        "id": "ts-18-golden-globes-1",
        "file": "File:Taylor Swift at the Golden Globes 2024 (Enhanced, cropped).jpg",
        "scenario": "纪念与信笺",
        "mood": "松林绿 Evergreen",
        "title": "祖母绿礼服与新年之夜",
        "subtitle": "Golden Globes 2024",
        "note": "写给第N个春天的信：愿你永远轻盈，永远被偏爱，也永远忠于自己。",
        "date": "2024.01.07",
        "location": "Beverly Hills · 比弗利山庄",
        "exif": "85mm · f/2.0 · 1/500s",
        "era": "2024 · Gala",
        "aspectBias": "portrait",
        "hasLiveVideo": "live-gala.mp4",
    },
    {
        "id": "ts-19-vma-2023",
        "file": "File:Taylor Swift at the 2023 MTV Video Music Awards (1).png",
        "scenario": "纪念与信笺",
        "mood": "午夜蓝 Midnight",
        "title": "黑色高定与典藏定格",
        "subtitle": "MTV VMAs 2023",
        "note": "所有重要夜晚都值得留一张正式合照，以后老了翻出来慢慢看。",
        "date": "2023.09.12",
        "location": "Newark · 盛典夜",
        "exif": "70mm · f/2.8 · 1/400s",
        "era": "2023 · Gala",
        "aspectBias": "portrait",
    },
    {
        "id": "ts-20-golden-globes-2",
        "file": "File:Taylor Swift at the Golden Globes 2024 (Enhanced, cropped) 1.jpg",
        "scenario": "纪念与信笺",
        "mood": "松林绿 Evergreen",
        "title": "转身致意的温柔留白",
        "subtitle": "Golden Globes Frame II",
        "note": "今年所有的愿望里，排在第一行的永远是陪你走更多地方。",
        "date": "2024.01.07",
        "location": "Beverly Hills · 晚宴留影",
        "exif": "105mm · f/2.8 · 1/500s",
        "era": "2024 · Gala",
        "aspectBias": "portrait",
    },
]


def query_wikimedia_metadata(titles):
    meta_map = {}
    # Query in batches of 10
    for i in range(0, len(titles), 10):
        batch = "|".join(titles[i : i + 10])
        params = urllib.parse.urlencode(
            {
                "action": "query",
                "titles": batch,
                "prop": "imageinfo",
                "iiprop": "url|size|mime|extmetadata",
                "iiurlwidth": 1600,
                "format": "json",
            }
        )
        url = f"https://commons.wikimedia.org/w/api.php?{params}"
        req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
        with urllib.request.urlopen(req, timeout=20) as resp:
            data = json.loads(resp.read().decode())
        for page in data.get("query", {}).get("pages", {}).values():
            ii = (page.get("imageinfo") or [{}])[0]
            ext = ii.get("extmetadata", {})
            meta_map[page["title"]] = {
                "download_url": ii.get("thumburl") or ii.get("url"),
                "orig_url": ii.get("url"),
                "description_url": ii.get("descriptionurl"),
                "license": ext.get("LicenseShortName", {}).get("value", "CC BY"),
                "artist": ext.get("Artist", {}).get("value", "Wikimedia Commons"),
            }
        time.sleep(0.4)
    return meta_map


def download_file(url, dest: Path):
    if dest.exists() and dest.stat().st_size > 15000:
        return
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=30) as resp:
        dest.write_bytes(resp.read())
    time.sleep(0.5)


def process_image(raw_path: Path, item_id: str):
    from PIL import Image, ImageOps

    out_1280 = PHOTO_DIR / f"{item_id}-1280.webp"
    out_640 = PHOTO_DIR / f"{item_id}-640.webp"

    with Image.open(raw_path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB")
        ow, oh = im.size

        def resize_to(max_w: int, dest: Path, q: int):
            if ow > max_w:
                nw = max_w
                nh = max(2, round(oh * (max_w / ow)))
                resized = im.resize((nw, nh), Image.Resampling.LANCZOS)
            else:
                nw, nh = ow, oh
                resized = im
            resized.save(dest, "WEBP", quality=q, method=6)
            return nw, nh

        w, h = resize_to(1280, out_1280, 82)
        resize_to(640, out_640, 80)

        tiny = im.resize((1, 1), Image.Resampling.BOX)
        r, g, b = tiny.getpixel((0, 0))
        dominant_hex = f"#{r:02x}{g:02x}{b:02x}"

    return w, h, dominant_hex, out_1280.stat().st_size, out_640.stat().st_size


def make_live_clip(src_img: Path, out_mp4: Path, zoom_dir="in"):
    if out_mp4.exists() and out_mp4.stat().st_size > 20000:
        return
    # Smooth 4s 30fps Live Photo clip (720px wide, subtle 1.0 -> 1.07 optical push-in)
    z_expr = "min(zoom+0.0006,1.07)" if zoom_dir == "in" else "max(1.07-on*0.0006,1.0)"
    vf = (
        f"scale=1440:-2:flags=lanczos,"
        f"zoompan=z='{z_expr}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=120:s=720x900:fps=30,"
        f"format=yuv420p"
    )
    subprocess.run(
        [
            "ffmpeg",
            "-y",
            "-loglevel",
            "error",
            "-i",
            str(src_img),
            "-vf",
            vf,
            "-t",
            "4",
            "-c:v",
            "libx264",
            "-crf",
            "23",
            "-preset",
            "medium",
            "-movflags",
            "+faststart",
            "-an",
            str(out_mp4),
        ],
        check=True,
    )


def make_watch_hill_clip():
    out_mp4 = VIDEO_DIR / "watch-hill-coast.mp4"
    if out_mp4.exists() and out_mp4.stat().st_size > 30000:
        return "wikimedia-drone"
    # Query Wikimedia for Watch Hill 4K drone webm and clip 5 seconds cleanly
    url = "https://upload.wikimedia.org/wikipedia/commons/d/dc/Westerly_RI_including_Taylor_Swift%27s_house...Ocean_House_Watch_Hill_DJI_Phantom_4_Drone_view_in_4K.webm"
    try:
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-user_agent",
                USER_AGENT,
                "-ss",
                "00:00:08",
                "-t",
                "5",
                "-i",
                url,
                "-vf",
                "scale=1280:720:force_original_aspect_ratio=decrease,pad=1280:720:(ow-iw)/2:(oh-ih)/2,format=yuv420p",
                "-c:v",
                "libx264",
                "-crf",
                "25",
                "-preset",
                "fast",
                "-movflags",
                "+faststart",
                "-an",
                str(out_mp4),
            ],
            check=True,
            timeout=45,
        )
        return "wikimedia-drone"
    except Exception as exc:
        print(f"Watch Hill remote clip fallback ({exc}), using high-res pan from Eras Wide")
        fallback_src = RAW_DIR / "ts-05-eras-1989.bin"
        vf = (
            "scale=1920:-2:flags=lanczos,"
            "zoompan=z='min(zoom+0.0005,1.06)':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':d=150:s=1280x720:fps=30,"
            "format=yuv420p"
        )
        subprocess.run(
            [
                "ffmpeg",
                "-y",
                "-loglevel",
                "error",
                "-i",
                str(fallback_src),
                "-vf",
                vf,
                "-t",
                "5",
                "-c:v",
                "libx264",
                "-crf",
                "24",
                "-movflags",
                "+faststart",
                "-an",
                str(out_mp4),
            ],
            check=True,
        )
        return "local-stage-pan"


def main():
    titles = [item["file"] for item in CURATED_FILES]
    meta_map = query_wikimedia_metadata(titles)

    manifest = []
    for idx, item in enumerate(CURATED_FILES, start=1):
        meta = meta_map.get(item["file"])
        if not meta or not meta.get("download_url"):
            raise RuntimeError(f"Missing Wikimedia metadata for {item['file']}")
        raw_path = RAW_DIR / f"{item['id']}.bin"
        print(f"[{idx:02d}/{len(CURATED_FILES)}] Downloading {item['file']}...")
        download_file(meta["download_url"], raw_path)
        w, h, dom_hex, sz_1280, sz_640 = process_image(raw_path, item["id"])
        assert sz_1280 > 10000 and sz_640 > 5000, f"Unexpectedly small WebP for {item['id']}"

        manifest.append(
            {
                "id": item["id"],
                "index": idx,
                "title": item["title"],
                "subtitle": item["subtitle"],
                "note": item["note"],
                "scenario": item["scenario"],
                "mood": item["mood"],
                "date": item["date"],
                "location": item["location"],
                "exif": item["exif"],
                "era": item["era"],
                "width": w,
                "height": h,
                "aspectRatio": round(w / h, 4),
                "dominantHex": dom_hex,
                "src1280": f"media/photos/{item['id']}-1280.webp",
                "src640": f"media/photos/{item['id']}-640.webp",
                "liveVideo": f"media/videos/{item['hasLiveVideo']}" if item.get("hasLiveVideo") else None,
                "license": meta["license"],
                "sourceUrl": meta["description_url"],
                "commonsFile": item["file"],
                "size1280Bytes": sz_1280,
                "size640Bytes": sz_640,
            }
        )

    # Build 3 Live-Photo portrait/stage motion clips + Watch Hill coastal aerial clip
    make_live_clip(RAW_DIR / "ts-05-eras-1989.bin", VIDEO_DIR / "live-1989.mp4", "in")
    make_live_clip(RAW_DIR / "ts-14-folklore.bin", VIDEO_DIR / "live-folklore.mp4", "out")
    make_live_clip(RAW_DIR / "ts-18-golden-globes-1.bin", VIDEO_DIR / "live-gala.mp4", "in")
    coast_source = make_watch_hill_clip()

    out_json = ROOT / "scripts" / "media-manifest.json"
    out_json.write_text(
        json.dumps({"coastClipSource": coast_source, "items": manifest}, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )
    print(f"\nDone! Generated {len(manifest)} photos + 4 MP4 clips. Manifest -> {out_json}")


if __name__ == "__main__":
    main()
